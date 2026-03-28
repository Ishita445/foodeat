import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../context/AuthContext';
import axios from 'axios';

// Mock axios
vi.mock('axios');

const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

describe('AuthContext Frontend Tests', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        localStorage.clear();
    });

    it('should login a user and store token/user data', async () => {
        const mockUser = { id: '123', name: 'Test User', email: 'test@example.com' };
        const mockToken = 'mockToken123';
        
        axios.post.mockResolvedValueOnce({
            data: { token: mockToken, user: mockUser }
        });

        const { result } = renderHook(() => useAuth(), { wrapper });

        await act(async () => {
            const user = await result.current.login('test@example.com', 'password');
            expect(user).toEqual(mockUser);
        });

        expect(result.current.user).toEqual(mockUser);
        expect(localStorage.getItem('token')).toBe(mockToken);
        expect(localStorage.getItem('user')).toBe(JSON.stringify(mockUser));
    });

    it('should logout a user and clear stored data', async () => {
        localStorage.setItem('token', 'someToken');
        localStorage.setItem('user', JSON.stringify({ name: 'Test' }));

        const { result } = renderHook(() => useAuth(), { wrapper });

        act(() => {
            result.current.logout();
        });

        expect(result.current.user).toBeNull();
        expect(localStorage.getItem('token')).toBeNull();
        expect(localStorage.getItem('user')).toBeNull();
    });

    it('should return signup success when axios responds', async () => {
        axios.post.mockResolvedValueOnce({ data: { message: 'Signup successful' } });

        const { result } = renderHook(() => useAuth(), { wrapper });

        await act(async () => {
           await expect(result.current.signup('Name', 'email@test.com', 'pass')).resolves.not.toThrow();
        });
        
        expect(axios.post).toHaveBeenCalled();
    });
});
