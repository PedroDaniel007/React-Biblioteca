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

export default function Livro() {
  const [livro, setLivro] = useState("");
  const [listaLivros, setListaLivros] = useState([]);

  async function inserirlivro() {
    try {
      await addDoc(collection(db, "Livro"), {
        nome: livro,
      });
      Alert.alert("Informação", "Livro inserido com sucesso!");
      setLivro("");
    } catch (error) {
      Alert.alert("Informação", "Erro ao inserir Livro!");
    }
  }

  async function ConsultarLivro() {
    try {
      const colecao = collection(db, "Livro");
      const q = query(colecao, where("nome", "==", livro));
      const livros = await getDocs(q);
      const lista = livros.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setListaLivros(lista);
    } catch (error) {
      Alert.alert("Atenção", "Erro ao consultar livro!");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro de Livros</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite o nome do livro"
          placeholderTextColor="#999"
          value={livro}
          onChangeText={setLivro}
        />
        <TouchableOpacity style={styles.iconButton} onPress={inserirlivro}>
          <Ionicons name="add-circle-outline" size={32} color="#27ae60" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton} onPress={ConsultarLivro}>
          <Ionicons name="search-outline" size={32} color="#2980b9" />
        </TouchableOpacity>
      </View>

      <FlatList
        style={styles.list}
        data={listaLivros}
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
    justifyContent: 'center',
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
