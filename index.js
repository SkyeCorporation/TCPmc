'use strict';

const http = require('node:http');
const net = require('node:net');
const { WebSocket, WebSocketServer } = require('ws');

const PORT = Number.parseInt(process.env.PORT || '8080', 10);
const TARGET_HOST = process.env.TARGET_HOST || 'roamingcreeper223.minekeep.gg';
const TARGET_PORT = Number.parseInt(process.env.TARGET_PORT || '25565', 10);

const server = http.createServer((_request, response) => {
  response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end('Relay Online');
});

const webSocketServer = new WebSocketServer({ server });

webSocketServer.on('connection', (webSocket) => {
  const tcpSocket = net.connect({
    host: TARGET_HOST,
    port: TARGET_PORT,
  });

  tcpSocket.on('data', (data) => {
    if (webSocket.readyState === WebSocket.OPEN) {
      webSocket.send(data, { binary: true }, (error) => {
        if (error) {
          tcpSocket.destroy();
        }
      });
    }
  });

  webSocket.on('message', (data) => {
    if (tcpSocket.writable && !tcpSocket.destroyed) {
      tcpSocket.write(data, (error) => {
        if (error) {
          webSocket.close(1011, 'TCP write failed');
        }
      });
    }
  });

  tcpSocket.on('error', (error) => {
    console.error(`TCP connection error: ${error.message}`);
    if (webSocket.readyState === WebSocket.OPEN) {
      webSocket.close(1011, 'TCP connection failed');
    } else {
      webSocket.terminate();
    }
  });

  tcpSocket.on('close', () => {
    if (webSocket.readyState === WebSocket.OPEN) {
      webSocket.close(1000, 'TCP connection closed');
    }
  });

  webSocket.on('error', (error) => {
    console.error(`WebSocket connection error: ${error.message}`);
    tcpSocket.destroy();
  });

  webSocket.on('close', () => {
    tcpSocket.destroy();
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`WebSocket-to-TCP relay listening on port ${PORT}`);
  console.log(`TCP target: ${TARGET_HOST}:${TARGET_PORT}`);
});

server.on('error', (error) => {
  console.error(`HTTP server error: ${error.message}`);
  process.exitCode = 1;
});
