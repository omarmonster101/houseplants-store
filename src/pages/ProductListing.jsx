import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { markAsAddedToCart } from '../store/productsSlice';
import './ProductListing.css';

const ProductListing = () => {
  const { products, categories } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    dispatch(markAsAddedToCart(product.id));
  };

  const groupProductsByCategory = () => {
    return categories.reduce((acc, category) => {
      acc[category] = products.filter(product => product.category === category);
      return acc;
    }, {});
  };

  const groupedProducts = groupProductsByCategory();

  return (
    <div className="product-listing">
      <div className="container">
        <h1 className="page-title">Our Beautiful Houseplants</h1>
        
        {categories.map(category => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category} Plants</h2>
            <div className="products-grid">
              {groupedProducts[category].map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image-container">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="product-image"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/300x300/4CAF50/white?text=${encodeURIComponent(product.name)}`;
                      }}
                    />
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">${product.price}</p>
                    <button
                      className={`add-to-cart-btn ${product.addedToCart ? 'disabled' : ''}`}
                      onClick={() => handleAddToCart(product)}
                      disabled={product.addedToCart}
                    >
                      {product.addedToCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListing;
