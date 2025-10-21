/**
 * @file     404.js
 * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
 * @version  1
 * @date     20/10/2025
 * @brief    Routeur pour la gestion de la page 404 (page non trouvée)
 */

const express = require('express');
const router = express.Router();

router.get('/', function(req, res) 
{
    res.status(404).render('pages/404', { title: '404 - Page non trouvée' });
});

module.exports = router;
