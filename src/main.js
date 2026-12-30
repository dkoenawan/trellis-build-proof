import { memoryStore } from "./adapters/memory-store.js";
import { server } from "./adapters/http.js";

const tools = [
  { id: "drill", name: "Cordless drill" },
  { id: "ladder", name: "Step ladder" },
  { id: "saw", name: "Hand saw" },
  { id: "sander", name: "Orbital sander" },
];
const port = Number(process.env.PORT ?? 3217);
server(memoryStore(tools)).listen(port, () => console.log(`acme-lend on ${port}`));
