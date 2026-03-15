  function markAttendance() {
    const name = document.getElementById("name").value;
    const roll = document.getElementById("roll").value;
    const status = document.getElementById("status").value;

    if (name === "" || roll === "") {
      alert("Please enter all details");
      return;
    }

    const table = document.getElementById("attendanceTable");
    const row = table.insertRow();

    const cellRoll = row.insertCell(0);
    const cellName = row.insertCell(1);
    const cellStatus = row.insertCell(2);
    const cellDate = row.insertCell(3);

    cellRoll.innerHTML = roll;
    cellName.innerHTML = name;
    cellStatus.innerHTML = status;
    cellStatus.className = status === "Present" ? "present" : "absent";
    cellDate.innerHTML = new Date().toLocaleDateString();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
  }