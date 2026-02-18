document.getElementById("btn-update").addEventListener("click", function () {
  const inputText = document.getElementById("input");
  const name = inputText.value;

  const userName = document.getElementById("user-name");
  userName.innerText = "Hello  " + name + "  Welcome Back";
});
