import { Partida, Modalidade, Turma } from '../models/index.js';

export const listarPartidas = async (req, res) => {
  try {
    const partidas = await Partida.findAll({
      include: [
        {
          model: Modalidade,
          as: 'modalidade',
          attributes: ['id', 'nome'],
        },
        {
          model: Turma,
          as: 'turmaCasa',
          attributes: ['id', 'nome'],
        },
        {
          model: Turma,
          as: 'turmaVisitante',
          attributes: ['id', 'nome'],
        },
      ],
      order: [['data', 'ASC'], ['horario', 'ASC']],
    });

    return res.status(200).json(partidas);
  } catch (error) {
    console.error('Erro ao listar partidas:', error.message);

    return res.status(500).json({
      mensagem: 'Erro ao listar partidas.',
      erro: error.message,
    });
  }
};

export const cadastrarPartida = async (req, res) => {
  try {
    console.log('Dados recebidos:', req.body);

    const {
      modalidade_id,
      turma_casa_id,
      turma_visitante_id,
      data,
      horario,
      local,
    } = req.body;

    if (
      !modalidade_id ||
      !turma_casa_id ||
      !turma_visitante_id ||
      !data ||
      !horario ||
      !local
    ) {
      return res.status(400).json({
        mensagem: 'Preencha todos os campos obrigatórios.',
      });
    }

    if (Number(turma_casa_id) === Number(turma_visitante_id)) {
      return res.status(400).json({
        mensagem: 'Uma turma não pode jogar contra ela mesma.',
      });
    }

    const modalidade = await Modalidade.findByPk(modalidade_id);
    const turmaCasa = await Turma.findByPk(turma_casa_id);
    const turmaVisitante = await Turma.findByPk(turma_visitante_id);

    if (!modalidade || !turmaCasa || !turmaVisitante) {
      return res.status(404).json({
        mensagem: 'Modalidade ou turma não encontrada.',
      });
    }

    const partida = await Partida.create({
      modalidade_id,
      turma_casa_id,
      turma_visitante_id,
      data,
      horario,
      local,
    });

    return res.status(201).json(partida);

  } catch (error) {
    console.error('Erro ao cadastrar partida:', error.message);

    return res.status(500).json({
      mensagem: 'Erro ao cadastrar partida.',
      erro: error.message,
    });
  }
};

export const registrarResultado = async (req, res) => {
  try {
    const { id } = req.params;
    const { placar_casa, placar_visitante } = req.body;

    if (
      placar_casa === undefined ||
      placar_visitante === undefined ||
      String(placar_casa).trim() === '' ||
      String(placar_visitante).trim() === '' ||
      !Number.isInteger(Number(placar_casa)) ||
      !Number.isInteger(Number(placar_visitante)) ||
      Number(placar_casa) < 0 ||
      Number(placar_visitante) < 0
    ) {
      return res.status(400).json({
        mensagem: 'Informe placares inteiros e não negativos.',
      });
    }

    const partida = await Partida.findByPk(id);

    if (!partida) {
      return res.status(404).json({
        mensagem: 'Partida não encontrada.',
      });
    }

    if (!['AGENDADA', 'REALIZADA'].includes(partida.status)) {
      return res.status(400).json({
        mensagem: 'Esta partida não está disponível para receber ou alterar resultado.',
      });
    }

    const hoje = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
    }).format(new Date());

    if (partida.data > hoje) {
      return res.status(400).json({
        mensagem: 'O resultado só pode ser registrado após a data da partida.',
      });
    }

    await partida.update({
      placar_casa: Number(placar_casa),
      placar_visitante: Number(placar_visitante),
      status: 'REALIZADA',
    });

    return res.status(200).json({
      mensagem: 'Resultado registrado ou atualizado com sucesso.',
      partida,
    });

  } catch (error) {
    console.error('Erro ao registrar resultado:', error.message);

    return res.status(500).json({
      mensagem: 'Erro ao registrar resultado.',
    });
  }
};

export const cancelarPartida = async (req, res) => {
  try {
    const { id } = req.params;

    const partida = await Partida.findByPk(id);

    if (!partida) {
      return res.status(404).json({
        mensagem: 'Partida não encontrada.',
      });
    }

    if (partida.status !== 'AGENDADA') {
      return res.status(400).json({
        mensagem: 'Somente partidas agendadas podem ser canceladas.',
      });
    }

    await partida.update({
      status: 'CANCELADA',
    });

    return res.status(200).json({
      mensagem: 'Partida cancelada com sucesso.',
      partida,
    });

  } catch (error) {
    console.error('Erro ao cancelar partida:', error.message);

    return res.status(500).json({
      mensagem: 'Erro ao cancelar partida.',
    });
  }
};

