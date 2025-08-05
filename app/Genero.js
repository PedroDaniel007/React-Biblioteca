import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
  Text
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";

export default function Genero() {
  const [genero, setGenero] = useState("");
  const [listaGenero, setListaGenero] = useState([]);

  async function inserirGenero() {
    try {
      await addDoc(collection(db, "Genero"), {
        nome: genero,
      });
      Alert.alert("Informação", "Gênero inserido com sucesso!");
      setGenero(""); // limpa o campo
    } catch (error) {
      Alert.alert("Erro", "Erro ao inserir Gênero!");
    }
  }

  async function ConsultarGenero() {
    try {
      const colecao = collection(db, "Genero");
      const q = query(colecao, where("nome", "==", genero));
      const generos = await getDocs(q);
      const lista = generos.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setListaGenero(lista);
    } catch (error) {
      Alert.alert("Erro", "Erro ao consultar Gênero!");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Gêneros</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome do gênero"
          placeholderTextColor="#999"
          value={genero}
          onChangeText={setGenero}
        />
        <TouchableOpacity style={styles.iconButton} onPress={inserirGenero}>
          <Ionicons name="add-circle-outline" size={32} color="#27ae60" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={ConsultarGenero}>
          <Ionicons name="search-outline" size={32} color="#2980b9" />
        </TouchableOpacity>
      </View>

      <FlatList
        style={styles.list}
        data={listaGenero}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.text}>ID: {item.id}</Text>
            <Text style={styles.text}>Nome: {item.nome}</Text>
            <Text style={styles.separator}>────────────────────────────</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#2c3e50',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 50,
    borderColor: '#2c3e50',
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
    color: '#2c3e50',
  },
  iconButton: {
    padding: 5,
    borderRadius: 8,
  },
  list: {
    marginTop: 30,
  },
  itemContainer: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  text: {
    fontSize: 16,
    color: '#2c3e50',
  },
  separator: {
    marginTop: 8,
    fontSize: 12,
    color: '#bdc3c7',
    textAlign: 'center',
  },
});
