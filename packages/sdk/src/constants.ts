export const RESPONSE_MESSAGE_TYPES = {
  ACCORDION: "accordion",
  CAROUSEL: "carousel",
  FILE_DOWNLOAD: "file_download",
  VIDEO: "video",
  IMAGE: "image",
  RATING: "rating",
  CSAT: "csat",
} as const;

export const SESSION_STORAGE_KEYS = {
  CHAT_HISTORY: "rasa-chat-history",
  SESSION_ID: "rasa-session-id",
};

export const SENDER = {
  BOT: "bot",
  USER: "user",
} as const;

export const SOCKET_IO_RECONNECTION_DELAY = 4_000;