export const registrarWO = async (req, res) => {
  try {
    const { id } = req.params;
    const { placar_casa, placar_visitante } = req.body;
    console.log('Dados recebidos no W.O.:', req.body);
    console.log('Placar casa:', placar_casa);
    console.log('Placar visitante:', placar_visitante);

    if (
      !Number.isInteger(Number(placar_casa)) ||
      !Number.isInteger(Number(placar_visitante)) ||
      placar_casa === undefined ||
      placar_visitante === undefined ||
      Number(placar_casa) < 0 ||
      Number(placar_visitante) < 0 ||
      Number(placar_casa) === Number(placar_visitante)
    ) {
      return res.status(400).json({
        mensagem: 'Informe um placar válido para o W.O.',
      });
    }

    const partida = await Partida.findByPk(id);

    if (!partida) {
      return res.status(404).json({
        mensagem: 'Partida não encontrada.',
      });
    }

    if (partida.status !== 'AGENDADA') {
      return res.status(400).json({
        mensagem: 'Somente partidas agendadas podem receber W.O.',
      });
    }

    const hoje = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
    }).format(new Date());

    if (partida.data > hoje) {
      return res.status(400).json({
        mensagem: 'O W.O. só pode ser registrado após a data da partida.',
      });
    }

    await partida.update({
      placar_casa: Number(placar_casa),
      placar_visitante: Number(placar_visitante),
      status: 'WO',
    });

    return res.status(200).json({
      mensagem: 'W.O. registrado com sucesso.',
      partida,
    });

  } catch (error) {
    console.error('Erro ao registrar W.O.:', error.message);

    return res.status(500).json({
      mensagem: 'Erro ao registrar W.O.',
    });
  }
};

export const listarClassificacao = async (req, res) => {
  try {
    const { modalidadeId } = req.params;

    const modalidade = await Modalidade.findByPk(modalidadeId);

    if (!modalidade) {
      return res.status(404).json({
        mensagem: 'Modalidade não encontrada.',
      });
    }

    const turmas = await Turma.findAll({
      order: [['nome', 'ASC']],
    });

    const partidas = await Partida.findAll({
      where: {
        modalidade_id: modalidadeId,
        status: ['REALIZADA', 'WO'],
      },
    });

    const classificacao = turmas.map((turma) => ({
      turma_id: turma.id,
      turma: turma.nome,
      jogos: 0,
      vitorias: 0,
      empates: 0,
      derrotas: 0,
      pontos: 0,
      pontosFeitos: 0,
      pontosSofridos: 0,
      saldo: 0,
    }));

    partidas.forEach((partida) => {
      const casa = classificacao.find(
        (item) => item.turma_id === partida.turma_casa_id
      );

      const visitante = classificacao.find(
        (item) => item.turma_id === partida.turma_visitante_id
      );

      if (!casa || !visitante) return;

      const placarCasa = partida.placar_casa;
      const placarVisitante = partida.placar_visitante;

      casa.jogos++;
      visitante.jogos++;

      casa.pontosFeitos += placarCasa;
      casa.pontosSofridos += placarVisitante;

      visitante.pontosFeitos += placarVisitante;
      visitante.pontosSofridos += placarCasa;

      if (placarCasa > placarVisitante) {
        casa.vitorias++;
        casa.pontos += 3;
        visitante.derrotas++;
      } else if (placarVisitante > placarCasa) {
        visitante.vitorias++;
        visitante.pontos += 3;
        casa.derrotas++;
      } else {
        casa.empates++;
        visitante.empates++;
        casa.pontos++;
        visitante.pontos++;
      }
    });

    classificacao.forEach((turma) => {
      turma.saldo = turma.pontosFeitos - turma.pontosSofridos;
    });

    classificacao.sort((a, b) =>
      b.pontos - a.pontos ||
      b.vitorias - a.vitorias ||
      b.saldo - a.saldo ||
      b.pontosFeitos - a.pontosFeitos
    );

    return res.status(200).json(classificacao);

  } catch (error) {
    console.error('Erro ao gerar classificação:', error);

    return res.status(500).json({
      mensagem: 'Erro ao gerar classificação.',
    });
  }
};