const express = require('express');
const cors = require('cors');
const http = require("http");
const socketIo = require("socket.io");
const {connectDb} = require('./config/db.config');
const { errorHandler } = require('./middleware/errorHandler');
const baseRoutes = require('./routes/base.routes');

const app = express();

const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(express.json());
app.use(cors());

app.get('/', (req, res,next) => {
    try {
       res.send('Server is running !' );
    } catch (error) {
        next(error);
    }
});

io.on("connection", (socket) => {
    console.log("New client connected: ", socket.id);
    socket.on("joinRoom", (room) => {
        socket.join(room); 
        console.log(`Client ${socket.id} joined room ${room}`);
    });

     socket.on('chatMessage', (data) => {
            io.to(data.room).emit('message', { user: data.user, text: data.message });
            console.log(data);
        });
    
    // socket.emit("message", "Welcome to the chat!");
    
    socket.on("disconnect", () => console.log("Client disconnected"));
});

app.use('/api',baseRoutes);

app.use(errorHandler);

const port = process.env.PORT || 4000;

server.listen(port, () => {
    connectDb();
    console.log(`Server is listening on port ${port}`);
});