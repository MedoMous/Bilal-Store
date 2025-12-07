import { db } from './firebase/config';
import { collection, getDocs } from 'firebase/firestore';

export const testConnection = async () => {
    try {
        const productsRef = collection(db, 'products');
        const snapshot = await getDocs(productsRef);
        console.log('✅ Firebase connected! ProductManagement count:', snapshot.size);
        return true;
    } catch (error) {
        console.error('❌ Firebase connection error:', error);
        return false;
    }
};