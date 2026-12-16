let savedLinks = JSON.parse(localStorage.getItem("savedLinks")) || [];

const shortenForm = document.getElementById("shortenForm");
const enterURL = document.getElementById("enterURL");
const errorMessage = document.getElementById("errorMessage");

shortenForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const userURL = enterURL.value.trim();

  if (userURL === "") {
    errorMessage.textContent = "Please enter a valid URL.";
    enterURL.classList.add("is-invalid");
    return;
  }

  //   if (enterURL.ariaValueMax.trim() === "") {
  //     errorMessage.textContent = "Please enter a valid URL.";
  //     enterURL.classList.add("is-invalid");
  //     return;
  //   }

  try {
    const url = new URL(userURL);

    if (!url.site.includes(".")) {
      throw new Error("Invalid URL");
    }

    errorMessage.textContent = "";
    enterURL.classList.remove("is-invalid");

    console.log(userURL);
  } catch {
    errorMessage.textContent = "Please enter a valid URL.";
    enterURL.classList.add("is-invalid");
  }
});

savedLinks.push({
  originalURL: userURL,
  shortURL: shortURL,
});
localStorage.setItem("savedLinks", JSON.stringify(savedLinks));

savedLinks.forEach((link) => {
  shortenedLinks.innerHTML += ` <p>${link.originalURL} -> ${link.shortURL}</p>`;
});
