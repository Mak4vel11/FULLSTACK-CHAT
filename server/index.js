const express = require('express')
const app = express()
const cors = require('cors')
const socket = require('socket.io')

app.use(cors())
//this one will let us send info from the front end to the backend 
app.use(express.json())



//create port
const server = app.listen(3001, () => {
    console.log('Server running in port 3001 ... ')
})


const io  = socket(server, {
    cors: {
        origin: 'http://localhost:3000',
        methods : ['GET', 'POST'], 
        credentials: true 
    }
})


io.on('connection', (socket) => {
    console.log(socket.id)


    socket.on('join_room', (data) => {
        socket.join(data)
        console.log('User Joined room: '  + data)
    })

      socket.on("send_message", (data) => {
        console.log(data)
        
        io.in(data.room).emit("receive_message", data)
    })




    socket.on('disconnect', () => {
        console.log('user disconected')
    })
})

//socket is a way so we can constantlly share data between the front end and backend 
//you dont need to send to database you will send to socket 