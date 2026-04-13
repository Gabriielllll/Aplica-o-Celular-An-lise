import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ setScreen }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu Principal</Text>
      <TouchableOpacity style={styles.btn} onPress={() => setScreen('Vendas')}>
        <Text style={styles.btnText}>Vendas</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => setScreen('Acesso')}>
        <Text style={styles.btnText}>Acesso</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => setScreen('Grafico')}>
        <Text style={styles.btnText}>Gráfico</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  btn: { width: '80%', padding: 20, backgroundColor: '#007AFF', borderRadius: 10 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 18 }
});