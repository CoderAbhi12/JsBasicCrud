const registerForm = document.querySelector("#register-form");
const fullnameInpute = document.querySelector("#fullname");
const emailInpute = document.querySelector("#email");
const passwordInpute = document.querySelector("#password");
// console.log(registerForm);
// console.log(fullnameInpute)
// console.log(emailInpute)
// console.log(passwordInpute)


registerForm.addEventListener("submit" , async(e) => {
    e.preventDefault(); // Stops broweser default behavior
    // console.log("Form Sumbitted");

    const newUser = {
        fullname : fullnameInpute.value,
        email  : emailInpute.value.toLowerCase(),
        password : passwordInpute.value,
    }
    console.log(newUser);


    //!  SEND NEWuser to database
    await fetch("https://jsbasiccrud.onrender.com",{
        method : "POST",
        body  : JSON.stringify(newUser),
        headers : {
            "content-type" : "application/json"
        }
    })


    //!navigate to all user page
    window.location.href = "AllUsers.html"

})