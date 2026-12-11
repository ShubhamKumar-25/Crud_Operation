const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');

app.use(express.json());

app.use('/api/users', userRoutes);

const PORT = 7000;

// app.get('/', (req, res) => {
//     res.send('Welcome to the User API');
// });

app.listen(PORT, () => {
    console.log(`Server is running on localhost:${PORT}`);
});