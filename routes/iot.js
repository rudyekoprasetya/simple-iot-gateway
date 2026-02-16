const express = require('express')
const router = express.Router()
//import express validator
const { body, validationResult } = require('express-validator');
//import database connection
const connection = require('../config/database');
const { status } = require('express/lib/response');
const req = require('express/lib/request');

// tampil data 
router.get('/', function(req, res) {
    //query 
    connection.query('SELECT * FROM iot_data ORDER BY id DESC', function (err, rows) {
        if(err) {
            return res.status(500).json({
                status: false,
                message: 'Internal Server Error'
            })
        }
        //not found
        if(rows.length <= 0 ) {
             return res.status(404).json({
                status: false,
                message: 'Data Not Found!'
            })
        } else {
            return res.status(200).json({
                status: true,
                message: 'List Data',
                data: rows
            })
        }
    })
})

//simpan data
router.post('/store', [
    //validation
    body('data').notEmpty(),
], (req, res) => {
    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        return res.status(422).json({
            errors: errors.array()
        })
    }

    // define form data 
    let formData = {
        data: req.body.data
    }

    //insert query
    connection.query('INSERT INTO iot_data SET ?', formData, function(err, rows) {
        if(err) {
            return res.status(500).json({
                status: false,
                message: `Internal Server Error ${err}`
            })
        } else {
            return res.status(201).json({
                status: true,
                message: 'Insert data Successfully',
                data: rows[0]
            })
        }
    })
})

// hapus data 
router.delete('/delete/(:id)', function(req, res) {
    let id = req.params.id
    
    //query hapus
    connection.query(`DELETE FROM iot_data WHERE id = ${id}`, function(err, rows){
        if(err) {
            return res.status(500).json({
                status: false,
                message: `Internal Server Error ${err}`
            })
        } else {
            return res.status(200).json({
                status: true,
                message: 'Delete data Successfully'
            })
        }
    })
})

module.exports = router