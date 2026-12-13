const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');

app.use(express.json());

app.use('/api/users', userRoutes);

const PORT = 7000;

app.listen(PORT, () => {
    console.log(`Server is running on localhost:${PORT}`);
});