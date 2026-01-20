export type TxDebugContext = {
  action: string;
  chainId?: number | null;
  expectedChainId?: number | null;
  account?: string | null;
  contractAddress?: string;
  adminAddress?: string | null;
  input?: Record<string, any>;
};

function safeJson(value: any) {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

export function pickEthersError(err: any) {
  // Keep it JSON-safe and high-signal.
  return {
    name: err?.name,
    code: err?.code,
    message: err?.message,
    shortMessage: err?.shortMessage,
    reason: err?.reason,
    data: err?.data,
    // MetaMask / JSON-RPC nesting patterns
    error: err?.error,
    info: err?.info,
    cause: err?.cause,
    transaction: err?.transaction,
    receipt: err?.receipt,
    stack: err?.stack,
  };
}

export function buildTxDebugString(ctx: TxDebugContext, err: any) {
  const lines = [
    "=== TX DEBUG ===",
    `action: ${ctx.action}`,
    `chainId: ${ctx.chainId ?? "n/a"}`,
    `expectedChainId: ${ctx.expectedChainId ?? "n/a"}`,
    `account: ${ctx.account ?? "n/a"}`,
    `contractAddress: ${ctx.contractAddress ?? "n/a"}`,
    `contractAdmin: ${ctx.adminAddress ?? "n/a"}`,
    "",
    "input:",
    safeJson(ctx.input || {}),
    "",
    "error:",
    safeJson(pickEthersError(err)),
    "",
  ];
  return lines.join("\n");
}

export function logTxError(ctx: TxDebugContext, err: any) {
  const tag = `[tx:${ctx.action}]`;
  // eslint-disable-next-line no-console
  console.groupCollapsed(`${tag} failed`);
  // eslint-disable-next-line no-console
  console.log("context:", ctx);
  // eslint-disable-next-line no-console
  console.log("error:", err);
  // eslint-disable-next-line no-console
  console.log("pickedError:", pickEthersError(err));
  // eslint-disable-next-line no-console
  console.groupEnd();
}

