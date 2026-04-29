const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

async function request(resource, options = {}) {
  const response = await fetch(`${API_BASE_URL}${resource}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `API request failed for ${resource}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const apiClient = {
  get: (resource) => request(resource),
  post: (resource, payload) =>
    request(resource, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  put: (resource, payload) =>
    request(resource, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
};

export const clubApi = {
  fetchDashboardStats: () => apiClient.get("/dashboard-stats/"),
  fetchMembers: () => apiClient.get("/members/"),
  createMember: (payload) => apiClient.post("/members/", payload),
  fetchSubscriptions: () => apiClient.get("/subscriptions/"),
  createSubscription: (payload) => apiClient.post("/subscriptions/", payload),
  fetchPayments: () => apiClient.get("/payments/"),
  createPayment: (payload) => apiClient.post("/payments/", payload),
  fetchClasses: () => apiClient.get("/classes/"),
  createClass: (payload) => apiClient.post("/classes/", payload),
  fetchCoaches: () => apiClient.get("/coaches/"),
  fetchRecommendations: () => apiClient.get("/recommendations/"),
  createRecommendation: (payload) => apiClient.post("/recommendations/", payload),
  fetchSecurityLogs: () => apiClient.get("/security-logs/"),
};
