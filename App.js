import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import { initDB } from './database/database';
import HomeScreen from './screens/HomeScreen';
import VendasScreen from './screens/VendasScreen';
import AcessoScreen from './screens/AcessoScreen';
import GraficoScreen from './screens/GraficoScreen';

export default function App() {
  const [screen, setScreen] = useState('Home');

  useEffect(() => {
    initDB();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {screen === 'Home' && <HomeScreen setScreen={setScreen} />}
        {screen === 'Vendas' && <VendasScreen goBack={() => setScreen('Home')} />}
        {screen === 'Acesso' && <AcessoScreen goBack={() => setScreen('Home')} />}
        {screen === 'Grafico' && <GraficoScreen goBack={() => setScreen('Home')} />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1 }
});