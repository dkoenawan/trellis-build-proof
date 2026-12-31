import { newLoan, Refused } from "../domain/loan.js";

export function lendTool(store, { toolId, memberId }, today) {
  if (toolId === undefined) throw new Refused("no_tool_id", "toolId is required");
  const tool = store.tool(toolId);
  if (!tool) throw new Refused("no_tool", `no tool ${toolId}`);
  const loan = newLoan(tool, memberId, today, store.openLoans());
  store.saveLoan(loan);
  return loan;
}
