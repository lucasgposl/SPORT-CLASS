import Modalidade from '../models/Modalidade.js';

export async function listarModalidades(req, res) {
  try {
    const modalidades = await Modalidade.findAll({
      order: [['nome', 'ASC']],
    });

    return res.status(200).json(modalidades);
  } catch (erro) {
    console.error('Erro ao listar modalidades:', erro.message);

    return res.status(500).json({
      mensagem: 'Não foi possível consultar as modalidades.',
    });
  }
}

export async function cadastrarModalidade(req, res) {
  try {
    const { nome, descricao } = req.body;

    const permitidas = [
      'Futsal',
      'Vôlei',
      'Basquete',
      'Handebol',
      'Queimada',
    ];

    if (!nome || !permitidas.includes(nome)) {
      return res.status(400).json({
        mensagem: 'Informe uma modalidade válida.',
        modalidadesPermitidas: permitidas,
      });
    }

    const existente = await Modalidade.findOne({
      where: { nome },
    });

    if (existente) {
      return res.status(409).json({
        mensagem: 'Essa modalidade já está cadastrada.',
      });
    }

    const modalidade = await Modalidade.create({
      nome,
      descricao: descricao || null,
    });

    return res.status(201).json(modalidade);
  } catch (erro) {
    console.error('Erro ao cadastrar modalidade:', erro.message);

    return res.status(500).json({
      mensagem: 'Não foi possível cadastrar a modalidade.',
    });
  }
}

export async function buscarModalidadePorId(req, res) {
  try {
    const { id } = req.params;

    const modalidade = await Modalidade.findByPk(id);

    if (!modalidade) {
      return res.status(404).json({
        mensagem: 'Modalidade não encontrada.',
      });
    }

    return res.status(200).json(modalidade);
  } catch (erro) {
    console.error('Erro ao buscar modalidade:', erro.message);

    return res.status(500).json({
      mensagem: 'Não foi possível consultar a modalidade.',
    });
  }
}

export async function atualizarModalidade(req, res) {
  try {
    const { id } = req.params;
    const { nome, descricao, ativa } = req.body;

    const modalidade = await Modalidade.findByPk(id);

    if (!modalidade) {
      return res.status(404).json({
        mensagem: 'Modalidade não encontrada.',
      });
    }

    const permitidas = [
      'Futsal',
      'Vôlei',
      'Basquete',
      'Handebol',
      'Queimada',
    ];

    if (nome && !permitidas.includes(nome)) {
      return res.status(400).json({
        mensagem: 'Informe uma modalidade válida.',
      });
    }

    if (nome && nome !== modalidade.nome) {
      const existente = await Modalidade.findOne({
        where: { nome },
      });

      if (existente) {
        return res.status(409).json({
          mensagem: 'Essa modalidade já está cadastrada.',
        });
      }
    }

    await modalidade.update({
      nome: nome ?? modalidade.nome,
      descricao: descricao ?? modalidade.descricao,
      ativa: ativa ?? modalidade.ativa,
    });

    return res.status(200).json(modalidade);
  } catch (erro) {
    console.error('Erro ao atualizar modalidade:', erro.message);

    return res.status(500).json({
      mensagem: 'Não foi possível atualizar a modalidade.',
    });
  }
}

export async function excluirModalidade(req, res) {
  try {
    const { id } = req.params;

    const modalidade = await Modalidade.findByPk(id);

    if (!modalidade) {
      return res.status(404).json({
        mensagem: 'Modalidade não encontrada.',
      });
    }

    await modalidade.destroy();

    return res.status(200).json({
      mensagem: 'Modalidade excluída com sucesso.',
    });
  } catch (erro) {
    console.error('Erro ao excluir modalidade:', erro.message);

    return res.status(409).json({
      mensagem: 'Não foi possível excluir a modalidade. Verifique se existem partidas vinculadas.',
    });
  }
}