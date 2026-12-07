import { v as i, A as o } from "./index-BLT7Ytir.js";
const n = {}, c = {};
function r(e) {
  if (n[e])
    return n[e];
  const t = new WebSocket(e);
  return n[e] = t, t.addEventListener("open", () => {
    o(`[websocket] connected to ${e}`);
  }), t.addEventListener("message", (s) => {
    try {
      c[e] = JSON.parse(s.data);
    } catch {
      o(`[websocket] received invalid json on ${e}`);
    }
  }), t.addEventListener("close", () => {
    o(`[websocket] disconnected from ${e}`), delete n[e];
  }), t.addEventListener("error", () => {
    o(`[websocket] failed to connect to ${e}`), delete n[e];
  }), t;
}
function v(e) {
  return r(e), i(() => c[e] ?? {});
}
export {
  v as websocket
};
