
import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

const produtos = [
  { id: '1', nome: 'Fone Bluetooth', preco: 'R$ 99,90' },
  { id: '2', nome: 'Carregador Turbo', preco: 'R$ 49,90' },
  { id: '3', nome: 'Capa de Celular', preco: 'R$ 29,90' },
  { id: '4', nome: 'Smartwatch', preco: 'R$ 199,905' },
];

export default function App() {

  const comprar = (produto: typeof produtos[0]) => {
    alert(`Você comprou: ${produto.nome}`);
  };

  const renderItem = ({ item }: { item: typeof produtos[0] }) => (
    <View style={styles.card}>
      <Text style={styles.nome}>{item.nome}</Text>
      <Text style={styles.preco}>{item.preco}</Text>

      <TouchableOpacity style={styles.botao} onPress={() => comprar(item)}>
        <Text style={styles.textoBotao}>Comprar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Marketplace</Text>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    paddingTop: 50,
    paddingHorizontal: 15,
  },
  titulo: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#222',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
  },
  nome: {
    fontSize: 18,
    color: '#fff',
  },
  preco: {
    fontSize: 16,
    color: '#0f0',
    marginVertical: 5,
  },
  botao: {
    backgroundColor: '#ff0000',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  textoBotao: {
    color: '#fff',
    textAlign: 'center',
  },
});