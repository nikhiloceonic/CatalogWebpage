import { Link } from 'react-router-dom';
import { useState } from 'react';

const Navbar = ({ user, onLogout, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-black via-gray-900 to-black border-b border-gold-500/30 sticky top-0 z-40 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-gold-400 to-gold-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
            </div>
            <span className="text-2xl font-bold text-gradient">BoozeBooker</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-gold-500 transition-colors duration-300 font-medium">
              Home
            </Link>
            <Link to="/products" className="text-gray-300 hover:text-gold-500 transition-colors duration-300 font-medium">
              Products
            </Link>
            <Link to="/about" className="text-gray-300 hover:text-gold-500 transition-colors duration-300 font-medium">
              About
            </Link>
            <Link to="/contact" className="text-gray-300 hover:text-gold-500 transition-colors duration-300 font-medium">
              Contact
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/cart" className="relative text-gray-300 hover:text-gold-500 transition-colors duration-300">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold-500 text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gold-500 font-medium">Hello, {user.name}</span>
                {user.isAdmin && (
                  <Link to="/admin" className="text-gray-300 hover:text-gold-500 transition-colors duration-300">
                    Admin
                  </Link>
                )}
                <button onClick={onLogout} className="btn-outline-gold text-sm py-1 px-4">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link to="/login" className="text-gray-300 hover:text-gold-500 transition-colors duration-300 font-medium">
                  Login
                </Link>
                <Link to="/signup" className="btn-gold text-sm py-1 px-4">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gold-500 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gold-500/30">
            <div className="flex flex-col space-y-4">
              <Link to="/" className="text-gray-300 hover:text-gold-500 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/products" className="text-gray-300 hover:text-gold-500 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                Products
              </Link>
              <Link to="/about" className="text-gray-300 hover:text-gold-500 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
              <Link to="/contact" className="text-gray-300 hover:text-gold-500 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
              <Link to="/cart" className="text-gray-300 hover:text-gold-500 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                Cart ({cartCount})
              </Link>
              {user ? (
                <>
                  <span className="text-gold-500">Hello, {user.name}</span>
                  {user.isAdmin && (
                    <Link to="/admin" className="text-gray-300 hover:text-gold-500 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                      Admin Dashboard
                    </Link>
                  )}
                  <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="btn-outline-gold text-left">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-300 hover:text-gold-500 transition-colors duration-300" onClick={() => setIsMenuOpen(false)}>
                    Login
                  </Link>
                  <Link to="/signup" className="btn-gold" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
