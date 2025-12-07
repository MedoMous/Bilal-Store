import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { addProduct, deleteProduct, getAllProducts, updateProduct } from "../../services/productService.js";

const Container = styled.div`
  padding: 0;
  width: 100%;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const PageTitle = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => props.theme.colors.text};
  margin: 0;
`;

const AddProductButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: none;
  backdrop-filter: blur(10px);  
  color: ${props => props.theme.colors.primary};
  border: 0.25px solid #667eea;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background: ${props => props.theme.colors.textSecondary};
    cursor: not-allowed;
    transform: none;
  }
`;

const ProductsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ProductCard = styled.div`
  display: flex;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: 0.75rem;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px ${props => props.theme.colors.shadow};

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    border: 1px solid #667eea;  
  }
`;

const ProductImageContainer = styled.div`
  width: 200px;
  min-width: 200px;
  height: 200px;
  background: ${props => props.theme.colors.background};
  overflow: hidden;
  position: relative;
  
  @media (max-width: 768px) {
    width: 150px;
    min-width: 150px;
    height: 150px;
  }
`;

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
  
  ${ProductCard}:hover & {
    transform: scale(1.05);
  }
`;

const ProductInfo = styled.div`
  flex: 1;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const ProductHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 0.75rem;
`;

const ProductDetails = styled.div`
  flex: 1;
`;

const Category = styled.span`
  display: inline-block;
  font-size: 0.75rem;
  color: #667eea;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
`;

const ProductName = styled.h3`
  font-size: 1.25rem;
  font-weight: bold;
  color: ${props => props.theme.colors.text};
  margin: 0 0 0.5rem 0;
`;

const ProductDescription = styled.p`
  font-size: 0.875rem;
  color: ${props => props.theme.colors.textSecondary};
  line-height: 1.5;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const ProductFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const ProductMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
`;

const ProductPrice = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a9143;
`;

const StockBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.375rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 600;
  background: ${props => props.inStock ? '#d1fae5' : '#fee2e2'};
  color: ${props => props.inStock ? '#065f46' : '#991b1b'};
`;

const ProductActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1rem;
  border: 0.25px solid #667eea;
  border-radius: 0.5rem;
  font-weight: 500;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  gap: 0.375rem;
  
  ${props => props.variant === 'delete' && `
    background: none;
    color: #764ba2;
    &:hover {
      background: #fecaca;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px ${props => props.theme.colors.shadow};
    }
  `}
  
  ${props => props.variant === 'toggle' && `
    background: #dbeafe;
    color: #2563eb;
    
    &:hover {
      background: #bfdbfe;
    }
  `}
  
  ${props => props.variant === 'edit' && `
    background: #f3e8ff;
    color: #7c3aed;
    
    &:hover {
      background: #e9d5ff;
    }
  `}
`;

const LoadingSpinner = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-height: 400px;
  gap: 1rem;
`;

const Spinner = styled.div`
  width: 3rem;
  height: 3rem;
  border: 4px solid ${props => props.theme.colors.border};
  border-top-color: ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

const LoadingText = styled.p`
  font-size: 1.125rem;
  color: ${props => props.theme.colors.textSecondary};
`;

const ErrorMessage = styled.div`
  background: #fee2e2;
  color: #dc2626;
  padding: 1rem 1.5rem;
  border-radius: 0.5rem;
  margin: 1.5rem 0;
  text-align: center;
  border: 1px solid #fecaca;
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

const EmptyTitle = styled.h2`
  font-size: 1.5rem;
  color: ${props => props.theme.colors.text};
  margin-bottom: 0.5rem;
`;

const EmptyText = styled.p`
  font-size: 1rem;
`;

const DiscountBadge = styled.span`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: #ef4444;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: bold;
`;

// ==================== Component ====================

