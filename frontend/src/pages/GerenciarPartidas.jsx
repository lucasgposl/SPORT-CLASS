import { useEffect, useState } from 'react';
import {
  cadastrarPartida,
  listarModalidades,
  listarTurmas,
} from '../services/partidaService';

function GerenciarPartidas({ onCadastrada }) {
  const [modalidades, setModalidades] = useState([]);
  const [turmas, setTurmas] = useState([]);

  const [formulario, setFormulario] = useState({
    modalidade_id: '',
    turma_casa_id: '',
    turma_visitante_id: '',
    data: '',
    horario: '',
    local: '',
  });

  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const [dadosModalidades, dadosTurmas] = await Promise.all([
          listarModalidades(),
          listarTurmas(),
        ]);

        setModalidades(
          Array.isArray(dadosModalidades)
            ? dadosModalidades
            : dadosModalidades.modalidades || []
        );

        setTurmas(
          Array.isArray(dadosTurmas)
            ? dadosTurmas
            : dadosTurmas.turmas || []
        );
      } catch {
        setErro('Não foi possível carregar modalidades e turmas.');
      }
    };

    carregarDados();
  }, []);

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });

    setErro('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setMensagem('');

    if (formulario.turma_casa_id === formulario.turma_visitante_id) {
      setErro('Selecione duas turmas diferentes.');
      return;
    }

    setCarregando(true);

    try {
      await cadastrarPartida({
        ...formulario,
        modalidade_id: Number(formulario.modalidade_id),
        turma_casa_id: Number(formulario.turma_casa_id),
        turma_visitante_id: Number(formulario.turma_visitante_id),
      });

      setMensagem('Partida cadastrada com sucesso!');

      if (onCadastrada) {
        await onCadastrada();
      }

      setFormulario({
        modalidade_id: '',
        turma_casa_id: '',
        turma_visitante_id: '',
        data: '',
        horario: '',
        local: '',
      });
    } catch (error) {
      setErro(
        error.response?.data?.mensagem ||
        'Não foi possível cadastrar a partida.'
      );
    } finally {
      setCarregando(false);
    }
  };

  return (
    <section className="form-partida">
      <h2>Cadastrar nova partida</h2>
      <p>Informe os dados do confronto para adicionar ao calendário.</p>

      <form onSubmit={handleSubmit}>
        <label>Modalidade</label>
        <select
          name="modalidade_id"
          value={formulario.modalidade_id}
          onChange={handleChange}
          required
        >
          <option value="">Selecione a modalidade</option>
          {modalidades.map((modalidade) => (
            <option key={modalidade.id} value={modalidade.id}>
              {modalidade.nome}
            </option>
          ))}
        </select>

        <label>Turma da casa</label>
        <select
          name="turma_casa_id"
          value={formulario.turma_casa_id}
          onChange={handleChange}
          required
        >
          <option value="">Selecione a turma</option>
          {turmas.map((turma) => (
            <option
              key={turma.id}
              value={turma.id}
              disabled={String(turma.id) === formulario.turma_visitante_id}
            >
              {turma.nome}
            </option>
          ))}
        </select>

        <label>Turma visitante</label>
        <select
          name="turma_visitante_id"
          value={formulario.turma_visitante_id}
          onChange={handleChange}
          required
        >
          <option value="">Selecione a turma</option>
          {turmas.map((turma) => (
            <option
              key={turma.id}
              value={turma.id}
              disabled={String(turma.id) === formulario.turma_casa_id}
            >
              {turma.nome}
            </option>
          ))}
        </select>

        <label>Data</label>
        <input
          type="date"
          name="data"
          value={formulario.data}
          onChange={handleChange}
          required
        />

        <label>Horário</label>
        <input
          type="time"
          name="horario"
          value={formulario.horario}
          onChange={handleChange}
          required
        />

        <label>Local</label>
        <input
          type="text"
          name="local"
          placeholder="Ex.: Quadra da escola"
          value={formulario.local}
          onChange={handleChange}
          required
        />

        {erro && <p className="mensagem-erro">{erro}</p>}
        {mensagem && <p className="mensagem-sucesso">{mensagem}</p>}

        <button type="submit" disabled={carregando}>
          {carregando ? 'Cadastrando...' : 'Cadastrar partida'}
        </button>
      </form>
    </section>
  );
}

export default GerenciarPartidas;