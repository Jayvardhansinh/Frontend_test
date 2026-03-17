const BASE_URL = "https://cmsback.sampaarsh.cloud";

const getToken = () => localStorage.getItem("token");

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

// LOGIN
export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
};

// APPOINTMENTS
export const getAppointments = async () => {
  const res = await fetch(`${BASE_URL}/appointments/my`, {
    headers: headers(),
  });
  return res.json();
};

export const bookAppointment = async (date: string, timeSlot: string) => {
  const res = await fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify({ date, timeSlot }),
  });
  return res.json();
};

// QUEUE
export const getQueue = async (date: string) => {
  const res = await fetch(`${BASE_URL}/queue?date=${date}`, {
    headers: headers(),
  });
  return res.json();
};

export const updateQueue = async (id: string, status: string) => {
  const res = await fetch(`${BASE_URL}/queue/${id}`, {
    method: "PATCH",
    headers: headers(),
    body: JSON.stringify({ status }),
  });
  return res.json();
};

// DOCTOR
export const getDoctorQueue = async () => {
  const res = await fetch(`${BASE_URL}/doctor/queue`, {
    headers: headers(),
  });
  return res.json();
};