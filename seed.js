const db = require("./db");
const User = require("./models/Users");
const Notes_Owner = require("./models/Notes_Owner");
const Notes = require("./models/Notes");
const Subscriptions = require("./models/Subscriptions");

const users = [
  {
    name: "Admin Acme",
    email: "admin@acme.test",
    password: "password",
    tenant_id: 1, // Acme
    role: 1, // Admin
  },
  {
    name: "User Acme",
    email: "user@acme.test",
    password: "password",
    tenant_id: 1, // Acme
    role: 2, // Member/User (since default is 2)
  },
  {
    name: "Admin Globex",
    email: "admin@globex.test",
    password: "password",
    tenant_id: 2,
    role: 1,
  },
  {
    name: "User Globex",
    email: "user@globex.test",
    password: "password",
    tenant_id: 2,
    role: 2,
  },
];
const subscriptions = [
  {
    tenant_id: 1,
    isTrue: true,
  },
  {
    tenant_id: 2,
    isTrue: false,
  },
];
const notes = [
  {
    tenant_id: 1,
    note: "First Note",
  },
  {
    tenant_id: 2,
    note: "First Note",
  },
];
const notes_owner = [
  {
    tenant_id: 1,
    note_id: 1,
  },
  {
    tenant_id: 2,
    note_id: 2,
  },
];

// Seed function
async function seedDataBase() {
  try {
    await User.deleteMany({});
    await Notes.deleteMany({});
    await Subscriptions.deleteMany({});
    await Notes_Owner.deleteMany({});
    await User.insertMany(users);
    await Notes.insertMany(notes);
    await Subscriptions.insertMany(subscriptions);
    await Notes_Owner.insertMany(notes_owner);
    console.log("Seed data inserted successfully");
  } catch (err) {
    console.error("Error seeding data:", err);
  }
}

module.exports = seedDataBase;
