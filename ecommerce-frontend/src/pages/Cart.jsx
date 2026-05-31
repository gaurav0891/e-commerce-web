import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!user) return navigate('/login');
    try {
      await api.post('/orders', {
        orderItems: cartItems.map(i => ({
          product: i._id, name: i.name, quantity: i.quantity, price: i.price, image: i.image
        })),
        shippingAddress: { street: '123 MG Road', city: 'Jaipur', zipCode: '302001' },
        paymentMethod: 'COD',
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      toast.error('Failed to place order');
    }
  };

  if (cartItems.length === 0) return (
    <div style={styles.empty}>
      <h2>🛒 Your cart is empty</h2>
      <button style={styles.shopBtn} onClick={() => navigate('/')}>Shop Now</button>
    </div>
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Shopping Cart</h2>
      {cartItems.map(item => (
        <div key={item._id} style={styles.item}>
          <img src={item.image} alt={item.name} style={styles.img} />
          <div style={styles.details}>
            <h3>{item.name}</h3>
            <p style={styles.price}>₹{item.price.toLocaleString()} × {item.quantity}</p>
          </div>
          <div style={styles.right}>
            <p style={styles.subtotal}>₹{(item.price * item.quantity).toLocaleString()}</p>
            <button style={styles.removeBtn} onClick={() => removeFromCart(item._id)}>Remove</button>
          </div>
        </div>
      ))}
      <div style={styles.summary}>
        <p style={styles.total}>Total: ₹{totalPrice.toLocaleString()}</p>
        <p style={styles.tax}>+ 18% GST: ₹{(totalPrice * 0.18).toFixed(2)}</p>
        <p style={styles.grandTotal}>Grand Total: ₹{(totalPrice * 1.18).toFixed(2)}</p>
        <button style={styles.orderBtn} onClick={placeOrder}>Place Order (COD)</button>
      </div>
    </div>
  );
}

const styles = {
  container:  { maxWidth:'800px', margin:'40px auto', padding:'0 24px' },
  title:      { fontSize:'28px', fontWeight:'700', marginBottom:'24px', color:'#1a1a2e' },
  item:       { display:'flex', alignItems:'center', gap:'20px', background:'#fff', padding:'16px', borderRadius:'12px', marginBottom:'16px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  img:        { width:'80px', height:'80px', objectFit:'cover', borderRadius:'8px' },
  details:    { flex:1 },
  price:      { color:'#888', marginTop:'6px' },
  right:      { textAlign:'right' },
  subtotal:   { fontWeight:'bold', color:'#1a1a2e', fontSize:'18px' },
  removeBtn:  { background:'none', border:'1px solid #e94560', color:'#e94560', padding:'4px 12px', borderRadius:'6px', cursor:'pointer', marginTop:'8px' },
  summary:    { background:'#fff', padding:'24px', borderRadius:'12px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)', textAlign:'right' },
  total:      { fontSize:'18px', color:'#555' },
  tax:        { color:'#888', fontSize:'14px' },
  grandTotal: { fontSize:'24px', fontWeight:'bold', color:'#1a1a2e', margin:'8px 0 16px' },
  orderBtn:   { padding:'14px 32px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer' },
  empty:      { textAlign:'center', padding:'80px', color:'#555' },
  shopBtn:    { marginTop:'16px', padding:'12px 28px', background:'#e94560', color:'#fff', border:'none', borderRadius:'8px', fontSize:'16px', cursor:'pointer' },
};