import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { getAllProducts } from '../../services/productService.js';
import { getAllOrders } from '../../services/orderService.js';

const DashboardContainer = styled.div``;

const StatsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
`;

const StatCard = styled.div`
    background: ${props => props.theme.colors.surface};
    padding: 1.5rem;
    border-radius: 0.5rem;
    box-shadow: 0 2px 4px ${props => props.theme.colors.shadow};
    border-left: 4px solid ${props => props.color || props.theme.colors.primary};
`;

const StatIcon = styled.div`
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
`;

const StatLabel = styled.p`
    color: ${props => props.theme.colors.textSecondary};
    font-size: 0.875rem;
    margin-bottom: 0.25rem;
`;

const StatValue = styled.h3`
  color: ${props => props.theme.colors.text};
  font-size: 2rem;
  font-weight: bold;
`;

const Section = styled.div`
    background: ${props => props.theme.colors.surface};
    padding: 1.5rem;
    border-radius: 0.5rem;
    box-shadow: 0 2px 4px ${props => props.theme.colors.shadow};
    margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
    color: ${props => props.theme.colors.text};
    font-size: 1.5rem;
    margin-bottom: 1rem;
`;

const RecentOrdersList = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

const OrderItem = styled.div`
    padding: 1rem;
    border: 1px solid ${props => props.theme.colors.border};
    border-radius: 0.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const OrderInfo = styled.div``;

const OrderId = styled.p`
    color: ${props => props.theme.colors.text};
    font-weight: 600;
    margin-bottom: 0.25rem;
`;

const OrderDate = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  font-size: 0.875rem;
`;

const OrderAmount = styled.span`
  color: ${props => props.theme.colors.primary};
  font-size: 1.25rem;
  font-weight: bold;
`;

const LoadingText = styled.p`
  color: ${props => props.theme.colors.textSecondary};
  text-align: center;
  padding: 2rem;
`;

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0,
        pendingOrders: 0
    });
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);

            // Load products
            const products = await getAllProducts();

            // Load orders
            const orders = await getAllOrders();

            // Calculate stats
            const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
            const pendingOrders = orders.filter(order => order.status === 'pending').length;

            setStats({
                totalProducts: products.length,
                totalOrders: orders.length,
                totalRevenue: totalRevenue,
                pendingOrders: pendingOrders
            });

            // Get 5 most recent orders
            setRecentOrders(orders.slice(0, 5));

        } catch (error) {
            console.error('Error loading dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return <LoadingText>Loading dashboard...</LoadingText>;
    }

    return (
        <DashboardContainer>
            <StatsGrid>
                <StatCard color="#3b82f6">
                    <StatIcon>📦</StatIcon>
                    <StatLabel>Total Products</StatLabel>
                    <StatValue>{stats.totalProducts}</StatValue>
                </StatCard>

                <StatCard color="#10b981">
                    <StatIcon>🛒</StatIcon>
                    <StatLabel>Total Orders</StatLabel>
                    <StatValue>{stats.totalOrders}</StatValue>
                </StatCard>

                <StatCard color="#f59e0b">
                    <StatIcon>💰</StatIcon>
                    <StatLabel>Total Revenue</StatLabel>
                    <StatValue>${stats.totalRevenue.toFixed(2)}</StatValue>
                </StatCard>

                <StatCard color="#ef4444">
                    <StatIcon>⏳</StatIcon>
                    <StatLabel>Pending Orders</StatLabel>
                    <StatValue>{stats.pendingOrders}</StatValue>
                </StatCard>
            </StatsGrid>

            <Section>
                <SectionTitle>Recent Orders</SectionTitle>

                {recentOrders.length === 0 ? (
                    <p style={{ textAlign: 'center', color: '#6b7280' }}>No orders yet</p>
                ) : (
                    <RecentOrdersList>
                        {recentOrders.map((order) => (
                            <OrderItem key={order.id}>
                                <OrderInfo>
                                    <OrderId>Order #{order.id.slice(0, 8)}</OrderId>
                                    <OrderDate>{formatDate(order.createdAt)}</OrderDate>
                                </OrderInfo>
                                <OrderAmount>${order.total.toFixed(2)}</OrderAmount>
                            </OrderItem>
                        ))}
                    </RecentOrdersList>
                )}
            </Section>
        </DashboardContainer>
    );
};

export default Dashboard;