import { Server as HTTPServer } from 'http';
import { Server, Socket } from 'socket.io';

export const setupSocket = (httpServer: HTTPServer) => {
    const io = new Server(httpServer, {
        cors: {
            origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
            methods: ['GET', 'POST', 'PUT', 'DELETE'],
            credentials: true,
        },
    });

    io.on('connection', (socket: Socket) => {
        console.log('User connected:', socket.id);

        // Join a board room
        socket.on('join-board', (boardId: string) => {
            socket.join(`board-${boardId}`);
            console.log(`User ${socket.id} joined board ${boardId}`);
        });

        // Leave a board room
        socket.on('leave-board', (boardId: string) => {
            socket.leave(`board-${boardId}`);
            console.log(`User ${socket.id} left board ${boardId}`);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });

    return io;
};

// Helper function to emit events to a board room
export const emitToBoardRoom = (io: Server, boardId: string, event: string, data: any) => {
    io.to(`board-${boardId}`).emit(event, data);
};
