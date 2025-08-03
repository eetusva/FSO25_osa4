require('dotenv').config()
jest.setTimeout(30000)

const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app') 
const api = supertest(app)
const Blog = require('../models/blog')
const User = require('../models/user')

beforeAll(async () => {
  await mongoose.connect(process.env.TEST_MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

beforeEach(async () => {
  await Blog.deleteMany({});
  await User.deleteMany({});

  const newUser = {
    username: 'testuser',
    name: 'Test User',
    password: 'testpassword',
  };

  await api.post('/api/users').send(newUser);
});

test('blogs are returned as json', async () => {
  await api
    .get('/api/blogs')
    .expect(200)
    .expect('Content-Type', /application\/json/)
})

describe('blog api tests with initial user', () => {
  let token;

  beforeEach(async () => {
    await User.deleteMany({});
    await Blog.deleteMany({});

    const newUser = {
      username: 'testuser',
      name: 'Test User',
      password: 'testpassword',
    };
  
    await api.post('/api/users').send(newUser);

    const result = await api
      .post('/api/login')
      .send({ username: 'testuser', password: 'testpassword' });

    token = result.body.token;
  });

  describe('when creating a new blog', () => {
    test('succeeds with valid data and a valid token', async () => {
      const newBlog = {
        title: 'Test Blog',
        author: 'Test Author',
        url: 'http://test.com',
        likes: 10,
      }

      await api
        .post('/api/blogs')
        .set('Authorization', `bearer ${token}`)
        .send(newBlog)
        .expect(201)
        .expect('Content-Type', /application\/json/)

      const blogs = await Blog.find({})
      expect(blogs).toHaveLength(1)
      expect(blogs[0].title).toBe('Test Blog')
    })

    test('fails with status 401 if token is not provided', async () => {
      const newBlog = {
        title: 'Unauthorized Blog',
        author: 'No One',
        url: 'http://fail.com',
        likes: 0,
      }

      await api
        .post('/api/blogs')
        .send(newBlog)
        .expect(401)
    })
  })
})

afterAll(async () => {
  await mongoose.connection.close()
});
