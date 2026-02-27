import express from 'express';
import authRoutes from './routes/auth.route.js';
import { handleErrors } from './middlewares/handle-errors.middleware.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.use(handleErrors);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
