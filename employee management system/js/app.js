let employees = JSON.parse(localStorage.getItem("employees")) || [];
function renderEmployees(data = employees) {
    const tbody = document.getElementById("employeeTable");
    tbody.innerHTML = "";
    data.forEach((emp, index) => {
        tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.department}</td>
        <td>₹${emp.salary}</td>
        <td>
          <button class="btn btn-sm btn-warning" onclick="editEmployee(${index})">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${index})">Delete</button>
        </td>
      </tr>
    `;
    });
}
document.getElementById("employeeForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("empName").value;
    const email = document.getElementById("empEmail").value;
    const department = document.getElementById("empDept").value;
    const salary = document.getElementById("empSalary").value;
    const index = document.getElementById("empIndex").value;

    if (index === "") {
        employees.push({ name, email, department, salary });
    } else {
        employees[index] = { name, email, department, salary };
    }

    localStorage.setItem("employees", JSON.stringify(employees));
    renderEmployees();
    document.getElementById("employeeForm").reset();
    document.getElementById("empIndex").value = "";
    bootstrap.Modal.getInstance(document.getElementById("employeeModal")).hide();
});

function editEmployee(index) {
    const emp = employees[index];
    document.getElementById("empName").value = emp.name;
    document.getElementById("empEmail").value = emp.email;
    document.getElementById("empDept").value = emp.department;
    document.getElementById("empSalary").value = emp.salary;
    document.getElementById("empIndex").value = index;
    new bootstrap.Modal(document.getElementById("employeeModal")).show();
}
function deleteEmployee(index) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        renderEmployees();
    }
}
document.getElementById("searchBox").addEventListener("keyup", function () {
    const term = this.value.toLowerCase();
    const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(term)
    );
    renderEmployees(filtered);
});


renderEmployees();
