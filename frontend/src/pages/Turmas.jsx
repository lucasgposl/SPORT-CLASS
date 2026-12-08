import { useEffect, useState } from 'react';
import { Users, Plus } from 'lucide-react';
import { listarTurmas, cadastrarTurma } from '../services/partidaService';

function Turmas() {
  const [turmas, setTurmas] = useState([]);
  const [nome, setNome] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(true);

  const buscarTurmas = async () => {
    try {
      const dados = await listarTurmas();
      setTurmas(Array.isArray(dados) ? dados : dados.turmas || []);
    } catch {
      setErro('Não foi possível carregar as turmas.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    buscarTurmas();
  }, []);

  const salvarTurma = async (e) => {
    e.preventDefault();
    setErro('');
    setMensagem('');

    try {
      await cadastrarTurma(nome);
      setNome('');
      setMensagem('Turma cadastrada com sucesso!');
      setMostrarFormulario(false);
      await buscarTurmas();
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'Erro ao cadastrar turma.');
    }
  };

  return (
    <main className="main-content">
      <section className="page-intro">
        <div>
          <span className="eyebrow">ÁREA ADMINISTRATIVA</span>
          <h1>GERENCIAMENTO DE TURMAS</h1>
          <p>Cadastre e consulte as turmas participantes do campeonato.</p>
        </div>

        <button
          className="new-match-button"
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
        >
          <Plus size={18} />
          {mostrarFormulario ? 'Fechar' : 'Nova Turma'}
        </button>
      </section>

      {mostrarFormulario && (
        <section className="form-container">
          <h2>Cadastrar turma</h2>

          <form onSubmit={salvarTurma}>
            <label htmlFor="nome-turma">Nome da turma</label>

            <input
              id="nome-turma"
              type="text"
              maxLength="50"
              placeholder="Ex.: 2º Ano A"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
            />

            <button className="new-match-button" type="submit">
              Cadastrar turma
            </button>
          </form>
        </section>
      )}

      {mensagem && <p className="sucesso-placar">{mensagem}</p>}
      {erro && <p className="error-message">{erro}</p>}

      <section className="agenda-section">
        <div className="section-heading">
          <h2>Turmas cadastradas</h2>
          <span>{turmas.length} turmas</span>
        </div>

        <div className="turmas-grid">
          {carregando && <p>Carregando turmas...</p>}

          {!carregando && turmas.length === 0 && (
            <p>Nenhuma turma cadastrada.</p>
          )}

          {turmas.map((turma) => (
            <article className="turma-card" key={turma.id}>
              <div className="turma-icon">
                <Users size={24} />
              </div>
              <div>
                <h3>{turma.nome}</h3>
                <span>Turma participante</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Turmas;