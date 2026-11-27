import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ background: '#fff', padding: '20px 0', borderBottom: '1px solid #eee' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
        <Link to="/" style={{ fontSize: '24px', fontWeight: 'bold', color: '#C92071' }}>
          Digital Store
        </Link>

        <input
          type="text"
          placeholder="Pesquisar produto..."
          style={{ flex: 1, maxWidth: '450px', padding: '10px 15px', borderRadius: '8px', border: '1px solid #ddd', background: '#f5f5f5' }}
        />

        <nav style={{ display: 'flex', gap: '20px', fontWeight: '500' }}>
          <NavLink to="/" style={({ isActive }) => ({ color: isActive ? '#C92071' : '#474747' })}>Home</NavLink>
          <NavLink to="/produtos" style={({ isActive }) => ({ color: isActive ? '#C92071' : '#474747' })}>Produtos</NavLink>
        </nav>
      </div>
    </header>
  );
}