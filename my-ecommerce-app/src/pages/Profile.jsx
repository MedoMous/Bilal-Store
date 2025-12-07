import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { updateProfile } from 'firebase/auth';
import { auth } from '../firebase/config';
import { getOrdersByEmail } from '../services/orderService';
import { getUserProfile, updateUserProfile } from '../services/userService';
import {lightTheme as theme} from "../context/ThemeContext.jsx";

const Container = styled.div`
    max-width: 1200px;
    margin: 2rem auto;
    padding: 0 1rem;
`;

const PageTitle = styled.h1`
    font-size: 2.5rem;
    font-weight: bold;
    color: ${props =>props.theme.colors.text};
    margin-bottom: 2rem;
`;

const Grid = styled.div`
    display: grid;
    grid-template-columns: 1fr;
    gap: 2rem;

    @media (min-width: 768px) {
        grid-template-columns: 300px 1fr;
    }
`;

const Sidebar = styled.div`
    background: ${props => props.theme.colors.background};
    padding: 2rem;
    border-radius: 0.5rem;
    height: fit-content;
    box-shadow: 0 2px 4px ${props => props.theme.colors.shadow};
`;

const UserInfo = styled.div`
    text-align: center;
    margin-bottom: 2rem;
`;

const Avatar = styled.div`
    width: 100px;
    height: 100px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    color: white;
    margin: 0 auto 1rem;
`;

const UserName = styled.h2`
    font-size: 1.5rem;
    font-weight: bold;
    color: ${props => props.theme.colors.text};
    margin-bottom: 0.5rem;
`;

const UserEmail = styled.p`
    color: ${props => props.theme.colors.textSecondary};
    font-size: 0.875rem;
`;

const MenuList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

const MenuItem = styled.button`
    background: none;
    backdrop-filter: blur(10px);
    color: ${props => props.active ? '#764ba2' : '#6b7280'};
    padding: 0.75rem 1rem;
    border: 0.25px solid #667eea;
    border-radius: 0.5rem;
    text-align: left;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
        background: #eff6ff;
    }
`;

const MainContent = styled.div`
    background: ${props => props.theme.colors.background};
    padding: 2rem;
    border-radius: 0.5rem;
    box-shadow: 0 2px 4px ${props => props.theme.colors.shadow};
`;

const SectionTitle = styled.h2`
    font-size: 1.5rem;
    font-weight: bold;
    color: ${props => props.theme.colors.text};
    margin-bottom: 1.5rem;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
`;

const FormGroup = styled.div``;

const Label = styled.label`
    display: block;
    font-weight: 600;
    color: ${props => props.theme.colors.text};
    margin-bottom: 0.5rem;
`;

const Input = styled.input`
    width: 100%;
    padding: 0.75rem;
    border: 2px solid ${props => props.theme.colors.border};
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: border-color 0.3s;

    &:focus {
        outline: none;
        border-color: ${props => props.theme.colors.borderFocus};
    }

    &:disabled {
        background: #f3f4f6;
        cursor: not-allowed;
    }
`;

const Button = styled.button`
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.5rem;
    font-weight: bold;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
    width: fit-content;

    &:hover {
        background: none;
        backdrop-filter: blur(10px);
        border: 0.25px solid #667eea;
        color: #764ba2;
    }

    &:disabled {
        background: #9ca3af;
        cursor: not-allowed;
    }
`;

const OrdersList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const OrderCard = styled.div`
    border: 1px solid ${props => props.theme.colors.border};
    border-radius: 0.5rem;
    padding: 1.5rem;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
        border-color: ${props => props.theme.colors.borderFocus};
        box-shadow: 0 2px 8px ${props => props.theme.colors.shadow};
    }
`;

const OrderHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: start;
    margin-bottom: 1rem;
`;

const OrderInfo = styled.div``;

const OrderId = styled.p`
    font-size: 0.875rem;
    color: ${props => props.theme.colors.textSecondary};
    margin-bottom: 0.25rem;
`;

const OrderDate = styled.p`
    font-size: 0.875rem;
    color: ${props => props.theme.colors.textSecondary};
`;

const OrderStatus = styled.span`
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 600;
    background: ${props => {
        switch(props.status) {
            case 'pending': return theme.colors.primary;
            case 'processing': return theme.colors.primary;
            case 'shipped': return theme.colors.primary;
            case 'delivered': return theme.colors.primary;
            default: return theme.colors.primary;
        }
    }};
    color: ${props => {
        switch(props.status) {
            case 'pending': return theme.colors.secondary;
            case 'processing': return theme.colors.secondary;
            case 'shipped': return theme.colors.secondary;
            case 'delivered': return theme.colors.secondary;
            default: return theme.colors.secondary;
        }
    }};
`;

const OrderItems = styled.div`
    color: #6b7280;
    font-size: 0.875rem;
    margin-bottom: 1rem;
`;

const OrderTotal = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
`;

const TotalLabel = styled.span`
    font-weight: 600;
    color: ${props => props.theme.colors.text};
`;

const TotalAmount = styled.span`
    font-size: 1.25rem;
    font-weight: bold;
    color: #1a9143;
`;

