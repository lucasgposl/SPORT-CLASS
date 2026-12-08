import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Partida = sequelize.define(
  'Partida',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    competicao_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'competicoes',
        key: 'id',
      },
    },

    modalidade_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    turma_casa_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    turma_visitante_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    data: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    horario: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    local: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM('AGENDADA', 'REALIZADA', 'CANCELADA', 'WO'),
      allowNull: false,
      defaultValue: 'AGENDADA',
    },

    placar_casa: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 0 },
    },

    placar_visitante: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 0 },
    },
  },
  {
    tableName: 'partidas',
    timestamps: true,
    underscored: true,
  }
);

export default Partida;