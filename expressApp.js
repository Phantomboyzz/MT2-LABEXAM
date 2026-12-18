import express from "express";

const app = express();
const PORT = 5000;

// In-memory employee directory array
const employees = [
  {
    id: 1,
    name: "Anil Kumar",
    department: "HR",
    designation: "Manager",
    salary: 55000,
    leavesLeft: 12,
  },
  {
    id: 2,
    name: "Pooja Sharma",
    department: "IT",
    designation: "Developer",
    salary: 60000,
    leavesLeft: 8,
  },
  {
    id: 3,
    name: "Rahul Verma",
    department: "IT",
    designation: "Tester",
    salary: 45000,
    leavesLeft: 0,
  },
];

// Logging middleware: prints request method and URL for every request
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// Parse incoming JSON request bodies
app.use(express.json());

// Q1. HTML responses
app.get("/", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Company Employee Directory</title>
      </head>
      <body>
        <h1>Welcome to the Company Employee Directory</h1>
        <p>Use this REST API to view, add, update, and delete employee records.</p>
      </body>
    </html>
  `);
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <title>Contact Us - Company Employee Directory</title>
      </head>
      <body>
        <h1>Contact Information</h1>
        <p><strong>Company Name:</strong> Acme Tech Solutions Pvt. Ltd.</p>
        <p><strong>Office Address:</strong> 42 MG Road, Bengaluru, Karnataka 560001</p>
        <p><strong>Working Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM</p>
      </body>
    </html>
  `);
});

// Q2. JSON responses
app.get("/employees", (req, res) => {
  const { department } = req.query;

  if (department !== undefined) {
    const filteredEmployees = employees.filter(
      (emp) => emp.department.toLowerCase() === String(department).toLowerCase()
    );
    return res.status(200).json(filteredEmployees);
  }

  res.status(200).json(employees);
});

app.get("/employees/:id", (req, res) => {
  const employeeId = Number(req.params.id);
  const employee = employees.find((emp) => emp.id === employeeId);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.status(200).json(employee);
});

// Q3. Add, update and delete employees
app.post("/employees", (req, res) => {
  const { id, name, department, designation, salary, leavesLeft } = req.body || {};

  const hasMissingField =
    id === undefined ||
    id === null ||
    typeof name !== "string" ||
    name.trim() === "" ||
    typeof department !== "string" ||
    department.trim() === "" ||
    typeof designation !== "string" ||
    designation.trim() === "" ||
    salary === undefined ||
    salary === null ||
    leavesLeft === undefined ||
    leavesLeft === null;

  if (hasMissingField) {
    return res.status(400).json({ message: "All employee fields are required" });
  }

  if (typeof id !== "number" || !Number.isFinite(id)) {
    return res.status(400).json({ message: "id must be a valid number" });
  }

  if (typeof salary !== "number" || !Number.isFinite(salary) || salary <= 0) {
    return res.status(400).json({ message: "salary must be a positive number" });
  }

  if (typeof leavesLeft !== "number" || !Number.isFinite(leavesLeft) || leavesLeft < 0) {
    return res.status(400).json({ message: "leavesLeft must be a non-negative number" });
  }

  const existingEmployee = employees.find((emp) => emp.id === id);
  if (existingEmployee) {
    return res.status(409).json({ message: "Employee with this id already exists" });
  }

  const newEmployee = {
    id,
    name: name.trim(),
    department: department.trim(),
    designation: designation.trim(),
    salary,
    leavesLeft,
  };

  employees.push(newEmployee);

  res.status(201).json({
    message: "Employee added successfully",
    employee: newEmployee,
  });
});

app.put("/employees/:id", (req, res) => {
  const employeeId = Number(req.params.id);
  const employee = employees.find((emp) => emp.id === employeeId);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const { name, department, designation, salary, leavesLeft } = req.body || {};

  if (salary !== undefined && (typeof salary !== "number" || !Number.isFinite(salary) || salary <= 0)) {
    return res.status(400).json({ message: "salary must be a positive number" });
  }

  if (leavesLeft !== undefined && (typeof leavesLeft !== "number" || !Number.isFinite(leavesLeft) || leavesLeft < 0)) {
    return res.status(400).json({ message: "leavesLeft must be a non-negative number" });
  }

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      return res.status(400).json({ message: "name must be a non-empty string" });
    }
    employee.name = name.trim();
  }

  if (department !== undefined) {
    if (typeof department !== "string" || department.trim() === "") {
      return res.status(400).json({ message: "department must be a non-empty string" });
    }
    employee.department = department.trim();
  }

  if (designation !== undefined) {
    if (typeof designation !== "string" || designation.trim() === "") {
      return res.status(400).json({ message: "designation must be a non-empty string" });
    }
    employee.designation = designation.trim();
  }

  if (salary !== undefined) {
    employee.salary = salary;
  }

  if (leavesLeft !== undefined) {
    employee.leavesLeft = leavesLeft;
  }

  res.status(200).json({
    message: "Employee updated successfully",
    employee,
  });
});

app.delete("/employees/:id", (req, res) => {
  const employeeId = Number(req.params.id);
  const index = employees.findIndex((emp) => emp.id === employeeId);

  if (index === -1) {
    return res.status(404).json({ message: "Employee not found" });
  }

  const [deletedEmployee] = employees.splice(index, 1);

  res.status(200).json({
    message: "Employee deleted successfully",
    employee: deletedEmployee,
  });
});

// Q4. Error handling: 404 for unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error-handling middleware: 400 for invalid JSON, 500 for other server errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err.stack || err.message);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
