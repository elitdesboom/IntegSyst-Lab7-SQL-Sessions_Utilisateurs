/**
  * @file     server.js
  * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
  * @version  1
  * @date     20/10/2025
  * @brief    Laboratoire 6 - Intégration de systèmes - Serveur gérant une base de données SQL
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


const connection = mysql.createConnection
({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'paysg20'
});

connection.connect(err => 
{
  if (err) throw err;
  console.log('Connecté à MariaDB');
});

// Redirection racine vers /accueil
app.get('/', (req, res) => res.redirect('/accueil'));

// Accueil : afficher toute la table de paysg20.caracpays
app.get('/accueil', (req, res) => 
{
  const sql = 'SELECT * FROM caracpays ORDER BY 1';
  connection.query(sql, (err, rows) => 
  {
    if (err) return res.status(500).send('Erreur DB');
    console.log('Colonnes disponibles:', rows.length > 0 ? Object.keys(rows[0]) : 'Aucune donnée');
    res.render('pages/accueil', { title: 'Accueil', data: rows });
  });
});

// Routes pour les pages statiques
app.use('/contacts', require('./routes/contacts'));

// Routes pour insertion et suppression
app.use('/insert', require('./routes/insert'));
app.use('/delete', require('./routes/delete'));

// Requête 1 : Pays de plus de 100 000 000 d'habitants avec plus de 100 hab/km2
app.get('/requete1', (req, res) => 
{
  const sql = 'SELECT * FROM caracpays WHERE Nbhab > 100000000 AND DensitePop > 100';
  connection.query(sql, (err, rows) => 
  {
    if (err) {
      console.error('Erreur requête 1:', err);
      return res.status(500).send('Erreur DB: ' + err.message);
    }
    res.render('pages/resultats', { title: 'Requête 1', data: rows, requete: 1 });
  });
});

// Requête 2 : Pays visités avec PIB > 2000 OU population > 300 000 000
app.get('/requete2', (req, res) => 
{
  const sql = 'SELECT * FROM caracpays WHERE DejaVisite = "O" AND (PIB > 2000 OR Nbhab > 300000000)';
  connection.query(sql, (err, rows) => 
  {
    if (err) {
      console.error('Erreur requête 2:', err);
      return res.status(500).send('Erreur DB: ' + err.message);
    }
    res.render('pages/resultats', { title: 'Requête 2', data: rows, requete: 2 });
  });
});

// Requête 3 : Pays commençant par 'a' ET capitale contenant 'a'
app.get('/requete3', (req, res) => 
{
  const sql = 'SELECT * FROM caracpays WHERE Pays LIKE "a%" AND Capitale LIKE "%a%"';
  connection.query(sql, (err, rows) => 
  {
    if (err) {
      console.error('Erreur requête 3:', err);
      return res.status(500).send('Erreur DB: ' + err.message);
    }
    res.render('pages/resultats', { title: 'Requête 3', data: rows, requete: 3 });
  });
});

// Requête 4 : Pays non visités (PIB NULL OU densité < 50) OU visités avec population < 50 000 000
app.get('/requete4', (req, res) => 
{
  const sql = 'SELECT * FROM caracpays WHERE (DejaVisite = "N" AND (PIB IS NULL OR DensitePop < 50)) OR (DejaVisite = "O" AND Nbhab < 50000000)';
  connection.query(sql, (err, rows) => 
  {
    if (err) {
      console.error('Erreur requête 4:', err);
      return res.status(500).send('Erreur DB: ' + err.message);
    }
    res.render('pages/resultats', { title: 'Requête 4', data: rows, requete: 4 });
  });
});

// Requête 5 : Pays avec le plus grand PIB
app.get('/requete5', (req, res) => 
{
  const sql = 'SELECT * FROM caracpays WHERE PIB = (SELECT MAX(PIB) FROM caracpays)';
  connection.query(sql, (err, rows) => 
  {
    if (err) {
      console.error('Erreur requête 5:', err);
      return res.status(500).send('Erreur DB: ' + err.message);
    }
    res.render('pages/resultats', { title: 'Requête 5', data: rows, requete: 5 });
  });
});

// Requête 6 : Pays avec la plus petite population
app.get('/requete6', (req, res) => 
{
  const sql = 'SELECT * FROM caracpays WHERE Nbhab = (SELECT MIN(Nbhab) FROM caracpays)';
  connection.query(sql, (err, rows) => 
  {
    if (err) {
      console.error('Erreur requête 6:', err);
      return res.status(500).send('Erreur DB: ' + err.message);
    }
    res.render('pages/resultats', { title: 'Requête 6', data: rows, requete: 6 });
  });
});

// Route 404 - doit être en dernier
app.use(function (req, res, next) 
{
    res.status(404)
    res.render("pages/404.ejs");
});

var server = app.listen(PORT, function()
{
    console.log("Serveur à l'écoute sur le port " + PORT);
});

