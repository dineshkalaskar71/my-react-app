export const requestConnection = async (status="",touserid="") => {
  const BASE_URL = "http://localhost:200";
  const resource = `${BASE_URL}/request/send/${status}/${touserid}`;
console.log("dss",touserid,status);

  try {
    const response = await fetch(resource, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(payload),
      credentials: "include", // allows cookies to be sent/received
    });

    const text = await response.text(); // only once
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }


    return data;
  } catch (error) {
    console.error("login failed:", error);
    throw error;
  }
};
