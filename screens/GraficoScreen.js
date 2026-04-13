import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, Dimensions, Button, StyleSheet, ActivityIndicator } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useFocusEffect } from '@react-navigation/native'; // Para recarregar ao focar na tela
import db from '../database/database';

// Definição dos meses
const MESES = [
  { id: '01', label: 'Jan' }, { id: '02', label: 'Fev' }, { id: '03', label: 'Mar' },
  { id: '04', label: 'Abr' }, { id: '05', label: 'Mai' }, { id: '06', label: 'Jun' },
  { id: '07', label: 'Jul' }, { id: '08', label: 'Ago' }, { id: '09', label: 'Set' },
  { id: '10', label: 'Out' }, { id: '11', label: 'Nov' }, { id: '12', label: 'Dez' }
];

export default function GraficoScreen({ goBack }) {
  const dateObj = new Date();
  const [mesSelecionado, setMesSelecionado] = useState(String(dateObj.getMonth() + 1).padStart(2, '0'));
  const [anoSelecionado, setAnoSelecionado] = useState(dateObj.getFullYear());
  const [loading, setLoading] = useState(false);
  const [dadosGrafico, setDadosGrafico] = useState({ labels: ["0"], datasets: [{ data: [0] }] });

  // Função para carregar os dados do banco
  const carregarDados = useCallback(() => {
    setLoading(true);
    // Consulta SQL para somar vendas por dia do mês e ano selecionados
    // strftime('%Y', data) e strftime('%m', data) funcionam bem com o formato 'YYYY-MM-DD'
    const sql = `
      SELECT
        strftime('%d', data) as dia,
        SUM(valor) as total
      FROM vendas
      WHERE strftime('%Y', data) = ? AND strftime('%m', data) = ?
      GROUP BY strftime('%d', data)
      ORDER BY strftime('%d', data)
    `;
    const params = [String(anoSelecionado), mesSelecionado];
    
    //console.log(`Buscando vendas para: ${anoSelecionado}-${mesSelecionado}`);

    try {
      const result = db.getAllSync(sql, params);
      
      // Se não houver dados, exibe um gráfico zerado
      if (!result || result.length === 0) {
        setDadosGrafico({ labels: ["Sem Dados"], datasets: [{ data: [0] }] });
      } else {
        // Formata os dados para o LineChart
        setDadosGrafico({
          labels: result.map(d => parseInt(d.dia)), // Converte dia para int (01 -> 1)
          datasets: [{
            data: result.map(d => d.total),
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`, // Linha azul
            strokeWidth: 3 // Espessura da linha
          }]
        });
      }
    } catch (e) {
      console.error("Erro ao carregar dados do gráfico", e);
      setDadosGrafico({ labels: ["Erro"], datasets: [{ data: [0] }] });
    } finally {
      setLoading(false);
    }
  }, [mesSelecionado, anoSelecionado]);

  // Recarrega os dados quando o mês ou ano muda
  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  // Recarrega os dados ao focar na tela (usando hook do React Navigation se disponível)
  // Como estamos usando navegação manual, useEffect([carregarDados]) resolve,
  // mas o useFocusEffect garante em navegações mais complexas.
  // useFocusEffect(carregarDados);

  return (
    <View style={styles.container}>
      {/* Título */}
      <View style={styles.header}>
        <Text style={styles.title}>Vendas por Dia (Mês)</Text>
      </View>

      {/* Seletor de Mês (Segmented Control manual) */}
      <View style={styles.segmentedControl}>
        {MESES.map((mes) => (
          <TouchableOpacity
            key={mes.id}
            style={[styles.segmentButton, mesSelecionado === mes.id && styles.activeSegment]}
            onPress={() => setMesSelecionado(mes.id)}
          >
            <Text style={[styles.segmentText, mesSelecionado === mes.id && styles.activeSegmentText]}>
              {mes.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Seletor de Ano (Setas) */}
      <View style={styles.yearSelector}>
        <TouchableOpacity style={styles.arrowBtn} onPress={() => setAnoSelecionado(prev => prev - 1)}>
          <Text style={styles.arrowText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.yearText}>{anoSelecionado}</Text>
        <TouchableOpacity style={styles.arrowBtn} onPress={() => setAnoSelecionado(prev => prev + 1)}>
          <Text style={styles.arrowText}>→</Text>
        </TouchableOpacity>
      </View>

      {/* Área do Gráfico */}
      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ flex: 1 }} />
      ) : (
        <View style={styles.chartContainer}>
          <LineChart
            data={dadosGrafico}
            width={Dimensions.get("window").width - 30} // Largura da tela menos as margens
            height={220}
            chartConfig={chartConfig}
            bezier // Linha curva suave
            verticalLabelRotation={30} // Rotaciona os dias para caberem
            style={{ marginVertical: 10, borderRadius: 16 }}
          />
        </View>
      )}

      {/* Botão de Voltar */}
      <TouchableOpacity style={styles.backBtn} onPress={goBack}>
        <Text style={styles.backBtnText}>Voltar ao Menu</Text>
      </TouchableOpacity>
    </View>
  );
}

// Configuração visual do gráfico
const chartConfig = {
  backgroundColor: "#f0f0f0",
  backgroundGradientFrom: "#eff3ff",
  backgroundGradientTo: "#efefef",
  decimalPlaces: 2, // 2 casas decimais no eixo Y
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`, // Cor dos textos e eixos (preto)
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: { borderRadius: 16 },
  propsForDots: { r: "5", strokeWidth: "2", stroke: "#007AFF" }, // Pontos azuis
  propsForLabels: { fontSize: 10 } // Fonte pequena para os dias
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 15, paddingTop: 60 },
  header: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 'bold' },
  
  // Estilos do Segmented Control manual
  segmentedControl: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 5, marginBottom: 15 },
  segmentButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: '#f0f0f0', minWidth: 60, alignItems: 'center' },
  activeSegment: { backgroundColor: '#007AFF' },
  segmentText: { color: '#007AFF', fontSize: 14 },
  activeSegmentText: { color: 'white', fontWeight: 'bold' },

  // Estilos do seletor de Ano
  yearSelector: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  arrowBtn: { padding: 10, backgroundColor: '#f0f0f0', borderRadius: 20, marginHorizontal: 20 },
  arrowText: { fontSize: 18, color: '#007AFF' },
  yearText: { fontSize: 18, fontWeight: 'bold' },

  chartContainer: { flex: 1, alignItems: 'center' },
  
  // Botão de Voltar
  backBtn: { backgroundColor: '#f0f0f0', padding: 15, borderRadius: 10, marginTop: 20, alignItems: 'center' },
  backBtnText: { color: '#007AFF', fontSize: 16 }
});