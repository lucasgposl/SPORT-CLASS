import bcrypt from 'bcryptjs';
import { Usuario } from '../models/index.js';
import dotenv from 'dotenv';

dotenv.config();

export const cadastrarUsuario = async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({
        mensagem: 'Preencha nome, email e senha.',
      });
    }

    if (senha.length < 6) {
      return res.status(400).json({
        mensagem: 'A senha deve ter pelo menos 6 caracteres.',
      });
    }

    const usuarioExistente = await Usuario.findOne({
      where: { email },
    });

    if (usuarioExistente) {
      return res.status(409).json({
        mensagem: 'Este email já está cadastrado.',
      });
    }

    const senhaCriptografada = await bcrypt.hash(senha, 10);

    const usuario = await Usuario.create({
        nome,
        email,
        senha: senhaCriptografada,
        papel: 'REPRESENTANTE',
});

    return res.status(201).json({
      mensagem: 'Usuário cadastrado com sucesso.',
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        papel: usuario.papel,
      },
    });
  } catch (error) {
    console.error('Erro ao cadastrar usuário:', error.message);

    return res.status(500).json({
      mensagem: 'Erro ao cadastrar usuário.',
    });
  }
};

import jwt from 'jsonwebtoken';

export const loginUsuario = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        mensagem: 'Informe email e senha.',
      });
    }

    const usuario = await Usuario.findOne({
      where: { email },
    });

    if (!usuario || !usuario.ativo) {
      return res.status(401).json({
        mensagem: 'Email ou senha incorretos.',
      });
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
      return res.status(401).json({
        mensagem: 'Email ou senha incorretos.',
      });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        papel: usuario.papel,
      },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    return res.status(200).json({
      mensagem: 'Login realizado com sucesso.',
      token,
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
        papel: usuario.papel,
      },
    });
  } catch (error) {
    console.error('Erro ao realizar login:', error.message);

    return res.status(500).json({
      mensagem: 'Erro ao realizar login.',
    });
  }
};