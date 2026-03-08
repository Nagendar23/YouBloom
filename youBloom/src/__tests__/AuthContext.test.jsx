import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { AuthProvider, useAuth } from '../context/authContext';

const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should provide auth context values', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    expect(result.current.isLoggedIn).toBe(false);
    expect(result.current.loading).toBe(false);
    expect(typeof result.current.login).toBe('function');
    expect(typeof result.current.logout).toBe('function');
  });

  it('should login with correct credentials', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    act(() => {
      const loginResult = result.current.login('+917184510132');
      expect(loginResult.success).toBe(true);
    });
    
    expect(result.current.isLoggedIn).toBe(true);
    expect(localStorage.getItem('isLoggedIn')).toBe('true');
  });

  it('should fail login with incorrect credentials', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    act(() => {
      const loginResult = result.current.login('+919999999999');
      expect(loginResult.success).toBe(false);
      expect(loginResult.error).toBe('Invalid phone number');
    });
    
    expect(result.current.isLoggedIn).toBe(false);
    expect(localStorage.getItem('isLoggedIn')).toBeNull();
  });

  it('should logout and clear state', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    // First login
    act(() => {
      result.current.login('+917184510132');
    });
    
    expect(result.current.isLoggedIn).toBe(true);
    
    // Then logout
    act(() => {
      result.current.logout();
    });
    
    expect(result.current.isLoggedIn).toBe(false);
    expect(localStorage.getItem('isLoggedIn')).toBeNull();
  });

  it('should throw error when useAuth is used outside provider', () => {
    expect(() => {
      renderHook(() => useAuth());
    }).toThrow('useAuth must be used within an AuthProvider');
  });
});