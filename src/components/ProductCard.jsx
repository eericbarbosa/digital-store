import { Link } from 'react-router-dom';

export default function ProductCard({ id, name, category, price, priceDiscount, discountTag, image }) {
  return (
    <Link to={`/produto/${id}`} style={{ display: 'block', transition: 'transform 0.2s' }}>
      <div style={{ background: '#fff', borderRadius: '8px', padding: '16px', position: 'relative', boxShadow: '0 4px 12px rgba(0,0,0,0.04)', marginBottom: '12px' }}>
        {discountTag && (
          <span style={{ position: 'absolute', top: '14px', left: '14px', background: '#E7FF86', color: '#474747', fontWeight: '800', fontSize: '12px', padding: '4px 12px', borderRadius: '20px' }}>
            {discountTag}
          </span>
        )}
        <img src={image} alt={name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '6px' }} />
      </div>

      <span style={{ fontSize: '12px', color: '#8f8f8f', fontWeight: '700' }}>{category}</span>
      <h3 style={{ fontSize: '18px', margin: '4px 0 6px', color: '#474747', fontWeight: '400' }}>{name}</h3>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '18px' }}>
        {priceDiscount ? (
          <>
            <del style={{ color: '#8f8f8f' }}>R$ {price}</del>
            <strong style={{ color: '#1f1f1f' }}>R$ {priceDiscount}</strong>
          </>
        ) : (
          <strong style={{ color: '#1f1f1f' }}>R$ {price}</strong>
        )}
      </div>
    </Link>
  );
}