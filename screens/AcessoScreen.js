import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import db from '../database/database';

export default function AcessoScreen({ goBack }) {
  const [vendas, setVendas] = useState([]);

  useEffect(() => {
    const todos = db.getAllSync('SELECT * FROM vendas ORDER BY id DESC');
    setVendas(todos);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Histórico de Vendas</Text>
      <FlatList
        data={vendas}
        keyExtractor={(item) => `${item.id}-${item.telefone}`}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={{fontWeight: 'bold'}}>ID: {item.id} | Nome: {item.nome}</Text>
            <Text>Tel: {item.telefone} | Valor: R$ {item.valor.toFixed(2)}</Text>
            <Text style={{fontSize: 12, color: 'gray'}}>Data: {item.data}</Text>
          </View>
        )}
      />
      <Button title="Voltar" onPress={goBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 15, backgroundColor: '#f9f9f9', marginBottom: 10, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#007AFF' }
});