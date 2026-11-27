import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function ProductListingPage() {
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [sortOrder, setSortOrder] = useState('default');

  const filteredProducts = products
    .filter((item) => selectedBrand === 'Todas' || item.brand === selectedBrand)
    .sort((a, b) => {
      const priceA = a.priceDiscount || a.price;
      const priceB = b.priceDiscount || b.price;
      if (sortOrder === 'asc') return priceA - priceB;
      if (sortOrder === 'desc') return priceB - priceA;
      return 0;
    });

  return (
    <div className="container" style={{ padding: '30px 20px' }}>
      {/* Topo com contagem e ordenação */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', flexWrap: 'wrap', gap: '15px' }}>
        <p style={{ color: '#474747' }}>
          <strong>Resultados para "Tênis"</strong> – {filteredProducts.length} produtos
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label htmlFor="sort" style={{ fontWeight: 'bold', fontSize: '14px' }}>Ordenar por:</label>
          <select
            id="sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', background: '#fff' }}
          >
            <option value="default">Mais relevantes</option>
            <option value="asc">Menor preço</option>
            <option value="desc">Maior preço</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
        {/* Barra Lateral de Filtros */}
        <aside style={{ width: '240px', background: '#fff', padding: '20px', borderRadius: '8px', flexShrink: 0 }}>
          <h3 style={{ fontSize: '16px', paddingBottom: '12px', borderBottom: '1px solid #eee', marginBottom: '15px' }}>
            Filtrar por
          </h3>

          <h4 style={{ fontSize: '14px', marginBottom: '10px', color: '#474747' }}>Marca</h4>
          {['Todas', 'Nike', 'Adidas', 'Puma', 'K-Swiss'].map((brand) => (
            <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', cursor: 'pointer', fontSize: '14px' }}>
              <input
                type="radio"
                name="brand"
                checked={selectedBrand === brand}
                onChange={() => setSelectedBrand(brand)}
                style={{ accentColor: '#C92071' }}
              />
              {brand}
            </label>
          ))}
        </aside>

        {/* Grelha de Produtos */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}