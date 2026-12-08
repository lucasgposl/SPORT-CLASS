import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Competicao = sequelize.define(
  'Competicao',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    data: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM(
        'PLANEJADA',
        'EM_ANDAMENTO',
        'ENCERRADA'
      ),
      allowNull: false,
      defaultValue: 'PLANEJADA',
    },
  },
  {
    tableName: 'competicoes',
    timestamps: true,
    underscored: true,
  }
);

export default Competicao;