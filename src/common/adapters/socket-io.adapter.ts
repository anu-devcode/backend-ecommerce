import { IoAdapter } from '@nestjs/platform-socket.io';
import { ServerOptions } from 'socket.io';
import { INestApplicationContext } from '@nestjs/common';

export class SocketIoAdapter extends IoAdapter {
  constructor(private app: INestApplicationContext) {
    super(app);
  }

  createIOServer(port: number, options?: ServerOptions): any {
    const origin = [
      'https://frontend-ecommerce-red.vercel.app',
      'http://localhost:3000',
      'http://localhost:3001',
    ];

    const serverOptions: ServerOptions = {
      ...options,
      cors: {
        origin,
        methods: ['GET', 'POST'],
        credentials: true,
      },
      // Ensure compatibility with various clients
      transports: ['websocket', 'polling'],
    };

    return super.createIOServer(port, serverOptions);
  }
}
