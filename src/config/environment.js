const APP_ENV =
  process.env.NEXT_PUBLIC_APP_ENV || process.env.NODE_ENV || "local";

const normalizeBaseUrl = (url) =>
  typeof url === "string" ? url.replace(/\/+$/, "") : "";

const RESOLVED_BASE_URL = (() => {
  const candidates = {
    local:
      process.env.NEXT_PUBLIC_API_BASE_URL_LOCAL ||
      process.env.NEXT_PUBLIC_API_BASE_URL,
    staging:
      process.env.NEXT_PUBLIC_API_BASE_URL_STAGING ||
      process.env.NEXT_PUBLIC_API_BASE_URL,
    production:
      process.env.NEXT_PUBLIC_API_BASE_URL_PRODUCTION ||
      process.env.NEXT_PUBLIC_API_BASE_URL,
  };

  const explicit = candidates[APP_ENV];
  if (explicit) {
    return normalizeBaseUrl(explicit);
  }

  return "";
})();

export const environment = Object.freeze({
  env: APP_ENV,
  apiBaseUrl: RESOLVED_BASE_URL,
});

export const buildApiUrl = (path = "") => {
  if (!path) {
    return RESOLVED_BASE_URL;
  }

  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${RESOLVED_BASE_URL}${suffix}`;
};
