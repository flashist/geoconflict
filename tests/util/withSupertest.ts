import { once } from "node:events";
import { createServer, type RequestListener } from "node:http";
import request from "supertest";

export async function withSupertest<T>(
  app: RequestListener,
  run: (agent: ReturnType<typeof request>) => Promise<T>,
): Promise<T> {
  const server = createServer(app);
  // Supertest connects to IPv4 loopback even when a wildcard bind shares its port.
  await once(server.listen(0, "127.0.0.1"), "listening");
  try {
    return await run(request(server));
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
      server.closeAllConnections();
    });
  }
}