const ProductCardItem = ({ product, onDelete, onToggleStock, onEdit }) => {
    return (
        <ProductCard>
            <ProductImageContainer>
                <ProductImage
                    src={product.imageUrl}
                    alt={product.name}
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                    }}
                />
                {product.discount > 0 && (
                    <DiscountBadge>-{product.discount}%</DiscountBadge>
                )}
            </ProductImageContainer>

            <ProductInfo>
                <div>
                    <ProductHeader>
                        <ProductDetails>
                            {product.category && <Category>{product.category}</Category>}
                            <ProductName>{product.name}</ProductName>
                        </ProductDetails>
                    </ProductHeader>
                    <ProductDescription>
                        {product.description || 'No description available'}
                    </ProductDescription>
                </div>

                <ProductFooter>
                    <ProductMeta>
                        <ProductPrice>${product.price?.toFixed(2) || '0.00'}</ProductPrice>
                        <StockBadge inStock={product.stock > 0}>
                            {product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}
                        </StockBadge>
                    </ProductMeta>

                    <ProductActions>
                        <ActionButton
                            variant="edit"
                            onClick={() => onEdit(product)}
                            title="Edit product"
                        >
                            ✏️ Edit
                        </ActionButton>
                        <ActionButton
                            variant="toggle"
                            onClick={() => onToggleStock(product)}
                            title={product.stock > 0 ? 'Mark as out of stock' : 'Restore stock'}
                        >
                            {product.stock > 0 ? '⏸️ Disable' : '▶️ Enable'}
                        </ActionButton>
                        <ActionButton
                            variant="delete"
                            onClick={() => onDelete(product.id, product.name)}
                            title="Delete product"
                        >
                            🗑️ Delete
                        </ActionButton>
                    </ProductActions>
                </ProductFooter>
            </ProductInfo>
        </ProductCard>
    );
};

const ProductManagement = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const allProducts = await getAllProducts();
            setProducts(allProducts);
            setError(null);
        } catch(err) {
            console.error('Error loading products:', err);
            setError('Failed to load products. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (productId, productName) => {
        if (!window.confirm(`Delete "${productName}"? This cannot be undone.`)) {
            return;
        }

        try {
            await deleteProduct(productId);
            alert('✅ Product deleted successfully!');
            await loadProducts();
        } catch(err) {
            console.error('Error deleting product:', err);
            alert('❌ Failed to delete product');
        }
    };

    const handleToggleStock = async (product) => {
        try {
            const newStock = product.stock > 0 ? 0 : 100;
            await updateProduct(product.id, { stock: newStock });
            alert(`✅ Stock updated to ${newStock}`);
            await loadProducts();
        } catch(err) {
            console.error('Error updating stock:', err);
            alert('❌ Failed to update stock');
        }
    };

    const handleEdit = (product) => {
        console.log('Edit product:', product);
        alert('Edit functionality coming soon!');
    };

    const handleAdd = () => {
        console.log('Add new product');
        alert('Add product functionality coming soon!');
    };

    if (loading) {
        return (
            <Container>
                <LoadingSpinner>
                    <Spinner />
                    <LoadingText>Loading products...</LoadingText>
                </LoadingSpinner>
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <ErrorMessage>
                    <strong>Error:</strong> {error}
                </ErrorMessage>
            </Container>
        );
    }

    return (
        <Container>
            <Header>
                <PageTitle>Product Management ({products.length})</PageTitle>
                <AddProductButton onClick={handleAdd}>
                    <span>➕</span>
                    Add New Product
                </AddProductButton>
            </Header>

            {products.length === 0 ? (
                <EmptyState>
                    <EmptyIcon>📦</EmptyIcon>
                    <EmptyTitle>No Products Found</EmptyTitle>
                    <EmptyText>Start by adding your first product!</EmptyText>
                </EmptyState>
            ) : (
                <ProductsList>
                    {products.map(product => (
                        <ProductCardItem
                            key={product.id}
                            product={product}
                            onDelete={handleDelete}
                            onToggleStock={handleToggleStock}
                            onEdit={handleEdit}
                        />
                    ))}
                </ProductsList>
            )}
        </Container>
    );
};

export default ProductManagement;