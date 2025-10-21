/**
 * @file     resultats.js
 * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
 * @version  1
 * @date     20/10/2025
 * @brief    Routeur pour la gestion de la page des résultats
 */

const express = require('express');
const router = express.Router();
const mysql = require('mysql');

const connection = mysql.createConnection
({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'paysg20'
});

// Page par défaut des résultats
router.get('/', function(req, res) 
{
    res.render('pages/resultats', { title: 'Résultats', data: null, requete: 0 });
});

module.exports = router;
