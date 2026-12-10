// var moto=document.getElementById("motto");
// motto.innerHTML="Learning <strong>Javascript</strong> is <h3>fun</h3>!";

// motto.style.color="pink";
// // motto.onclick = function () {
// //   console.warn("motto clicked!");
// //   motto.style.color="blue";
// // };
// motto.onclick=function(){
//     var h2=document.getElementsByTagName("h2")
//     h2[1].style.color="green";
// };
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    var button = document.getElementById("themeButton");

    if (document.body.classList.contains("dark-mode")) {
        button.innerHTML = "Light Mode";
    } else {
        button.innerHTML = "Dark Mode";
    }
}