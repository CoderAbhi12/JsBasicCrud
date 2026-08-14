// const { json } = require("express");

const editForm = document.querySelector("#edit-form");
const fullnameInpute = document.querySelector("#fullname");
const emailInpute = document.querySelector("#email");
const passwordInpute = document.querySelector("#password");

 let params = new URLSearchParams(window.location.search);
    let id = params.get("id");

async function getEditUser() {
    
   let resp = await fetch(`http://localhost:5000/users/${id}`)
   let data = await resp.json();
   console.log(data);

   fullnameInpute.value = data.fullname;
   emailInpute.value = data.email;
   passwordInpute.value = data.password;
}

getEditUser();

editForm.addEventListener("submit" , async(e) => {
        e.preventDefault();
         

        let updatedData = {
            fullname:fullnameInpute.value,
            email: emailInpute.value,
            password : passwordInpute.value,
        };

        await fetch(`https://jsbasiccrud.onrender.com/${id}`, {
            method:"PUT",
            body : JSON.stringify(updatedData),
            headers: {
                "content-type" : "application/json"
            }
        })
        window.location.href =  "AllUsers.html"
});