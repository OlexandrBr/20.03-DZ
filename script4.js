class Employee {
  constructor(id, firstName, lastName, position, salary) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.position = position;
    this.salary = salary;
  }
}

class EmpTable {
  constructor(employees) {
    this.employees = employees;
  }

  getHtml() {
    let html = `
      <table>
        <tr>
          <th>ID</th>
          <th>Ім'я</th>
          <th>Прізвище</th>
          <th>Посада</th>
          <th>Зарплата</th>
        </tr>
    `;

    for (let i = 0; i < this.employees.length; i++) {
      const emp = this.employees[i];

      html += `
        <tr>
          <td>${emp.id}</td>
          <td>${emp.firstName}</td>
          <td>${emp.lastName}</td>
          <td>${emp.position}</td>
          <td>${emp.salary}</td>
        </tr>
      `;
    }

    html += `</table>`;
    return html;
  }
}

const employees = [
  new Employee(1, "Іван", "Петренко", "Касир", 18000),
  new Employee(2, "Олена", "Сидоренко", "Менеджер", 25000),
  new Employee(3, "Андрій", "Коваленко", "Охоронець", 17000),
  new Employee(4, "Олександр", "Брузгін", "Головний менеджер", 999999)
];

class StyledEmpTable extends EmpTable {

  getStyles() {
    return `
      <style>
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
          background: white;
        }

        th, td {
          border: 1px solid #666;
          padding: 10px;
          font-size: 18px;
        }

        th {
          background: #444;
          color: white;
        }

        tr:nth-child(even) {
          background: #f2f2f2;
        }

        tr:hover {
          background: #ddd;
        }
      </style>
    `;
  }

  getHtml() {
    return this.getStyles() + super.getHtml();
  }
}

const empTable = new StyledEmpTable(employees);
document.getElementById("output").innerHTML = empTable.getHtml();