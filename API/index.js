import c from "cors";
import express from "express";
import {MongoClient} from 'mongodb'

const app = express()
app.use(c())
app.use(express.urlencoded({extended:false}))
app.use(express.json())
let db 

async function start() {
const client =
await MongoClient.connect("mongodb://admin:admin123@127.0.0.1:27017");
db = client.db("Showinthahouse");
app.listen(3001);
}
start()

app.get("/api/series", async (req,res)=>{
    res.send(await db.collection("tv").find().toArray())
}) 

app.get("/api/:title", async (req, res) => {
    const result = await db.collection("tv").find({ title: { $regex: req.params.title, $options: "i" } }).toArray()
    res.send({ result: result })
})


























// app.get("/api/mesas", async (req, res)=>{
//     res.send(await db.collection("mesas").find().toArray())
// } )

// app.post("/api/anyadir", async (req, res)=>{
//     res.send(await db.collection("mesas").insertOne(req.body))
// })

// app.put("/api/modificar/:color", async (req, res)=>{
//     res.send(await db.collection("mesas").updateMany({Color:req.params.color},{$set:{Color: "granate"}}))
// })

// app.delete("/api/borrar/:patas", async (req, res)=>{
//     res.send(await db.collection("mesas").deleteMany({Patas:parseFloat(req.params.patas)}))
// })