const request = require('supertest');
const app = require('../server');
const fs = require('fs').promises;
const path = require('path');

const DATA_FILE = path.join(__dirname, '../tasks.json');

// Setup and Teardown for tests
beforeEach(async () => {
    await fs.writeFile(DATA_FILE, JSON.stringify([]));
});

afterAll(async () => {
    await fs.unlink(DATA_FILE).catch(() => {});
});

describe('Task API Endpoints', () => {
    it('should create a new task', async () => {
        const res = await request(app)
            .post('/tasks')
            .send({ title: 'Test Task' });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body.title).toBe('Test Task');
        expect(res.body.completed).toBe(false);
    });

    it('should fetch all tasks', async () => {
        await request(app).post('/tasks').send({ title: 'Task 1' });
        const res = await request(app).get('/tasks');
        expect(res.statusCode).toEqual(200);
        expect(res.body.length).toBe(1);
    });
});