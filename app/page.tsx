import { createClient } from '@supabase/supabase-js';

// Yahan aap apni Supabase ki details baad mein dalenge
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function Home() {
  // Database se products fetch kar rahe hain
  const { data: products } = await supabase.from('products').select('*');

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>Meri Digital Dukaan</h1>
        <p>Yahan se aap apne pasandida products kharid sakte hain.</p>
      </header>

      <div style={{ display: 'grid', gap: '20px' }}>
        {products && products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '10px' }}>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <p style={{ fontSize: '20px', fontWeight: 'bold' }}>₹ {product.price}</p>
              
              {/* Payment Link (Razorpay ka link yahan aayega) */}
              <a 
                href={product.payment_link || "#"} 
                target="_blank" 
                style={{ display: 'inline-block', background: 'blue', color: 'white', padding: '10px 20px', textDecoration: 'none', borderRadius: '5px', marginTop: '10px' }}
              >
                Abhi Kharidein
              </a>
            </div>
          ))
        ) : (
          <p>Abhi koi product nahi mila. Kripya Supabase mein product add karein.</p>
        )}
      </div>
    </div>
  );
}
