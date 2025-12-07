import React from 'react';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';
import Navbar from './Navbar';
import Footer from './Footer';

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${props => props.theme.colors.background};
`;

const MainContent = styled.main`
  flex: 1;
`;

const StoreLayout = ({ cartItemsCount, onCartClick }) => {
    return (
        <AppContainer>
            <Navbar
                cartItemsCount={cartItemsCount}
                onCartClick={onCartClick}
            />

            <MainContent>
                <Outlet />
            </MainContent>

            <Footer />
        </AppContainer>
    );
};

export default StoreLayout;