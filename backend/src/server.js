import dotenv from 'dotenv';
import app from './app.js';
import sequelize from './config/database.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    await sequelize.authenticate();

    console.log('Conexão com PostgreSQL estabelecida.');

    app.listen(PORT, () => {
      console.log(`Sport Class API executando na porta ${PORT}.`);
    });
  } catch (erro) {
    console.error('Erro ao conectar ao PostgreSQL:', erro.message);
    process.exit(1);
  }
}

iniciarServidor();