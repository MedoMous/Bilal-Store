import {
    doc,
    setDoc,
    getDoc,
    updateDoc
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Create user profile with role
export const createUserProfile = async (uid, userData) => {
    try {
        const userRef = doc(db, 'users', uid);
        await setDoc(userRef, {
            ...userData,
            role: 'customer', // Default role
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
        return userData;
    } catch (error) {
        console.error('Error creating user profile:', error);
        throw error;
    }
};

// Get user profile
export const getUserProfile = async (uid) => {
    try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
            return {
                uid: userSnap.id,
                ...userSnap.data()
            };
        } else {
            return null;
        }
    } catch (error) {
        console.error('Error getting user profile:', error);
        throw error;
    }
};

// Check if user is admin
export const isUserAdmin = async (uid) => {
    try {
        const userProfile = await getUserProfile(uid);
        return userProfile?.role === 'admin';
    } catch (error) {
        console.error('Error checking admin status:', error);
        return false;
    }
};

// Update user role (admin only)
export const updateUserRole = async (uid, role) => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
            role: role,
            updatedAt: new Date().toISOString()
        });
    } catch (error) {
        console.error('Error updating user role:', error);
        throw error;
    }
};

// Rest of your existing functions...
export const updateUserProfile = async (uid, updates) => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
            ...updates,
            updatedAt: new Date().toISOString()
        });
        return updates;
    } catch (error) {
        console.error('Error updating user profile:', error);
        throw error;
    }
};

export const updateShippingAddress = async (uid, address) => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
            shippingAddress: address,
            updatedAt: new Date().toISOString()
        });
        return address;
    } catch (error) {
        console.error('Error updating shipping address:', error);
        throw error;
    }
};