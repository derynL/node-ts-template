import express from 'express';
import cors from 'cors';

const app = express();
const port = 8081;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use(cors());

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
