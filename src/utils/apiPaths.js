export const API = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    ME: "/users/me",
  },
  QUESTIONS: "/questions", // GET ?source=COMMON|RESUME|CUSTOM
  CUSTOM_QUESTIONS: "/questions/custom", // POST/DELETE
  RESUME: {
    UPLOAD: "/resume/upload", // multipart
    TEXT: "/resume/text",     // {text}
    FROM_RESUME: "/questions/from-resume", // {resumeId, topK}
  },
  INTERVIEWS: "/interviews", // POST {questionIds[]} -> session
  INTERVIEW: (sessionId) => `/interviews/${sessionId}`,
  PROGRESS:  (sessionId) => `/interviews/${sessionId}/progress`,
  DEVICES_ME: "/users/me/devices",
  MEDIA: {
    TICKET: "/media/upload-ticket",
    CONFIRM: "/media/confirm",
    ITEM:    (mediaId) => `/media/${mediaId}`,
  },
  ANALYSIS: {
    CREATE: "/analysis",              // {sessionId}
    STATUS: (id) => `/analysis/${id}/status`,
    SUMMARY:(id) => `/analysis/${id}/summary`,
  },
};
