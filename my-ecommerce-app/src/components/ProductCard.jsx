import styled from 'styled-components';

const Card = styled.div`
    background: ${props => props.theme.colors.background};
    border-radius: 0.5rem;
    box-shadow: 0 4px 6px ${props => props.theme.colors.shadow};
    overflow: hidden;
    transition: all 0.3s;
    cursor: pointer;

    &:hover {
        box-shadow: 0 20px 25px ${props => props.theme.colors.shadow};
        transform: translateY(-4px);
    }
`;

const ImageContainer = styled.div`
    position: relative;
    height: 16rem;
    overflow: hidden;
    background: ${props => props.theme.colors.background};
`;

const ProductImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;

    ${Card}:hover & {
        transform: scale(1.1);
    }
`;

const OutOfStockOverlay = styled.div`
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
`;

const OutOfStockText = styled.span`
    color: ${props => props.theme.colors.primary};
    font-size: 1.25rem;
    font-weight: bold;
`;

const DiscountBadge = styled.div`
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: #ef4444;
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: bold;
`;

const CardContent = styled.div`
    padding: 1.25rem;
`;

const Category = styled.span`
    font-size: 0.75rem;
    color: #667eea;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
`;

const ProductName = styled.h3`
    font-size: 1.25rem;
    font-weight: bold;
    color: ${props => props.theme.colors.text};
    margin: 0.5rem 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
`;

const Description = styled.p`
    color: ${props => props.theme.colors.secondary};
    font-size: 0.875rem;
    margin-bottom: 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
`;

const PriceSection = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const PriceContainer = styled.div`
    display: flex;
    flex-direction: column;
`;

const OriginalPrice = styled.span`
    color: #9ca3af;
    text-decoration: line-through;
    font-size: 0.875rem;
`;

const CurrentPrice = styled.span`
    font-size: 1.5rem;
    font-weight: bold;
    color: #1a9143;
`;

const AddToCartButton = styled.button`
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);;
    color: ${props => props.disabled ? '#6b7280' : 'white'};
    cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};

    &:hover {
        background: none;
        backdrop-filter: blur(10px);
        border: 0.25px solid #667eea;
        color: #764ba2;
    }

    &:active {
        transform: ${props => props.disabled ? 'none' : 'scale(0.95)'};
    }
`;

const StockWarning = styled.p`
    color: #f97316;
    font-size: 0.75rem;
    margin-top: 0.5rem;
    font-weight: 600;
`;

const ProductCard = ({ product, onAddToCart }) => {
    return (
        <Card>
            <ImageContainer>
                <ProductImage
                    src={product.imageUrl || 'https://via.placeholder.com/400x300?text=Product'}
                    alt={product.name}
                />
                {product.stock === 0 && (
                    <OutOfStockOverlay>
                        <OutOfStockText>Out of Stock</OutOfStockText>
                    </OutOfStockOverlay>
                )}
                {product.discount && product.discount > 0 && (
                    <DiscountBadge>-{product.discount}%</DiscountBadge>
                )}
            </ImageContainer>
            <link href="../pages/ProductDetail.jsx"/>
            <CardContent>
                {product.category && (
                    <Category>{product.category}</Category>
                )}

                <ProductName>{product.name}</ProductName>

                <Description>
                    {product.description || 'No description available'}
                </Description>

                <PriceSection>
                    <PriceContainer>
                        {product.discount && product.discount > 0 ? (
                            <>
                                <OriginalPrice>${product.price}</OriginalPrice>
                                <CurrentPrice>
                                    ${(product.price * (1 - product.discount / 100)).toFixed(2)}
                                </CurrentPrice>
                            </>
                        ) : (
                            <CurrentPrice>${product.price}</CurrentPrice>
                        )}
                    </PriceContainer>

                    <AddToCartButton
                        onClick={() => onAddToCart(product)}
                        disabled={product.stock === 0}
                    >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </AddToCartButton>
                </PriceSection>

                {product.stock > 0 && product.stock <= 5 && (
                    <StockWarning>
                        Only {product.stock} left in stock!
                    </StockWarning>
                )}
            </CardContent>
        </Card>
    );
};

export default ProductCard;