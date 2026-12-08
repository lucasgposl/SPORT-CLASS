import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Turma = sequelize.define('Turma', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
}, {
  tableName: 'turmas',
  timestamps: false,
});

export default Turma;