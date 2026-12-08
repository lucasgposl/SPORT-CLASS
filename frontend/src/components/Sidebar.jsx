import {
Users,
Trophy,
CalendarDays,
Settings,
LogOut,
ShieldCheck,
} from 'lucide-react';

import './Sidebar.css';

function Sidebar({ onNavegar, telaAtual }) {
return (
<aside className="sidebar">
<div className="sidebar-logo">
<Trophy size={30} />
<h2>Sport Class</h2>
</div>

  <div className="sidebar-profile">
    <div className="profile-icon">
      <ShieldCheck size={22} />
    </div>

    <div>
      <strong>Organizador</strong>
      <span>Painel administrativo</span>
    </div>
  </div>

  <nav className="sidebar-nav">
    <span className="nav-title">MENU PRINCIPAL</span>

    <button
      type="button"
      className={`nav-item ${telaAtual === 'gerenciar' ? 'active' : ''}`}
      onClick={() => onNavegar('gerenciar')}
    >
      <CalendarDays size={20} />
      <span>Gerenciar partidas</span>
    </button>

    <button
      type="button"
      className={`nav-item ${telaAtual === 'resultados' ? 'active' : ''}`}
      onClick={() => onNavegar('resultados')}
    >
      <Trophy size={20} />
      <span>Resultados</span>
    </button>

    <span className="nav-title">SISTEMA</span>

    <button type="button" className="nav-item" disabled>
      <Users size={20} />
      <span>Turmas</span>
    </button>

    <button type="button" className="nav-item" disabled>
      <Settings size={20} />
      <span>Configurações</span>
    </button>
  </nav>

  <button type="button" className="sidebar-logout">
    <LogOut size={20} />
    <span>Sair</span>
  </button>
</aside>

);
}

export default Sidebar;