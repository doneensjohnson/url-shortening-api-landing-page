let savedLinks = JSON.parse(localStorage.getItem("savedLinks")) || [];

const shortenForm = document.getElementById("shortenForm");
const enterURL = document.getElementById("enterURL");
const errorMessage = document.getElementById("errorMessage");


shortenForm.addEventListener ("submit", function (event){
event.preventDefault();

  const userURL = enterURL.value.trim();

  if (userURL === "") {
    errorMessage.textContent = "Please enter a URL.";
    return;
  }

  //   if (enterURL.ariaValueMax.trim() === "") {
  //     errorMessage.textContent = "Please enter a valid URL.";
  //     enterURL.classList.add("is-invalid");
  //     return;
  //   }

  try {
    // const url = new URL(userURL);
    const url = new URL(`https://${userURL}`);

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
  }

});
  
// savedLinks.push({
//   originalURL: userURL,
//   shortURL: shortURL,
// });
// localStorage.setItem("savedLinks", JSON.stringify(savedLinks));

// savedLinks.forEach((link) => {
//   shortenedLinks.innerHTML += ` <p>${link.originalURL} -> ${link.shortURL}</p>`;
// });

savedLinks.forEach((link) =>{ 
shortenedLinks.innerHTML += `
  <p>
    ${link.shortURL}
    <button class="btn btn-sm" onclick="navigator.clipboard.writeText('${link.shortURL}')">
      Copy
    </button>
  </p>
`;
})
