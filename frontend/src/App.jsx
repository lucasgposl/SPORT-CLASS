import { useState, useEffect } from 'react';
import { Trophy, Plus } from 'lucide-react';
import PartidaCard from './components/PartidaCard';
import GerenciarPartidas from './pages/GerenciarPartidas';
import Login from './pages/Login';
import Turmas from './pages/Turmas.jsx';
import Classificacao from './pages/Classificacao.jsx';
import { getUsuario } from './services/authService';
import { listarPartidas } from './services/partidaService';
import './App.css';

function App() {
  const [usuario] = useState(getUsuario());
  const [partidas, setPartidas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [tela, setTela] = useState('partidas');

  const buscarPartidas = async () => {
    try {
      const dados = await listarPartidas();
      setPartidas(Array.isArray(dados) ? dados : dados.partidas || []);
      setErro('');
    } catch {
      setErro('Não foi possível carregar as partidas.');
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    if (usuario) buscarPartidas();
  }, [usuario]);

  if (!usuario) return <Login />;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <Trophy size={22} />
          </div>
          <div>
            <h2>SPORT CLASS</h2>
            <span>INTERCLASSES PORTAL</span>
          </div>
        </div>

        <nav className="top-navigation">
          <button
            className={tela === 'partidas' ? 'active' : ''}
            onClick={() => setTela('partidas')}
          >
            Partidas
          </button>

          <button
            className={tela === 'turmas' ? 'active' : ''}
            onClick={() => setTela('turmas')}
          >
            Turmas
          </button>

          <button
            className={tela === 'classificacao' ? 'active' : ''}
            onClick={() => setTela('classificacao')}
          >
            Classificação
          </button>

          <span>Regulamento</span>
        </nav>

        <div className="admin-badge">Painel do Organizador</div>
      </header>

      {tela === 'turmas' ? (
        <Turmas />
      ) : tela === 'classificacao' ? (
        <Classificacao />
      ) : (
        <main className="main-content">
          <section className="page-intro">
            <div>
              <span className="eyebrow">ÁREA ADMINISTRATIVA</span>
              <h1>GERENCIAMENTO DE PARTIDA</h1>
              <p>
                Acompanhe a agenda, altere o andamento dos jogos e mantenha
                horários e locais atualizados.
              </p>
            </div>

            <button
              className="new-match-button"
              onClick={() => setMostrarFormulario(!mostrarFormulario)}
            >
              <Plus size={18} />
              {mostrarFormulario ? 'Fechar formulário' : 'Nova Partida'}
            </button>
          </section>

          {mostrarFormulario && (
            <section className="form-container">
              <GerenciarPartidas onCadastrada={buscarPartidas} />
            </section>
          )}

          <section className="agenda-section">
            <div className="section-heading">
              <h2>Agenda de Partidas</h2>
              <span>Partidas cadastradas</span>
            </div>

            <div className="matches-container">
              {carregando && <p>Carregando partidas...</p>}

              {erro && <p className="error-message">{erro}</p>}

              {!carregando && !erro && partidas.length === 0 && (
                <p>Nenhuma partida cadastrada.</p>
              )}

              {!carregando &&
                !erro &&
                partidas.map((partida) => (
                  <PartidaCard
                    key={partida.id}
                    partida={partida}
                    onAtualizado={buscarPartidas}
                  />
                ))}
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;