const EmptyState = styled.div`
    text-align: center;
    padding: 4rem 2rem;
    color: ${props => props.theme.colors.textSecondary};
`;

const EmptyIcon = styled.div`
    font-size: 4rem;
    margin-bottom: 1rem;
`;
const InputNameEmail = styled.input`
    width: 100%;
    padding: 0.75rem;
    background: ${props => props.theme.colors.surface};
    color: ${props => props.theme.colors.text};
    border: 2px solid ${props => props.theme.colors.border};
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: border-color 0.3s;

    &:focus {
        outline: none;
        border-color: ${props => props.theme.colors.borderFocus};
    }
`;

const Profile = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('profile');
    const [loading, setLoading] = useState(false);
    const [orders, setOrders] = useState([]);
    const [formData, setFormData] = useState({
        displayName: '',
        email: ''
    });

    useEffect(() => {
        if (!currentUser) {
            navigate('/login');
            return;
        }

        setFormData({
            displayName: currentUser.displayName || '',
            email: currentUser.email || ''
        });

        loadOrders();
    }, [currentUser, navigate]);

    const loadOrders = async () => {
        if (!currentUser) return;

        try {
            const userOrders = await getOrdersByEmail(currentUser.email);
            setOrders(userOrders);
        } catch (error) {
            console.error('Error loading orders:', error);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await updateProfile(auth.currentUser, {
                displayName: formData.displayName
            });
            alert('✅ Profile updated successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            alert('❌ Error updating profile');
        } finally {
            setLoading(false);
        }
    };

    const getInitials = (name) => {
        if (!name) return '?';
        return name.charAt(0).toUpperCase();
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (!currentUser) {
        return null;
    }

    return (
        <Container>
            <PageTitle>My Account</PageTitle>

            <Grid>
                <Sidebar>
                    <UserInfo>
                        <Avatar>{getInitials(currentUser.displayName)}</Avatar>
                        <UserName>{currentUser.displayName || 'User'}</UserName>
                        <UserEmail>{currentUser.email}</UserEmail>
                    </UserInfo>

                    <MenuList>
                        <MenuItem
                            active={activeTab === 'profile'}
                            onClick={() => setActiveTab('profile')}
                        >
                            👤 Profile Settings
                        </MenuItem>
                        <MenuItem
                            active={activeTab === 'orders'}
                            onClick={() => setActiveTab('orders')}
                        >
                            📦 Order History
                        </MenuItem>
                    </MenuList>
                </Sidebar>

                {/* Main Content */}
                <MainContent>
                    {activeTab === 'profile' && (
                        <>
                            <SectionTitle>Profile Settings</SectionTitle>
                            <Form onSubmit={handleUpdateProfile}>
                                <FormGroup>
                                    <Label>Full Name</Label>
                                    <InputNameEmail
                                        type="text"
                                        name="displayName"
                                        value={formData.displayName}
                                        onChange={handleInputChange}
                                    />
                                </FormGroup>

                                <FormGroup>
                                    <Label>Email</Label>
                                    <InputNameEmail
                                        style={{
                                            cursor: 'disable',
                                        }}
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        disabled
                                    />
                                    <p style={{
                                        fontSize: '0.875rem',
                                        color: theme.colors.textSecondary,
                                        marginTop: '0.5rem'
                                    }}>
                                        Email cannot be changed
                                    </p>
                                </FormGroup>

                                <Button type="submit" disabled={loading}>
                                    {loading ? 'Updating...' : 'Update Profile'}
                                </Button>
                            </Form>
                        </>
                    )}

                    {activeTab === 'orders' && (
                        <>
                            <SectionTitle>Order History</SectionTitle>

                            {orders.length === 0 ? (
                                <EmptyState>
                                    <EmptyIcon>📦</EmptyIcon>
                                    <h3>No orders yet</h3>
                                    <p>Start shopping to see your orders here!</p>
                                    <Button onClick={() => navigate('/products')} style={{margin: '1rem auto'}}>
                                        Browse Products
                                    </Button>
                                </EmptyState>
                            ) : (
                                <OrdersList>
                                    {orders.map((order) => (
                                        <OrderCard key={order.id}>
                                            <OrderHeader>
                                                <OrderInfo>
                                                    <OrderId>Order #{order.id.slice(0, 8)}</OrderId>
                                                    <OrderDate>{formatDate(order.createdAt)}</OrderDate>
                                                </OrderInfo>
                                                <OrderStatus status={order.status}>
                                                    {order.status}
                                                </OrderStatus>
                                            </OrderHeader>

                                            <OrderItems>
                                                {order.items.length} item(s)
                                            </OrderItems>

                                            <OrderTotal>
                                                <TotalLabel>Total:</TotalLabel>
                                                <TotalAmount>${order.total.toFixed(2)}</TotalAmount>
                                            </OrderTotal>
                                        </OrderCard>
                                    ))}
                                </OrdersList>
                            )}
                        </>
                    )}
                </MainContent>
            </Grid>
        </Container>
    );
};

export default Profile;