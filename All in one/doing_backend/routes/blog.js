const express = require('express')
const router = express.Router()

// Middleware that is specific to this router
// routerlevel middleware
router.use((req, res, next) => {
  console.log('Time: ', Date.now())
  next()
})

// define the home page route
router.get('/', (req, res) => {
  res.send('Blog home page')
})

// define the about route
router.get('/about', (req, res) => {
  res.send('About blog' + req.pushkar)
})

// define the about route
router.get('/blogpost/:slug', (req, res) => {
  let blogTitle = "Adidas why and when?"
    let blogContent = "Its a very good brand"
    res.render("blogpost", {blogTitle: blogTitle, blogContent: blogContent})
})

module.exports = router