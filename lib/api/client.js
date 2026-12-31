"use client";

import { getBaseApiUrl } from "../../config/config";
import { ENDPOINTS } from "./endpoints";

/** Secondary backend used only when the primary one cannot be reached. */
const FALLBACK_API_URL = "https://bakendtopbrefing.onrender.com";

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    // Same shape the UI already reads from failed requests.
    this.response = { status, data };
  }
}

/**
 * One request helper for everything the browser sends to the backend.
 * `body` may be a plain object (sent as JSON) or FormData.
 * Throws ApiError carrying the server's own message on a non-2xx answer.
 */
async function request(path, { method = "GET", body, params, baseUrl } = {}) {
  const url = new URL(`${baseUrl || getBaseApiUrl()}${path}`);
  for (const [key, value] of Object.entries(params || {})) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  }

  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(url, {
    method,
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(data?.message || `Request failed (${res.status})`, res.status, data);
  }
  return data;
}

/** Tries the primary backend, then the fallback if the primary is unreachable. */
async function requestWithFallback(path, options) {
  try {
    return await request(path, options);
  } catch (error) {
    if (getBaseApiUrl() === FALLBACK_API_URL) throw error;
    return request(path, { ...options, baseUrl: FALLBACK_API_URL });
  }
}

/* ── Comments ────────────────────────────────────────────── */

export async function fetchComments(newsId) {
  const data = await request(ENDPOINTS.comments.list(newsId));
  return Array.isArray(data?.comments) ? data.comments : [];
}

export const addComment = ({ newsId, userId, userName, commentText }) =>
  request(ENDPOINTS.comments.add, {
    method: "POST",
    body: { newsId, userId, userName, commentText },
  });

export const deleteComment = (commentId, userId) =>
  request(ENDPOINTS.comments.remove(commentId), { method: "DELETE", body: { userId } });

/* ── Likes ───────────────────────────────────────────────── */

export async function fetchLikeStatus(newsId, userId) {
  const data = await request(ENDPOINTS.likes.status(newsId), { params: { userId } });
  return { liked: Boolean(data?.liked), likeCount: Number(data?.likeCount) || 0 };
}

export const toggleLike = (newsId, userId) =>
  request(ENDPOINTS.likes.toggle, { method: "POST", body: { newsId, userId } });

/* ── Accounts ────────────────────────────────────────────── */

export const loginUser = ({ email, password }) =>
  request(ENDPOINTS.user.login, { method: "POST", body: { email, password } });

export const signupUser = ({ name, email, password }) =>
  request(ENDPOINTS.user.signup, { method: "POST", body: { name, email, password } });

/* ── Subscriptions & notifications ───────────────────────── */

export function addSubscriber({ email, location }) {
  const form = new FormData();
  form.append("email", email);
  if (location?.formatAddress) form.append("formatAddress", location.formatAddress);
  if (location?.latitude) form.append("latitude", location.latitude);
  if (location?.longitude) form.append("longitude", location.longitude);
  return request(ENDPOINTS.subscriber, { method: "POST", body: form });
}

export const saveFcmToken = (payload) =>
  requestWithFallback(ENDPOINTS.fcmToken, { method: "POST", body: payload });

/* ── Visitor analytics ───────────────────────────────────── */

export const trackVisit = (payload) =>
  requestWithFallback(ENDPOINTS.news.trackVisit, { method: "POST", body: payload });
