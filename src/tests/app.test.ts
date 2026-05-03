import request from 'supertest';
import { app } from '../app';

describe('App Endpoints', () => {
  describe('GET /health', () => {
    it('should return 200 and status UP', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        status: 'UP',
        message: 'SocialConnect API is running',
      });
    });
  });

  describe('GET /ready', () => {
    it('should return 200 and status READY', async () => {
      const response = await request(app).get('/ready');
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('READY');
      expect(response.body.checks).toEqual({
        database: 'connected',
        redis: 'connected',
      });
    });
  });

  describe('GET /unknown-route', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app).get('/unknown-route');
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Not Found' });
    });
  });
});
