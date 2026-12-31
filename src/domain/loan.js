/** The rules of lending a tool. */
export const LOAN_DAYS = 7;

export class Refused extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

export function newLoan(tool, memberId, today, openLoans) {
  if (!memberId) throw new Refused("no_member", "memberId is required");
  if (openLoans.some((loan) => loan.toolId === tool.id)) {
    throw new Refused("tool_out", `${tool.name} is already out`);
  }
  const due = new Date(today);
  due.setUTCDate(due.getUTCDate() + LOAN_DAYS);
  return { toolId: tool.id, memberId, due: due.toISOString().slice(0, 10) };
}
