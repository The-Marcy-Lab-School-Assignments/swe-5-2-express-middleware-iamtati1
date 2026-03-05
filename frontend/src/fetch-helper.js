// Returns an array of quote objects, optionally filtered by topic.
// Demonstrates query strings: /api/quotes?topic=science
export const getQuotes = async (topic = '') => {
  let url = '/api/quotes';
  if (topic) {
    url = `/api/quotes?topic=${topic}`;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Safely return payload if it exists, otherwise empty array
    if (data && data.payload) {
      return data.payload;
    } else {
      console.error("No payload received from server:", data);
      return []; // fallback so gallery still works
    }
  } catch (error) {
    console.error("Error fetching quotes:", error);
    return []; // fallback
  }
};

// Returns a single quote object by id.
export const getQuote = async (id) => {
  try {
    const response = await fetch(`/api/quotes/${id}`);
    const data = await response.json();
    return data || {}; // return empty object if something goes wrong
  } catch (error) {
    console.error("Error fetching single quote:", error);
    return {}; // fallback
  }
};
