
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Define GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        getStudent(id: Int!): Student
    }

    type Student {
        id: Int
        name: String
        branch: String
    }
`);

// Sample student data
const students = [
    { id: 1, name: "Dinkar", branch: "CSE" },
    { id: 2, name: "Rahul", branch: "IT" },
    { id: 3, name: "Aman", branch: "ECE" }
];

// Resolver functions
const root = {
    hello: () => {
        return "Welcome to GraphQL API!";
    },

    getStudent: ({ id }) => {
        return students.find(student => student.id === id);
    }
};
GraphQL endpoint
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/graphql");
});
