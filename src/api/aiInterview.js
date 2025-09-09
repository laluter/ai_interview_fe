// src/api/aiInterview.js
export async function getCalibration() {
  const raw = localStorage.getItem("__calibration__");
  return { data: raw ? JSON.parse(raw) : {} };
}

export async function saveCalibration(payload) {
  localStorage.setItem("__calibration__", JSON.stringify(payload || {}));
  return { data: { ok: true } };
}

export async function startSession({ calibrationOk }) {
  // calibrationOk가 false면 시작 차단 (경고 제거 + 기본 검증)
  if (!calibrationOk) {
    return { data: { startUrl: null, error: "CALIBRATION_INCOMPLETE" } };
  }
  // TODO: 백엔드 붙일 때 axios 호출로 교체
  return { data: { startUrl: "/interview/run" } };
}
