// API Configuration for Backend Integration
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Generic API fetch wrapper
export const apiRequest = async <T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
};

// API Endpoints
export const api = {
  // Users
  getUsers: () => apiRequest("/users"),
  getUser: (id: string) => apiRequest(`/users/${id}`),

  // Trainers
  getTrainers: () => apiRequest("/trainers"),
  getTrainer: (id: string) => apiRequest(`/trainers/${id}`),

  // Workouts
  getWorkouts: () => apiRequest("/workouts"),
  getWorkout: (id: string) => apiRequest(`/workouts/${id}`),

  // Memberships
  getMemberships: () => apiRequest("/memberships"),
  getMembership: (id: string) => apiRequest(`/memberships/${id}`),

  // Attendance
  getAttendance: () => apiRequest("/attendance"),
  markAttendance: (data: any) =>
    apiRequest("/attendance", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Payments
  getPayments: () => apiRequest("/payments"),
  createPayment: (data: any) =>
    apiRequest("/payments", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export default api;
