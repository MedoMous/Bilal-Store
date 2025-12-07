import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { getAllProducts, searchProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import {lightTheme as theme} from "../context/ThemeContext.jsx";

const ProductsContainer = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: bold;
  color:${props => props.theme.colors.text};
  margin-bottom: 2rem;
  text-align: center;
`;

const FilterSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: ${props => props.theme.background};
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px ${props => props.theme.colors.shadow};  
`;

const SearchInput = styled.input`
    flex: 1;
    min-width: 250px;
    padding: 0.75rem 1rem;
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

    &::placeholder {
        color: ${props => props.theme.colors.textSecondary};
    }
`;

const FilterSelect = styled.select`
  padding: 0.75rem 1rem;
  border: 2px solid ${props => props.theme.colors.border};
  border-radius: 0.5rem;
  font-size: 1rem;
  background: ${props => props.theme.surface};
  color: ${props => props.theme.colors.text};  
  cursor: pointer;
  transition: border-color 0.3s;
  
  &:focus {
    outline: none;
    border-color: #667eea;
  }
`;

const SortSelect = styled(FilterSelect)`
    background: ${props => props.theme.surface};
    border: 0.25px solid ${props => props.theme.colors.border};
    color: ${props => props.theme.colors.text};
    &:hover{
        border-color: ${props => props.theme.colors.borderFocus};
    }
`;

const ResultsInfo = styled.div`
  margin-bottom: 1.5rem;
  color: ${props => props.theme.colors.textSecondary};
  font-size: 1rem;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
`;

const NoResults = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: ${props => props.theme.colors.textSecondary};
`;

const NoResultsIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`;

const Products = ({ onAddToCart }) => {
    const [allProducts, setAllProducts] = useState([]);
    const [displayedProducts, setDisplayedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('name');

    // Load products on mount
    useEffect(() => {
        loadProducts();
    }, []);

    // Filter and sort products when filters change
    useEffect(() => {
        filterAndSortProducts();
    }, [allProducts, searchTerm, selectedCategory, sortBy]);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const products = await getAllProducts();
            setAllProducts(products);
            setError(null);
        } catch (err) {
            console.error('Error loading products:', err);
            setError('Failed to load products. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const filterAndSortProducts = () => {
        let filtered = [...allProducts];

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by category
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(product => product.category === selectedCategory);
        }

        // Sort products
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'name':
                    return a.name.localeCompare(b.name);
                default:
                    return 0;
            }
        });

        setDisplayedProducts(filtered);
    };

    // Get unique categories
    const categories = ['all', ...new Set(allProducts.map(p => p.category))];

    if (loading) {
        return <Loading message="Loading products..." />;
    }

    if (error) {
        return (
            <ProductsContainer>
                <div style={{
                    background: theme.colors.background,
                    color: '#dc2626',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    textAlign: 'center'
                }}>
                    {error}
                </div>
            </ProductsContainer>
        );
    }

    return (
        <ProductsContainer>
            <PageTitle>Our Products</PageTitle>

            {/* Filters */}
            <FilterSection>
                <SearchInput
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <FilterSelect
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    {categories.map(category => (
                        <option key={category} value={category}
                                style={{
                                    background: theme.colors.background,
                                    color: theme.colors.textSecondary,
                                    border: '0.25 px solid' + theme.colors.border,
                        }}>
                            {category === 'all' ? 'All Categories' : category}

                        </option>
                    ))}
                </FilterSelect>

                <SortSelect
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="name">Sort by Name</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                </SortSelect>
            </FilterSection>

            {/* Results Info */}
            <ResultsInfo>
                Showing {displayedProducts.length} of {allProducts.length} products
            </ResultsInfo>

            {/* ProductManagement Grid */}
            {displayedProducts.length > 0 ? (
                <ProductsGrid>
                    {displayedProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </ProductsGrid>
            ) : (
                <NoResults>
                    <NoResultsIcon>🔍</NoResultsIcon>
                    <h2>No products found</h2>
                    <p>Try adjusting your search or filters</p>
                </NoResults>
            )}
        </ProductsContainer>
    );
};

export default Products;