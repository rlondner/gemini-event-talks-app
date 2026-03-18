const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Sample technical talks data
const talks = [
    {
        id: 1,
        title: "Modern Frontend Architecture with Web Components",
        speakers: ["Alice Smith", "Bob Jones"],
        categories: ["Frontend", "Web Standards"],
        startTime: "10:00 AM",
        endTime: "11:00 AM",
        description: "Explore the state of native web components and how they can be used to build modular, framework-agnostic UI libraries."
    },
    {
        id: 2,
        title: "Scaling Distributed Systems: Beyond the Basics",
        speakers: ["Charlie Brown"],
        categories: ["Backend", "Cloud", "Distributed Systems"],
        startTime: "11:10 AM",
        endTime: "12:10 PM",
        description: "Learn how to handle massive traffic and data loads by applying advanced architectural patterns and efficient scaling strategies."
    },
    {
        id: 3,
        title: "Artificial Intelligence in Software Development",
        speakers: ["Dana White", "Eve Miller"],
        categories: ["AI", "DevOps"],
        startTime: "12:20 PM",
        endTime: "1:20 PM",
        description: "Integrating LLMs and AI tools into your daily coding workflow to boost productivity and automate repetitive tasks."
    },
    {
        id: 4,
        title: "The Future of Serverless: Functions and Beyond",
        speakers: ["Frank Green"],
        categories: ["Cloud", "Serverless"],
        startTime: "2:20 PM",
        endTime: "3:20 PM",
        description: "A deep dive into serverless trends, edge computing, and how the cloud is evolving to simplify developer workloads."
    },
    {
        id: 5,
        title: "Mastering Cybersecurity in the Cloud Era",
        speakers: ["Grace Lee"],
        categories: ["Security", "Cloud"],
        startTime: "3:30 PM",
        endTime: "4:30 PM",
        description: "A look at the latest threats in cloud infrastructure and practical methods for securing your applications and data."
    },
    {
        id: 6,
        title: "Building Real-time Apps with WebSockets and gRPC",
        speakers: ["Hank Wilson", "Ivy Chen"],
        categories: ["Backend", "Real-time"],
        startTime: "4:40 PM",
        endTime: "5:40 PM",
        description: "Discover how to implement low-latency, real-time communication between clients and servers using modern protocols."
    }
];

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to fetch talks
app.get('/api/talks', (req, res) => {
    res.json(talks);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
