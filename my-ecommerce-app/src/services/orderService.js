import {
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    query,
    where,
    orderBy
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Collection reference
const ordersCollection = collection(db, 'orders');

// Create new order
export const createOrder = async (orderData) => {
    try {
        const docRef = await addDoc(ordersCollection, {
            ...orderData,
            status: 'pending',
            createdAt: new Date().toISOString()
        });

        return {
            id: docRef.id,
            ...orderData,
            status: 'pending'
        };
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

// Get all orders (Admin only)
export const getAllOrders = async () => {
    try {
        const q = query(ordersCollection, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const orders = [];

        querySnapshot.forEach((doc) => {
            orders.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return orders;
    } catch (error) {
        console.error('Error getting orders:', error);
        throw error;
    }
};

// Get orders by user email
export const getOrdersByEmail = async (email) => {
    try {
        const q = query(
            ordersCollection,
            where('customerEmail', '==', email),
            orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const orders = [];

        querySnapshot.forEach((doc) => {
            orders.push({
                id: doc.id,
                ...doc.data()
            });
        });

        return orders;
    } catch (error) {
        console.error('Error getting user orders:', error);
        throw error;
    }
};

// Get single order by ID
export const getOrderById = async (orderId) => {
    try {
        const orderDoc = doc(db, 'orders', orderId);
        const orderSnapshot = await getDoc(orderDoc);

        if (orderSnapshot.exists()) {
            return {
                id: orderSnapshot.id,
                ...orderSnapshot.data()
            };
        } else {
            throw new Error('Order not found');
        }
    } catch (error) {
        console.error('Error getting order:', error);
        throw error;
    }
};