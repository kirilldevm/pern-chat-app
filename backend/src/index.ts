import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import express from 'express';
import { handleErrors } from './middlewares/handle-errors.middleware.js';
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';

const PORT = process.env.PORT || 3000;

dotenv.config();

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/message', messageRoutes);

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.use(handleErrors);

app.listen(PORT, () => {
  console.log('Server is running on port 3000');
});
