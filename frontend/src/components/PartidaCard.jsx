import { useState } from 'react';
import { atualizarResultado } from '../services/partidaService';
import './PartidaCard.css';

function PartidaCard({ partida, onAtualizado }) {
  const [aberto, setAberto] = useState(false);
  const [casa, setCasa] = useState('');
  const [visitante, setVisitante] = useState('');
  const [erro, setErro] = useState('');

  const modalidade =
    partida.Modalidade?.nome || partida.modalidade?.nome || 'Modalidade';

  const nomeCasa =
    partida.turmaCasa?.nome || partida.TurmaCasa?.nome || 'Time da casa';

  const nomeVisitante =
    partida.turmaVisitante?.nome || partida.TurmaVisitante?.nome || 'Time visitante';

  async function salvarResultado(e) {
    e.preventDefault();
    setErro('');

    if (
      casa === '' || visitante === '' ||
      !Number.isInteger(Number(casa)) ||
      !Number.isInteger(Number(visitante)) ||
      Number(casa) < 0 || Number(visitante) < 0
    ) {
      setErro('Informe dois placares válidos.');
      return;
    }

    try {
      await atualizarResultado(partida.id, casa, visitante);
      setAberto(false);
      setCasa('');
      setVisitante('');

      if (onAtualizado) await onAtualizado();
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Erro ao salvar resultado.');
    }
  }

  return (
    <div className="partida-linha">
      <span>{modalidade}</span>

      <strong>
        {nomeCasa} <span>VS</span> {nomeVisitante}
      </strong>

      <span className="status-partida">
        {partida.status || 'Agendada'}
      </span>

      <span>
        {partida.horario || '--:--'}
        <small>{partida.local || 'Local não informado'}</small>
      </span>

      <button
        className="botao-placar"
        onClick={() => setAberto(!aberto)}
      >
        {aberto ? 'Cancelar' : 'Registrar placar'}
      </button>

      {aberto && (
        <form className="form-placar" onSubmit={salvarResultado}>
          <h3>Registrar resultado</h3>

          <label>{nomeCasa}</label>
          <input
            type="number"
            min="0"
            value={casa}
            onChange={(e) => setCasa(e.target.value)}
            required
          />

          <label>{nomeVisitante}</label>
          <input
            type="number"
            min="0"
            value={visitante}
            onChange={(e) => setVisitante(e.target.value)}
            required
          />

          {erro && <p className="erro-placar">{erro}</p>}

          <button type="submit">Salvar resultado</button>
        </form>
      )}
    </div>
  );
}

export default PartidaCard;