import express from 'express';

const app = express();

import usersRouter from './routers/users.js';

app.use('/users', usersRouter);

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})