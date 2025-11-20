// Student Register
document.getElementById("studentForm").addEventListener("submit", function (e) {
    e.preventDefault();
    let studentName = e.target[0].value;
    let studentID = e.target[1].value;
    let dept = e.target[2].value;

    let li = document.createElement("li");
    li.textContent = `${studentName} (${studentID}) - ${dept}`;
    document.getElementById("studentList").appendChild(li);

    e.target.reset();
});

// Room Allocation
function allocateRoom() {
    let room = Math.floor(Math.random() * 200) + 1;
    document.getElementById("roomResult").textContent =
        "Allocated Room: " + room;
}

// Complaints System
function addComplaint() {
    let comp = document.getElementById("complaintInput").value;
    if (comp.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = comp;
    document.getElementById("complaintList").appendChild(li);

    document.getElementById("complaintInput").value = "";
}

// Fees Checker
function checkFees() {
    let status = Math.random() > 0.5 ? "Paid" : "Not Paid";
    document.getElementById("feeStatus").textContent =
        "Fees Status: " + status;
}
