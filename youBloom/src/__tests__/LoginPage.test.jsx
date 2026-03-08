import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import LoginPage from '../pages/LoginPage';
import { AuthProvider } from '../context/authContext';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const LoginPageWrapper = ({ children }) => (
  <AuthProvider>
    <BrowserRouter>
      {children}
    </BrowserRouter>
  </AuthProvider>
);

describe('LoginPage', () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();
  });

  it('should render login page with input and button', () => {
    render(
      <LoginPageWrapper>
        <LoginPage />
      </LoginPageWrapper>
    );
    
    expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('+917184510132')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });

  it('should show error when phone does not start with +91', () => {
    render(
      <LoginPageWrapper>
        <LoginPage />
      </LoginPageWrapper>
    );
    
    const input = screen.getByPlaceholderText('+917184510132');
    const button = screen.getByRole('button', { name: /login/i });
    
    fireEvent.change(input, { target: { value: '+123456789' } });
    fireEvent.click(button);
    
    expect(screen.getByText(/phone must start with \+91/i)).toBeInTheDocument();
  });

  it('should show error for invalid phone number', () => {
    render(
      <LoginPageWrapper>
        <LoginPage />
      </LoginPageWrapper>
    );
    
    const input = screen.getByPlaceholderText('+917184510132');
    const button = screen.getByRole('button', { name: /login/i });
    
    fireEvent.change(input, { target: { value: '+919999999999' } });
    fireEvent.click(button);
    
    expect(screen.getByText(/invalid phone number/i)).toBeInTheDocument();
  });

  it('should navigate to main page on successful login', () => {
    render(
      <LoginPageWrapper>
        <LoginPage />
      </LoginPageWrapper>
    );
    
    const input = screen.getByPlaceholderText('+917184510132');
    const button = screen.getByRole('button', { name: /login/i });
    
    fireEvent.change(input, { target: { value: '+917184510132' } });
    fireEvent.click(button);
    
    expect(localStorage.getItem('isLoggedIn')).toBe('true');
    expect(mockNavigate).toHaveBeenCalledWith('/main');
  });
});