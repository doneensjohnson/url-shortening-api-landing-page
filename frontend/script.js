// Capture the saved links in localStorage
let savedLinks = JSON.parse(localStorage.getItem("savedLinks")) || [];

// Grab HTML Elements
const shortenForm = document.getElementById("shortenForm");
const enterURL = document.getElementById("enterURL");
const errorMessage = document.getElementById("errorMessage");
const shortenedLinks = document.getElementById("shortenedLinks");

// Display saved links
function displayLinks() {
    shortenedLinks.innerHTML = "";

    savedLinks.forEach((link) => {
        shortenedLinks.innerHTML += `
<p>Original: ${link.originalURL} </p>
  <p>
    Shortened: ${link.shortURL} 
    <button class="btn btn-sm btn-warning rounded-pill" onclick="navigator.clipboard.writeText('${link.shortURL}')">
      Copy
    </button>
    <hr class="border border-primary border-2 opacity-100">
  </p>
`;     
    });
}

// Display Links
displayLinks();

// Submit Form
shortenForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const userURL = enterURL.value.trim();

    //   Alert for User Input Errors
    if (userURL === "") {
        errorMessage.textContent = "Please enter a URL.";
        return;
    }

    // Try/Catch URL Checks
    let url;
    try {
        // const url = new URL(userURL);
        url = new URL(
            userURL.startsWith("http") ? userURL : `https://${userURL}`,
        );

        // if (url.protocol !== "https:" && url.protocol !== "http:") {
        //   throw new Error("Invalid URL");
        // }

        if (!url.hostname.includes(".")) {
            throw new Error("Invalid URL");
        }

        errorMessage.textContent = "";
        console.log("Valid URL:", url.href);

        // enterURL.classList.remove("is-invalid");

        // console.log("Valid URL: ", userURL);
    } catch (error) {
        errorMessage.textContent = "Please enter a valid URL.";
        // enterURL.classList.add("is-invalid");
        return;
    }
    fetch("/api/bitly", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ longURL: url.href })
})
.then(response => {
  if (!response.ok) {
    throw new Error("Unable to shorten URL");
  }

  return response.json();
})
// .then(data => {
//   console.log("Shortened URL:", data.shortURL);
// })
.then(data => {
  savedLinks.push({
    originalURL: url.href,
    shortURL: data.shortURL
  });

  localStorage.setItem("savedLinks", JSON.stringify(savedLinks));
displayLinks();
enterURL.value ="";
})
.catch(error => {
  errorMessage.textContent = error.message;
});

//     //   savedLinks.push({
//     //   originalURL: userURL,
//     //   shortURL: shortURL,
});

// localStorage.setItem("savedLinks", JSON.stringify(savedLinks));
// });

//   if (enterURL.ariaValueMax.trim() === "") {
//     errorMessage.textContent = "Please enter a valid URL.";
//     enterURL.classList.add("is-invalid");
//     return;
//   }

// savedLinks.push({
//   originalURL: userURL,
//   shortURL: shortURL,
// });
// localStorage.setItem("savedLinks", JSON.stringify(savedLinks));

// savedLinks.forEach((link) => {
//   shortenedLinks.innerHTML += ` <p>${link.originalURL} -> ${link.shortURL}</p>`;
// });

// shortenForm.addEventListener("submit", function (event) {
//     event.preventDefault();
// });
