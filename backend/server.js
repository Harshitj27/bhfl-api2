import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { processData } from './utils/processData.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        error: 'Invalid request body. Expected array in "data" field.',
      });
    }

    const result = processData(data);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({
      error: error.message || 'An error occurred processing the request',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
