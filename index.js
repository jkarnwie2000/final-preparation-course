// API 1: "https://jsonplaceholder.typicode.com/users"
// API 2: "https://jsonplaceholder.typicode.com/posts?userId=:id"

async function main() {
 const users = await fetch("https://jsonplaceholder.typicode.com/users")
 const usersData = await users.json();
 const userListEl = document.querySelector(".user-list");
 console.log(usersData)
 userListEl.innerHTML = usersData
 .map((user) => userHTML(user)).join("") 
}
main()
//google.com 'how to route to a new page in vanilla java script' for code to link cards page to users page//
function showUserPosts(id) {
window.location.href = `http://192.168.0.28:5500/user.html`
    console.log(id)
}

function userHTML(user) {
    return`<div class="user-card" onclick="showUserPosts(${user.id})">
    <div class="user-card__container">
    <h3>${user.name}</h4>
    <p><b>${user.email}</b> email@email.com</p>
    <p><b>Phone:</b> 0000000000</p>
    <p><b>Website:</b> <a href="https://${user.website}" target="_blank">
    ${user.website}</a></p>
    </div>
  </div>`  
}