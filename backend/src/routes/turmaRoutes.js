import { Router } from 'express';

import {
  listarTurmas,
  cadastrarTurma,
} from '../controllers/turmaController.js';

import {
  autenticarToken,
  verificarOrganizador,
} from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', listarTurmas);

router.post(
  '/',
  autenticarToken,
  verificarOrganizador,
  cadastrarTurma
);

export default router;