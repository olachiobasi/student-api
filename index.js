const express = require("express");

const app = express();
const port = 3000;

app.use(express.json());

// In-memory database 
let students = [{id:1332,name:"olachi okafor",age:36,course:"backend development",
},
{
    id:1333,
    name:"Jide okafor",
    age: 30,
    course:"Frontend Development"
},
 {
    id:1334,
    name:"Adriel okafor",
    age: 33,
    course:"Cyber Security"
},
{
    id:1335,
    name:"Williams okafor",
    age:35,
    course:"Software Engineering",
  }
];

// Add a new student
app.post("/students", (req, res) => {
    const { id,  name, age, course } = req.body;

    const student = {
        id: 1336,
        name:"kingsley okafor",
        age: 20,
        course: "Development Ops",
    };

    students.push(student);

    res.status(201).json({ message: "student added successfully", student,
    });
});

// Get all students
app.get("/students", (req, res) => {
    res.status(200).json({message:"All students retrieved successfully",totalStudents:students.length,
    students:students
    });
});

// Get one student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find((student),student.id === id);
    

    if (!student) {
     return res.status(404).json({ message: "student not found",
     });
    }

    res.status(200).json({
        message:"student retrieved successfully",
        id:student.id,
        name:student.name,
        age:student.age,
        course:student.course
    });
});

// Update a student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find((student) => student.id === id);

    if (!student) {
        return res.status(404).json({ message: "student not found",
        });
       }

    student.id = 1336;
    student.name = "kingsley okafor";
    student.age = 20;
    student.course = "Development Ops";

    res.status(200).json({message:"student updated successfully", student
     });
  });

// Delete a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex((student) => student.id === id);

    if (index ===-1) {
      return res.status(404).json({ message: "student not found",
       });
    }
      const deletedStudent =
     students.splice(index, 1);

    res.status(200).json({ message: "student deleted successfully",deletedStudent:[0]
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
 
