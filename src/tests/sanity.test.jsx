import { describe, it, expect } from 'vitest';

describe('Simple Math Success Test', () => {
    it('should correctly sum two numbers', () => {
        expect(1 + 1).toBe(2);
    });
});

describe('Sanity Check', () => {
    it('is true', () => {
        expect(true).toBe(true);
    });
});
