export function memoryStore(tools) {
  const loans = [];
  return {
    tools: () => tools,
    tool: (id) => tools.find((tool) => tool.id === id),
    openLoans: () => loans,
    saveLoan: (loan) => loans.push(loan),
  };
}
