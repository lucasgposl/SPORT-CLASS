import { Router } from 'express';

import {
  listarPartidas,
  cadastrarPartida,
  registrarResultado,
  cancelarPartida,
  registrarWO,
  listarClassificacao,
} from '../controllers/partidaController.js';

import {
  autenticarToken,
  verificarOrganizador,
} from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', listarPartidas);

router.post('/', autenticarToken, verificarOrganizador, cadastrarPartida);

router.put('/:id/resultado', autenticarToken, verificarOrganizador, registrarResultado);

router.put('/:id/cancelar', autenticarToken, verificarOrganizador, cancelarPartida);

router.put('/:id/wo', autenticarToken, verificarOrganizador, registrarWO);

router.get('/classificacao/:modalidadeId', listarClassificacao);

export default router;