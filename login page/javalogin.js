document.getElementById("loginform").addEventListener("submit", function(event){
    event.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let EmailError = document.getElementById("EmailError");
    let passwordError = document.getElementById("passwordError");
    let successmessage = document.getElementById("successmessage");
    
    EmailError.innerText = "";
    passwordError.innerText = "";
    successmessage.innerText = "";

    if (email === ""){
        EmailError.innerText ="field required";
    }
    else if(!email.includes("@")){
        EmailError.innerText ="Enter valid email";
    }
    if(password === ""){
        passwordError.innerText = "Field requird";
    }else if(password.length<6){
        passwordError.innerText="password too short";
    }
    if(email !==""&& email.includes("@")&& password !== ""&& password.length >=6)
    {
        successmessage.innerText = "login successful";
    }
});