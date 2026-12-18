// Part B: MongoDB Queries for Company Employee Directory
// Run in mongosh or MongoDB Compass (run setup once, then Q5 to Q9 in order)

// ==========================================
// Setup: Switch to companyDB and insert initial records
// ==========================================
use("companyDB");

db.employees.insertMany([
  { id: 1, name: "Anil Kumar", department: "HR", designation: "Manager", salary: 55000, leavesLeft: 12 },
  { id: 2, name: "Pooja Sharma", department: "IT", designation: "Developer", salary: 60000, leavesLeft: 8 },
  { id: 3, name: "Rahul Verma", department: "IT", designation: "Tester", salary: 45000, leavesLeft: 0 },
  { id: 4, name: "Sneha Nair", department: "Finance", designation: "Accountant", salary: 48000, leavesLeft: 5 },
  { id: 5, name: "Karan Malhotra", department: "HR", designation: "Executive", salary: 35000, leavesLeft: 10 },
  { id: 6, name: "Divya Reddy", department: "Finance", designation: "Analyst", salary: 52000, leavesLeft: 0 }
]);

// ==========================================
// Q5. New joining
// Insert a new IT employee: id 7, "Meera Joshi", designation Developer,
// salary 58000, leavesLeft 15. Then display all IT employees.
// ==========================================
db.employees.insertOne({
  id: 7,
  name: "Meera Joshi",
  department: "IT",
  designation: "Developer",
  salary: 58000,
  leavesLeft: 15
});

db.employees.find({ department: "IT" });

// ==========================================
// Q6. Salary search
// Display only the name and salary of employees with salary from 45000 to 55000, both included.
// ==========================================
db.employees.find(
  { salary: { $gte: 45000, $lte: 55000 } },
  { _id: 0, name: 1, salary: 1 }
);

// ==========================================
// Q7. Leave planning
// List the HR and Finance employees who have at least one leave left,
// sorted by salary from high to low.
// ==========================================
db.employees
  .find({
    department: { $in: ["HR", "Finance"] },
    leavesLeft: { $gte: 1 }
  })
  .sort({ salary: -1 });

// ==========================================
// Q8. Yearly increment
// Increase the salary of every IT employee by 4000.
// Then add the skill "team-lead" to the employee with id 2, without creating duplicate skills.
// ==========================================
db.employees.updateMany(
  { department: "IT" },
  { $inc: { salary: 4000 } }
);

db.employees.updateOne(
  { id: 2 },
  { $addToSet: { skills: "team-lead" } }
);

// ==========================================
// Q9. End-of-month update
// Using a single bulkWrite() call, perform these operations in order:
// 1. Insert an employee with id 8, using details of your choice.
// 2. Reduce leavesLeft of employee 1 by 2.
// 3. Set the salary of employee 25 to 40000, creating the record if it does not exist.
// 4. Delete all employees with zero leavesLeft.
// ==========================================
db.employees.bulkWrite(
  [
    {
      insertOne: {
        document: {
          id: 8,
          name: "Vikram Patel",
          department: "Finance",
          designation: "Auditor",
          salary: 50000,
          leavesLeft: 6
        }
      }
    },
    {
      updateOne: {
        filter: { id: 1 },
        update: { $inc: { leavesLeft: -2 } }
      }
    },
    {
      updateOne: {
        filter: { id: 25 },
        update: { $set: { salary: 40000 } },
        upsert: true
      }
    },
    {
      deleteMany: {
        filter: { leavesLeft: 0 }
      }
    }
  ],
  { ordered: true }
);
