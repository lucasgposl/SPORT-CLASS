import Turma from '../models/Turma.js';

export async function listarTurmas(req, res) {
  try {
    const turmas = await Turma.findAll({
      order: [['nome', 'ASC']],
    });

    return res.status(200).json(turmas);
  } catch (erro) {
    console.error('Erro ao listar turmas:', erro.message);

    return res.status(500).json({
      mensagem: 'Não foi possível consultar as turmas.',
    });
  }
}

export async function cadastrarTurma(req, res) {
  try {
    const { nome } = req.body;

    if (!nome || !nome.trim()) {
      return res.status(400).json({
        mensagem: 'Informe o nome da turma.',
      });
    }

    const existente = await Turma.findOne({
      where: { nome: nome.trim() },
    });

    if (existente) {
      return res.status(409).json({
        mensagem: 'Essa turma já está cadastrada.',
      });
    }

    const turma = await Turma.create({
      nome: nome.trim(),
    });

    return res.status(201).json(turma);
  } catch (erro) {
    console.error('Erro ao cadastrar turma:', erro.message);

    return res.status(500).json({
      mensagem: 'Não foi possível cadastrar a turma.',
    });
  }
}