const express = require('express')
const Person = require('../models/person')
const router = express.Router()

router.get('/', (req, res, next) => {
  Person.find({}).then(result => res.json(result)).catch(next)
})

router.get('/:id', (req, res, next) => {
  Person.findById(req.params.id).then(person => {
    person ? res.json(person) : res.status(404).end()
  }).catch(next)
})

router.post('/', (req, res, next) => {
  const { name, number } = req.body
  const newPerson = new Person({ name, number })

  newPerson.save().then(saved => {
    console.log('Person saved:', saved.name)
    res.status(201).json(saved)
  }).catch(next)
})

router.delete('/:id', (req, res, next) => {
  Person.findByIdAndDelete(req.params.id).then(result => {
    result ? res.status(204).end() : res.status(404).end()
  }).catch(next)
})

router.put('/:id', (req, res, next) => {
  const { number } = req.body
  Person.findByIdAndUpdate(req.params.id, { number }, { new: true, runValidators: true, context: 'query' })
    .then(result => {
      result ? res.json(result) : res.status(404).end()
    }).catch(next)
})

module.exports = router
