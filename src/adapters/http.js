import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { listMemberLoans } from "../application/list-member-loans.js";
import { lendTool } from "../application/lend-tool.js";
import { Refused } from "../domain/loan.js";

const openapi = readFileSync(new URL("../../openapi.json", import.meta.url));
const STATUS = { no_tool: 404, tool_out: 409, member_at_limit: 409 };

export function server(store, today = () => new Date()) {
  return createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    };
    try {
      if (req.method === "GET" && req.url === "/openapi.json") return res.writeHead(200).end(openapi);
      if (req.method === "GET" && req.url === "/tools") return send(200, store.tools());
      const member = req.url.match(/^\/members\/([^/?]+)\/loans$/);
      if (req.method === "GET" && member) return send(200, listMemberLoans(store, decodeURIComponent(member[1])));
      if (req.method === "POST" && req.url === "/loans") {
        let raw = "";
        for await (const chunk of req) raw += chunk;
        return send(201, lendTool(store, JSON.parse(raw), today()));
      }
      send(404, { error: "no such page" });
    } catch (error) {
      if (error instanceof Refused) return send(STATUS[error.code] ?? 400, { error: error.message });
      send(400, { error: "bad request" });
    }
  });
}
