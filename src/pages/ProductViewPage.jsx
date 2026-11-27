import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function ProductViewPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id)) || products[0];

  const [selectedSize, setSelectedSize] = useState(40);
  const [selectedColor, setSelectedColor] = useState('#6FEEFF');
  const [added, setAdded] = useState(false);

  const sizes = [39, 40, 41, 42, 43];
  const colors = ['#6FEEFF', '#FF6969', '#5E5E5E', '#6D70B7'];

  const handleBuy = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="container" style={{ padding: '30px 20px' }}>
      <p style={{ fontSize: '14px', color: '#8f8f8f', marginBottom: '20px' }}>
        <Link to="/">Home</Link> / <Link to="/produtos">Produtos</Link> / <strong>{product.name}</strong>
      </p>

      {/* Área Principal do Produto */}
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', background: '#fff', padding: '30px', borderRadius: '8px' }}>
        {/* Imagem */}
        <div style={{ flex: 1, minWidth: '300px', background: '#E2E3FF', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <img src={product.image} alt={product.name} style={{ maxWidth: '100%', maxHeight: '350px', objectFit: 'contain' }} />
        </div>

        {/* Informações */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h1 style={{ fontSize: '30px', marginBottom: '8px' }}>{product.name}</h1>
          <span style={{ fontSize: '13px', color: '#8f8f8f' }}>Casual | {product.brand} | REF: 38416711</span>

          <div style={{ margin: '20px 0', display: 'flex', alignItems: 'baseline', gap: '10px' }}>
            {product.priceDiscount ? (
              <>
                <strong style={{ fontSize: '32px', color: '#1f1f1f' }}>R$ {product.priceDiscount},00</strong>
                <del style={{ color: '#8f8f8f', fontSize: '16px' }}>R$ {product.price},00</del>
              </>
            ) : (
              <strong style={{ fontSize: '32px', color: '#1f1f1f' }}>R$ {product.price},00</strong>
            )}
          </div>

          <h4 style={{ fontSize: '14px', color: '#8f8f8f', marginBottom: '6px' }}>Descrição do produto</h4>
          <p style={{ fontSize: '14px', color: '#474747', lineHeight: '1.6', marginBottom: '20px' }}>
            {product.description}
          </p>

          {/* Tamanho */}
          <h4 style={{ fontSize: '14px', color: '#8f8f8f', marginBottom: '8px' }}>Tamanho</h4>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '6px',
                  border: selectedSize === size ? 'none' : '1px solid #ccc',
                  background: selectedSize === size ? '#C92071' : '#fff',
                  color: selectedSize === size ? '#fff' : '#474747',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Cor */}
          <h4 style={{ fontSize: '14px', color: '#8f8f8f', marginBottom: '8px' }}>Cor</h4>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '28px' }}>
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: color,
                  border: selectedColor === color ? '3px solid #C92071' : '2px solid #fff',
                  outline: '1px solid #ccc',
                  cursor: 'pointer'
                }}
              />
            ))}
          </div>

          {/* Botão Comprar */}
          <button
            onClick={handleBuy}
            style={{
              background: added ? '#28a745' : '#FFB31F',
              color: '#fff',
              border: 'none',
              padding: '14px 45px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            {added ? 'ADICIONADO AO CARRINHO ✓' : 'COMPRAR'}
          </button>
        </div>
      </div>

      {/* Produtos Relacionados */}
      <section style={{ marginTop: '50px' }}>
        <h2 style={{ marginBottom: '20px' }}>Produtos Relacionados</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {products.filter((p) => p.id !== product.id).map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </section>
    </div>
  );
}