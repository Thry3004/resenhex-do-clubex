import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { listarResenhas } from '../services/api';
import { formatarParaBR } from '../utils/dataHora';

export default function ListaResenhasScreen({ navigation }) {
  const [resenhas, setResenhas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useFocusEffect(
    useCallback(() => {
      let ativa = true;
      setCarregando(true);
      setErro('');

      async function carregarResenhas() {
        try {
          const dados = await listarResenhas();
          if (ativa) {
            setResenhas(dados);
          }
        } catch (erro) {
          if (ativa) {
            setErro(erro.message);
          }
        } finally {
          if (ativa) {
            setCarregando(false);
          }
        }
      }

      carregarResenhas();
      return () => {
        ativa = false;
      };
    }, []),
  );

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

      {carregando && <ActivityIndicator color="#0d6efd" />}
      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
      {!carregando && !erro && (
        <FlatList
          data={resenhas}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={<Text style={styles.listaVazia}>Nenhum rolê cadastrado.</Text>}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.lugar}>{item.lugar}</Text>
              {!!item.endereco && <Text>Endereço: {item.endereco}</Text>}
              <Text>Data e horário: {formatarParaBR(item.dataHora)}</Text>
              <Text>Presentes: {item.presentes}</Text>
            </View>
          )}
        />
      )}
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
    marginBottom: 16,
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 6,
    padding: 12,
    marginBottom: 10,
    gap: 4,
  },
  lugar: {
    color: '#212529',
    fontSize: 17,
    fontWeight: 'bold',
  },
  listaVazia: {
    color: '#495057',
    textAlign: 'center',
  },
  erro: {
    color: '#dc3545',
  },
});
