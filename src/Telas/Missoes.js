import React from 'react';
import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function Missoes() {
  const nav = useNavigation();
  const route = useRoute();
  
  const { agencia, mostrarAno } = route.params;

  const dadosMissoes = {
    NASA: [
      { id: '1', nome: 'Apollo 11', objetivo: 'Pouso humano na Lua', ano: '1969' },
      { id: '2', nome: 'Curiosity', objetivo: 'Exploração do planeta Marte', ano: '2012' },
      { id: '3', nome: 'Artemis I', objetivo: 'Teste de órbita lunar para retorno', ano: '2022' },
    ],
    ESA: [
      { id: '1', nome: 'Rosetta', objetivo: 'Estudo e pouso inédito em um cometa', ano: '2004' },
      { id: '2', nome: 'Mars Express', objetivo: 'Mapeamento e fotos de Marte', ano: '2003' },
    ],
    AEB: [
      { id: '1', nome: 'Missão Centenário', objetivo: 'Primeiro astronauta brasileiro no espaço', ano: '2006' },
      { id: '2', nome: 'SCD-1', objetivo: 'Primeiro satélite totalmente feito no Brasil', ano: '1993' },
    ]
  };

  const listaFiltrada = dadosMissoes[agencia] || [];

  return (
    <View style={st.container}>
      <Text style={st.titulo}>Missões da {agencia}</Text>
      
      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={st.itemLista}>
            <Text style={st.nomeMissao}>{item.nome}</Text>
            <Text style={st.objMissao}>Objetivo: {item.objetivo}</Text>
            {mostrarAno && <Text style={st.anoMissao}>Ano de Lançamento: {item.ano}</Text>}
          </View>
        )}
      />

      <View style={{ marginTop: 20 }}>
        <Button title="Voltar ao Comando" onPress={() => nav.goBack()} color="#dc3545" />
      </View>
    </View>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121214', padding: 20 },
  titulo: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  itemLista: { backgroundColor: '#202024', padding: 15, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#323238' },
  nomeMissao: { color: '#007BFF', fontSize: 18, fontWeight: 'bold' },
  objMissao: { color: '#c4c4cc', fontSize: 14, marginTop: 4 },
  anoMissao: { color: '#8d8d99', fontSize: 12, marginTop: 6, fontStyle: 'italic' }
});