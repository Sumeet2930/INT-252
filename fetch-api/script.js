document.getElementById("btn").addEventListener("click", fetchUsers);

function fetchUsers() {
  fetch("http://localhost:3000/users")
    .then(response => response.json())
    .then(data => {
      console.log(data);
    })
    .catch(error => console.error(error));
}

// function fetchUsers() {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response => response.json())
//     .then(users => {
//       const list = document.getElementById("userList");
//       list.innerHTML = "";

//       users.forEach(user => {
//         const li = document.createElement("li");
//         li.textContent = user.name;
//         list.appendChild(li);
//       });
//     });
// }


// function addPost() {
//   fetch("https://jsonplaceholder.typicode.com/posts", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//       title: "My Post",
//       body: "This is a fetch POST request",
//       userId: 1
//     })
//   })
//   .then(res => res.json())
//   .then(data => console.log(data));
// }


// fetch("https://jsonplaceholder.typicode.com/posts/1", {
//   method: "PUT",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify({
//     title: "Updated Title",
//     body: "Updated body"
//   })
// })
// .then(res => res.json())
// .then(data => console.log(data));



// fetch("https://jsonplaceholder.typicode.com/posts/1", {
//   method: "DELETE"
// })
// .then(() => {
//   console.log("Post deleted successfully");
// });


// async function fetchUsers() {
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users");
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.error(error);
//   }
// }


fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.error(error));

