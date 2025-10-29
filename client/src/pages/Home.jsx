import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    // Mock featured products - in production, fetch from API
    setFeaturedProducts([
      {
        _id: '1',
        name: 'Château Margaux 2015',
        category: 'wine',
        price: 899.99,
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400',
        rating: 4.9,
        origin: 'Bordeaux, France'
      },
      {
        _id: '2',
        name: 'Macallan 25 Year',
        category: 'whisky',
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400',
        rating: 5.0,
        origin: 'Scotland'
      },
      {
        _id: '3',
        name: 'Dom Pérignon 2012',
        category: 'wine',
        price: 249.99,
        image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400',
        rating: 4.8,
        origin: 'Champagne, France'
      },
      {
        _id: '4',
        name: 'Hennessy XO',
        category: 'spirits',
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400',
        rating: 4.7,
        origin: 'Cognac, France'
      }
    ]);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200)',
            filter: 'brightness(0.4)'
          }}
        ></div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gradient">Premium Spirits</span>
            <br />
            <span className="text-white">Delivered to Your Door</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Discover the world's finest wines, whiskies, and craft beverages. 
            Curated collections from renowned distilleries and vineyards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn-gold text-lg py-3 px-8">
              Explore Collection
            </Link>
            <Link to="/about" className="btn-outline-gold text-lg py-3 px-8">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 card-luxury">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gold-500 mb-2">Authentic Products</h3>
              <p className="text-gray-400">100% genuine spirits from verified suppliers worldwide</p>
            </div>

            <div className="text-center p-8 card-luxury">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gold-500 mb-2">Fast Delivery</h3>
              <p className="text-gray-400">Express shipping with temperature-controlled packaging</p>
            </div>

            <div className="text-center p-8 card-luxury">
              <div className="w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gold-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gold-500 mb-2">Secure Payment</h3>
              <p className="text-gray-400">SSL encrypted transactions with trusted payment gateways</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gradient mb-4">Featured Collection</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Handpicked premium selections from our exclusive collection
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Link 
                key={product._id} 
                to={`/products/${product._id}`}
                className="card-luxury group"
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-2 right-2 bg-gold-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                    ★ {product.rating}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold-500 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-3">{product.origin}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-gold-500">${product.price}</span>
                  <span className="text-xs text-gray-500 uppercase">{product.category}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products" className="btn-gold text-lg py-3 px-8">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gradient mb-4">Shop by Category</h2>
            <p className="text-gray-400">Explore our curated collections</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Fine Wines', category: 'wine', image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400' },
              { name: 'Premium Whiskies', category: 'whisky', image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400' },
              { name: 'Craft Beers', category: 'beer', image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400' },
              { name: 'Luxury Spirits', category: 'spirits', image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400' }
            ].map((cat) => (
              <Link 
                key={cat.category}
                to={`/products?category=${cat.category}`}
                className="relative h-64 rounded-xl overflow-hidden group"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url(${cat.image})` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{cat.name}</h3>
                  <span className="text-gold-500 font-semibold group-hover:underline">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gold-900/20 via-gold-800/20 to-gold-900/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Join Our Exclusive Club
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Get access to limited editions, special offers, and expert recommendations
          </p>
          <Link to="/signup" className="btn-gold text-lg py-3 px-8">
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
