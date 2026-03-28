const express=require('express');
const con=require('./db1');
let app=express();
const bodyParser=require('body-parser');
app.use(bodyParser.json());
app.get('/',(req,res)=>{
    res.send('Node JS Server');
})

app.get('/emp',async(req,res)=>{
    try{
      const result=await con.query("select * from employees");
       res.send({data:result.rows});

    }catch(err){
        console.log(err.message);
        res.status(500).send("Server Error");
    }
})

app.post('/addemp',async(req,res)=>{
    try{
      const {name,department,salary,age}=req.body;
      const rr=await con.query("insert into employees(name,department,salary,age)values($1,$2,$3,$4) returning *",[name,department,salary,age]);
    
     if(rr.rows.length){
        res.send({msg:"Data Inserted"});
     }else{
        res.send({msg:"Insert Failed"});
     }
    }catch(err){
        console.log(err.message)
        res.status(500).send("Server Error");
    }
})

app.delete('/delEmp/:id',async (req,res)=>{
    try{
       const id=req.params.id;
       const rr=await con.query("delete from employees where id=$1",[id]);
       if(rr.rowCount>0){
        res.send({msg:"Data Deleted"});
       }else{
        res.send({msg:"Delete Fail"});
       }
    }catch(err){
        console.log(err.message);
        res.status(500).send("Server Error");
    }
})

app.put('/updtemp',async(req,res)=>{
    try{
      const {name,department,salary,age,id}=req.body;
      const rr=await con.query("update employees set name=$1,department=$2,salary=$3,age=$4 where id=$5 returning *",[name,department,salary,age,id]);
      if( rr.rowCount>0){
        res.send("Data Updated")
      }else{
        res.send("Update Fail");
      }
    }catch(err){
        console.log(err.message);
        res.status(500).send("Server Error");
    }
})

app.patch('/updt',async(req,res)=>{
   try{
     const {name,id}=req.body;
    const rr=await con.query("update employees set name=$1 where id=$2 returning *",[name,id]);
    if(rr.rowCount>0){
        res.status(200).json({ msg: "Field Updated", data: rr.rows });
    }else{
        res.status(404).json({ msg: "Employee not found" });
    }
   }catch(err){
    console.log(err.message);
    res.status(500).send("Server Error");
   }
});

app.listen(3000,'127.0.0.1',(req,res)=>{
    console.log("Server Started at http://localhost:3000");
})