import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../api';
import toast from 'react-hot-toast';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/products/${id}`).then(({ data }) => setProduct(data));
  }, [id]);

  if (!product) return <div style={styles.center}>Loading...</div>;

  return (
    <div style={styles.container}>
      <button style={styles.back} onClick={() => navigate('/')}>← Back</button>
      <div style={styles.card}>
        <img src={product.image} alt={product.name} style={styles.img} />
        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h1 style={styles.name}>{product.name}</h1>
          <p style={styles.price}>₹{product.price.toLocaleString()}</p>
          <p style={styles.desc}>{product.description}</p>
          <p style={styles.stock}>
            {product.stock > 0 ? `✅ In Stock (${product.stock} available)` : '❌ Out of Stock'}
          </p>
          <button style={styles.btn} disabled={product.stock === 0}
            onClick={() => { addToCart(product); toast.success('Added to cart!'); }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth:'900px', margin:'40px auto', padding:'0 24px' },
  back:      { background:'none', border:'none', color:'#e94560', fontSize:'16px', cursor:'pointer', marginBottom:'20px' },
  card:      { display:'flex', gap:'40px', background:'#fff', borderRadius:'12px', padding:'32px', boxShadow:'0 2px 20px rgba(0,0,0,0.1)', flexWrap:'wrap' },
  img:       { width:'300px', height:'300px', objectFit:'cover', borderRadius:'10px' },
  info:      { flex:1, minWidth:'200px' },
  category:  { background:'#f0f2f5', padding:'4px 12px', borderRadius:'20px', fontSize:'13px', color:'#555' },
  name:      { fontSize:'28px', fontWeight:'700', margin:'12px 0', color:'#1a1a2e' },
  price:     { fontSize:'28px', color:'#e94560', fontWeight:'bold', marginBottom:'16px' },
  desc:      { color:'#555', lineHeight:'1.7', marginBottom:'16px' },
  stock:     { marginBottom:'20px', fontWeight:'500' },
  btn:       { padding:'14px 32px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer' },
  center:    { textAlign:'center', padding:'60px' },
};