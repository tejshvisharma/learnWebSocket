import type { Express, Request, Response, NextFunction } from "express";
import express from "express";
import axios from "axios";
import http from "http";
import { Server } from "socket.io";
import { Socket } from "dgram";


const app: Express = express();

const httpServer = http.createServer(app);

const io = new Server();

io.attach(httpServer);

const state = new Array(1000).fill(false);

io.on('connection', (socket) => {
    console.log('socket connected: ', socket.id);
    socket.on('checkbox-changed', (data) => {
        state[data.idx] = data.checked;
        io.emit('checkbox-changed',data);
    });
});

app.get('/state', (req,res)=>{
    res.json({state});
});
const PORT = process.env.PORT ?? 8000;



app.use(express.static('./public'));

app.get('/', (req, res) => {
    return res.status(200).json({
        success: true,
        message: `server is alive`
    });
});


httpServer.listen(PORT, () => console.log(`HTTP Server is listening on http://localhost:${PORT}`));
