import React, { useContext, useState, createContext } from 'react';

// Create Theme Context
const ThemeContext = createContext();

// Theme Provider Component
const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div className={`app ${theme}`}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

// Custom hook to use theme
const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

// Button Component using Theme
const ThemedButton = () => {
    const { theme, toggleTheme } = useTheme();
    
    return (
        <button
            onClick={toggleTheme}
            style={{
                padding: '10px 20px',
                backgroundColor: theme === 'light' ? '#333' : '#fff',
                color: theme === 'light' ? '#fff' : '#333',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
            }}
        >
            Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
    );
};

// Text Component using Theme
const ThemedText = () => {
    const { theme } = useTheme();
    
    return (
        <p style={{
            color: theme === 'light' ? '#333' : '#fff',
            backgroundColor: theme === 'light' ? '#fff' : '#333',
            padding: '20px',
            borderRadius: '5px'
        }}>
            This text changes color based on the current theme!
        </p>
    );
};

// Card Component using Theme
const ThemedCard = () => {
    const { theme } = useTheme();
    
    return (
        <div style={{
            backgroundColor: theme === 'light' ? '#f8f9fa' : '#2c2c2c',
            border:` 1px solid ${theme === 'light' ? '#dee2e6' : '#495057'}`,
            padding: '20px',
            borderRadius: '8px',
            margin: '10px 0'
        }}>
            <h3 style={{ color: theme === 'light' ? '#333' : '#fff' }}>
                Themed Card
            </h3>
            <p style={{ color: theme === 'light' ? '#666' : '#ccc' }}>
                This card automatically adapts to the current theme without prop drilling!
            </p>
        </div>
    );
};

// Main App Component
const ThemeApp = () => {
    return (
        <ThemeProvider>
            <div style={{ padding: '20px', minHeight: '100vh' }}>
                <h1>Theme Switching Example</h1>
                <ThemedButton />
                <ThemedText />
                <ThemedCard />
                <ThemedCard />
            </div>
        </ThemeProvider>
    );
};

export default ThemeApp;