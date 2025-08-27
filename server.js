const express = require("express");
const mongoose = require("mongoose")
const cors = require("cors")

const infoSchema = require("./models/blog.js")

const app = express()
app.use(express.json())
app.use(cors())


mongoose.connect("mongodb://localhost:27017/Blog").then(() => {
    console.log("The Connection Is GOOOOOOOOOOOOOOOOOOOOOd....")
})

// Post Api
app.post("/create/blog", async (req, res) => {
    const newData = infoSchema(req.body);

    const saveData = await newData.save()

    if (saveData) {
        res.send(saveData)
    }
})
// Read Data

app.get("/read/blog", async (req,res)=> {
    const getData = await infoSchema.find()

    if(getData){
        res.send(getData)
    }
})

// Update data 

app.put("/update/blog/:id" , async (req,res)=> {
    const updateData = await infoSchema.updateOne(
        {_id: req.params.id},
        {$set: req.body}
    )
    if(updateData){
        res.send("guul")
    }
})


// delet data
app.delete("/delete/blog/:id", async (req,res) => {
    const deleteData = await infoSchema.deleteOne(
        {_id: req.params.id}
    )

    if(deleteData){
        res.send("Guul wala daleeday")
    }
})
app.listen(9000, () => console.log("The server Is working...."))