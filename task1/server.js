
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Student details
let students = [
    { id: 1, name: "Arun", age: 21, course: "MCA" },
    { id: 2, name: "Priya", age: 22, course: "BCA" },
    { id: 3, name: "Kavya", age: 23, course: "MBA" }
];

// Home route
app.get('/', (req, res) => {
    res.status(200).send("Student Management API is Running!");
});

// Test route
app.get('/test', (req, res) => {
    res.status(200).json({
        message: "API is working successfully!"
    });
});

// 1. ADD STUDENT
app.post('/students', (req, res) => {

    console.log("POST request received:", req.body);

    const { id, name, age, course } = req.body;

    if (id === undefined || !name || age === undefined || !course) {
        return res.status(400).json({
            message: "Please enter all student details"
        });
    }

    if (students.some(s => s.id === Number(id))) {
        return res.status(400).json({
            message: "Student ID already exists"
        });
    }

    const newStudent = {
        id: Number(id),
        name,
        age: Number(age),
        course
    };

    students.push(newStudent);

    return res.status(201).json({
        message: "Student added successfully",
        total: students.length,
        data: newStudent
    });
});

// 2. VIEW ALL STUDENTS
app.get('/students', (req, res) => {

    console.log("GET request received");

    return res.status(200).json({
        message: "Student details retrieved successfully",
        total: students.length,
        data: students
    });
});

// 3. SEARCH STUDENT BY ID
app.get('/students/:id', (req, res) => {

    const id = Number(req.params.id);

    console.log("Searching student ID:", id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    return res.status(200).json({
        message: "Student found successfully",
        data: student
    });
});

// 4. UPDATE STUDENT
app.put('/students/:id', (req, res) => {

    const id = Number(req.params.id);

    console.log("Updating student ID:", id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age, course } = req.body;

    if (name !== undefined) student.name = name;
    if (age !== undefined) student.age = Number(age);
    if (course !== undefined) student.course = course;

    return res.status(200).json({
        message: "Student updated successfully",
        data: student
    });
});

// 5. DELETE STUDENT
app.delete('/students/:id', (req, res) => {

    const id = Number(req.params.id);

    console.log("Deleting student ID:", id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const deletedStudent = students.splice(index, 1);

    return res.status(200).json({
        message: "Student deleted successfully",
        data: deletedStudent[0]
    });
});

// Invalid route
app.use((req, res) => {
    res.status(404).json({
        message: "API endpoint not found"
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error("Server error:", err.message);

    res.status(500).json({
        message: "Internal server error",
        error: err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("Student Management API Started");
    console.log("Server: http://localhost:3000");
    console.log("--------------------------------");
});
