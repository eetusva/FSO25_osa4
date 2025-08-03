const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  number: {
    type: String,
    required: true,
    minlength: 8,
    trim: true,
    validate: {
      validator: (v) => {
        return /\d{2,3}-\d{4,7}$/.test(v)
      },
      message: (props) => `${props.value} is not a valid phone number`
    },
  },
})

personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Person', personSchema)
