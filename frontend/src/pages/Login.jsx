import { useState } from 'react';
import { Trophy, Eye, EyeOff } from 'lucide-react';
import { login } from '../services/authService';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [lembrar, setLembrar] = useState(true);
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      await login(email, senha);
      window.location.reload();
    } catch (error) {
      setErro(error.response?.data?.mensagem || 'E-mail ou senha incorretos.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-header">
          <div className="login-brand">
            <div className="login-logo">
              <Trophy size={22} />
            </div>
            <h1>Sport Class</h1>
          </div>

          <h2>Acesse sua Conta</h2>
          <p>Gerencie ligas, turmas e resultados.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="login-field">
            <label htmlFor="email">E-mail Organizador</label>
            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="senha">Sua Senha</label>

            <div className="password-input">
              <input
                id="senha"
                type={mostrarSenha ? 'text' : 'password'}
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
              />

              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                aria-label="Mostrar ou ocultar senha"
              >
                {mostrarSenha ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>

            <div className="login-options">
              <label className="remember-option">
                <input
                  type="checkbox"
                  checked={lembrar}
                  onChange={(e) => setLembrar(e.target.checked)}
                />
                Lembrar-me
              </label>

              <a href="#recuperar-senha">Esqueceu a senha?</a>
            </div>
          </div>

          {erro && <p className="login-error">{erro}</p>}

          <button className="login-button" type="submit" disabled={carregando}>
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="login-footer">
          Ainda não tem acesso? <strong>Solicite à Federação</strong>
        </p>
      </div>
    </main>
  );
}

export default Login;