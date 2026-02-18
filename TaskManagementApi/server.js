const express=require('express');
const cors=require('cors')
const app=express();
app.use(cors({
  origin: "http://localhost:5173", 
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
let tasks=[
    {
        id: 0,
        title:"50 pushups",
        completed: true
    },
    {
        id: 1,
        title:"50 squats",
        completed: true
    }
]
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.get('/tasks',(req,res)=>{
    res.send(tasks)
})
app.get('/tasks/:id',(req,res)=>{
    const id=req.params.id;
    res.send(tasks[id])
})
app.post('/tasks',(req,res)=>{
    const newTask={
        id:tasks.length,
        title:req.body.title,
        completed:req.body.completed||false
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
})
app.put('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    task.title = req.body.title ?? task.title;
    task.completed = req.body.completed ?? task.completed;

    res.json(task);
});

app.delete('/tasks/:id',(req,res)=>{
    const id=Number(req.params.id);
    tasks=tasks.filter((task)=>task.id!=id)
    res.status(201).json(tasks);
})
app.listen(3000);