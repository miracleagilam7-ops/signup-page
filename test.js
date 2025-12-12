
      const loginText = document.querySelector(".title-text .login");
      const loginFormElem = document.querySelector("form.login");
      const loginBtn = document.querySelector("label.login");
      const signupBtn = document.querySelector("label.signup");
      const signupLink = document.querySelector("form .signup-link a");

      signupBtn.onclick = ()=>{
        loginFormElem.style.marginLeft = "-50%";
        loginText.style.marginLeft = "-50%";
      }
      loginBtn.onclick = ()=>{
        loginFormElem.style.marginLeft = "0%";
        loginText.style.marginLeft = "0%";
      }
      signupLink.onclick = ()=>{
        signupBtn.click();
        return false;
      }

      const signupForm = document.getElementById("signupForm");
      const loginForm = document.getElementById("loginForm");

      signupForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = document.getElementById("su_email").value;
        const pass = document.getElementById("su_pass").value;
        const pass2 = document.getElementById("su_pass2").value;

        const emailRegex = /.+@.+\..+/;
        const passRegex = /.{6,}/;

        if(!emailRegex.test(email)){
          alert("Invalid email format");
          return;
        }
        if(!passRegex.test(pass)){
          alert("Password must be at least 6 characters");
          return;
        }
        if(pass !== pass2){
          alert("Passwords do not match");
          return;
        }

        const user = { email, pass };
        localStorage.setItem("user", JSON.stringify(user));

        alert("Signup successful! Now login.");
        loginBtn.click();
      });

      loginForm.addEventListener("submit", function(e){
        e.preventDefault();

        const email = document.getElementById("li_email").value;
        const pass = document.getElementById("li_pass").value;

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if(!storedUser){
          alert("No user found. Signup first.");
          return;
        }

        if(email === storedUser.email && pass === storedUser.pass){
          document.querySelector(".wrapper").style.display = "none";
          document.getElementById("dashboard").style.display = "block";
          document.getElementById("user_name").innerText = storedUser.email;
        } else {
          alert("Incorrect credentials");
        }
      });

      function logout(){
        document.getElementById("dashboard").style.display = "none";
        document.querySelector(".wrapper").style.display = "block";
      }
    
