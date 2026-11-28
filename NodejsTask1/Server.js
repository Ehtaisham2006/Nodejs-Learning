require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const Student = require("./models/Student");

const app = express();

connectDB();

app.use(express.json());

// POST - Create Student
app.post("/api/students", async (req, res) => {
  try {
    const { name, email, age, course, city, isActive } = req.body;

    const newStudent = new Student({
      name,
      email,
      age,
      course,
      city,
      isActive,
    });

    const student = await newStudent.save();
    res.json(student);
  } catch (error) {
    console.log("Error in saving student", error);
    res.status(500).send("Server Error");
  }
});

// GET - Get All Students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    console.log("Error in fetching students", error);
    res.status(500).send("Server Error");
  }
});


//  GET - Get Single Student by ID
app.get("/api/students/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).send("Student not found");
    }

    res.json(student);
  } catch (error) {
    console.log("Error in fetching student by ID", error);
    res.status(500).send("Server Error");
  }
});

// PUT - Update Student by ID
app.put("/api/students/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).send("Student not found");
    }

    res.json(updatedStudent);
  } catch (error) {
    console.log("Error in updating student", error);
    res.status(500).send("Server Error");
  }
});


// PATCH - Partially Update Student by ID
app.patch("/api/students/:id", async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).send("Student not found");
    }

    res.json(updatedStudent);
  } catch (error) {
    console.log("Error in patching student", error);
    res.status(500).send("Server Error");
  }
});

// DELETE - Delete Student by ID
app.delete("/api/students/:id", async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).send("Student not found");
    }

    res.json({ message: "Student deleted successfully", deletedStudent });
  } catch (error) {
    console.log("Error in deleting student", error);
    res.status(500).send("Server Error");
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});