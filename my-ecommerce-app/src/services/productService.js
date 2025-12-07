import {
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Collection reference
const productsCollection = collection(db, 'products');

// Get all products
export const getAllProducts = async () => {
    try {
        const querySnapshot = await getDocs(productsCollection);
        const products = [];

        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return products;
    } catch (error) {
        console.error('Error getting products:', error);
        throw error;
    }
};

// Get single product by ID
export const getProductById = async (productId) => {
    try {
        const productDoc = doc(db, 'products', productId);
        const productSnapshot = await getDoc(productDoc);

        if (productSnapshot.exists()) {
            return {
                id: productSnapshot.id,
                ...productSnapshot.data()
            };
        } else {
            throw new Error('Product not found');
        }
    } catch (error) {
        console.error('Error getting product:', error);
        throw error;
    }
};

// Get products by category
export const getProductsByCategory = async (category) => {
    try {
        const q = query(productsCollection, where('category', '==', category));
        const querySnapshot = await getDocs(q);
        const products = [];

        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return products;
    } catch (error) {
        console.error('Error getting products by category:', error);
        throw error;
    }
};

// Add new product (Admin only)
export const addProduct = async (productData) => {
    try {
        const docRef = await addDoc(productsCollection, {
            ...productData,
            createdAt: new Date().toISOString()
        });

        return {
            id: docRef.id,
            ...productData
        };
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

// Update product (Admin only)
export const updateProduct = async (productId, updatedData) => {
    try {
        const productDoc = doc(db, 'products', productId);
        await updateDoc(productDoc, {
            ...updatedData,
            updatedAt: new Date().toISOString()
        });

        return {
            id: productId,
            ...updatedData
        };
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

// Delete product (Admin only)
export const deleteProduct = async (productId) => {
    try {
        const productDoc = doc(db, 'products', productId);
        await deleteDoc(productDoc);
        return productId;
    } catch (error) {
        console.error('Error deleting product:', error);
        throw error;
    }
};


export const searchProducts = async (searchTerm) => {
    try {
        const allProducts = await getAllProducts();

        // Filter products that match the search term
        const filteredProducts = allProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.description?.toLowerCase().includes(searchTerm.toLowerCase())
        );

        return filteredProducts;
    } catch (error) {
        console.error('Error searching products:', error);
        throw error;
    }
};