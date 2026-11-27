import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ background: '#fff', padding: '24px 0 16px', borderBottom: '1px solid #eee' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px', marginBottom: '24px', flexWrap: 'wrap' }}>
          {/* Logo fiel ao Figma */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '26px', fontWeight: '800', color: '#C92071' }}>
            <span style={{ background: '#C92071', color: '#fff', borderRadius: '6px', padding: '2px 8px', fontSize: '18px' }}>▶</span>
            Digital Store
          </Link>

          {/* Barra de pesquisa */}
          <div style={{ flex: 1, maxWidth: '500px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Pesquisar produto..."
              style={{ width: '100%', padding: '12px 40px 12px 16px', borderRadius: '8px', border: 'none', background: '#F5F5F5', fontSize: '14px' }}
            />
            <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#8f8f8f' }}>🔍</span>
          </div>

          {/* Ações */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <a href="#cadastro" style={{ fontSize: '14px', color: '#474747', textDecoration: 'underline' }}>Cadastre-se</a>
            <button style={{ background: '#C92071', color: '#fff', border: 'none', padding: '10px 26px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
              Entrar
            </button>
            <div style={{ position: 'relative', fontSize: '20px', cursor: 'pointer' }}>
              🛒
              <span style={{ position: 'absolute', top: '-6px', right: '-8px', background: '#C92071', color: '#fff', fontSize: '11px', fontWeight: 'bold', borderRadius: '50%', padding: '1px 5px' }}>2</span>
            </div>
          </div>
        </div>

        {/* Menu de Navegação com sublinhado rosa ativo */}
        <nav style={{ display: 'flex', gap: '28px', fontWeight: '600', fontSize: '15px' }}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              color: isActive ? '#C92071' : '#474747',
              borderBottom: isActive ? '2px solid #C92071' : '2px solid transparent',
              paddingBottom: '6px'
            })}
          >
            Home
          </NavLink>
          <NavLink
            to="/produtos"
            style={({ isActive }) => ({
              color: isActive ? '#C92071' : '#474747',
              borderBottom: isActive ? '2px solid #C92071' : '2px solid transparent',
              paddingBottom: '6px'
            })}
          >
            Produtos
          </NavLink>
          <span style={{ color: '#474747', cursor: 'pointer' }}>Categorias</span>
          <span style={{ color: '#474747', cursor: 'pointer' }}>Meus Pedidos</span>
        </nav>
      </div>
    </header>
  );
}