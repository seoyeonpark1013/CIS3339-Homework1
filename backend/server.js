
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');

const Student = require('./models/Student');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// List all students
app.get('/api/students', async (req, res, next) => {
    try {
        const students = await Student.find().sort({ name: 1 });
        res.json(students);
    } catch (error) {
        next(error);
    }
});

// Search for a student
app.post('/find-student', async (req, res, next) => {
    try {
        const { name } = req.body;

        if (typeof name !== 'string' || !name.trim()) {
            return res.status(400).json({
                error: 'Student name is required.'
            });
        }

        const student = await Student.findOne({
            name: name.trim()
        });

        if (!student) {
            return res.status(404).json({
                error: 'Student not found.'
            });
        }

        res.json(student);
    } catch (error) {
        next(error);
    }
});

// Add a student
app.post('/add-student', async (req, res, next) => {
    try {
        const { name, id, phone, zip } = req.body;

        const student = await Student.create({
            name,
            id,
            phone,
            zip
        });

        res.status(201).json({
            message: 'Student added successfully.',
            student
        });
    } catch (error) {
        next(error);
    }
});

// Delete a student and related enrollments
app.post('/delete-student', async (req, res, next) => {
    try {
        const { name, id } = req.body;

        if (!id && !name) {
            return res.status(400).json({
                error: 'Student ID or name is required.'
            });
        }

        const student = await Student.findOne(
            id ? { id } : { name }
        );

        if (!student) {
            return res.status(404).json({
                error: 'Student not found.'
            });
        }

        await Enrollment.deleteMany({
            student: student._id
        });

        await Student.deleteOne({
            _id: student._id
        });

        res.json({
            message: 'Student deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
});


// List all courses
app.get('/api/courses', async (req, res, next) => {
    try {
        const courses = await Course.find().sort({ classId: 1 });
        res.json(courses);
    } catch (error) {
        next(error);
    }
});

// Add a course
app.post('/api/courses', async (req, res, next) => {
    try {
        const { classId, className } = req.body;

        const course = await Course.create({
            classId,
            className
        });

        res.status(201).json({
            message: 'Course added successfully.',
            course
        });
    } catch (error) {
        next(error);
    }
});

// Delete a course and related enrollments
app.delete('/api/courses/:id', async (req, res, next) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                error: 'Course not found.'
            });
        }

        await Enrollment.deleteMany({
            course: course._id
        });

        await Course.deleteOne({
            _id: course._id
        });

        res.json({
            message: 'Course deleted successfully.'
        });
    } catch (error) {
        next(error);
    }
});


// Enroll a student in a course
app.post('/api/enrollments', async (req, res, next) => {
    try {
        const { studentId, courseId } = req.body;

        if (!studentId || !courseId) {
            return res.status(400).json({
                error: 'Student and course are required.'
            });
        }

        const student = await Student.findById(studentId);
        const course = await Course.findById(courseId);

        if (!student || !course) {
            return res.status(404).json({
                error: 'Student or course not found.'
            });
        }

        const enrollment = await Enrollment.create({
            student: student._id,
            course: course._id
        });

        res.status(201).json({
            message: 'Student enrolled successfully.',
            enrollment
        });
    } catch (error) {
        next(error);
    }
});

// List all enrollments
app.get('/api/enrollments', async (req, res, next) => {
    try {
        const enrollments = await Enrollment.find()
            .populate('student')
            .populate('course');

        res.json(enrollments);
    } catch (error) {
        next(error);
    }
});

// List students enrolled in a course
app.get('/api/courses/:id/students', async (req, res, next) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                error: 'Course not found.'
            });
        }

        const enrollments = await Enrollment.find({
            course: course._id
        }).populate('student');

        const students = enrollments
            .map(enrollment => enrollment.student)
            .filter(Boolean);

        res.json(students);
    } catch (error) {
        next(error);
    }
});

// Remove an enrollment
app.delete('/api/enrollments/:id', async (req, res, next) => {
    try {
        const enrollment = await Enrollment.findByIdAndDelete(
            req.params.id
        );

        if (!enrollment) {
            return res.status(404).json({
                error: 'Enrollment not found.'
            });
        }

        res.json({
            message: 'Enrollment removed successfully.'
        });
    } catch (error) {
        next(error);
    }
});

// Serve the Vue production build
const frontendPath = path.join(__dirname, '../frontend-vue/dist');

app.use(express.static(frontendPath));

// Handle Vue Router routes
app.get(['/', '/students', '/courses'], (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
});

// Error handling
app.use((error, req, res, next) => {
    if (error.code === 11000) {
        return res.status(409).json({
            error: 'Duplicate record already exists.'
        });
    }

    if (error.name === 'ValidationError' ||
        error.name === 'CastError') {
        return res.status(400).json({
            error: error.message
        });
    }

    console.error(error);

    res.status(500).json({
        error: 'Internal server error.'
    });
});

// Start the server
async function startServer() {
    try {
        await connectDB();

        await Promise.all([
            Student.init(),
            Course.init(),
            Enrollment.init()
        ]);

        app.listen(PORT, () => {
            console.log(
                `Server is running on http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
}

startServer();
