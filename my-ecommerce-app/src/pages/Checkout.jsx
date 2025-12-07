import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { createOrder } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import { getUserProfile, updateShippingAddress } from '../services/userService';

const CheckoutContainer = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1rem;
`;

const PageTitle = styled.h1`
    font-size: 2.5rem;
    font-weight: bold;
    color: #1f2937;
    margin-bottom: 2rem;
    text-align: center;
`;

const CheckoutGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;

    @media (min-width: 768px) {
        grid-template-columns: 1fr 400px;
    }
`;

const FormSection = styled.div`
    background: white;
    padding: 2rem;
    border-radius: 0.5rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
    font-size: 1.5rem;
    font-weight: bold;
    color: #1f2937;
    margin-bottom: 1.5rem;
`;

const FormGroup = styled.div`
    margin-bottom: 1.5rem;
`;

const Label = styled.label`
    display: block;
    font-weight: 600;
    color: #374151;
    margin-bottom: 0.5rem;
`;

const Input = styled.input`
    width: 100%;
    padding: 0.75rem;
    border: 2px solid #e5e7eb;
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: border-color 0.3s;

    &:focus {
        outline: none;
        border-color: #2563eb;
    }

    &.error {
        border-color: #ef4444;
    }
`;

const ErrorText = styled.span`
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.25rem;
    display: block;
`;

const OrderSummary = styled.div`
    background: white;
    padding: 2rem;
    border-radius: 0.5rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    height: fit-content;
`;

const SummaryItem = styled.div`
    display: flex;
    justify-content: space-between;
    padding: 1rem 0;
    border-bottom: 1px solid #e5e7eb;
`;

const ItemName = styled.span`
    color: #374151;
`;

const ItemPrice = styled.span`
    font-weight: 600;
    color: #1f2937;
`;

const TotalSection = styled.div`
    display: flex;
    justify-content: space-between;
    padding: 1.5rem 0;
    font-size: 1.25rem;
    font-weight: bold;
`;

const PlaceOrderButton = styled.button`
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
`;

const EmptyCart = styled.div`
    text-align: center;
    padding: 4rem 2rem;
`;

const EmptyIcon = styled.div`
    font-size: 4rem;
    margin-bottom: 1rem;
`;

const BackButton = styled.button`
    background: white;
    color: #2563eb;
    border: 2px solid #2563eb;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    margin-top: 1rem;

    &:hover {
        background: #eff6ff;
    }
`;

const Checkout = ({ cartItems, onClearCart }) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        notes: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        }

        if (!formData.address.trim()) {
            newErrors.address = 'Address is required';
        }

        if (!formData.city.trim()) {
            newErrors.city = 'City is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => {
            const itemPrice = item.discount
                ? item.price * (1 - item.discount / 100)
                : item.price;
            return total + (itemPrice * item.quantity);
        }, 0).toFixed(2);
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const orderData = {
                customerName: formData.fullName,
                customerEmail: formData.email,
                customerPhone: formData.phone,
                shippingAddress: {
                    address: formData.address,
                    city: formData.city,
                    postalCode: formData.postalCode
                },
                items: cartItems,
                total: parseFloat(calculateTotal()),
                notes: formData.notes
            };

            await createOrder(orderData);

            // Clear cart
            onClearCart();

            // Show success message
            alert('🎉 Order placed successfully! We will contact you soon.');

            // Redirect to home
            navigate('/');
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <CheckoutContainer>
                <EmptyCart>
                    <EmptyIcon>🛒</EmptyIcon>
                    <h2>Your cart is empty</h2>
                    <p>Add some products to your cart before checking out</p>
                    <BackButton onClick={() => navigate('/products')}>
                        Continue Shopping
                    </BackButton>
                </EmptyCart>
            </CheckoutContainer>
        );
    }

    return (
        <CheckoutContainer>
            <PageTitle>Checkout</PageTitle>

            <CheckoutGrid>
                {/* Checkout Form */}
                <FormSection>
                    <SectionTitle>Shipping Information</SectionTitle>
                    <form onSubmit={handlePlaceOrder}>
                        <FormGroup>
                            <Label>Full Name *</Label>
                            <Input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleInputChange}
                                className={errors.fullName ? 'error' : ''}
                            />
                            {errors.fullName && <ErrorText>{errors.fullName}</ErrorText>}
                        </FormGroup>

                        <FormGroup>
                            <Label>Email *</Label>
                            <Input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className={errors.email ? 'error' : ''}
                            />
                            {errors.email && <ErrorText>{errors.email}</ErrorText>}
                        </FormGroup>

                        <FormGroup>
                            <Label>Phone Number *</Label>
                            <Input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className={errors.phone ? 'error' : ''}
                            />
                            {errors.phone && <ErrorText>{errors.phone}</ErrorText>}
                        </FormGroup>

                        <FormGroup>
                            <Label>Address *</Label>
                            <Input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                className={errors.address ? 'error' : ''}
                            />
                            {errors.address && <ErrorText>{errors.address}</ErrorText>}
                        </FormGroup>

                        <FormGroup>
                            <Label>City *</Label>
                            <Input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleInputChange}
                                className={errors.city ? 'error' : ''}
                            />
                            {errors.city && <ErrorText>{errors.city}</ErrorText>}
                        </FormGroup>

                        <FormGroup>
                            <Label>Postal Code</Label>
                            <Input
                                type="text"
                                name="postalCode"
                                value={formData.postalCode}
                                onChange={handleInputChange}
                            />
                        </FormGroup>

                        <FormGroup>
                            <Label>Order Notes (Optional)</Label>
                            <Input
                                type="text"
                                name="notes"
                                value={formData.notes}
                                onChange={handleInputChange}
                                placeholder="Any special instructions?"
                            />
                        </FormGroup>
                    </form>
                </FormSection>

                {/* Order Summary */}
                <OrderSummary>
                    <SectionTitle>Order Summary</SectionTitle>

                    {cartItems.map(item => {
                        const itemPrice = item.discount
                            ? item.price * (1 - item.discount / 100)
                            : item.price;

                        return (
                            <SummaryItem key={item.id}>
                                <ItemName>
                                    {item.name} x {item.quantity}
                                </ItemName>
                                <ItemPrice>${(itemPrice * item.quantity).toFixed(2)}</ItemPrice>
                            </SummaryItem>
                        );
                    })}

                    <TotalSection>
                        <span>Total:</span>
                        <span>${calculateTotal()}</span>
                    </TotalSection>

                    <PlaceOrderButton
                        onClick={handlePlaceOrder}
                        disabled={loading}
                    >
                        {loading ? 'Placing Order...' : 'Place Order'}
                    </PlaceOrderButton>
                </OrderSummary>
            </CheckoutGrid>
        </CheckoutContainer>
    );
};

export default Checkout;