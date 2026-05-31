import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../api';
import toast from 'react-hot-toast';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/products').then(({ data }) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div style={styles.center}>Loading products...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Find Your Perfect Product</h1>
        <input style={styles.search} placeholder="🔍 Search products..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      {filtered.length === 0 ? (
        <div style={styles.center}>No products found.</div>
      ) : (
        <div style={styles.grid}>
          {filtered.map(product => (
            <div key={product._id} style={styles.card}>
              <img src={product.image} alt={product.name} style={styles.img}
                onClick={() => navigate(`/product/${product._id}`)} />
              <div style={styles.info}>
                <h3 style={styles.name}>{product.name}</h3>
                <p style={styles.category}>{product.category}</p>
                <p style={styles.price}>₹{product.price.toLocaleString()}</p>
                <p style={styles.stock}>
                  {product.stock > 0 ? `In Stock (${product.stock})` : '❌ Out of Stock'}
                </p>
                <button style={styles.btn}
                  disabled={product.stock === 0}
                  onClick={() => { addToCart(product); toast.success('Added to cart!'); }}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding:'0 24px 40px' },
  hero:      { background:'linear-gradient(135deg,#1a1a2e,#16213e)', color:'#fff', padding:'60px 24px', textAlign:'center', marginBottom:'32px' },
  heroTitle: { fontSize:'36px', marginBottom:'20px' },
  search:    { padding:'12px 20px', width:'100%', maxWidth:'500px', borderRadius:'30px', border:'none', fontSize:'16px' },
  grid:      { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:'24px' },
  card:      { background:'#fff', borderRadius:'12px', overflow:'hidden', boxShadow:'0 2px 12px rgba(0,0,0,0.08)', transition:'transform .2s' },
  img:       { width:'100%', height:'200px', objectFit:'cover', cursor:'pointer' },
  info:      { padding:'16px' },
  name:      { fontWeight:'600', marginBottom:'6px', color:'#1a1a2e' },
  category:  { color:'#888', fontSize:'13px', marginBottom:'8px' },
  price:     { color:'#e94560', fontWeight:'bold', fontSize:'20px', marginBottom:'6px' },
  stock:     { fontSize:'13px', color:'#555', marginBottom:'12px' },
  btn:       { width:'100%', padding:'10px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', cursor:'pointer', fontSize:'14px' },
  center:    { textAlign:'center', padding:'60px', fontSize:'18px', color:'#666' },
};