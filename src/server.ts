
import express, { type Request, type Response } from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'TaskFlow API is running! LOl 7' });
});

app.get('/api/tasks', (req:Request, res:Response)=>{
  res.json([]);
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
