const express = require("express")
const mongoose = require("mongoose");

const app = express()
app.use(express.json());  //Middleware to handle json DATA

//Step 1: Connect to MONGODB LOCAL DATABASE
mongoose.connect('mongodb://127.0.0.1:27017/Edureka')

.then( ()=> console.log("Connected to MongoDB"))                           //resolve- connected sucessfully
.catch(err => console.log("Mongo Coneection Error :",err))                          //reject- Error connecting


//Step 2: Deifine a Schema: Blue print which you will store
const studentSchema = new mongoose.Schema({
    name:String,
    age:Number,
    grade:String
});


//Step 3: Create a Model: So we can operations 
const Student = mongoose.model("Student",studentSchema)

//STEP 4: BACKEND- Route 

app.post("/add-student",async(req,res)=>{
    const newStudent = new Student(req.body)
    await newStudent.save();
    res.send("Student added sucessfully")

});


app.get("/students",async(req,res)=>{
    const  students  = await  Student.find()
    res.json(students);
});

app.put("/update-student/:id",async(req,res)=>{
    await   Student.findByIdAndUpdate(req.params.id , req.body);
    res.send("Student updated Sucessfully")
});

app.delete("/delete-student/:id",async(req,res)=>{
    await   Student.findByIdAndDelete(req.params.id);
    res.send("Student Deleted Sucessfully")
});

//Step last: start your backend server
app.listen(3000,()=>console.log("Server running on port 3000"))
