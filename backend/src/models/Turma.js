import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Turma = sequelize.define(
  'Turma',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    nome: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },

    serie: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },

    turno: {
      type: DataTypes.ENUM(
        'Matutino',
        'Vespertino',
        'Noturno',
        'Integral'
      ),
      allowNull: true,
    },

    ativa: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: 'turmas',
    timestamps: true,
    underscored: true,
  }
);

export default Turma;