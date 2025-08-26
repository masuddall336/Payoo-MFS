

console.log("start Payo app");
document.getElementById('loginbtn').addEventListener('click', function (event) {
    event.preventDefault()
    console.log("clicked");
    let takeUserId = document.getElementById('userNmae');
    let takePassword = document.getElementById('password');
    if (takeUserId.value.toLowerCase() === "abdullah336" && takePassword.value === "1234") {
        window.location.href = "/inside.html";
    } else {
        alert('False');
    }
})
