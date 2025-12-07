import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { getProductById } from '../services/productService';
import Loading from '../components/Loading';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const BackButton = styled.button`
  background: none;
  border: none;
  color: #2563eb;
  font-size: 1rem;
  cursor: pointer;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    text-decoration: underline;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  
  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const ImageSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const ProductImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 0.5rem;
  object-fit: cover;
`;

const InfoSection = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Category = styled.span`
  display: inline-block;
  background: #eff6ff;
  color: #2563eb;
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 1rem;
`;

const ProductName = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: #1f2937;
  margin-bottom: 1rem;
`;

const PriceSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const CurrentPrice = styled.span`
  font-size: 2.5rem;
  font-weight: bold;
  color: #2563eb;
`;

const OriginalPrice = styled.span`
  font-size: 1.5rem;
  color: #9ca3af;
  text-decoration: line-through;
`;

const DiscountBadge = styled.span`
  background: #ef4444;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-weight: bold;
  font-size: 0.875rem;
`;

const Description = styled.p`
  color: #6b7280;
  line-height: 1.8;
  margin-bottom: 2rem;
`;

const StockInfo = styled.div`
  margin-bottom: 2rem;
  padding: 1rem;
  background: ${props => props.inStock ? '#f0fdf4' : '#fee2e2'};
  border-radius: 0.5rem;
  color: ${props => props.inStock ? '#16a34a' : '#dc2626'};
  font-weight: 600;
`;

const QuantitySection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const QuantityLabel = styled.span`
  font-weight: 600;
  color: #374151;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityButton = styled.button`
  background: #e5e7eb;
  color: #374151;
  border: none;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.5rem;
  font-size: 1.25rem;
  font-weight: bold;
  cursor: pointer;
  
  &:hover {
    background: #d1d5db;
  }
  
  &:disabled {
    background: #f3f4f6;
    color: #9ca3af;
    cursor: not-allowed;
  }
`;

const QuantityDisplay = styled.span`
  font-size: 1.25rem;
  font-weight: bold;
  min-width: 3rem;
  text-align: center;
`;

const AddToCartButton = styled.button`
  width: 100%;
  background: #2563eb;
  color: white;
  padding: 1rem;
  border-radius: 0.5rem;
  font-size: 1.125rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: #1e40af;
  }
  
  &:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const ErrorMessage = styled.div`
  background: #fee2e2;
  color: #dc2626;
  padding: 1rem;
  border-radius: 0.5rem;
  text-align: center;
`;

const ProductDetail = ({ onAddToCart }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        loadProduct();
    }, [id]);

    const loadProduct = async () => {
        try {
            setLoading(true);
            const productData = await getProductById(id);
            setProduct(productData);
            setError(null);
        } catch (err) {
            console.error('Error loading product:', err);
            setError('Product not found');
        } finally {
            setLoading(false);
        }
    };

    const handleQuantityChange = (change) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            onAddToCart(product);
        }
        alert(`Added ${quantity} ${product.name}(s) to cart!`);
    };

    if (loading) {
        return <Loading message="Loading product..." />;
    }

    if (error || !product) {
        return (
            <Container>
                <ErrorMessage>
                    {error || 'Product not found'}
                </ErrorMessage>
                <BackButton onClick={() => navigate('/products')}>
                    ← Back to Products
                </BackButton>
            </Container>
        );
    }

    const finalPrice = product.discount
        ? product.price * (1 - product.discount / 100)
        : product.price;

    return (
        <Container>
            <BackButton onClick={() => navigate('/products')}>
                ← Back to Products
            </BackButton>

            <ProductGrid>
                {/* Product Image */}
                <ImageSection>
                    <ProductImage
                        src={product.imageUrl || 'https://via.placeholder.com/600x400?text=Product'}
                        alt={product.name}
                    />
                </ImageSection>

                {/* Product Info */}
                <InfoSection>
                    {product.category && <Category>{product.category}</Category>}

                    <ProductName>{product.name}</ProductName>

                    <PriceSection>
                        <CurrentPrice>${finalPrice.toFixed(2)}</CurrentPrice>
                        {product.discount > 0 && (
                            <>
                                <OriginalPrice>${product.price}</OriginalPrice>
                                <DiscountBadge>-{product.discount}%</DiscountBadge>
                            </>
                        )}
                    </PriceSection>

                    <Description>
                        {product.description || 'No description available for this product.'}
                    </Description>

                    <StockInfo inStock={product.stock > 0}>
                        {product.stock > 0
                            ? `✓ In Stock (${product.stock} available)`
                            : '✗ Out of Stock'}
                    </StockInfo>

                    {product.stock > 0 && (
                        <>
                            <QuantitySection>
                                <QuantityLabel>Quantity:</QuantityLabel>
                                <QuantityControls>
                                    <QuantityButton
                                        onClick={() => handleQuantityChange(-1)}
                                        disabled={quantity <= 1}
                                    >
                                        −
                                    </QuantityButton>
                                    <QuantityDisplay>{quantity}</QuantityDisplay>
                                    <QuantityButton
                                        onClick={() => handleQuantityChange(1)}
                                        disabled={quantity >= product.stock}
                                    >
                                        +
                                    </QuantityButton>
                                </QuantityControls>
                            </QuantitySection>

                            <AddToCartButton onClick={handleAddToCart}>
                                Add to Cart
                            </AddToCartButton>
                        </>
                    )}

                    {product.stock === 0 && (
                        <AddToCartButton disabled>
                            Out of Stock
                        </AddToCartButton>
                    )}
                </InfoSection>
            </ProductGrid>
        </Container>
    );
};

export default ProductDetail;