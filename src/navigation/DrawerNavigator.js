import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator'; // Importando suas abas

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: { backgroundColor: '#000' },
        headerTintColor: '#990000',
        drawerStyle: { backgroundColor: '#1A0202', width: 220 },
        drawerActiveTintColor: '#990000',
        drawerInactiveTintColor: '#fff',
      }}
    >
      {/* Colocando o TabNavigator como tela principal da gaveta */}
      <Drawer.Screen 
        name="LojaAbas" 
        component={TabNavigator} 
        options={{ title: 'Início' }}
      />
    </Drawer.Navigator>
  );
}