import React from 'react';
import { ShoppingCart, Search, Menu } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface NavigationProps {
  onCartClick: () => void;
  onCatalogClick: () => void;
  onHomeClick: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ onCartClick, onCatalogClick, onHomeClick }) => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={onHomeClick}
              className="text-2xl font-bold text-purple-600 hover:text-purple-700 transition-colors"
            >
              🦋 Butterfly Store
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={onHomeClick}
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Inicio
            </button>
            <button
              onClick={onCatalogClick}
              className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
            >
              Catálogo
            </button>
            <button className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              Sobre Nosotros
            </button>
            <button className="text-gray-700 hover:text-purple-600 transition-colors font-medium">
              Contacto
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button className="text-gray-700 hover:text-purple-600 transition-colors">
              <Search className="h-6 w-6" />
            </button>
            <button
              onClick={onCartClick}
              className="relative text-gray-700 hover:text-purple-600 transition-colors"
            >
              <ShoppingCart className="h-6 w-6" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button className="md:hidden text-gray-700 hover:text-purple-600 transition-colors">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;