import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { logOut } from '../services/authService';
import ThemeToggle from './ThemeToggle';
import {isUserAdmin} from "../services/userService.js";
const NavbarContainer = styled.nav`
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 50;
`;

const NavContent = styled.div`
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 4rem;
`;

const Logo = styled(Link)`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: white;

    &:hover {
        color: #bfdbfe;
    }
`;

const LogoIcon = styled.span`
    font-size: 1.5rem;
`;

const BrandName = styled.span`
    font-size: 1.25rem;
    font-weight: bold;
    transition: color 0.3s;
`;

const NavLinks = styled.div`
    display: none;
    gap: 2rem;
    align-items: center;

    @media (min-width: 768px) {
        display: flex;
    }
`;

const NavLink = styled(Link)`
    color: white;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s;

    &:hover {
        color: #bfdbfe;
    }
`;

const CartButton = styled.button`
    background: white;
    color: #667eea;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: all 0.3s;

    &:hover {
        background: #eff6ff;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px #667eea;
    }
`;

const CartIcon = styled.span`
    font-size: 1.25rem;
`;

const CartBadge = styled.span`
    background: #ef4444;
    color: white;
    font-size: 0.75rem;
    border-radius: 9999px;
    height: 1.25rem;
    width: 1.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const MobileMenu = styled.div`
    display: flex;
    flex-direction: column;
    padding: 0 1rem 0.75rem;
    gap: 0.5rem;

    @media (min-width: 768px) {
        display: none;
    }
`;

const MobileNavLink = styled(Link)`
    color: white;
    text-decoration: none;
    display: block;
    transition: color 0.3s;

    &:hover {
        color: #bfdbfe;
    }
`;
const LogoutButton = styled.button`
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid rgba(255, 255, 255, 0.3);
    transition: all 0.3s;

    &:hover {
        background-color: white;
        color: #667eea;
        box-shadow: 0 5px 15px #667eea;
    }
`;

const LogInSignInContainer = styled.div`
    display: flex;
    width: fit-content;
    height: fit-content;
    gap: 2px;
    padding: 0.5rem;
    @media{
        min-width: fit-content;
    }
`;
const LoginButton = styled(Link)`
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 600;
    text-decoration: none;
    border: 1px solid rgba(255, 255, 255, 0.3);
    transition: all 0.3s;
    display: flex;
    align-items: center;

    &:hover {
        background-color: white;
        color: #667eea;
        box-shadow: 0 5px 15px #667eea;
    }
`;

const SignupButton = styled(Link)`
    background-color: white;
    color: #667eea;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-weight: 600;
    text-decoration: none;
    border: 1px solid white;
    transition: all 0.3s;
    display: flex;
    align-items: center;

    &:hover {
        background: rgba(255, 255, 255, 0.2);
        color: white;
        box-shadow: 0 5px 15px #667eea;
    }
`;
const Navbar = ({ cartItemsCount, onCartClick }) => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        if (window.confirm('Are you sure you want to logout?')) {
            try {
                await logOut();
                alert('✅ Logged out successfully!');
                navigate('/');
            } catch (error) {
                alert('❌ Error logging out');
            }
        }
    };

    return (
        <NavbarContainer>
            <NavContent>
                <Logo to="/">
                    <LogoIcon>🛍️</LogoIcon>
                    <BrandName>Bilal Store</BrandName>
                </Logo>

                <NavLinks>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/products">Products</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                    {currentUser && (
                        <NavLink to="/profile">Profile</NavLink>
                    )}
                    {isUserAdmin(currentUser) ? (
                        <NavLink to="/admin">Admin</NavLink>
                    ) : null}
                </NavLinks>
                <LogInSignInContainer>
                    {currentUser ? (
                        <LogoutButton onClick={handleLogout}>Log out</LogoutButton>
                    ) : (
                        <>
                            <LoginButton to="/login">Log in</LoginButton>
                            <SignupButton to="/signup">Sign Up</SignupButton>
                        </>
                    )}
                </LogInSignInContainer>
                <CartButton onClick={onCartClick}>
                    <CartIcon>🛒</CartIcon>
                    <span>Cart</span>
                    {cartItemsCount > 0 && (
                        <CartBadge>{cartItemsCount}</CartBadge>
                    )}
                </CartButton>
                <ThemeToggle />
            </NavContent>

            <MobileMenu>
                <MobileNavLink to="/">Home</MobileNavLink>
                <MobileNavLink to="/products">Products</MobileNavLink>
                <MobileNavLink to="/about">About</MobileNavLink>
                <MobileNavLink to="/contact">Contact</MobileNavLink>
                <LogInSignInContainer>
                    {currentUser ? (
                        <LogoutButton onClick={handleLogout}>Log out</LogoutButton>
                    ) : (
                        <>
                            <LoginButton to="/login">Log in</LoginButton>
                            <SignupButton to="/signup">Sign Up</SignupButton>
                        </>
                    )}
                </LogInSignInContainer>
            </MobileMenu>
        </NavbarContainer>
    );
};

export default Navbar;