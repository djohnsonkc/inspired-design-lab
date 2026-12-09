(function () {
  var form = document.getElementById("profileForm");
  var status = document.getElementById("status");
  var payload = document.getElementById("payload");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = form.elements.email;
    if (!email.value || email.value.indexOf("@") < 1) {
      status.style.color = "#b91c1c";
      status.textContent = "Enter a valid email address.";
      email.focus();
      return;
    }
    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = value; });
    payload.textContent = JSON.stringify(data, null, 2);
    status.style.color = "";
    status.textContent = "Changes saved";
  });
})();
