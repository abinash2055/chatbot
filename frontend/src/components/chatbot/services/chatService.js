export async function sendChatMessage(message, history = []) {
  const response = await fetch(
    `${import.meta.env.VITE_API_URL}/api/chat`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        history,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to get chatbot response.");
  }

  return await response.json();
}