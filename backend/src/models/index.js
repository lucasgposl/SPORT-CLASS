import sequelize from '../config/database.js';

import Modalidade from './Modalidade.js';
import Turma from './Turma.js';
import Partida from './Partida.js';
import Usuario from './Usuario.js';
import Competicao from './Competicao.js';

// Modalidade e partidas
Modalidade.hasMany(Partida, {
  foreignKey: 'modalidade_id',
  as: 'partidas',
});

Partida.belongsTo(Modalidade, {
  foreignKey: 'modalidade_id',
  as: 'modalidade',
});

// Turmas e partidas
Turma.hasMany(Partida, {
  foreignKey: 'turma_casa_id',
  as: 'partidasCasa',
});

Turma.hasMany(Partida, {
  foreignKey: 'turma_visitante_id',
  as: 'partidasVisitante',
});

Partida.belongsTo(Turma, {
  foreignKey: 'turma_casa_id',
  as: 'turmaCasa',
});

Partida.belongsTo(Turma, {
  foreignKey: 'turma_visitante_id',
  as: 'turmaVisitante',
});

// Competições e partidas
Competicao.hasMany(Partida, {
  foreignKey: 'competicao_id',
  as: 'partidas',
});

Partida.belongsTo(Competicao, {
  foreignKey: 'competicao_id',
  as: 'competicao',
});

export {
  sequelize,
  Modalidade,
  Turma,
  Partida,
  Usuario,
  Competicao,
};