import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors(
    {
        origin: ["http://localhost:5173", 
            "http://localhost:5174", 
            "https://localhost:3000", 
            //add prod url
        ],
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: ["Content-Type", "Authorization"],
    }
));


app.use(express.json());

// Serve static files from the project directory
app.use(express.static(path.dirname(new URL(import.meta.url).pathname)));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/api/message', (req, res) => {
    res.json({message: 'Hello from the API!'});
})

app.get('/nilesh', (req, res) => {
    res.sendFile(path.join(process.cwd(), 'nilesh.html'));
});

app.listen(PORT, "0.0.0.0", () => {                                                  // 0.0.0.0 - port binding: allows access from external devices
    console.log(`Server is running on port ${PORT}`);
});