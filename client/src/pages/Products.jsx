import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const Products = ({ addToCart }) => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    priceRange: 'all',
    country: 'all',
    sortBy: 'featured'
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Mock products - in production, fetch from API
    const mockProducts = [
      { _id: '1', name: 'Château Margaux 2015', category: 'wine', price: 899.99, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400', rating: 4.9, origin: 'France', stock: 12, description: 'Exceptional Bordeaux wine' },
      { _id: '2', name: 'Macallan 25 Year', category: 'whisky', price: 1299.99, image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=400', rating: 5.0, origin: 'Scotland', stock: 5, description: 'Premium single malt' },
      { _id: '3', name: 'Dom Pérignon 2012', category: 'wine', price: 249.99, image: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=400', rating: 4.8, origin: 'France', stock: 20, description: 'Luxury champagne' },
      { _id: '4', name: 'Hennessy XO', category: 'spirits', price: 199.99, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400', rating: 4.7, origin: 'France', stock: 15, description: 'Premium cognac' },
      { _id: '5', name: 'Glenfiddich 18 Year', category: 'whisky', price: 89.99, image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400', rating: 4.6, origin: 'Scotland', stock: 30, description: 'Smooth single malt' },
      { _id: '6', name: 'Barolo Riserva 2016', category: 'wine', price: 129.99, image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=400', rating: 4.7, origin: 'Italy', stock: 18, description: 'Italian red wine' },
      { _id: '7', name: 'Grey Goose Vodka', category: 'spirits', price: 49.99, image: 'https://images.unsplash.com/photo-1560508801-e1d1f2f1c9b0?w=400', rating: 4.5, origin: 'France', stock: 50, description: 'Premium vodka' },
      { _id: '8', name: 'Guinness Draught', category: 'beer', price: 12.99, image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400', rating: 4.4, origin: 'Ireland', stock: 100, description: 'Classic stout' },
      { _id: '9', name: 'Johnnie Walker Blue', category: 'whisky', price: 249.99, image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400', rating: 4.8, origin: 'Scotland', stock: 10, description: 'Luxury blended scotch' },
      { _id: '10', name: 'Veuve Clicquot', category: 'wine', price: 69.99, image: 'https://images.unsplash.com/photo-1558346547-4439467bd1d5?w=400', rating: 4.6, origin: 'France', stock: 25, description: 'Premium champagne' },
      { _id: '11', name: 'Patron Silver Tequila', category: 'spirits', price: 54.99, image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=400', rating: 4.5, origin: 'Mexico', stock: 40, description: 'Premium tequila' },
      { _id: '12', name: 'Stella Artois', category: 'beer', price: 9.99, image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400', rating: 4.3, origin: 'Belgium', stock: 80, description: 'Premium lager' }
    ];
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    // Price range filter
    if (filters.priceRange !== 'all') {
      const ranges = {
        'under50': [0, 50],
        '50to100': [50, 100],
        '100to500': [100, 500],
        'over500': [500, Infinity]
      };
      const [min, max] = ranges[filters.priceRange];
      filtered = filtered.filter(p => p.price >= min && p.price < max);
    }

    // Country filter
    if (filters.country !== 'all') {
      filtered = filtered.filter(p => p.origin === filters.country);
    }

    // Search query
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sorting
    switch (filters.sortBy) {
      case 'priceLow':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'priceHigh':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [filters, searchQuery, products]);

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-4">Our Collection</h1>
          <p className="text-gray-400">Discover premium spirits from around the world</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-xl">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-luxury w-full pl-12"
            />
            <svg className="w-6 h-6 text-gold-500 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="card-luxury sticky top-24">
              <h3 className="text-xl font-bold text-gold-500 mb-6">Filters</h3>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Category</h4>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="input-luxury w-full"
                >
                  <option value="all">All Categories</option>
                  <option value="wine">Wine</option>
                  <option value="whisky">Whisky</option>
                  <option value="beer">Beer</option>
                  <option value="spirits">Spirits</option>
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Price Range</h4>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                  className="input-luxury w-full"
                >
                  <option value="all">All Prices</option>
                  <option value="under50">Under $50</option>
                  <option value="50to100">$50 - $100</option>
                  <option value="100to500">$100 - $500</option>
                  <option value="over500">Over $500</option>
                </select>
              </div>

              {/* Country Filter */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Country</h4>
                <select
                  value={filters.country}
                  onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                  className="input-luxury w-full"
                >
                  <option value="all">All Countries</option>
                  <option value="France">France</option>
                  <option value="Scotland">Scotland</option>
                  <option value="Italy">Italy</option>
                  <option value="Ireland">Ireland</option>
                  <option value="Belgium">Belgium</option>
                  <option value="Mexico">Mexico</option>
                </select>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Sort By</h4>
                <select
                  value={filters.sortBy}
                  onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                  className="input-luxury w-full"
                >
                  <option value="featured">Featured</option>
                  <option value="priceLow">Price: Low to High</option>
                  <option value="priceHigh">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="name">Name: A-Z</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setFilters({ category: 'all', priceRange: 'all', country: 'all', sortBy: 'featured' });
                  setSearchQuery('');
                }}
                className="btn-outline-gold w-full"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="mb-4 text-gray-400">
              Showing {filteredProducts.length} of {products.length} products
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product._id} className="card-luxury group">
                    <Link to={`/products/${product._id}`}>
                      <div className="relative overflow-hidden rounded-lg mb-4">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-2 right-2 bg-gold-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                          ★ {product.rating}
                        </div>
                        {product.stock < 10 && (
                          <div className="absolute top-2 left-2 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            Only {product.stock} left
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gold-500 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-400 text-sm mb-3">{product.origin}</p>
                    </Link>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-2xl font-bold text-gold-500">${product.price}</span>
                      <span className="text-xs text-gray-500 uppercase">{product.category}</span>
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="btn-gold w-full"
                      disabled={product.stock === 0}
                    >
                      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
