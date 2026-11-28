import axios from 'axios';
import { Platform } from 'react-native';

const host = Platform.OS === 'android' ? '10.0.2.2' : 'localhost';
const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || `http://${host}:8080/resenhas`,
  timeout: 10000,
});

api.interceptors.response.use(
  (resposta) => resposta,
  (erro) => {
    if (!erro.response) {
      throw new Error('Não foi possível conectar ao servidor.');
    }
    throw new Error(erro.response.data?.erro || 'Não foi possível concluir a operação.');
  },
);

export async function listarResenhas(lugar, campo, direcao) {
  const resposta = await api.get('', { params: { lugar, campo, direcao } });
  return resposta.data;
}

export async function buscarResenha(id) {
  const resposta = await api.get(`/${id}`);
  return resposta.data;
}

export async function cadastrarResenha(dados) {
  const resposta = await api.post('', dados);
  return resposta.data;
}

export async function atualizarResenha(id, dados) {
  const resposta = await api.put(`/${id}`, dados);
  return resposta.data;
}

export async function excluirResenha(id) {
  await api.delete(`/${id}`);
}
