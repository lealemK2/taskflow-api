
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
  res.json({ message: 'TaskFlow API is running! ' });
});

app.get( '/api/tasks/:id', (req: Request, res:Response)=>{
  const task=tasks.find((t)=>t.id===Number(req.params.id));
  if(!task){
    return res.status(404).json({message: 'Task not found'});
  }

  return res.status(200).json(task);
})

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

app.put('/api/tasks/:id', (req: Request, res: Response) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { title, completed } = req.body;
  //validation
  if (
    (title !== undefined && typeof title !== "string") ||
    (completed !== undefined && typeof completed !== "boolean")
  ){
    return res.status(400).json({
      message: 'Invalid input'
    });
  }

  if (title !== undefined) {
    task.title = title;
  }

  if (completed !== undefined) {
    task.completed = completed;
  }

  return res.status(200).json(task);
});

app.delete('/api/tasks/:id', (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const taskIndex = tasks.findIndex(task => task.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    tasks.splice(taskIndex, 1);

    return res.status(200).json({
        message: 'Task deleted successfully'
    });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
























































