import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: ${props => props.theme.background};
  z-index: 40;
  transition: opacity 0.3s;
`;

const CartContainer = styled.div`
  position: fixed;
  right: 0;
  top: 0;
  height: 100%;
  width: 100%;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.2);
  z-index: 50;
  display: flex;
  flex-direction: column;
  animation: slideIn 0.3s ease-out;
  
  @media (min-width: 768px) {
    width: 24rem;
  }
  
  @keyframes slideIn {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid ${props => props.theme.border};
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${props => props.theme.colors.text};
`;

const CloseButton = styled.button`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 2rem;
  font-weight: 300;
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.3s;
  line-height: 1;
  
  &:hover {
    color: #374151;
  }
`;

const ItemsContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
`;

const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: ${props => props.theme.colors.text};
`;

const EmptyIcon = styled.span`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const EmptyText = styled.p`
  font-size: 1.125rem;
`;

const ContinueShoppingButton = styled.button`
    margin-top: 1rem;
    color: #764ba2;
    border: none;
    font-weight: 600;
    cursor: pointer;
    background: none;
    &:hover {
        color: #7c50aa;
    }
`;

const CartItemsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const CartItem = styled.div`
  border-bottom: 1px solid ${props => props.theme.border};
  padding-bottom: 1rem;
`;

const ItemContent = styled.div`
  display: flex;
  gap: 1rem;
`;

const ItemImage = styled.img`
  width: 5rem;
  height: 5rem;
  object-fit: cover;
  border-radius: 0.5rem;
`;

const ItemDetails = styled.div`
  flex: 1;
`;

const ItemHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 0.5rem;
`;

const ItemName = styled.h3`
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const RemoveButton = styled.button`
  color: #ef4444;
  font-size: 0.875rem;
  background: none;
  border: none;
  cursor: pointer;
  
  &:hover {
    color: #dc2626;
  }
`;

const ItemPrice = styled.p`
  color: #1a9143;
  font-weight: bold;
  margin-bottom: 0.5rem;
`;

const OriginalPriceSmall = styled.span`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.875rem;
  text-decoration: line-through;
  margin-left: 0.5rem;
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const QuantityButton = styled.button`
  background: none;
  backdrop-filter: blur(10px);  
  color: #764ba2;
  width: 2rem;
  height: 2rem;
  border-radius: 10rem;
  border: 0.25px solid #667eea;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  
  &:hover {
    background: ${props => props.disabled ? '#e5e7eb' : '#d1d5db'};
  }
  
  &:disabled {
    color: #9ca3af;
    cursor: not-allowed;
  }
`;

const QuantityDisplay = styled.span`
  font-size: 1.125rem;
  font-weight: 600;
  width: 2rem;
  text-align: center;
`;

const StockWarningSmall = styled.p`
  color: #f97316;
  font-size: 0.75rem;
  margin-top: 0.25rem;
`;

const Footer = styled.div`
  border-top: 1px solid ${props => props.theme.border}; ;
  padding: 1.5rem;
  background: ${props => props.theme.colors.background};
`;

const TotalSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const TotalLabel = styled.span`
  font-size: 1.125rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
`;

const TotalPrice = styled.span`
  font-size: 1.875rem;
  font-weight: bold;
  color: #1a9143;
`;

const CheckoutButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.75rem;
  border-radius: 0.5rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
  
  &:hover {
    background: none;
    border: 0.25px solid #667eea;
    color : #764ba2;  
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const ContinueButton = styled.button`
    width: 100%;
    margin-top: 0.5rem;
    background: none;
    backdrop-filter: blur(10px);
    color: #764ba2;
    padding: 0.75rem;
    border-radius: 0.5rem;
    font-weight: 600;
    border: 0.25px solid #667eea;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
        background: #c6c6c8;
    }
`;

const Cart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
    const navigate = useNavigate();

    const getTotalPrice = () => {
        return cartItems.reduce((total, item) => {
            const itemPrice = item.discount
                ? item.price * (1 - item.discount / 100)
                : item.price;
            return total + (itemPrice * item.quantity);
        }, 0).toFixed(2);
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const handleCheckout = () => {
        onClose();
        navigate('/checkout');
    };

    if (!isOpen) return null;

    return (
        <>
            <Overlay onClick={onClose} />
            <CartContainer>
                <Header>
                    <Title>Shopping Cart ({getTotalItems()})</Title>
                    <CloseButton onClick={onClose}>×</CloseButton>
                </Header>

                <ItemsContainer>
                    {cartItems.length === 0 ? (
                        <EmptyCart>
                            <EmptyIcon>🛒</EmptyIcon>
                            <EmptyText>Your cart is empty</EmptyText>
                            <ContinueShoppingButton onClick={onClose}>
                                Continue Shopping
                            </ContinueShoppingButton>
                        </EmptyCart>
                    ) : (
                        <CartItemsList>
                            {cartItems.map((item) => {
                                const itemPrice = item.discount
                                    ? item.price * (1 - item.discount / 100)
                                    : item.price;

                                return (
                                    <CartItem key={item.id}>
                                        <ItemContent>
                                            <ItemImage
                                                src={item.imageUrl || 'https://via.placeholder.com/80'}
                                                alt={item.name}
                                            />
                                            <ItemDetails>
                                                <ItemHeader>
                                                    <ItemName>{item.name}</ItemName>
                                                    <RemoveButton onClick={() => onRemoveItem(item.id)}>
                                                        Remove
                                                    </RemoveButton>
                                                </ItemHeader>

                                                <ItemPrice>
                                                    ${itemPrice.toFixed(2)}
                                                    {item.discount > 0 && (
                                                        <OriginalPriceSmall>${item.price}</OriginalPriceSmall>
                                                    )}
                                                </ItemPrice>

                                                <QuantityControls>
                                                    <QuantityButton
                                                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                                    >
                                                        −
                                                    </QuantityButton>
                                                    <QuantityDisplay>{item.quantity}</QuantityDisplay>
                                                    <QuantityButton
                                                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                        disabled={item.quantity >= item.stock}
                                                    >
                                                        +
                                                    </QuantityButton>
                                                </QuantityControls>

                                                {item.quantity >= item.stock && (
                                                    <StockWarningSmall>
                                                        Maximum quantity reached
                                                    </StockWarningSmall>
                                                )}
                                            </ItemDetails>
                                        </ItemContent>
                                    </CartItem>
                                );
                            })}
                        </CartItemsList>
                    )}
                </ItemsContainer>

                {cartItems.length > 0 && (
                    <Footer>
                        <TotalSection>
                            <TotalLabel>Subtotal:</TotalLabel>
                            <TotalPrice>${getTotalPrice()}</TotalPrice>
                        </TotalSection>
                        <CheckoutButton onClick={handleCheckout}>
                            Proceed to Checkout
                        </CheckoutButton>
                        <ContinueButton onClick={onClose}>
                            Continue Shopping
                        </ContinueButton>
                    </Footer>
                )}
            </CartContainer>
        </>
    );
};

export default Cart;