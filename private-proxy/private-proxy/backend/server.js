import http from "node:http";
import { server as wisp } from "@mercuryworkshop/wisp-js/server";

const port = process.env.PORT || 5001;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("ok");
});

server.on("upgrade", (req, socket, head) => {
  if (req.url.startsWith("/wisp/")) wisp.routeRequest(req, socket, head);
  else socket.destroy();
});

server.listen(port, () => console.log("Wisp backend listening on", port));
