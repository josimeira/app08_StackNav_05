import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './src/Telas/Home';
import Missoes from './src/Telas/Missoes';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ title: 'Exploração Espacial' }} 
        />
        <Stack.Screen 
          name="Missoes" 
          component={Missoes} 
          options={{ title: 'Histórico de Missões' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}