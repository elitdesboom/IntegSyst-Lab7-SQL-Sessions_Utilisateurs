/**
  * @file     server.js
  * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
  * @version  1
  * @date     27/10/2025
  * @brief    Laboratoire 7 - Intégration de systèmes - Serveur gérant une base de données SQL
  */

const PORT = 8080;
var express = require('express');
var app = express();
var bodyParser = require('body-parser');
const mysql = require('mysql');

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.static('./public'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

//Configuration de la connexion à la base de données MariaDB
const connection = mysql.createConnection
({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'labo7'  
});

//Connexion à la base de données MariaDB
connection.connect(err => 
{
  if (err) {
    console.error('Erreur de connexion:', err.message);
    console.error('Code erreur:', err.code);
    throw err;
  }
  console.log('Connecté à MariaDB - Base de données: labo7');
});

// Exporter la connexion pour la réutiliser dans les routes
module.exports.connection = connection; 

// Redirection racine vers /accueil
app.get('/', (req, res) => res.redirect('/accueil'));

// Routes pour les pages
app.use('/accueil', require('./routes/accueil'));
app.use('/contacts', require('./routes/contacts'));

//Route 404 - Page non trouvée
app.use(function (req, res, next) 
{
    res.status(404)
    res.render("pages/404.ejs");
});

//Démarrer le serveur avec un affichage console de confirmation
var server = app.listen(PORT, function()
{
    console.log("Serveur à l'écoute sur le port " + PORT);
});

