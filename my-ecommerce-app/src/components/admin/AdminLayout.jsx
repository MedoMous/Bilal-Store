import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../../context/AuthContext.jsx';
import { logOut } from '../../services/authService.js';
import ThemeToggle from "../ThemeToggle.jsx";

const AdminContainer = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${props => props.theme.colors.background};
`;

const Sidebar = styled.aside`
  width: 250px;
  background: ${props => props.theme.colors.background};
  border-right: 1px solid ${props => props.theme.colors.border};
  padding: 2rem 0;
  position: fixed;
  height: 100vh;
  overflow-y: auto;
`;

const Logo = styled.div`
  padding: 0 1.5rem;
  margin-bottom: 2rem;
`;

const LogoText = styled.h2`
  color: ${props => props.theme.colors.text};
  font-size: 1.5rem;
  font-weight: bold;
`;

const MenuList = styled.nav`
  display: flex;
  flex-direction: column;
`;

const MenuItem = styled(Link)`
  padding: 1rem 1.5rem;
  color: ${props => props.theme.colors.text};
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  transition: all 0.3s;
  border-left: 3px solid transparent;
  
  &:hover {
    background: ${props => props.theme.colors.background};
    border-left-color: ${props => props.theme.colors.borderColor};
  }
  
  &.active {
    background: ${props => props.theme.colors.background};
    border-left-color: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.primary};
    font-weight: 600;
  }
`;

const MenuIcon = styled.span`
  font-size: 1.25rem;
`;

const LogoutButton = styled.button`
  margin: 2rem 1.5rem;
  padding: 0.75rem;
  background: ${props => props.theme.colors.error};
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    opacity: 0.8;
  }
`;

const MainContent = styled.main`
  margin-left: 250px;
  flex: 1;
  padding: 2rem;
`;

const Header = styled.header`
  background: ${props => props.theme.colors.surface};
  padding: 1.5rem 2rem;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 4px ${props => props.theme.colors.shadow};
`;

const HeaderTitle = styled.h1`
  color: ${props => props.theme.colors.text};
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const HeaderSubtitle = styled.p`
  color: ${props => props.theme.colors.textSecondary};
`;

const AdminLayout = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        if (window.confirm('Are you sure you want to logout?')) {
            try {
                await logOut();
                navigate('/');
            } catch (error) {
                alert('Error logging out');
            }
        }
    };


    return (
        <AdminContainer>
            <Sidebar>
                <Logo>
                    <LogoText>🛍️ Admin Panel</LogoText>
                </Logo>

                <MenuList>
                    <MenuItem to="/admin">
                        <MenuIcon>📊</MenuIcon>
                        Dashboard
                    </MenuItem>
                    <MenuItem to="/admin/productList">
                        <MenuIcon>📦</MenuIcon>
                        Products
                    </MenuItem>
                    <MenuItem to="/admin/orders">
                        <MenuIcon>🛒</MenuIcon>
                        Orders
                    </MenuItem>
                    <MenuItem to="/admin/customers">
                        <MenuIcon>👥</MenuIcon>
                        Customers
                    </MenuItem>
                    <MenuItem to="/">
                        <MenuIcon>🏠</MenuIcon>
                        Back to Store
                    </MenuItem>
                    <MenuItem>
                    <ThemeToggle/>
                    </MenuItem>
                </MenuList>

                <LogoutButton onClick={handleLogout}>
                    Logout
                </LogoutButton>
            </Sidebar>

            <MainContent>
                <Header>
                    <HeaderTitle>Admin Dashboard</HeaderTitle>
                    <HeaderSubtitle>
                        Welcome back, {currentUser?.displayName || 'Admin'}!
                    </HeaderSubtitle>
                </Header>
                <Outlet />
            </MainContent>
        </AdminContainer>
    );
};

export default AdminLayout;