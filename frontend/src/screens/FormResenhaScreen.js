import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FormResenhaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Formulário de rolê</Text>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBotaoVoltar}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 16,
  },
  botaoVoltar: {
    backgroundColor: '#6c757d',
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  textoBotaoVoltar: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
