import { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import {
  listarClassificacao,
  listarModalidades,
} from '../services/partidaService';

function Classificacao() {
  const [modalidades, setModalidades] = useState([]);
  const [modalidadeId, setModalidadeId] = useState('');
  const [classificacao, setClassificacao] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const carregarModalidades = async () => {
      try {
        const dados = await listarModalidades();
        const lista = Array.isArray(dados) ? dados : dados.modalidades || [];

        setModalidades(lista);

        if (lista.length > 0) {
          setModalidadeId(String(lista[0].id));
        }
      } catch {
        setErro('Não foi possível carregar as modalidades.');
      }
    };

    carregarModalidades();
  }, []);

  useEffect(() => {
    if (!modalidadeId) return;

    const carregarClassificacao = async () => {
      setCarregando(true);
      setErro('');

      try {
        const dados = await listarClassificacao(modalidadeId);
        setClassificacao(Array.isArray(dados) ? dados : []);
      } catch {
        setErro('Não foi possível carregar a classificação.');
      } finally {
        setCarregando(false);
      }
    };

    carregarClassificacao();
  }, [modalidadeId]);

  return (
    <main className="main-content">
      <section className="page-intro">
        <div>
          <span className="eyebrow">CAMPEONATO INTERCLASSES</span>
          <h1>CLASSIFICAÇÃO</h1>
          <p>Acompanhe o desempenho das turmas em cada modalidade.</p>
        </div>
      </section>

      <section className="agenda-section">
        <div className="section-heading">
          <h2>
            <Trophy size={20} /> Tabela de classificação
          </h2>

          <select
            value={modalidadeId}
            onChange={(e) => setModalidadeId(e.target.value)}
          >
            {modalidades.map((modalidade) => (
              <option key={modalidade.id} value={modalidade.id}>
                {modalidade.nome}
              </option>
            ))}
          </select>
        </div>

        {carregando && <p>Carregando classificação...</p>}
        {erro && <p className="error-message">{erro}</p>}

        {!carregando && !erro && classificacao.length === 0 && (
          <p>Nenhuma turma encontrada para esta modalidade.</p>
        )}

        {!carregando && classificacao.length > 0 && (
          <div className="table-container">
            <table className="classification-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Turma</th>
                  <th>PTS</th>
                  <th>J</th>
                  <th>V</th>
                  <th>E</th>
                  <th>D</th>
                  <th>PF</th>
                  <th>PS</th>
                  <th>Saldo</th>
                </tr>
              </thead>

              <tbody>
                {classificacao.map((turma, index) => (
                  <tr key={turma.turma_id}>
                    <td>{index + 1}º</td>
                    <td>{turma.turma}</td>
                    <td className="classification-points">
                      {turma.pontos}
                    </td>
                    <td>{turma.jogos}</td>
                    <td>{turma.vitorias}</td>
                    <td>{turma.empates}</td>
                    <td>{turma.derrotas}</td>
                    <td>{turma.pontosFeitos}</td>
                    <td>{turma.pontosSofridos}</td>
                    <td>{turma.saldo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default Classificacao;