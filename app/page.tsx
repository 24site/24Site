import { createClient } from '@supabase/supabase-js';
import './globals.css';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function Home() {
  const { data: products } = await supabase.from('products').select('*');

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">24SITE</h1>
        <p className="subtitle">Full Stack Website Developer</p>
        <p style={{ color: '#a1a1aa', marginTop: '15px' }}>
          I build fast, modern, and scalable web applications.
        </p>
      </header>

      <div>
        <h2 className="section-title">My Services</h2>
        
        <div className="grid">
          {products && products.length > 0 ? (
            products.map((product) => (
              <div key={product.id} className="card">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="card-footer">
                  <span className="price">
                    {product.price === 0 ? "Custom Quote" : `₹ ${product.price}`}
                  </span>
                  <a href={product.payment_link || "#"} target="_blank" className="btn">
                    Get Started
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <p>Services are being updated. Please check back soon!</p>
            </div>
          )}
        </div>
      </div>

      <footer className="footer">
        <p>Want to build something amazing together?</p>
        <a href="mailto:contact@24site.com" style={{ color: '#22d3ee', display: 'inline-block', marginTop: '10px', textDecoration: 'none', fontWeight: 'bold' }}>
          Contact Me
        </a>
        <p style={{ marginTop: '20px' }}>© 2024 24SITE. All rights reserved.</p>
      </footer>
    </div>
  );
}
