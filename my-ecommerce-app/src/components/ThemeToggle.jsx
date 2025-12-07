import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../context/ThemeContext';

const ToggleButton = styled.button`
  background: ${props => props.isDark ? '#374151' : 'rgba(255, 255, 255, 0.2)'};
  border: 1px solid ${props => props.isDark ? '#4b5563' : 'rgba(255, 255, 255, 0.3)'};
  color: white;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.25rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    background: ${props => props.isDark ? '#19234a' : 'rgba(255, 255, 255, 0.3)'};
  }
  
  &:active {
    transform: scale(0.95);
  }
`;

const ThemeToggle = () => {
    const { isDark, toggleTheme } = useTheme();

    return (
        <ToggleButton
            onClick={toggleTheme}
            isDark={isDark}
            aria-label="Toggle dark mode"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
            {isDark ? '☀️' : '🌙'}
        </ToggleButton>
    );
};

export default ThemeToggle;