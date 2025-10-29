function checkData() {

    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var pass2 = document.getElementById("pass2").value;
    var result = document.getElementById("result");
    result.setAttribute("class", "aler alert-danger d-block p-2 text-center")


    if (user == "" && email == "" && pass == "" && pass2 == "") {
        result.innerHTML = "Enter data please";
        return false;
    } else if (user.length < 5 || user.length > 10) {
        result.innerHTML = "Enter username between 5 and 10";
        return false;
    } else if (email.indexOf("@") == -1) {
        result.innerHTML = "Enter valid email";
        return false;
    } else if (pass.length < 6) {
        result.innerHTML = "weak password";
        return false;
    } else if (pass2 != pass) {
        result.innerHTML = "wrong confirmation";
        return false;
    }
}