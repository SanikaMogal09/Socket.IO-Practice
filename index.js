// 1. Import Packages
import express from 'express'
import http from 'http'
import { fileURLToPath } from 'node:url'
import { dirname,join } from 'node:path'
import { Server } from 'socket.io'

// 2.Instances
const app = express()
const server = http.createServer(app)
const io = new Server(server)

// 3.Serving the HTML file 

const __dirname = dirname(fileURLToPath(import.meta.url))
app.get("/",(req,res)=> res.sendFile(join(__dirname,"index.html")))

// 4.Define a connection event handler 

// io.on('connection',(socket)=>{
//     console.log("User connected to (Server)")
// })

io.on('connection',(client)=>{
    console.log("User connected to (Server) ✅")

    // Emit a 'message event to the client 
    // client.emit('message',"This data is coming from the server side")

    // listen a message from the client 
    client.on('cmessages',(message)=>{console.log(message)})



    //handle disconnect event on server side
    client.on("disconnect",()=>{
        console.log("User Disconnected from Server ❌")
    })
})

// 5.Start the server 
const PORT = 3000;
server.listen (PORT, ()=> {console.log(`Server running on port : ${PORT}`)})