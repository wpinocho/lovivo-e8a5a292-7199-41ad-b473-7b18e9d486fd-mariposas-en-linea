import React from 'react';
import { X, ShoppingCart, MapPin, Ruler } from 'lucide-react';
import { Product } from '../types/product';
import { useCart } from '../contexts/CartContext';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    if (product.inStock) {
      addToCart(product);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'tropical': return 'bg-green-100 text-green-800';
      case 'temperate': return 'bg-blue-100 text-blue-800';
      case 'exotic': return 'bg-purple-100 text-purple-800';
      case 'native': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryName = (category: string) => {
    switch (category) {
      case 'tropical': return 'Tropical';
      case 'temperate': return 'Templada';
      case 'exotic': return 'Exótica';
      case 'native': return 'Nativa';
      default: return category;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Detalles del Producto</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover rounded-lg"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(product.category)}`}>
                    {getCategoryName(product.category)}
                  </span>
                </div>
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
                    <span className="text-white font-bold text-xl">Agotado</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-lg text-gray-600 italic mb-4">{product.scientificName}</p>
              
              <div className="text-4xl font-bold text-purple-600 mb-6">${product.price}</div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3">
                  <Ruler className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">
                    <strong>Envergadura:</strong> {product.wingspan}
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-500" />
                  <span className="text-gray-700">
                    <strong>Hábitat:</strong> {product.habitat}
                  </span>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 px-6 py-3 rounded-md transition-colors flex items-center justify-center space-x-2 font-medium ${
                    product.inStock
                      ? 'bg-purple-600 text-white hover:bg-purple-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="h-5 w-5" />
                  <span>{product.inStock ? 'Agregar al Carrito' : 'Agotado'}</span>
                </button>
              </div>

              {product.inStock && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <p className="text-green-800 text-sm">
                    ✓ En stock y listo para envío
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;