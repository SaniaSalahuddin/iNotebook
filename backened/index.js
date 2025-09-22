const connectToMongo = require('./db');
const express = require('express');
var cors=require('cors');


const app = express();
const port = 7000;

connectToMongo(); // Make sure this is after require
app.use(cors());
app.use(express.json());

//Available Routes
app.use('/api/auth',require('./routers/auth.js'));
app.use('/api/notes',require('./routers/notes.js'));
app.get('/', (req, res) => {
  res.send('Hello world');
});

app.listen(port, () => {
  console.log(`🚀 Server is listening on port ${port}`);
});
