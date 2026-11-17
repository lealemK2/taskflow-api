
import express, { type Request, type Response } from 'express';

interface Task{
  id: number;
  title: string;
  completed: boolean;
}

const tasks: Task[]=[
  {
    id:1,
    title: 'Learn typescript',
    completed: false
  },
  {
    id:2,
    title: 'Build TaskFlow API',
    completed: true
  },
];

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'TaskFlow API is running! LOl 7' });
});

app.get('/api/tasks', (req:Request, res:Response)=>{
  res.json(tasks);
})

app.post('/api/tasks',(req: Request, res: Response)=>{
  const title= req.body.title;
  if(!title){
    return res.status(400).json({message: 'Title is required'});
  }

  const newId = tasks.length + 1;
  const newTask: Task =  {
    id:newId,
    title,
    completed: false
  }

  tasks.push(newTask); 
  return res.status(201).json(newTask);

});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
