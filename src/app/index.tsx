import React, { useState } from 'react';
import {
  Alert,
  Button,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [imagemAtual, setImagemAtual] = useState(0);

  const imagens = [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500',
  ];

  function salvarPerfil() {
    const nomeTratado = nome.trim();

    if (!nomeTratado) {
      Alert.alert('Atenção', 'Digite um nome antes de salvar.');
      return;
    }

    Alert.alert('Perfil salvo', `Nome informado: ${nomeTratado}`);
  }

  function alternarImagem() {
    setImagemAtual((valorAnterior) => (valorAnterior === 0 ? 1 : 0));
  }

  return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.container}>
          <Text style={styles.titulo}>Perfil Rápido</Text>
          <Text style={styles.subtitulo}>
            Preencha o nome e salve seu perfil
          </Text>

          <Image
              source={{ uri: imagens[imagemAtual] }}
              style={styles.imagemPerfil}
              resizeMode="cover"
          />

          <View style={styles.areaBotaoSecundario}>
            <Button title="Trocar imagem" onPress={alternarImagem} />
          </View>

          <TextInput
              style={styles.input}
              placeholder="Digite seu nome"
              value={nome}
              onChangeText={setNome}
              placeholderTextColor="#777"
          />

          <View style={styles.areaBotaoPrincipal}>
            <Button title="Salvar" onPress={salvarPerfil} />
          </View>
        </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f6fb',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#f3f6fb',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 28,
    textAlign: 'center',
  },
  imagemPerfil: {
    width: 180,
    height: 180,
    borderRadius: 90,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#2563eb',
    backgroundColor: '#dbeafe',
  },
  areaBotaoSecundario: {
    width: '70%',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
    marginBottom: 20,
  },
  areaBotaoPrincipal: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
});