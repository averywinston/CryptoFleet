// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CryptoFleet title', () => {
    render(<App />);
    const titleElement = screen.getByText(/CryptoFleet/i);
    expect(titleElement).toBeInTheDocument();
});
