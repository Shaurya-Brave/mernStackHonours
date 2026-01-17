import express from 'express'
import bodyParser from 'body-parser'

import expressJoi from 'express-joi-validation';
import { userSchema } from '../validations/user-validation.js';

const router = express.Router();
const validator = expressJoi.createValidator({});

// const express = require('express')
// const app = express()

router.use(bodyParser.json())

router.use((req, res, next) =>{
    console.log(req.body)
    let fName = req.body.fName
    let lName = req.body.lName
    next()
})
router.use((req, res, next) =>{
    console.log(`students 2`)
    next()
})

router.get('/', (req, res) => {
    res.send('Hello World')
})

router.get('/getstudent/:id/:name/:phone', (req, res) => {
    res.send(req.params.id + " " + req.params.name + " " + req.params.phone)
})

router.delete('/deletestudent/:id', (req, res) => {
    console.log(req.params.id)
    res.send(req.params.id)
})

router.put('/updatestudent/:id', (req, res) => {
    const{fName, lName} = req.body;
    res.send(fName+ " " + lName)
})

router.post('/addstudent', validator.body(userSchema), (req, res) => {
  res.send(req.body);
});

export default router;