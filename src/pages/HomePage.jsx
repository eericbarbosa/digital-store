import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function HomePage() {
  const collections = [
    { title: 'Novo drop Supreme', discount: '30% OFF', bg: '#D8E3F2', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=300&q=80' },
    { title: 'Coleção Adidas', discount: '30% OFF', bg: '#D8E3F2', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300&q=80' },
    { title: 'Novo Beats Bass', discount: '30% OFF', bg: '#D8E3F2', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80' },
  ];

  return (
    <div>
      {/* Hero Banner fiel ao Figma */}
      <section style={{ background: '#F5F5F5', padding: '50px 0', marginBottom: '40px' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '30px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <span style={{ color: '#F6AA1C', fontWeight: 'bold', fontSize: '15px' }}>Melhores ofertas personalizadas</span>
            <h1 style={{ fontSize: '48px', lineHeight: '1.1', margin: '12px 0 20px', color: '#1F1F1F' }}>
              Queima de estoque Nike 🔥
            </h1>
            <p style={{ color: '#474747', lineHeight: '1.6', marginBottom: '28px', maxWidth: '460px' }}>
              Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure consectetur.
            </p>
            <Link
              to="/produtos"
              style={{ display: 'inline-block', background: '#C92071', color: '#fff', padding: '14px 40px', borderRadius: '8px', fontWeight: 'bold', fontSize: '15px' }}
            >
              Ver Ofertas
            </Link>
          </div>

          <div style={{ flex: 1, minWidth: '300px', textAlign: 'center' }}>
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80"
              alt="Nike Air"
              style={{ width: '100%', maxWidth: '460px', borderRadius: '16px', boxShadow: '0 15px 30px rgba(0,0,0,0.1)' }}
            />
          </div>
        </div>
      </section>

      {/* Coleções em Destaque */}
      <section className="container" style={{ marginBottom: '50px' }}>
        <h2 style={{ fontSize: '22px', color: '#474747', marginBottom: '20px' }}>Coleções em destaque</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {collections.map((col, index) => (
            <div key={index} style={{ background: col.bg, borderRadius: '8px', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflow: 'hidden' }}>
              <div>
                <span style={{ background: '#E7FF86', color: '#474747', fontWeight: '800', fontSize: '12px', padding: '4px 12px', borderRadius: '20px' }}>
                  {col.discount}
                </span>
                <h3 style={{ fontSize: '24px', margin: '12px 0 16px', maxWidth: '150px', color: '#1F1F1F' }}>{col.title}</h3>
                <Link
                  to="/produtos"
                  style={{ display: 'inline-block', background: '#F5F5F5', color: '#C92071', padding: '10px 24px', borderRadius: '6px', fontWeight: 'bold', fontSize: '14px' }}
                >
                  Comprar
                </Link>
              </div>
              <img src={col.img} alt={col.title} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '12px' }} />
            </div>
          ))}
        </div>
      </section>

      {/* Produtos em Alta */}
      <section className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '22px', color: '#474747' }}>Produtos em alta</h2>
          <Link to="/produtos" style={{ color: '#C92071', fontWeight: '600', fontSize: '15px' }}>Ver todos →</Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
          {products.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
}