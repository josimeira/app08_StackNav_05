import React, { useState } from 'react';
import { View, Text, Button, Switch, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const nav = useNavigation();
  
  const [agencia, setAgencia] = useState('NASA');
  const [mostrarAno, setMostrarAno] = useState(true);

  return (
    <View style={st.container}>
      <Text style={st.titulo}>CENTRO DE COMANDO</Text>
      <Text style={st.sub}>Configure sua próxima viagem astronômica</Text>

      <View style={st.card}>
        <Text style={st.label}>Selecione a Agência Espacial:</Text>
        <Picker
          selectedValue={agencia}
          onValueChange={(itemValue) => setAgencia(itemValue)}
          style={st.picker}
        >
          <Picker.Item label="NASA (Estados Unidos)" value="NASA" />
          <Picker.Item label="ESA (Europa)" value="ESA" />
          <Picker.Item label="AEB (Brasil)" value="AEB" />
        </Picker>
      </View>

      <View style={[st.card, st.row]}>
        <Text style={st.label}>Exibir datas das missões?</Text>
        <Switch
          value={mostrarAno}
          onValueChange={(value) => setMostrarAno(value)}
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={mostrarAno ? "#007BFF" : "#f4f3f4"}
        />
      </View>

      <Button 
        title="Ver Lista de Missões" 
        onPress={() => nav.navigate('Missoes', { agencia, mostrarAno })} 
        color="#007BFF"
      />
    </View>
  );
}

const st = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121214', padding: 20, justifyContent: 'center' },
  titulo: { color: '#fff', fontSize: 26, fontWeight: 'bold', textAlign: 'center' },
  sub: { color: '#8d8d99', fontSize: 14, textAlign: 'center', marginBottom: 30 },
  card: { backgroundColor: '#202024', padding: 15, borderRadius: 8, marginVertical: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: '#e1e1e6', fontSize: 16, fontWeight: '500' },
  picker: { color: '#007BFF', backgroundColor: '#202024', marginTop: 10, padding: 5, borderRadius: 5 }
});