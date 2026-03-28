const request = require('supertest');
const express = require('express');

const app = express();
app.get('/api/ping', (req, res) => res.status(200).json({ message: 'pong' }));

describe('Sample API Test', () => {
    it('should return pong from /api/ping', async () => {
        const res = await request(app).get('/api/ping');
        expect(res.statusCode).toEqual(200);
        expect(res.body.message).toEqual('pong');
    });
});
