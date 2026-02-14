const express = require('express');
const app = express();
const port = 3000;
const plots = [
    {
        id: 1,
        text: "Welcome to the Tower of Echoes. Your destiny awaits.",
        choices: [
            { text: "Begin Adventure", next: 2 },
            { text: "Exit Game", next: null }
        ]
    },
    {
        id: 2,
        text: "You stand before the towering gates. A cool breeze blows.",
        choices: [
            { text: "Enter the Tower", next: 3 },
            { text: "Walk Away", next: null }
        ]
    },
    {
        id: 3,
        text: "The lobby is filled with strange statues. One holds a glowing orb.",
        choices: [
            { text: "Touch the Orb", next: 4 },
            { text: "Ignore it and Leave", next: null }
        ]
    },
    {
        id: 4,
        text: "The orb teleports you to a library. A book floats in the air.",
        choices: [
            { text: "Read the Book", next: 5 },
            { text: "Burn the Book", next: null }
        ]
    },
    {
        id: 5,
        text: "The book reveals a secret code: '1234'. You see a locked door.",
        choices: [
            { text: "Unlock the Door", next: 6 },
            { text: "Kick the Door", next: null }
        ]
    },
    {
        id: 6,
        text: "Behind the door is a garden of crystal flowers.",
        choices: [
            { text: "Pick a Flower", next: 7 },
            { text: "Cover your Ears", next: null }
        ]
    },
    {
        id: 7,
        text: "The flower turns into a key. A spiral staircase goes up.",
        choices: [
            { text: "Climb the Stairs", next: 8 },
            { text: "Stay in Garden", next: null }
        ]
    },
    {
        id: 8,
        text: "At the top, you find a sleeping griffin guarding a chest.",
        choices: [
            { text: "Sneak Past", next: 9 },
            { text: "Wake it up", next: null }
        ]
    },
    {
        id: 9,
        text: "You open the chest. Inside is a single mirror.",
        choices: [
            { text: "Look in Mirror", next: 10 },
            { text: "Break Mirror", next: null }
        ]
    },
    {
        id: 10,
        text: "The mirror shows you as a King. A portal opens behind you.",
        choices: [
            { text: "Step into Portal", next: 11 },
            { text: "Close the Chest", next: null }
        ]
    },
    {
        id: 11,
        text: "You find yourself on a throne. You are the ruler now!",
        choices: [
            { text: "Celebrate", next: null },
            { text: "Retire", next: null }
        ]
    }
];

app.get('/story', (req, res) => {
    const plotId = parseInt(req.query.id);
    const plot = plots.find(p => p.id === plotId);
    if (plot) {
        res.json(plot);
    } else {
        res.status(404).json({ message: "Plot not found" });
    }
});

app.get('/exit', (req, res) => {
    res.json({ message: "Game Over. Thanks for playing!" });
});

app.listen(3000)