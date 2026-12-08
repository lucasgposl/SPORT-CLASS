import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import modalidadeRoutes from './routes/modalidadeRoutes.js';
import turmaRoutes from './routes/turmaRoutes.js';
import partidaRoutes from './routes/partidaRoutes.js';
import classificacaoRoutes from './routes/classificacaoRoutes.js';
import usuarioRoutes from './routes/usuarioRoutes.js';

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
}));

app.use(express.json());
app.use('/api/modalidades', modalidadeRoutes);
app.use('/api/turmas', turmaRoutes);
app.use('/api/partidas', partidaRoutes);
app.use('/api/classificacao', classificacaoRoutes);
app.use('/api/usuarios', usuarioRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    servico: 'Sport Class API',
  });
});

export default app;