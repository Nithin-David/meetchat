import AxiosInstance from "./Axios"

export const getAuthUser = async () => {
  try {
    const res = await AxiosInstance.get("/auth/me");
    return res.data;
  } catch (error) {
    console.log(error)
    return null
  }
};

export const signup = async (signupData) => {
    const res = await AxiosInstance.post("/auth/signup", signupData);
    return res.data;
}

export const login = async (loginData) => {
  const res = await AxiosInstance.post("/auth/login", loginData);
  return res.data;
}

export const logout = async () => {

   const res = await AxiosInstance.post("/auth/logout");
   return res.data;

}

export const updateOnboard = async (onboardData) => {
  const res = await AxiosInstance.post("/auth/onboarding", onboardData);
  return res.data;
}

export async function getUserFriends() {
  const response = await AxiosInstance.get("/users/friends");
  return response.data;
}

export async function getRecommendedUsers() {
  const response = await AxiosInstance.get("/users");
  return response.data;
}

export async function getOutgoingFriendReqs() {
  const response = await AxiosInstance.get("/users/outgoing-friend-requests");
  return response.data;
}

export async function sendFriendRequest(userId) {
  const response = await AxiosInstance.post(`/users/friend-request/${userId}`);
  return response.data;
}

export async function getFriendRequests() {
  const response = await AxiosInstance.get("/users/friend-requests");
  return response.data;
}

export async function acceptFriendRequest(requestId) {
  const response = await AxiosInstance.put(
    `/users/friend-request/${requestId}/accept`
  );
  return response.data;
}

export async function getStreamToken() {
  const response = await AxiosInstance.get("/chat/token");
  return response.data;
}