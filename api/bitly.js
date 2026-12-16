
export default function handler(request, response) {

  // Check the request method
  if (request.method !== "POST") {
    return response.status(405).json({ error: "Method not allowed" });
  }

  // Get the original URL
  const userURL = request.body.longURL;

  // Send URL to Bitly
  fetch("https://api-ssl.bitly.com/v4/shorten", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.BITLY_ACCESS_TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ long_url: userURL })
  })
    .then(bitlyResponse => {
      if (!bitlyResponse.ok) {
        throw new Error("Bitly request failed");
      }

      return bitlyResponse.json();
    })
    .then(data => {
      response.json({ shortURL: data.link });
    })
    .catch(error => {
      console.log(error);
      response.status(500).json({ error: "Unable to shorten URL" });
    });
}

