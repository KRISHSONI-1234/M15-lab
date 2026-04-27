const employees = ["Krish", "John", "Jane", "Alex"];

const list = document.getElementById("employees");

employees.forEach(emp => {
  const li = document.createElement("li");
  li.textContent = emp;
  list.appendChild(li);
});