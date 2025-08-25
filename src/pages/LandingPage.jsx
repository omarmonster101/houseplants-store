import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="company-name">Houseplants Store</h1>
          <p className="company-description">
            Welcome to your premier destination for beautiful, healthy houseplants. 
            We specialize in bringing nature indoors with our carefully curated 
            selection of tropical plants, succulents, and flowering varieties. 
            Transform your living space into a green oasis with our expert-selected 
            plants that thrive in indoor environments.
          </p>
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
