import { MongoMemoryServer } from "mongodb-memory-server";
import { writeFileSync } from "node:fs";

const mongod = await MongoMemoryServer.create({
  instance: { dbName: "dentalcare" },
});

const uri = mongod.getUri("dentalcare");
writeFileSync(".memory-mongo-uri", uri, "utf8");
console.log(uri);
console.log("Memory MongoDB started. Keep this process running for local CMS work.");
console.log("Set DATABASE_URI to the URI above (also written to .memory-mongo-uri).");

process.on("SIGINT", async () => {
  await mongod.stop();
  process.exit(0);
});

// Keep alive
await new Promise(() => undefined);
