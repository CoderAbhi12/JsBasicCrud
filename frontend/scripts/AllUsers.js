const usersContainer = document.querySelector("#users-container");
// console.log(usersContainer);

async function getAllUsers(){
    try{
            let resp = await fetch("https://jsbasiccrud.onrender.com");
            let data = await resp.json();
            // console.log(data);
            displayUsers(data);
    }catch(error){
        console.log(error);
    }
}

getAllUsers();

function displayUsers(users){
    // console.log(users);

    users.forEach((user) => {
        let {fullname,email,password,id} = user;
        const userDiv = document.createElement("div")
        userDiv.className = "user-card"

        userDiv.id = `user-${id}`;

        userDiv.innerHTML = `
        <figure>${fullname[0].toUpperCase()}</figure>
       <h3>${fullname}</h3>
       <p>${email}</p>
       <button class='edit-btn' onclick='editUser(${id})'>Edit</button>
       <button class='delete-btn' onclick='deleteUser(${id})'>Delete</button>
        `
        usersContainer.append(userDiv);
    })  
}


async function deleteUser(id){
    // console.log("Delete this User" , id);
    fetch(`https://jsbasiccrud.onrender.com/${id}`,{
        method : "DELETE" , 

    });

    alert("User Delete");
}
// render.com

function editUser(id) {
  console.log(id);
  window.location.href = `EditUser.html?id=${id}`
}

// async function editUser(id) {
// console.log(id)
// }

