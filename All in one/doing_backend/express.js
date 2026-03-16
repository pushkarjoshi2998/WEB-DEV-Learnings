
// app.get('/blog/:slug', (req, res) => {
//     // logic to fetch {slug} from the db
//     // For URL: http://localhost:3000/blog/intro-to-padosi?mode=dark&region=in
//     console.log(req.params) // will output { slug: 'intro-to-padosi' }
//     console.log(req.query) // will output { mode: 'dark', region: 'in' }

//     res.send(`hello this is ${req.params.slug}`)  //params means parameters as variables
// })

// app.get('/blog/intro-to-js', (req, res) => {
//     // logic to fetch intro to js from the db
//     res.send('Hello intro-to-js!')
// })

// app.get('/blog/intro-to-python', (req, res) => {
//     // logic to fetch intro to python from the db
//     res.send('Hello intro-to-python!')
// })

const express = require('express')
const blog = require('./routes/blog')
const shop = require('./routes/shop')
const fs = require("fs")

app.set('view engine', 'ejs');

// https://github.com/mde/ejs/wiki/Using-EJS-with-Express


const app = express()
const port = 3000

app.use(express.static("public")) //this is also a middleware

// Middleware 1 - Logger for our application
app.use((req, res, next) => {
    console.log('middleware 1')
    console.log(req.headers)
    req.pushkar = " ~ Pushkar";
    fs.appendFileSync("logs.txt", `${Date.now()} is a ${req.method}\n`)
    // res.send("Hacked by Middlware 1") dont do this bcoz if u send response then next() is of no use and will crash
    next() //special fxn by express
})

// Middleware 2 (chain of middleware using next())
// last middlware that ran will overpower the earlier ones
// application level middle ware
app.use((req, res, next) => {
    console.log('middleware 2')
    req.pushkar = " ~ Pushkar 2";
    next()
})

// few other middle ware are error ahndling, builtin, third party

app.use('/blog', blog)
app.use('/shop', shop)

app.get('/', (req, res) => {
    let siteName = "Adidas"
    let searchText = "Search Now"
    let arr = ["Hey", 54, 65]
    res.render("index", { siteName: siteName, searchText: searchText, arr })
}).post('/', (req, res) => {
    console.log("Hey its a post request")
    res.send('Hello World post!')
})

app.put('/', (req, res) => {
    console.log("Hey its a put request but i m sending html file :)")
    res.sendFile('public/mypage.html', { root: __dirname })
})

app.get("/index", (req, res) => {
    console.log("Hey its index")
    res.sendFile('templates/index.html', { root: __dirname })
})

app.get("/api", (req, res) => {
    res.json({ a: 1, b: 2, c: 3, d: 4, name: ["harry", "jerry"] })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})


// middleware holds that req(request) before it enters the app. fxn and edits it

// ejs(embedded js), bootstrap templates RESOURCES
// Node.js server  →  sends data  →  EJS template  →  renders HTML page