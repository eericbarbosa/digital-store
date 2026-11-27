export default function Footer() {
  return (
    <footer style={{ background: '#1F1F1F', color: '#fff', padding: '40px 0', marginTop: '60px' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '30px' }}>
        <div style={{ maxWidth: '300px' }}>
          <h2 style={{ marginBottom: '15px' }}>Digital Store</h2>
          <p style={{ color: '#ccc', fontSize: '14px', lineHeight: '1.6' }}>
            Loja virtual desenvolvida como projeto de Front-end em React.
          </p>
        </div>
        <div>
          <h4 style={{ marginBottom: '10px' }}>Informação</h4>
          <ul style={{ listStyle: 'none', color: '#ccc', fontSize: '14px', lineHeight: '2' }}>
            <li>Sobre Drip Store</li>
            <li>Segurança</li>
            <li>Wishlist</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginBottom: '10px' }}>Contato</h4>
          <p style={{ color: '#ccc', fontSize: '14px' }}>Av. Santos Dumont, 1510 - Fortaleza, CE</p>
          <p style={{ color: '#ccc', fontSize: '14px', marginTop: '8px' }}>(85) 3051-3411</p>
        </div>
      </div>
    </footer>
  );
}