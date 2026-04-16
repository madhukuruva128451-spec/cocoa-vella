import { Link } from 'react-router-dom';

export default function Cart({ cart, removeFromCart, setCart }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    try {
      const orderData = {
        customerName: 'Guest User',
        customerEmail: 'guest@example.com',
        totalAmount: total,
        items: cart.map(item => ({ productId: item._id, quantity: item.quantity, price: item.price }))
      };
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (res.ok) {
        alert('Order placed successfully! Enjoy your Cocoa Veda chocolates.');
        setCart([]); // clear cart
      }
    } catch(e) {
      alert('Error placing order');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container section" style={{ textAlign: 'center' }}>
        <h1 style={{ marginBottom: '20px' }}>Your Cart is Empty</h1>
        <p style={{ marginBottom: '30px' }}>Discover our collection and treat yourself.</p>
        <Link to="/shop" className="btn btn-primary">Go to Shop</Link>
      </div>
    );
  }

  return (
    <div className="container section">
      <h1 style={{ marginBottom: '40px' }}>Your Cart</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '40px' }}>
        <div>
          {cart.map(item => (
            <div key={item._id} style={{ display: 'flex', gap: '20px', padding: '20px', borderBottom: '1px solid rgba(0,0,0,0.1)', alignItems: 'center' }}>
              <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
              <div style={{ flex: 1 }}>
                <h3>{item.name}</h3>
                <p style={{ color: 'var(--color-text-light)' }}>Qty: {item.quantity}</p>
              </div>
              <div style={{ fontWeight: 'bold' }}>₹{(item.price * item.quantity).toFixed(2)}</div>
              <button onClick={() => removeFromCart(item._id)} style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', textDecoration: 'underline' }}>Remove</button>
            </div>
          ))}
        </div>
        <div style={{ background: 'white', padding: '30px', borderRadius: '8px', border: '1px solid var(--color-gold)', height: 'fit-content' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '1.5rem' }}>Order Summary</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '1.2rem', fontWeight: 'bold' }}>
            <span>Total:</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%' }}>Checkout</button>
        </div>
      </div>
    </div>
  );
}
