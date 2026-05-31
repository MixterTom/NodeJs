import express from 'express';
import authRoutes from './routes/authRoutes.js';
import cinemaRoutes from './routes/cinemaRoutes.js';

const app = express();
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/cinema', cinemaRoutes);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
