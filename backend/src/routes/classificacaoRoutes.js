import { Router } from 'express';

import {
  listarClassificacao,
} from '../controllers/classificacaoController.js';

const router = Router();

router.get('/:modalidade_id', listarClassificacao);

export default router;