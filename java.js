function popup(){
    alert("Message was sent")
}
setInterval(function () {
    document.getElementById("clock").innerHTML = new Date().toLocaleString();
  }, 1000);