// Store only a tab-scoped access token. Recovery credentials stay in memory.
export const staffKey = "scantop-staff";
export function consumeCallback(location, history, storage) {
  const params = new URLSearchParams(location.hash.slice(1));
  const token = params.get("access_token");
  const error = params.has("error_description") || params.has("error");
  if (token || error)
    history.replaceState(history.state, "", location.pathname);
  if (error)
    return { error: "That link has expired or is invalid. Request a new one." };
  if (token && params.get("type") === "recovery") {
    storage.removeItem(staffKey);
    return { recovery: token };
  }
  if (token) storage.setItem(staffKey, token);
  return { session: storage.getItem(staffKey) };
}
export function validatePasswords(password, confirmation) {
  if (password.length < 12 || password.length > 128)
    return "Use 12 to 128 characters.";
  if (password !== confirmation) return "The passwords don’t match.";
  return "";
}
export function createAccountApi(send, redirect) {
  const endpoint = (path) =>
    "/auth/v1/" + path + "?redirect_to=" + encodeURIComponent(redirect);
  return {
    link: (email) => send(endpoint("otp"), { email, create_user: true }),
    recover: (email) => send(endpoint("recover"), { email }),
    password: (email, password) =>
      send("/auth/v1/token?grant_type=password", { email, password }),
    current: (token) =>
      send("/auth/v1/user", undefined, token, undefined, "GET"),
    verify: (email, code) =>
      send("/auth/v1/verify", { email, token: code, type: "recovery" }),
    update: (token, password) => {
      if (!token) throw Error("Request a new password reset email.");
      return send("/auth/v1/user", { password }, token, undefined, "PUT");
    },
  };
}
