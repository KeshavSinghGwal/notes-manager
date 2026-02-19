const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    const filesPath = path.join(__dirname, 'files');

    fs.readdir(filesPath, function(err, files){
        if (err) {
            console.log(err);
            return res.send("Error reading files");
        }
        res.render("index",{files:files});
    });
});

app.get('/files/:filename', (req, res) => {
    const filePath = path.join(__dirname, 'files', req.params.filename);

    if (!fs.existsSync(filePath)) {
        return res.send("File does not exist");
    }

    const data = fs.readFileSync(filePath, 'utf-8');

    res.render('show', {
        file: req.params.filename,
        content: data
    });
});
app.get('/delete/:filename', (req, res) => {
    const safePath = path.join(__dirname, 'files', req.params.filename);

    if (!fs.existsSync(safePath)) {
        return res.send("File not found");
    }

    fs.unlinkSync(safePath);

    res.redirect('/');
});




app.post('/create', (req, res) => {
    fs.writeFile(`./files/${req.body.title.split(" ").join("")}.txt`, req.body.content, (err) => {
        res.redirect('/');
  })
});

app.listen(3000, () => {  console.log('Example app listening on port 3000!');
});
