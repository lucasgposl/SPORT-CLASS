import { Partida, Turma } from '../models/index.js';

export const listarClassificacao = async (req, res) => {
  try {
    const { modalidade_id } = req.params;

    const partidas = await Partida.findAll({
      where: {
  modalidade_id,
  status: ['REALIZADA', 'WO'],
},
      order: [['data', 'ASC']],
    });

    const classificacao = {};

    for (const partida of partidas) {
      const casaId = partida.turma_casa_id;
      const visitanteId = partida.turma_visitante_id;

      if (!classificacao[casaId]) {
        const turma = await Turma.findByPk(casaId);

        classificacao[casaId] = {
          turma_id: casaId,
          turma: turma.nome,
          pontos: 0,
          vitorias: 0,
          empates: 0,
          derrotas: 0,
          pontos_feitos: 0,
          pontos_sofridos: 0,
          saldo: 0,
          jogos: 0,
        };
      }

      if (!classificacao[visitanteId]) {
        const turma = await Turma.findByPk(visitanteId);

        classificacao[visitanteId] = {
          turma_id: visitanteId,
          turma: turma.nome,
          pontos: 0,
          vitorias: 0,
          empates: 0,
          derrotas: 0,
          pontos_feitos: 0,
          pontos_sofridos: 0,
          saldo: 0,
          jogos: 0,
        };
      }

      const casa = classificacao[casaId];
      const visitante = classificacao[visitanteId];

      const placarCasa = partida.placar_casa;
      const placarVisitante = partida.placar_visitante;

      casa.jogos++;
      visitante.jogos++;

      casa.pontos_feitos += placarCasa;
      casa.pontos_sofridos += placarVisitante;

      visitante.pontos_feitos += placarVisitante;
      visitante.pontos_sofridos += placarCasa;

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
    }

    const resultado = Object.values(classificacao).map((turma) => ({
      ...turma,
      saldo: turma.pontos_feitos - turma.pontos_sofridos,
    }));

    resultado.sort((a, b) =>
      b.pontos - a.pontos ||
      b.saldo - a.saldo ||
      b.pontos_feitos - a.pontos_feitos
    );

    return res.status(200).json(resultado);

  } catch (error) {
    console.error('Erro ao calcular classificação:', error.message);

    return res.status(500).json({
      mensagem: 'Não foi possível calcular a classificação.',
    });
  }
};