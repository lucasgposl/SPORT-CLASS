import api from './api';

export const login = async (email, senha) => {
  const response = await api.post('/usuarios/login', {
    email,
    senha,
  });

  localStorage.setItem('token', response.data.token);
  localStorage.setItem('usuario', JSON.stringify(response.data.usuario));

  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
};

export const getUsuario = () => {
  const usuario = localStorage.getItem('usuario');

  return usuario ? JSON.parse(usuario) : null;
};
