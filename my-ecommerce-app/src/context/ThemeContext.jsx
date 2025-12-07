import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};

export const lightTheme = {
    name: 'light',
    colors: {
        primary: '#1f2937',
        primaryHover: '#1e40af',
        secondary: '#667eea',
        background: '#f9fafb',
        surface: '#ffffff',
        text: '#1f2937',
        textSecondary: '#6b7280',
        border: '#e5e7eb',
        borderFocus: '#667eea',
        error: '#ef4444',
        success: '#10b981',
        warning: '#f59e0b',
        shadow: 'rgba(0, 0, 0, 0.1)',
        cart: '#f9fafb',
        writing: 'Light mode'
    },
    strings:{
        writing: 'Light mode'
    }
};

export const darkTheme = {
    name: 'dark',
    colors: {
        primary: '#f9fafb',
        primaryHover: '#2563eb',
        secondary: '#8b5cf6',
        background: '#1f2937',
        surface: '#1f2937',
        text: '#f9fafb',
        textSecondary: '#9ca3af',
        border: '#374151',
        borderFocus: '#667eea',
        error: '#f87171',
        success: '#34d399',
        warning: '#fbbf24',
        shadow: 'rgba(108,108,108,0.4)',
        cart: '#1f2937',
    },
    strings:{
        writing: 'Dark mode'
    }
};

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Load theme preference from localStorage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            setIsDark(true);
        }
    }, []);

    useEffect(() => {
        // Apply theme to document
        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark(!isDark);
    };

    const theme = isDark ? darkTheme : lightTheme;

    const value = {
        theme,
        isDark,
        toggleTheme
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};
export default ThemeProvider;