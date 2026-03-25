const express = require('express');
const path = require('path');

// TODO: Import your controllers from ./controllers/petControllers.js
const {
  createPet,
  listPets,
  getPet,
  updatePet,
  deletePet
} = require('./controllers/petControllers');

const app = express();

/////////////////////
// Middleware
/////////////////////

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.
// Controllers

const logRoutes = (req, res, next) => {
  const time = new Date().toLocaleString();
  console.log(`[${time}] ${req.method} ${req.originalUrl}`);
  next();
};


// Endpoints


app.use(logRoutes);
app.use(express.json());
app.use(express.static("frontend"));
// captures ALL unhandled requests

// Listen


// TODO: Add the express.json() middleware to parse JSON request bodies.


// TODO: Serve the frontend/ folder as static assets using express.static()


/////////////////////
// Endpoints
/////////////////////

// TODO: Define RESTful endpoints for managing pets.

app.post('/api/pets', createPet);
app.get('/api/pets', listPets);
app.get('/api/pets/:id', getPet);
app.patch('/api/pets/:id', updatePet);
app.delete('/api/pets/:id', deletePet);

app.use((req, res) => {
  res.status(404).send({ message: `Not found: ${req.originalUrl}` });
});

const port = 8080;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));