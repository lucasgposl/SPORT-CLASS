import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Usuario = sequelize.define(
  'Usuario',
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

    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },

    senha: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },

    papel: {
      type: DataTypes.ENUM(
        'ORGANIZADOR',
        'REPRESENTANTE'
      ),
      allowNull: false,
      defaultValue: 'REPRESENTANTE',
    },

    ativo: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: 'usuarios',
    timestamps: true,
    underscored: true,
  }
);

export default Usuario;