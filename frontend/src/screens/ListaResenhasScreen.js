import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { excluirResenha, listarResenhas } from '../services/api';
import { formatarParaBR } from '../utils/dataHora';

const campos = [
  { valor: 'dataHora', texto: 'Data' },
  { valor: 'lugar', texto: 'Lugar' },
];

const direcoes = [
  { valor: 'asc', texto: 'Crescente' },
  { valor: 'desc', texto: 'Decrescente' },
];

function OpcoesOrdenacao({ titulo, opcoes, selecionada, onSelecionar }) {
  return (
    <View style={styles.ordenacao}>
      <Text style={styles.rotulo}>{titulo}</Text>
      <View style={styles.opcoes}>
        {opcoes.map(({ valor, texto }) => (
          <TouchableOpacity
            key={valor}
            accessibilityRole="button"
            accessibilityState={{ selected: selecionada === valor }}
            style={[styles.opcao, selecionada === valor && styles.opcaoSelecionada]}
            onPress={() => onSelecionar(valor)}
          >
            <Text style={selecionada === valor && styles.textoOpcaoSelecionada}>{texto}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

export default function ListaResenhasScreen({ navigation, route }) {
  const [resenhas, setResenhas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [erroExclusao, setErroExclusao] = useState('');
  const [excluindo, setExcluindo] = useState(false);
  const [busca, setBusca] = useState('');
  const [consulta, setConsulta] = useState({ lugar: '', campo: 'dataHora', direcao: 'desc' });
  const mensagem = route.params?.mensagem;

  function buscar() {
    setConsulta((anterior) => ({ ...anterior, lugar: busca.trim() }));
  }

  function abrirFormulario(id) {
    if (mensagem) {
      navigation.setParams({ mensagem: undefined });
    }
    navigation.navigate('FormResenha', { id });
  }

  async function excluir(id) {
    setExcluindo(true);
    setErroExclusao('');
    navigation.setParams({ mensagem: undefined });

    try {
      await excluirResenha(id);
      setResenhas((anteriores) => anteriores.filter((resenha) => resenha.id !== id));
      navigation.setParams({ mensagem: 'Rolê excluído com sucesso!' });
      setConsulta((anterior) => ({ ...anterior }));
    } catch (erro) {
      setErroExclusao(erro.message);
    } finally {
      setExcluindo(false);
    }
  }

  function confirmarExclusao(resenha) {
    Alert.alert('Excluir rolê', `Deseja excluir o rolê em "${resenha.lugar}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => excluir(resenha.id) },
    ]);
  }

  useFocusEffect(
    useCallback(() => {
      let ativa = true;
      setCarregando(true);
      setErro('');
      setErroExclusao('');

      async function carregarResenhas() {
        try {
          const dados = await listarResenhas(consulta.lugar, consulta.campo, consulta.direcao);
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
    }, [consulta]),
  );

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <Text style={styles.titulo}>Histórico de rolês</Text>
        <TouchableOpacity
          style={styles.botaoNovo}
          onPress={() => abrirFormulario()}
        >
          <Text style={styles.textoBotaoNovo}>+ Novo rolê</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.pesquisa}>
        <TextInput
          accessibilityLabel="Pesquisar por lugar"
          style={styles.campoBusca}
          placeholder="Pesquisar por lugar"
          value={busca}
          onChangeText={setBusca}
          onSubmitEditing={buscar}
          returnKeyType="search"
        />
        <TouchableOpacity accessibilityRole="button" style={styles.botaoNovo} onPress={buscar}>
          <Text style={styles.textoBotaoNovo}>Buscar</Text>
        </TouchableOpacity>
      </View>
      <OpcoesOrdenacao
        titulo="Ordenar por"
        opcoes={campos}
        selecionada={consulta.campo}
        onSelecionar={(campo) => setConsulta((anterior) => ({ ...anterior, campo }))}
      />
      <OpcoesOrdenacao
        titulo="Ordem"
        opcoes={direcoes}
        selecionada={consulta.direcao}
        onSelecionar={(direcao) => setConsulta((anterior) => ({ ...anterior, direcao }))}
      />

      {mensagem && <Text style={styles.sucesso}>{mensagem}</Text>}
      {carregando && <ActivityIndicator color="#0d6efd" />}
      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
      {erroExclusao !== '' && <Text style={styles.erro}>{erroExclusao}</Text>}
      {!carregando && !erro && (
        <FlatList
          data={resenhas}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={
            <Text style={styles.listaVazia}>
              {consulta.lugar ? 'Nenhum rolê encontrado.' : 'Nenhum rolê cadastrado.'}
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.lugar}>{item.lugar}</Text>
              {!!item.endereco && <Text>Endereço: {item.endereco}</Text>}
              <Text>Data e horário: {formatarParaBR(item.dataHora)}</Text>
              <Text>Presentes: {item.presentes}</Text>
              <View style={styles.acoes}>
                <TouchableOpacity
                  accessibilityRole="button"
                  style={[styles.botaoAcao, styles.botaoEditar]}
                  onPress={() => abrirFormulario(item.id)}
                >
                  <Text style={styles.textoBotaoNovo}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  accessibilityRole="button"
                  style={[styles.botaoAcao, styles.botaoExcluir, excluindo && styles.desabilitado]}
                  onPress={() => confirmarExclusao(item)}
                  disabled={excluindo}
                >
                  <Text style={styles.textoBotaoNovo}>Excluir</Text>
                </TouchableOpacity>
              </View>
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
  pesquisa: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  campoBusca: {
    flex: 1,
    backgroundColor: '#fff',
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#212529',
  },
  ordenacao: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  rotulo: {
    color: '#212529',
    fontWeight: 'bold',
  },
  opcoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  opcao: {
    backgroundColor: '#fff',
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  opcaoSelecionada: {
    backgroundColor: '#0d6efd',
    borderColor: '#0d6efd',
  },
  textoOpcaoSelecionada: {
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
  acoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  botaoAcao: {
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  botaoEditar: {
    backgroundColor: '#0d6efd',
  },
  botaoExcluir: {
    backgroundColor: '#dc3545',
  },
  desabilitado: {
    opacity: 0.6,
  },
  sucesso: {
    color: '#198754',
    marginBottom: 10,
  },
  erro: {
    color: '#dc3545',
    marginBottom: 10,
  },
});
