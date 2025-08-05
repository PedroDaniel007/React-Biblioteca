import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

// Seus componentes
import Livro from './app/Livro';
import Autor from './app/Autor';
import Editora from './app/Editora';
import Genero from './app/Genero';
import Sair from './app/sair';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Autor"
        screenOptions={{
          drawerStyle: { backgroundColor: "green" },
          headerStyle: { backgroundColor: "#006400" },
          headerTintColor: "white",
          drawerActiveTintColor: "white",
          drawerInactiveTintColor: "#ddd"
        }}
      >
        <Drawer.Screen
          name="Livros"
          component={Livro}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="book" size={size} color={color} />
            )
          }}
        />
        <Drawer.Screen
          name="Autor"
          component={Autor}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="person" size={size} color={color} />
            )
          }}
        />
        <Drawer.Screen
          name="Editora"
          component={Editora}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="library" size={size} color={color} />
            )
          }}
        />
        <Drawer.Screen
          name="Gênero"
          component={Genero}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="albums" size={size} color={color} />
            )
          }}
        />
        <Drawer.Screen
          name="Sair"
          component={Sair}
          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons name="exit" size={size} color={color} />
            )
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
