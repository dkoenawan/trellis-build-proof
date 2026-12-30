/** The rules of lending a tool. */
export const LOAN_DAYS = 7;
export const LOAN_LIMIT = 2;

export class Refused extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

export function loansOf(memberId, openLoans) {
  return openLoans.filter((loan) => loan.memberId === memberId);
}

export function newLoan(tool, memberId, today, openLoans) {
  if (typeof memberId !== "string" || memberId === "") {
    throw new Refused("no_member", "memberId must be a member's name");
  }
  if (openLoans.some((loan) => loan.toolId === tool.id)) {
    throw new Refused("tool_out", `${tool.name} is already out`);
  }
  if (loansOf(memberId, openLoans).length >= LOAN_LIMIT) {
    throw new Refused("member_at_limit", `${memberId} already has ${LOAN_LIMIT} tools out, so ${tool.name} was not lent`);
  }
  const due = new Date(today);
  due.setUTCDate(due.getUTCDate() + LOAN_DAYS);
  return { toolId: tool.id, memberId, due: due.toISOString().slice(0, 10) };
}
