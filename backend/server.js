const express=require('express');
const fs=require('fs');
const cors=require('cors');
const path=require('path');



const app=express();
app.use(cors());
app.use(express.json());
const filePath=path.join(__dirname,"..","memories","memories.txt")
const PORT=4000;

app.get("/memories",(req,res)=>{
    const data=fs.readFileSync(filePath,'utf-8');
    res.send({memories:data});
})

app.post("/memories",(req,res) =>{
   const {newMemory}=req.body;
   fs.appendFileSync(filePath,newMemory+"\n")
   res.send({message:"Memory added"})
});

app.listen(PORT,()=>{
    console.log(`Diana's Brain is awake at http://localhost${PORT}`)
});
