import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { lendTool } from "../application/lend-tool.js";
import { Refused } from "../domain/loan.js";

const openapi = readFileSync(new URL("../../openapi.json", import.meta.url));
const STATUS = { no_tool: 404, tool_out: 409 };

export function server(store, today = () => new Date()) {
  return createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    try {
      if (req.method === "GET" && req.url === "/openapi.json") return res.writeHead(200).end(openapi);
      if (req.method === "GET" && req.url === "/tools") return send(200, store.tools());
      if (req.method === "POST" && req.url === "/loans") {
        let raw = "";
        for await (const chunk of req) raw += chunk;
        const loan = JSON.parse(raw);
        if (!loan.memberId) return send(400, { error: "memberId is required" });
        return send(201, lendTool(store, loan, today()));
      }
      send(404, { error: "no such page" });
    } catch (error) {
      if (error instanceof Refused) return send(STATUS[error.code] ?? 400, { error: error.message });
      send(400, { error: "bad request" });
    }
  });
}
