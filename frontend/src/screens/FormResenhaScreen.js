import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { atualizarResenha, buscarResenha, cadastrarResenha } from '../services/api';
import { converterParaISO, formatarParaBR } from '../utils/dataHora';

export default function FormResenhaScreen({ navigation, route }) {
  const id = route.params?.id;
  const [lugar, setLugar] = useState('');
  const [endereco, setEndereco] = useState('');
  const [dataHora, setDataHora] = useState('');
  const [presentes, setPresentes] = useState('');
  const [pronto, setPronto] = useState(!id);
  const [carregando, setCarregando] = useState(!!id);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }

    let ativo = true;

    async function carregarResenha() {
      try {
        const resenha = await buscarResenha(id);
        if (ativo) {
          setLugar(resenha.lugar);
          setEndereco(resenha.endereco ?? '');
          setDataHora(formatarParaBR(resenha.dataHora));
          setPresentes(resenha.presentes);
          setPronto(true);
        }
      } catch (erro) {
        if (ativo) {
          setErro(erro.message);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarResenha();
    return () => {
      ativo = false;
    };
  }, [id]);

  async function salvar() {
    setErro('');
    setSalvando(true);

    try {
      if (!lugar.trim() || !dataHora.trim() || !presentes.trim()) {
        throw new Error('Preencha os campos obrigatórios.');
      }

      const dados = {
        lugar: lugar.trim(),
        endereco: endereco.trim(),
        dataHora: converterParaISO(dataHora),
        presentes: presentes.trim(),
      };

      if (id) {
        await atualizarResenha(id, dados);
      } else {
        await cadastrarResenha(dados);
      }

      if (navigation.isFocused()) {
        navigation.popTo('ListaResenhas', {
          mensagem: id ? 'Rolê atualizado com sucesso!' : 'Rolê cadastrado com sucesso!',
        });
      }
    } catch (erro) {
      setErro(erro.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      {carregando && <ActivityIndicator color="#0d6efd" />}
      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
      {pronto && (
        <>
          <Text style={styles.rotulo}>Lugar *</Text>
          <TextInput
            accessibilityLabel="Lugar"
            style={styles.campo}
            value={lugar}
            onChangeText={setLugar}
            editable={!salvando}
            maxLength={100}
          />

          <Text style={styles.rotulo}>Endereço (opcional)</Text>
          <TextInput
            accessibilityLabel="Endereço"
            style={styles.campo}
            value={endereco}
            onChangeText={setEndereco}
            editable={!salvando}
            maxLength={255}
          />

          <Text style={styles.rotulo}>Data e horário *</Text>
          <TextInput
            accessibilityLabel="Data e horário"
            style={styles.campo}
            placeholder="Ex: 25/11/2026 20:00"
            value={dataHora}
            onChangeText={setDataHora}
            editable={!salvando}
          />

          <Text style={styles.rotulo}>Presentes *</Text>
          <TextInput
            accessibilityLabel="Presentes"
            style={styles.campo}
            placeholder="Ex: Ana, João, Pedro"
            value={presentes}
            onChangeText={setPresentes}
            editable={!salvando}
            maxLength={255}
          />

          <TouchableOpacity
            accessibilityRole="button"
            style={[styles.botao, styles.botaoSalvar, salvando && styles.botaoDesabilitado]}
            onPress={salvar}
            disabled={salvando}
          >
            <Text style={styles.textoBotao}>{salvando ? 'Salvando...' : 'Salvar'}</Text>
          </TouchableOpacity>
        </>
      )}
      <TouchableOpacity
        accessibilityRole="button"
        style={[styles.botao, styles.botaoVoltar, salvando && styles.botaoDesabilitado]}
        onPress={() => navigation.goBack()}
        disabled={salvando}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  conteudo: {
    padding: 16,
  },
  rotulo: {
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  campo: {
    backgroundColor: '#fff',
    borderColor: '#ced4da',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    color: '#212529',
    marginBottom: 12,
  },
  erro: {
    color: '#dc3545',
    marginBottom: 12,
  },
  botao: {
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  botaoSalvar: {
    backgroundColor: '#0d6efd',
  },
  botaoVoltar: {
    backgroundColor: '#6c757d',
  },
  botaoDesabilitado: {
    opacity: 0.6,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
