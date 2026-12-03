import express from "express";
import data from "./data.json" with { type: "json" };

const app = express();

app.get('/', (req, res) => {

    
    const rows = data.map((person) => `
        <tr>
            <td>${person.id}</td>
            <td>${person.name}</td>
            <td>${person.email}</td>
            <td>${person.role}</td>
            <td>${person.active ? "Active" : "Inactive"}</td>
        </tr>
    `).join("");

    res.send(`
        <html>
            <body>
                <h1>Sample Users</h1>
                <table border="1" cellpadding="8">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </body>
        </html>
    `);
});

app.get('/index', (req, res) => {
    res.send('<h1>You are at index</h1>');
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});