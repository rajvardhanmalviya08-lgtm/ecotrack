const { describe, it, before, after } = require('node:test');
const assert = require('node:assert');
const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const http = require('node:http');

process.env.JWT_SECRET = 'test_jwt_secret_12345';
process.env.NODE_ENV = 'test';

const app = require('../app');
const User = require('../models/User');

let mongod;
let server;
let baseUrl;

const request = async (path, options = {}) => {
  const res = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
};

describe('EcoTrack Backend API & Security Tests', () => {
  before(async () => {
    mongod = await MongoMemoryServer.create();
    await mongoose.connect(mongod.getUri());
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongod) await mongod.stop();
    if (server) server.close();
  });

  it('registers a user, hashes password, and prevents public admin registration', async () => {
    const res = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Alice Eco',
        email: 'alice@example.com',
        password: 'password123',
        confirmPassword: 'password123',
        role: 'admin', // Should be ignored
      }),
    });

    assert.strictEqual(res.status, 201);
    assert.ok(res.data.token);
    assert.strictEqual(res.data.user.role, 'user');

    const dbUser = await User.findOne({ email: 'alice@example.com' }).select('+password');
    assert.notStrictEqual(dbUser.password, 'password123');
  });

  it('blocks unauthenticated access to protected routes', async () => {
    const res = await request('/api/activities');
    assert.strictEqual(res.status, 401);
  });

  it('logs activity, calculates points on backend, and enforces ownership', async () => {
    const loginA = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'alice@example.com', password: 'password123' }),
    });
    const tokenA = loginA.data.token;

    // Create activity (even if points=9999 is sent, backend must calculate 20)
    const createRes = await request('/api/activities', {
      method: 'POST',
      headers: { Authorization: `Bearer ${tokenA}` },
      body: JSON.stringify({
        category: 'Tree Plantation',
        quantity: 1,
        unit: 'trees',
        points: 9999,
      }),
    });
    assert.strictEqual(createRes.status, 201);
    assert.strictEqual(createRes.data.activity.points, 20);
    assert.strictEqual(createRes.data.activity.verificationStatus, 'SELF_REPORTED');
    assert.strictEqual(createRes.data.totalPoints, 20);

    const activityId = createRes.data.activity._id;

    // Register User B
    const regB = await request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Bob Private',
        email: 'bob@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      }),
    });
    const tokenB = regB.data.token;

    // User B tries to delete User A's activity -> 403
    const delRes = await request(`/api/activities/${activityId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${tokenB}` },
    });
    assert.strictEqual(delRes.status, 403);
  });

  it('enforces admin-only access on /api/admin/overview', async () => {
    const loginA = await request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'alice@example.com', password: 'password123' }),
    });
    const res = await request('/api/admin/overview', {
      headers: { Authorization: `Bearer ${loginA.data.token}` },
    });
    assert.strictEqual(res.status, 403);
  });

  it('respects leaderboard privacy and never exposes emails', async () => {
    const res = await request('/api/leaderboard');
    assert.strictEqual(res.status, 200);
    assert.ok(Array.isArray(res.data.leaderboard));
    for (const entry of res.data.leaderboard) {
      assert.strictEqual(entry.email, undefined);
    }
  });
});
