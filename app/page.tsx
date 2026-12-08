import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function Home() {
  const { data: products } = await supabase.from('products').select('*');

  return (
    <main className="min-h-screen p-6 md:p-12 font-sans relative overflow-hidden bg-[#050505]">
      {/* Background Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <header className="text-center mb-20 mt-10">
          <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 tracking-tighter mb-4 drop-shadow-[0_0_25px_rgba(59,130,246,0.5)] uppercase">
            24SITE
          </h1>
          <p className="text-gray-300 text-lg md:text-2xl font-medium tracking-wide">
            Full Stack Website Developer
          </p>
          <p className="text-gray-500 text-sm mt-4 max-w-2xl mx-auto">
            I build fast, modern, and scalable web applications. Let's turn your ideas into reality.
          </p>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-8 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>
        </header>

        {/* Services / Products Grid */}
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">My Services</h2>
          <p className="text-gray-400 text-sm">Here is what I can build for you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products && products.length > 0 ? (
            products.map((product) => (
              <div 
                key={product.id} 
                className="group relative bg-[#111111]/80 backdrop-blur-xl border border-gray-800 rounded-2xl p-8 transition-all duration-300 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {product.name}
                  </h2>
                  <p className="text-gray-400 text-sm mb-8 flex-grow leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-800">
                    <span className="text-xl font-bold text-gray-200">
                      {product.price === 0 ? "Custom Quote" : `₹ ${product.price}`}
                    </span>
                    <a 
                      href={product.payment_link || "#contact"} 
                      target="_blank" 
                      className="px-6 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-sm transition-all duration-300 hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                    >
                      Get Started
                    </a>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-[#111111]/80 backdrop-blur-md border border-gray-800 rounded-2xl">
              <p className="text-gray-400 text-xl font-light">Services are being updated. Please check back soon!</p>
            </div>
          )}
        </div>

        {/* Footer / Contact Section */}
        <footer className="mt-24 text-center border-t border-gray-800 pt-10">
          <p className="text-gray-400 mb-4">Want to build something amazing together?</p>
          <a href="mailto:contact@24site.com" className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(139,92,246,0.6)]">
            Contact Me
          </a>
          <p className="text-gray-600 text-xs mt-8">© 2024 24SITE. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
