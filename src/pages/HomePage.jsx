import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function HomePage() {
  return (
    <div className="container">
      <section style={{ background: '#F5F5F5', padding: '50px 40px', borderRadius: '12px', margin: '30px 0' }}>
        <span style={{ color: '#F6AA1C', fontWeight: 'bold', fontSize: '14px' }}>Melhores ofertas personalizadas</span>
        <h1 style={{ fontSize: '42px', margin: '10px 0 20px', maxWidth: '500px' }}>Queima de estoque Nike 🔥</h1>
        <p style={{ color: '#474747', maxWidth: '450px', marginBottom: '25px' }}>
          Consequat culpa exercitation mollit nisi excepteur do do tempor laboris eiusmod irure consectetur.
        </p>
      </section>

      <section>
        <h2 style={{ marginBottom: '20px' }}>Produtos em alta</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {products.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
}