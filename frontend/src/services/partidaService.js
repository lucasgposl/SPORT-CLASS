import api from './api';

export const listarPartidas = async () => {
  const response = await api.get('/partidas');
  return response.data;
};

export const atualizarResultado = async (id, placar_casa, placar_visitante) => {
  const response = await api.put(`/partidas/${id}/resultado`, {
    placar_casa: Number(placar_casa),
    placar_visitante: Number(placar_visitante),
  });

  return response.data;
};

export const cadastrarPartida = async (dados) => {
  const response = await api.post('/partidas', dados);
  return response.data;
};

export const listarModalidades = async () => {
  const response = await api.get('/modalidades');
  return response.data;
};

export const listarTurmas = async () => {
  const response = await api.get('/turmas');
  return response.data;
};

export const cadastrarTurma = async (nome) => {
  const response = await api.post('/turmas', { nome });
  return response.data;
};

export const listarClassificacao = async (modalidadeId) => {
  const response = await api.get(
    `/partidas/classificacao/${modalidadeId}`
  );

  return response.data;
};