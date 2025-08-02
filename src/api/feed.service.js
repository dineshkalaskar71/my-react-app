export const feedlist = async (payload) => {
  const BASE_URL = "http://localhost:200";
  const resource = `${BASE_URL}/user/feed?page=1&limit=10`;

  try {
    const response = await fetch(resource, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "include", 
    });

    const text = await response.text(); 
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }

    return data;
  } catch (error) {
    console.error("feed failed:", error);
    throw error;
  }
};
