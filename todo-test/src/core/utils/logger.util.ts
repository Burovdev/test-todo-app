type LogContext = Record<string, unknown>;

const formatMessage = (message: string) => {
  const timestamp = new Date().toISOString();

  return `[${timestamp}] ${message}`;
};

export const logAction = (message: string, context: LogContext = {}) => {
  const formattedMessage = formatMessage(message);

  if (Object.keys(context).length === 0) {
    console.debug(formattedMessage);

    return;
  }

  console.debug(formattedMessage, context);
};
