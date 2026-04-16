import { Link } from 'react-router-dom';

export default function Home() {
  const heroImage = `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" style="background-color:%232E1D13;"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="80" fill="%23c5a059"></text></svg>')`;
  const craftImage = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" style="background-color:%233A2B24;"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="40" fill="%23c5a059">Craftsmanship</text></svg>`;

  return (
    <div>
      <section style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        background: `linear-gradient(rgba(44, 30, 22, 0.7), rgba(44, 30, 22, 0.7)), ${heroImage} center/cover`,
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h1 style={{ fontSize: '4rem', color: 'var(--color-gold)', marginBottom: '20px' }}>Indulgence in Every Bite</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '40px' }}>Discover Cocoa Veda's handcrafted collection of premium truffles, pralines, and artisanal bars made from ethically sourced cocoa.</p>
          <Link to="/shop" className="btn btn-primary">Shop Now</Link>
        </div>
      </section>

      <section className="section container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>The Art of Chocolate</h2>
            <p style={{ marginBottom: '20px' }}>We combine traditional techniques with contemporary trends to create an unforgettable Indian-inspired sensory experience. Whether it's our organic sugar-free alternatives or unique spice-infused flavors, every piece is a work of art.</p>
            <Link to="/shop" style={{ borderBottom: '2px solid var(--color-gold)', paddingBottom: '5px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Explore Collection</Link>
          </div>
          <div>
            <img src={craftImage} alt="Craftsmanship" style={{ borderRadius: '8px', boxShadow: 'var(--shadow-lg)' }} />
          </div>
        </div>
      </section>
    </div>
  );
}
