const express = require('express');
const app = express();
const cors = require('cors');

const port = 3001;
const host = 'localhost';
const mogoose = require('mongoose');
const router = require('./router');


app.use(express.json());
app.use(cors());

const uri = ('mongodb+srv://isanka:isanka123@cluster0.fabl2i0.mongodb.net/?appName=Cluster0');

const connect = async () => {
    try {
        await mogoose.connect(uri);
        console.log('Connected to MongoDB');
    }
    catch (error) {     
    console.error('Error connecting to MongoDB:', error);
    
    }
};
connect();

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use('/api', router);