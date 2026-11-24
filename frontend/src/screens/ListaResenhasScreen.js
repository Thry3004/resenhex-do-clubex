import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ListaResenhasScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <Text style={styles.titulo}>Histórico de rolês</Text>
        <TouchableOpacity
          style={styles.botaoNovo}
          onPress={() => navigation.navigate('FormResenha')}
        >
          <Text style={styles.textoBotaoNovo}>+ Novo rolê</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#212529',
  },
  botaoNovo: {
    backgroundColor: '#0d6efd',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
  },
  textoBotaoNovo: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
