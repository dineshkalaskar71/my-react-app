export const loginRequest = async (payload) => {
  const BASE_URL = "http://localhost:200";
  const resource = `${BASE_URL}/login`;

  try {
    const response = await fetch(resource, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "include", // allows cookies to be sent/received
    });

    const text = await response.text(); // only once
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    // ✅ Save token after parsing
    if (data.token) {
      localStorage.setItem("authToken", data.token);
    }

    return data;
  } catch (error) {
    console.error("login failed:", error);
    throw error;
  }
};
