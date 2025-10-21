/**
 * @file     contacts.js
 * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
 * @version  1
 * @date     20/10/2025
 * @brief    Laboratoire 6 - Routeur pour la gestion de la page de contacts
 */

const express = require('express');
const router = express.Router();

router.get('/', function(req, res) 
{
    res.render('pages/contacts', { title: 'Contacts' });
});

module.exports = router;