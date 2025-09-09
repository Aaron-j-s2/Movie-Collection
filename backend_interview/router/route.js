const express = require('express')
const moviecontroller = require('../controllers/moviecontroller')
const route = new express.Router()

route.get('/api/AllMovies', moviecontroller.getAllMovies)
route.post('/api/PostMovies', moviecontroller.getAllMovies)

module.exports=route