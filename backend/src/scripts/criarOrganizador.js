import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { sequelize, Usuario } from '../models/index.js';

dotenv.config();

const criarOrganizador = async () => {
  try {
    await sequelize.authenticate();

    const { ORGANIZADOR_NOME, ORGANIZADOR_EMAIL, ORGANIZADOR_SENHA } = process.env;

    if (!ORGANIZADOR_NOME || !ORGANIZADOR_EMAIL || !ORGANIZADOR_SENHA) {
      throw new Error('Configure os dados do organizador no arquivo .env.');
    }

    const existente = await Usuario.findOne({
      where: { email: ORGANIZADOR_EMAIL },
    });

    if (existente) {
      console.log('Este usuário já está cadastrado.');
      return;
    }

    const senhaHash = await bcrypt.hash(ORGANIZADOR_SENHA, 10);

    await Usuario.create({
      nome: ORGANIZADOR_NOME,
      email: ORGANIZADOR_EMAIL,
      senha: senhaHash,
      papel: 'ORGANIZADOR',
      ativo: true,
    });

    console.log('Organizador cadastrado com sucesso!');
  } catch (error) {
    console.error('Erro:', error.message);
  } finally {
    await sequelize.close();
  }
};

criarOrganizador();