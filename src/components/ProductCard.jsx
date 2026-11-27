import { Link } from 'react-router-dom';

export default function ProductCard({ id, name, category, price, priceDiscount, image }) {
  return (
    <Link to={`/produto/${id}`} style={{ background: '#fff', borderRadius: '8px', padding: '16px', display: 'block', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <img src={image} alt={name} style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '12px' }} />
      <span style={{ fontSize: '12px', color: '#8f8f8f', fontWeight: 'bold' }}>{category}</span>
      <h3 style={{ fontSize: '18px', margin: '6px 0', color: '#474747' }}>{name}</h3>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        {priceDiscount ? (
          <>
            <del style={{ color: '#8f8f8f' }}>R$ {price}</del>
            <strong style={{ fontSize: '18px', color: '#1f1f1f' }}>R$ {priceDiscount}</strong>
          </>
        ) : (
          <strong style={{ fontSize: '18px', color: '#1f1f1f' }}>R$ {price}</strong>
        )}
      </div>
    </Link>
  );
}