/**
 * @file     insert.js
 * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
 * @version  1
 * @date     20/10/2025
 * @brief    Routeur pour la gestion de l'insertion d'un pays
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

// Afficher le formulaire d'insertion
router.get('/', function(req, res) 
{
    res.render('pages/insert', { title: 'Insérer un pays' });
});

// Traiter l'insertion
router.post('/', function(req, res) 
{
    const { id, pays, capitale, superficie, nbhab, pib, dejavisite } = req.body;
    
    // Calculer la densité de population
    const densitepop = superficie > 0 ? (nbhab / superficie).toFixed(2) : 0;

    const sql = "INSERT INTO caracpays (Id, Pays, Capitale, Nbhab, DensitePop, PIB, DejaVisite) VALUES (?, ?, ?, ?, ?, ?, ?)";
    const values = [id, pays, capitale, nbhab, densitepop, pib, dejavisite];
    
    connection.query(sql, values, (err, result) => 
    {
        if (err) 
        {
            console.error('Erreur insertion:', err);
            return res.render('pages/insert', 
            { 
                title: "Insérer un pays", 
                message: "Erreur lors de l\'insertion : " + err.message 
            });
        }
        res.render('pages/insert', 
        { 
            title: "Insérer un pays", 
            message: "Pays inséré avec succès !" 
        });
    });
});

module.exports = router;
