(function () {
  var staff = [
    ["Maria Lopez (Server)", ["11a-4p", "", "4p-10p", "4p-10p", "4p-11p", "10a-3p", ""]],
    ["Dev Patel (Line cook)", ["7a-3p", "7a-3p", "", "7a-3p", "3p-11p", "3p-11p", ""]],
    ["Open: Server", ["", "", "", "", "OPEN 5p-11p", "OPEN 9a-2p", ""]],
    ["Sam Okafor (Host)", ["", "4p-9p", "4p-9p", "", "5p-10p", "9a-2p", "9a-2p"]],
    ["Open: Line cook", ["", "", "", "", "OPEN 4p-11p", "", "OPEN 8a-3p"]],
    ["Ava Chen (Bartender)", ["4p-12a", "", "", "4p-12a", "4p-1a", "4p-1a", ""]],
    ["Open: Dishwasher", ["", "", "", "", "", "OPEN 10a-4p", ""]],
    ["Luis Romero (Prep)", ["6a-12p", "6a-12p", "6a-12p", "", "6a-12p", "", ""]]
  ];
  var body = document.getElementById("scheduleBody");
  staff.forEach(function (row) {
    var tr = document.createElement("tr");
    var th = document.createElement("th");
    th.scope = "row";
    th.textContent = row[0];
    tr.appendChild(th);
    var hasOpen = false;
    row[1].forEach(function (cell) {
      var td = document.createElement("td");
      if (cell) {
        var s = document.createElement("span");
        var open = cell.indexOf("OPEN") === 0;
        s.className = "shift" + (open ? " open" : "");
        s.textContent = open ? cell.replace("OPEN ", "Open ") : cell;
        if (open) hasOpen = true;
        td.appendChild(s);
      }
      tr.appendChild(td);
    });
    if (hasOpen) tr.className = "has-open";
    body.appendChild(tr);
  });

  var toast = document.getElementById("toast");
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(say.t);
    say.t = setTimeout(function () { toast.classList.remove("show"); }, 2500);
  }

  var filtered = false;
  document.getElementById("filterOpen").addEventListener("click", function (e) {
    filtered = !filtered;
    document.querySelector(".schedule").classList.toggle("is-filtered", filtered);
    e.target.textContent = filtered ? "Show all staff" : "Show only open";
  });
  document.getElementById("copyWeek").addEventListener("click", function () {
    say("Copied shifts from Dec 8 to Dec 14");
  });
  document.getElementById("publishBtn").addEventListener("click", function () {
    say("Schedule published. 23 staff notified.");
  });
})();
