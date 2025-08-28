import React, { useState } from 'react';
import { CartProvider } from '../contexts/CartContext';
import Navigation from '../components/Navigation';
import HomePage from '../components/HomePage';
import Catalog from '../components/Catalog';
import CartModal from '../components/CartModal';
import ProductModal from '../components/ProductModal';
import { Product } from '../types/product';

type ViewType = 'home' | 'catalog';

const Index = () => {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  console.log('Current view:', currentView);
  console.log('Cart modal open:', isCartOpen);
  console.log('Product modal open:', isProductModalOpen);

  const handleProductSelect = (product: Product) => {
    console.log('Product selected:', product.name);
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleViewChange = (view: ViewType) => {
    console.log('Changing view to:', view);
    setCurrentView(view);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Navigation
          onCartClick={() => setIsCartOpen(true)}
          onCatalogClick={() => handleViewChange('catalog')}
          onHomeClick={() => handleViewChange('home')}
        />
        
        {currentView === 'home' && (
          <HomePage
            onProductSelect={handleProductSelect}
            onViewCatalog={() => handleViewChange('catalog')}
          />
        )}
        
        {currentView === 'catalog' && (
          <Catalog onProductSelect={handleProductSelect} />
        )}

        <CartModal
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
        />

        <ProductModal
          product={selectedProduct}
          isOpen={isProductModalOpen}
          onClose={() => {
            setIsProductModalOpen(false);
            setSelectedProduct(null);
          }}
        />

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">🦋 Butterfly Store</h3>
                <p className="text-gray-400">
                  La tienda más completa de mariposas del mundo. Belleza natural para tu hogar.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Navegación</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><button onClick={() => handleViewChange('home')} className="hover:text-white transition-colors">Inicio</button></li>
                  <li><button onClick={() => handleViewChange('catalog')} className="hover:text-white transition-colors">Catálogo</button></li>
                  <li><a href="#" className="hover:text-white transition-colors">Sobre Nosotros</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Categorías</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Tropicales</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Templadas</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Exóticas</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Nativas</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4">Contacto</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Email: info@butterflystore.com</li>
                  <li>Teléfono: +1 (555) 123-4567</li>
                  <li>Dirección: 123 Nature Ave, Garden City</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Butterfly Store. Todos los derechos reservados.</p>
            </div>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
};

export default Index;