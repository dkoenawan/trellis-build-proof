import { loansOf } from "../domain/loan.js";

export function listMemberLoans(store, memberId) {
  return loansOf(memberId, store.openLoans());
}
