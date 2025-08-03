module.exports = (err, req, res, next) => {
  console.error('Error:', err.name, err.message)

  if (err instanceof SyntaxError) {
    return res.status(400).send({ error: 'Invalid JSON' })
  }

  if (err.name === 'MongoServerError' && err.code === 11000) {
    return res.status(400).json({ error: 'name must be unique' })
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message })
  }

  if (err.name ===  'JsonWebTokenError') {
    return res.status(401).json({ error: 'invalid token' })
  }

  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'id not a valid MongoDB ObjectId' })
  }

  res.status(500).json({ error: 'internal server error' })
  next(err)
}
