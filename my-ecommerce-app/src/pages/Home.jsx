import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { getAllProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';

const HomeContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem 1rem;
  color: ${props => props.theme.colors.text};
`;

const HeroSection = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1rem;
  padding: 4rem 2rem;
  text-align: center;
  color: #ffffff;
  margin-bottom: 3rem;
  box-shadow: 0 10px 30px ${props => props.theme.colors.shadow};
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const HeroButton = styled(Link)`
  display: inline-block;
  background: white;
  color: #667eea;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-weight: bold;
  text-decoration: none;
  transition: all 0.3s;
  
  &:hover {
      backdrop-filter: blur(10px);
      color: white;
      background: none;
      border: 0.25px whitesmoke solid;
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => props.theme.colors.text};
  margin-bottom: 2rem;
  text-align: center;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ViewAllButton = styled(Link)`
  display: block;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2rem;
  border-radius: 0.5rem;
  font-weight: bold;
  text-decoration: none;
  max-width: 300px;
  margin: 2rem auto;
  transition: all 0.3s;
  
  &:hover {
    background: none;
    backdrop-filter: blur(10px);  
    transform: translateY(-2px);
    color: #667eea;
    border: 0.25px #667eea solid;  
  }
`;

const ErrorMessage = styled.div`
  background: #fee2e2;
  color: #dc2626;
  padding: 1rem;
  border-radius: 0.5rem;
  text-align: center;
  margin: 2rem 0;
`;

const Home = ({ onAddToCart }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const allProducts = await getAllProducts();
            // Show only first 6 products on home page
            setProducts(allProducts.slice(0, 6));
            setError(null);
        } catch (err) {
            console.error('Error loading products:', err);
            setError('Failed to load products. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <HomeContainer>
            {/* Hero Section */}
            <HeroSection>
                <HeroTitle>Welcome to Bilal Store! 🛍️</HeroTitle>
                <HeroSubtitle>
                    Discover amazing products at unbeatable prices
                </HeroSubtitle>
                <HeroButton to="/products">
                    Shop Now
                </HeroButton>
            </HeroSection>

            {/* Featured ProductManagement Section */}
            <SectionTitle>Featured Products</SectionTitle>

            {loading && <Loading message="Loading products..." />}

            {error && (
                <ErrorMessage>
                    {error}
                    <button
                        onClick={loadProducts}
                        style={{
                            marginLeft: '1rem',
                            background: 'none',
                            color: '#dc2626',
                            padding: '0.5rem 1rem',
                            border: '0.25px solid #dc2626',
                            borderRadius: '0.25rem',
                            cursor: 'pointer',
                        }}
                    >
                        Retry
                    </button>
                </ErrorMessage>
            )}

            {!loading && !error && products.length === 0 && (
                <ErrorMessage>
                    No products available yet. Check back soon!
                </ErrorMessage>
            )}

            {!loading && !error && products.length > 0 && (
                <>
                    <ProductsGrid>
                        {products.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        ))}
                    </ProductsGrid>

                    <ViewAllButton to="/products">
                        View All Products →
                    </ViewAllButton>
                </>
            )}
        </HomeContainer>
    );
};

export default Home;