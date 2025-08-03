const express = require('express')
const app = express() // 

const cors = require('cors')
const morgan = require('morgan')
const path = require('path')

const loginRouter = require('./controllers/login') 
const usersRouter = require('./controllers/users')
const personsRouter = require('./controllers/persons')
const unknownEndpoint = require('./utils/unknownEndpoint')
const errorHandler = require('./utils/errorHandler')
const blogsRouter = require('./controllers/blogs')
const middleware = require('./utils/middleware') 

app.use(cors())
app.use(express.static('dist'))
app.use(express.json())

app.use('/api/blogs', middleware.tokenExtractor, blogsRouter) 
app.use('/api/users', usersRouter)
app.use('/api/persons', personsRouter)
app.use('/api/login', loginRouter) 

app.get('/info', (req, res, next) => {
  const Person = require('./models/person')
  Person.find({})
    .then(result => {
      const info = `Phonebook has info for ${result.length} people<br>${new Date()}`
      res.send(info)
    })
    .catch(err => next(err))
})

app.use(unknownEndpoint)
app.use(errorHandler)

module.exports = app
