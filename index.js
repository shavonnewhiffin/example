// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"

const userListEl = document.querySelector('.user-list');

async function fetchUsers() {
const backendUsers = await fetch("https://jsonplaceholder.typicode.com/users")
const users = await backendUsers.json();
console.log(users);
userListEl.innerHTML = users.map((user) => (userHTML(user))).join("");
}

fetchUsers();

function userHTML(user) {
return ` 
          <div class="user-card" onclick="idClick(${user.id})">
            <div class="user-card__container">
              <h3>${user.name}</h4>
                <p><b>Email:</b> ${user.email} </p>
                <p><b>Phone:</b> ${user.phone}</p>
                <p><b>Website:</b> <a href="${user.website}" target="_blank">${user.website}</a></p>
            </div>
          </div>`
}

function idClick(id) {
localStorage.setItem("id",id);
window.location.href =`${window.location.origin}/user.html`
}

