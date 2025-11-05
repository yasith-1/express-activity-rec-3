const express = require('express');
require('dotenv').config();
const fs = require('fs').promises
const path = require('path')

const app = express();
app.use(express.json());
const PORT = process.env.SERVER_PORT || 3000;

// check is server working on 'http://localhost:3000/'
app.get('/', (req, resp) => {
    return resp.status(200).json({ path: '/', message: 'Server Working with API' });
});

app.post('/write', async (req, resp) => {
    const { fileName, data } = req.body;
    if (!fileName || !data) {
        return resp.status(400).json({ status: 'ERROR', message: "Bad request data , can't process", data: { fileName: fileName, data: data } });
    }
    await writeMyFile(fileName, data);
    return resp.status(200).json({ status: 'SUCCESS', message: "Data saved sucessfully !", data: { fileName: fileName, data: data } });

});


async function writeMyFile(fileName, content) {
    const filepath = path.join(__dirname, fileName);
    try {
        await fs.writeFile(filepath, content);
    } catch (error) {
        console.log(error);
    }

}


app.listen(PORT, () => {
    console.log(`Server Started and Running On PORT ${PORT}`);

});