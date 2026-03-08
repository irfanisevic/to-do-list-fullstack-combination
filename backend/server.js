const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

let items = [
    {id: 1, name: 'learn react'},
    {id: 2, name: 'build crud app'}
]

app.get('/items',(req,res)=>{
    res.json(items);
});

app.post('/items', (req,res)=>{
    const newItem = {
        id: Date.now(),
        name: req.body.name
    }

    items.push(newItem)

    res.json(newItem)
})

app.put('/items/:id', (req,res)=>{
    const id = Number(req.params.id);

    const item = items.find(i => i.id === id);

    if(!item){
        return res.status(404).json({message: 'item not found'});
    }

    item.name = req.body.name;

    res.json(item);
});

app.delete('/items/:id', (req,res)=>{
    const id = Number(req.params.id);

    items = items.filter(i => i.id !== id);

    res.json({message: 'item deleted'});
});

app.listen(port,()=>{
    console.log(`server berjalan di port ${port}!`);
});