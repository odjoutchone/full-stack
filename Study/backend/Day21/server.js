const express = require('express');
const cors = require('cors');
const multer = require('multer');

const app = express();
const port = 5000;

// Middleware to allow CORS (Cross-Origin Resource Sharing)
app.use(cors());

// Middleware for handling form data
app.use(express.urlencoded({ extended: true }));

// Configure file upload (Resume storage in 'uploads/' folder)
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, file.originalname),
});
const upload = multer({ storage: storage });

let applications = []; // Temporary storage for submitted data

// Serve the HTML form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Handle form submission
app.post('/apply', upload.single('resume'), (req, res) => {
    const { name, email } = req.body;
    const resume = req.file ? req.file.filename : null;

    if (!name || !email || !resume) {
        return res.status(400).send('All fields are required.');
    }

    // Store the application data
    applications.push({ name, email, resume });

    console.log(`New Application: Name: ${name}, Email: ${email}, Resume: ${resume}`);
    res.send(`<h2>Application Submitted Successfully!</h2>
              <p>Name: ${name}</p>
              <p>Email: ${email}</p>
              <p>Resume: ${resume}</p>
              <a href="/applications">View All Applications</a>`);
});

// Display all submitted applications
app.get('/applications', (req, res) => {
    let response = '<h2>Submitted Applications</h2><ul>';
    applications.forEach(app => {
        response += `<li><strong>${app.name}</strong> - ${app.email} - Resume: ${app.resume}</li>`;
    });
    response += '</ul><a href="/">Back to Form</a>';
    res.send(response);
});

// Start the server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});