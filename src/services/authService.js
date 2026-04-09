import api from "./api";

function getAuthPayloadVariants(payload) {
  const username = String(payload?.username ?? payload?.userName ?? "").trim();
  const password = payload?.password ?? "";
  const role = payload?.role;

  const withUsername = {
    username,
    password,
  };

  const withUserName = {
    userName: username,
    password,
  };

  if (role !== undefined) {
    withUsername.role = role;
    withUserName.role = role;
  }

  return [withUsername, withUserName];
}

async function postWithFallback(endpoints, payload) {
  let lastError;
  const payloadVariants = getAuthPayloadVariants(payload);

  for (const endpoint of endpoints) {
    for (const variant of payloadVariants) {
      try {
        const response = await api.post(endpoint, variant);
        return response.data;
      } catch (error) {
        lastError = error;

        // Try the next endpoint when mapping/method is missing.
        if (![404, 405].includes(error?.response?.status)) {
          // Try the next payload variant for this endpoint before failing.
          continue;
        }

        // Endpoint not found for this variant, continue fallback chain.
        break;
      }
    }
  }

  throw lastError;
}

function getRole(payload) {
  return String(payload?.role ?? "student").toLowerCase();
}

function getLoginEndpoints(payload) {
  const role = getRole(payload);

  if (role === "teacher") {
    return ["/teacher/login", "/student/login"];
  }

  return ["/student/login", "/teacher/login"];
}

function getRegisterEndpoints(payload) {
  const role = getRole(payload);

  if (role === "teacher") {
    return ["/teacher/register", "/student/register"];
  }

  return ["/student/register", "/teacher/register"];
}

export async function loginUser(payload) {
  const configured = import.meta.env.VITE_LOGIN_ENDPOINT;
  const endpoints = configured ? [configured] : getLoginEndpoints(payload);
  return postWithFallback(endpoints, payload);
}

export async function loginStudent(payload) {
  return postWithFallback([
    "/student/login",
    "/auth/student/login",
    "/api/auth/student/login",
  ], payload);
}

export async function loginTeacher(payload) {
  return postWithFallback([
    "/teacher/login",
    "/auth/teacher/login",
    "/api/auth/teacher/login",
  ], payload);
}

export async function registerUser(payload) {
  const configured = import.meta.env.VITE_REGISTER_ENDPOINT;
  const endpoints = configured ? [configured] : getRegisterEndpoints(payload);
  return postWithFallback(endpoints, payload);
}