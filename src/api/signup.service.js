export const signUpRequest = async (payload) => {
  const BASE_URL = "http://localhost:200";
  const resource = `${BASE_URL}/signup`;

  try {
    const response = await fetch(resource, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const text = await response.text(); // use only ONCE
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
    return data;
  } catch (error) {
    console.error("Signup failed:", error);
    throw error;
  }
};
