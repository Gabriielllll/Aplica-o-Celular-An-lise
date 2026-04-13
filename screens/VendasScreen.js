import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import db from '../database/database';

export default function VendasScreen({ goBack }) {
  const [nome, setNome] = useState('');
  const [tel, setTel] = useState('');
  const [valor, setValor] = useState('');

  const salvarVenda = () => {
    // Lógica i++ (Pega o maior ID e soma 1)
    const result = db.getFirstSync('SELECT MAX(id) as lastId FROM vendas');
    const proximoId = (result?.lastId || 0) + 1;
    const dataHoje = new Date().toISOString().split('T')[0];

    try {
      db.runSync(
        'INSERT INTO vendas (id, telefone, nome, valor, data) VALUES (?, ?, ?, ?, ?)',
        [proximoId, parseInt(tel), nome, parseFloat(valor), dataHoje]
      );
      Alert.alert("Sucesso", "Venda salva com ID: " + proximoId);
      goBack();
    } catch (e) {
      Alert.alert("Erro", "Falha ao salvar. Verifique se o telefone já existe para este ID.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastrar Venda</Text>
      <TextInput placeholder="Nome" style={styles.input} onChangeText={setNome} />
      <TextInput placeholder="Telefone (Primary Key)" style={styles.input} keyboardType="numeric" onChangeText={setTel} />
      <TextInput placeholder="Valor da Venda" style={styles.input} keyboardType="numeric" onChangeText={setValor} />
      <TouchableOpacity style={styles.btnSave} onPress={salvarVenda}>
        <Text style={styles.btnText}>Salvar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={goBack}><Text style={{color: 'red', marginTop: 20}}>Voltar</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 40, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  input: { borderBottomWidth: 1, marginBottom: 20, padding: 10, fontSize: 16 },
  btnSave: { backgroundColor: 'green', padding: 15, borderRadius: 8 },
  btnText: { color: 'white', textAlign: 'center', fontWeight: 'bold' }
});