/**
 * @file     delete.js
 * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
 * @version  1
 * @date     20/10/2025
 * @brief    Routeur pour la gestion de la suppression d'un pays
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

// Afficher le formulaire de suppression
router.get('/', function(req, res) 
{
    res.render('pages/delete', { title: 'Supprimer un pays', message: null });
});

// Traiter la suppression
router.post('/', function(req, res) 
{
    const { pays } = req.body;
    
    const sql = 'DELETE FROM caracpays WHERE Pays = ?';
    
    connection.query(sql, [pays], (err, result) => 
    {
        if (err) 
        {
            console.error('Erreur suppression:', err);
            return res.render('pages/delete', 
            { 
                title: 'Supprimer un pays', 
                message: 'Erreur lors de la suppression : ' + err.message 
            });
        }
        
        if (result.affectedRows === 0) 
        {
            return res.render('pages/delete', 
            { 
                title: 'Supprimer un pays', 
                message: 'Aucun pays trouvé avec ce nom.' 
            });
        }
        
        res.render('pages/delete', 
        { 
            title: 'Supprimer un pays', 
            message: 'Pays supprimé avec succès !' 
        });
    });
});

module.exports = router;
