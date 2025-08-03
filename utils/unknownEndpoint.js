module.exports = (req, res) => {
  console.log('Unknown endpoint:', req.path)
  res.status(404).send({ error: 'unknown endpoint' })
}
