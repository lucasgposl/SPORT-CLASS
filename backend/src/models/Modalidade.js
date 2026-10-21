import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Modalidade = sequelize.define(
  'Modalidade',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    nome: {
      type: DataTypes.ENUM(
        'Futsal',
        'Vôlei',
        'Basquete',
        'Handebol',
        'Queimada'
      ),
      allowNull: false,
      unique: true,
    },

    descricao: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    ativa: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: 'modalidades',
    timestamps: true,
    underscored: true,
  }
);

export default Modalidade;