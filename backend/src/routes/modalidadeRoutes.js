import { Router } from 'express';

import {
  listarModalidades,
  cadastrarModalidade,
  buscarModalidadePorId,
  atualizarModalidade,
  excluirModalidade,
} from '../controllers/modalidadeController.js';

import {
  autenticarToken,
  verificarOrganizador,
} from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', listarModalidades);
router.get('/:id', buscarModalidadePorId);

router.post('/', autenticarToken, verificarOrganizador, cadastrarModalidade);
router.put('/:id', autenticarToken, verificarOrganizador, atualizarModalidade);
router.delete('/:id', autenticarToken, verificarOrganizador, excluirModalidade);

export default router;