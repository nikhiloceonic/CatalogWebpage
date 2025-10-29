import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState('description');

  useEffect(() => {
    // Mock product data - in production, fetch from API
    const mockProduct = {
      _id: id,
      name: 'Château Margaux 2015',
      category: 'wine',
      price: 899.99,
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800',
      rating: 4.9,
      reviews: 127,
      origin: 'Bordeaux, France',
      stock: 12,
      description: 'An exceptional vintage from one of Bordeaux\'s most prestigious estates. This wine showcases the perfect balance of power and elegance, with notes of blackcurrant, cedar, and subtle spice.',
      details: {
        type: 'Red Wine',
        vintage: '2015',
        alcohol: '13.5%',
        volume: '750ml',
        region: 'Margaux, Bordeaux',
        grapes: 'Cabernet Sauvignon, Merlot, Cabernet Franc',
        aging: '18-24 months in French oak barrels'
      },
      tastingNotes: [
        'Deep ruby color with purple reflections',
        'Aromas of blackcurrant, cedar, and tobacco',
        'Full-bodied with silky tannins',
        'Long, elegant finish with hints of dark chocolate'
      ]
    };
    setProduct(mockProduct);
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      alert(`${quantity} x ${product.name} added to cart!`);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-gold-500 text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-400">
          <Link to="/" className="hover:text-gold-500">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-gold-500">Products</Link>
          <span className="mx-2">/</span>
          <span className="text-white">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Image */}
          <div className="card-luxury">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-[600px] object-cover rounded-lg"
            />
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <span className="text-gold-500 text-sm font-semibold uppercase">{product.category}</span>
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
            
            <div className="flex items-center mb-6">
              <div className="flex items-center mr-4">
                <span className="text-gold-500 text-2xl mr-2">★</span>
                <span className="text-white text-lg font-semibold">{product.rating}</span>
              </div>
              <span className="text-gray-400">({product.reviews} reviews)</span>
            </div>

            <div className="mb-6">
              <span className="text-5xl font-bold text-gold-500">${product.price}</span>
            </div>

            <div className="mb-6 p-4 bg-gold-500/10 border border-gold-500/30 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold">Availability:</span>
                <span className={`font-bold ${product.stock > 10 ? 'text-green-500' : 'text-orange-500'}`}>
                  {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-white font-semibold mb-2">Quantity:</label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-bold"
                >
                  -
                </button>
                <span className="text-white text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-10 h-10 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-gold flex-1 text-lg py-3"
              >
                Add to Cart
              </button>
              <Link to="/cart" className="btn-outline-gold flex-1 text-lg py-3 text-center">
                View Cart
              </Link>
            </div>

            <div className="border-t border-gold-500/30 pt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Origin:</span>
                  <span className="text-white ml-2 font-semibold">{product.origin}</span>
                </div>
                <div>
                  <span className="text-gray-400">Type:</span>
                  <span className="text-white ml-2 font-semibold">{product.details.type}</span>
                </div>
                <div>
                  <span className="text-gray-400">Vintage:</span>
                  <span className="text-white ml-2 font-semibold">{product.details.vintage}</span>
                </div>
                <div>
                  <span className="text-gray-400">Alcohol:</span>
                  <span className="text-white ml-2 font-semibold">{product.details.alcohol}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="card-luxury">
          <div className="flex border-b border-gold-500/30 mb-6">
            <button
              onClick={() => setSelectedTab('description')}
              className={`px-6 py-3 font-semibold transition-colors ${
                selectedTab === 'description' 
                  ? 'text-gold-500 border-b-2 border-gold-500' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setSelectedTab('details')}
              className={`px-6 py-3 font-semibold transition-colors ${
                selectedTab === 'details' 
                  ? 'text-gold-500 border-b-2 border-gold-500' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Details
            </button>
            <button
              onClick={() => setSelectedTab('tasting')}
              className={`px-6 py-3 font-semibold transition-colors ${
                selectedTab === 'tasting' 
                  ? 'text-gold-500 border-b-2 border-gold-500' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Tasting Notes
            </button>
          </div>

          <div className="text-gray-300">
            {selectedTab === 'description' && (
              <div>
                <p className="text-lg leading-relaxed">{product.description}</p>
              </div>
            )}

            {selectedTab === 'details' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.details).map(([key, value]) => (
                  <div key={key} className="flex justify-between p-3 bg-gray-900/50 rounded-lg">
                    <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                    <span className="text-white font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {selectedTab === 'tasting' && (
              <ul className="space-y-3">
                {product.tastingNotes.map((note, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-gold-500 mr-3">•</span>
                    <span className="text-lg">{note}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
