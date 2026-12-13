const express = require('express');
const cors = require('cors');
const app = express();
const userRoutes = require('./routes/userRoutes');
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the User API');
});

app.use('/api/users', userRoutes);

const PORT = 7000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});