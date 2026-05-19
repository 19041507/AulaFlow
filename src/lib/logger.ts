type LogPayload = Record<string, string | number | boolean | null | undefined>;

function formatPayload(payload?: LogPayload) {
  if (!payload) return "";
  return ` ${JSON.stringify(payload)}`;
}

export const logger = {
  info(message: string, payload?: LogPayload) {
    console.info(`[INFO] ${message}${formatPayload(payload)}`);
  },
  error(message: string, payload?: LogPayload) {
    console.error(`[ERROR] ${message}${formatPayload(payload)}`);
  },
};
