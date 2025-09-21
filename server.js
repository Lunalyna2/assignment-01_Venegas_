const express = require("express");
const cors = require("cors"); //allow frontend to fetch from browser
const { faker } = require("@faker-js/faker");

const app = express();
const PORT = 3000;

app.use(cors()); //enable CORS so HTML can call API

//function to generate one fake user
function generateUser() {
  return {
    gender: faker.person.sex(),
    name: {
      title: faker.person.prefix(),
      first: faker.person.firstName(),
      last: faker.person.lastName()
    },
    location: {
      street: {
        number: faker.location.buildingNumber(),
        name: faker.location.street()
      },
      city: faker.location.city(),
      country: faker.location.country()
    },
    email: faker.internet.email(),
    phone: faker.phone.number(),
    cell: faker.phone.number(),
    dob: {
      date: faker.date.birthdate(),
      age: faker.number.int({ min: 18, max: 80 })
    },
    picture: {
      large: faker.image.avatar(),
      medium: faker.image.avatar(),
      thumbnail: faker.image.avatar()
    }
  };
}

app.get("/api", (req, res) => {
  const num = parseInt(req.query.results) || 1;
  const users = Array.from({ length: num }, () => generateUser());
  res.json({ results: users });
});

//start server
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}/api`);
});
