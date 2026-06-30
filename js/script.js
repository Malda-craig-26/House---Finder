// =============================
// Favorite Button
// =============================

const hearts = document.querySelectorAll(".heart");

hearts.forEach((heart) => {

    heart.addEventListener("click", function () {

        if(this.classList.contains("fa-regular")){

            this.classList.remove("fa-regular");
            this.classList.add("fa-solid");

        }else{

            this.classList.remove("fa-solid");
            this.classList.add("fa-regular");

        }

    });

});

// =============================
// Scroll To Top Button
// =============================

const topBtn = document.getElementById("topBtn");

if(topBtn){

    window.addEventListener("scroll", function(){

        if(document.documentElement.scrollTop > 300){

            topBtn.style.display = "block";

        }else{

            topBtn.style.display = "none";

        }

    });

    topBtn.onclick = function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    };

}

// ===============================
// REGISTER USER
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const fullname = document.getElementById("fullname").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const accountType = document.getElementById("accountType").value;

        if(password !== confirmPassword){
            alert("Passwords do not match.");
            return;
        }

        if(localStorage.getItem(email)){
            alert("An account with this email already exists.");
            return;
        }

        const user = {
            fullname,
            email,
            phone,
            password,
            accountType
        };

        localStorage.setItem(email, JSON.stringify(user));

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}
// ===============================
// LOGIN USER
// ===============================

const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const user = JSON.parse(localStorage.getItem(email));

        if(user && user.password === password){

            localStorage.setItem("loggedInUser", email);

            alert("Welcome " + user.fullname + "!");

            if(user.accountType === "Landlord"){
                window.location.href = "landlord.html";
            }else{
                window.location.href = "index.html";
            }

        }else{

            alert("Invalid Email or Password.");

        }

    });

}

// ===============================
// LOGOUT
// ===============================

const logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.addEventListener("click", function(e){

        e.preventDefault();

        localStorage.removeItem("loggedInUser");

        alert("You have logged out.");

        window.location.href = "login.html";

    });

}

