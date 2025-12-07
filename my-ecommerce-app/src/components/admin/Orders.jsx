import React from 'react';
import {getAllOrders} from "../../services/orderService.js";
import PageTitle from "./ProductManagement.jsx"
import styled from 'styled-components';
import {useState , useEffect} from 'react'

const Container = styled.div`
  padding: 0;
  width: 100%;
`;
const MainContent = styled.div`
    display: flex;
    width: 100%;
    flex-direction: column;
    justify-content: center;
`
const OrderCard = styled.div`
    display: flex;
    background: ${props => props.theme.colors.background};
    color: ${props => props.theme.colors.text};
    border: 1px solid ${props => props.theme.colors.border};
    flex-direction: row;
`;
const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
`;
const ApproveButton = styled.button`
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
const Orders = () => {
    const [orders , setOrders] = useState([]);
    const [loading , setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadOrders();
    }, []);
    const loadOrders = async () => {
        try{
            setLoading(true);
            const allOrders = await getAllOrders();

        }
    }
    return(
        <Container>
            <Header>
                <PageTitle>Orders List</PageTitle>
            </Header>
           <MainContent>

           </MainContent>
        </Container>
    )
}
