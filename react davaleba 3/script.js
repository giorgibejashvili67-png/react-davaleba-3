// LOGIN DATA
const CORRECT_EMAIL = "digitalAcademy@gmail.com";
const CORRECT_PASSWORD = "iLoveReact123";

// ELEMENTS
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

const loginPage = document.getElementById("login-page");
const mainPage = document.getElementById("main-page");

const usersContainer = document.getElementById("users-container");
const loadMoreBtn = document.getElementById("loadMoreBtn");

// USERS DATA (შენ მიერ მოცემული მასივი 그대로)
const users = [ /* <<< აქ ჩასვი ზუსტად შენს დავალებაში მოცემული users მასივი >>> */ ];

// ======================
// LOGIN LOGIC
// ======================
function checkLogin() {
  const isValid =
    emailInput.value === CORRECT_EMAIL &&
    passwordInput.value === CORRECT_PASSWORD;

  // ternary operator
  loginBtn.disabled = isValid ? false : true;
}

emailInput.addEventListener("input", checkLogin);
passwordInput.addEventListener("input", checkLogin);

loginBtn.addEventListener("click", () => {
  loginPage.classList.add("hidden");
  mainPage.classList.remove("hidden");

  renderUsers(0, 5);
});

// ======================
// USERS COMPONENTS
// ======================
let currentIndex = 5;

function createUserCard(user) {
  return `
    <div class="card">
      <img src="${user.picture.medium}" />
      <h3>${user.name.first} ${user.name.last}</h3>
      <p>${user.email}</p>
      <p>${user.location.country}</p>
    </div>
  `;
}

function renderUsers(start, end) {
  const slice = users.slice(start, end);
  slice.forEach(user => {
    usersContainer.innerHTML += createUserCard(user);
  });
}

// ======================
// LOAD MORE
// ======================
loadMoreBtn.addEventListener("click", () => {
  renderUsers(currentIndex, currentIndex + 5);
  currentIndex += 5;

  currentIndex >= users.length
    ? (loadMoreBtn.disabled = true)
    : null;
});
