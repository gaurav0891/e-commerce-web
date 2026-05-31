import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return navigate('/login');
    api.get('/orders/myorders').then(({ data }) => {
      setOrders(data);
      setLoading(false);
    });
  }, [user, navigate]);

  if (loading) return <div style={styles.center}>Loading orders...</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Orders</h2>
      {orders.length === 0 ? (
        <div style={styles.center}>No orders yet.</div>
      ) : (
        orders.map(order => (
          <div key={order._id} style={styles.card}>
            <div style={styles.header}>
              <span style={styles.id}>Order: #{order._id.slice(-8).toUpperCase()}</span>
              <span style={{...styles.status, background: order.status === 'delivered' ? '#e1f5ee' : '#fff3cd', color: order.status === 'delivered' ? '#0f6e56' : '#856404'}}>
                {order.status.toUpperCase()}
              </span>
            </div>
            {order.orderItems.map(item => (
              <div key={item._id} style={styles.item}>
                <span>{item.name}</span>
                <span>×{item.quantity}</span>
                <span>₹{item.price.toLocaleString()}</span>
              </div>
            ))}
            <div style={styles.footer}>
              <span style={styles.method}>💳 {order.paymentMethod}</span>
              <span style={styles.total}>Total: ₹{order.totalPrice.toLocaleString()}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth:'800px', margin:'40px auto', padding:'0 24px' },
  title:     { fontSize:'28px', fontWeight:'700', marginBottom:'24px', color:'#1a1a2e' },
  card:      { background:'#fff', borderRadius:'12px', padding:'20px', marginBottom:'20px', boxShadow:'0 2px 8px rgba(0,0,0,0.06)' },
  header:    { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px' },
  id:        { fontWeight:'600', color:'#1a1a2e' },
  status:    { padding:'4px 12px', borderRadius:'20px', fontSize:'12px', fontWeight:'600' },
  item:      { display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid #f0f2f5', color:'#555' },
  footer:    { display:'flex', justifyContent:'space-between', marginTop:'16px' },
  method:    { color:'#888', fontSize:'14px' },
  total:     { fontWeight:'bold', color:'#e94560', fontSize:'18px' },
  center:    { textAlign:'center', padding:'60px', color:'#666' },
};