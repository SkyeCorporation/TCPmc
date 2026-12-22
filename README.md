# Minecraft WebSocket-to-TCP Relay

Forwards WebSocket payloads as-is to a configured Minecraft Java TCP server and returns TCP data as binary WebSocket messages.

## Run locally

Requires Node.js 18 or newer.

```sh
npm install
PORT=8080 TARGET_HOST=roamingcreeper223.minekeep.gg TARGET_PORT=25565 npm start
```

`.env.example` documents the variables; the application reads environment variables directly and does not load `.env` files.

The HTTP endpoint responds with `Relay Online` for health checks. Connect a compatible browser client to `ws://<host>:<port>`. Use `wss://` when TLS is terminated by your hosting provider or a reverse proxy.

## Pterodactyl / Bot-Hosting.net

1. Create a Node.js server and upload these project files.
2. Set the startup command to `npm start` (or install dependencies with `npm install` first).
3. Configure `PORT` to the port assigned by the hosting panel, and set `TARGET_HOST` and `TARGET_PORT` to the Java server.
4. Start the server and point the browser client at the panel's hostname and allocated port.

Keep the target host and port in server environment settings; this relay does not accept a destination from WebSocket clients.
