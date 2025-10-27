/**
 * @file     accueil.js
 * @author   Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
 * @version  1
 * @date     27/10/2025
 * @brief    Routeur pour la gestion des sessions de la page d'accueil et de connexion
 */

const express = require('express');
const router = express.Router();
const session = require('cookie-session');
const { connection } = require('../server');

//Configuration de cookie-session pour ce routeur uniquement
router.use(session({
  secret: 'todotopsecret',
})) 

//Middleware pour vérifier l'expiration de session et gérer la déconnexion automatique
router.use(function(req, res, next) 
{
  const TIMEOUT = 30 * 1000; // 30 secondes d'inactivité = déconnexion automatique
  const now = Date.now(); //Récupérer le temps actuel
  
  //Initialisation de la session si elle n'existe pas
  if (!req.session.user) 
  {
    req.session.user = { ID: 0, login: '', type: 0 };
    req.session.lastActivity = now;
  }  
  else if (req.session.user.ID > 0 && now - (req.session.lastActivity || now) > TIMEOUT) //Vérification de l'expiration SEULEMENT si connecté
  {
    req.session.user = { ID: 0, login: '', type: 0 }; //Réinitialiser les données de session
    req.session.lastActivity = now; //Mettre à jour le temps actuel
    return res.redirect('/accueil?expiSession=1'); //Redirection vers la page de connexion avec message d'expiration
  } 
  else 
  {
    req.session.lastActivity = now; //Mettre à jour le timestamp
  }
  next();
});

//Route GET - Afficher la page de connexion si un utilisateur est déjà connecté
router.get('/', function(req, res)
{
    //Vérifier si l'utilisateur est déjà connecté via la session
    if (req.session.user && req.session.user.ID > 0 && req.session.user.login) 
    {
      //Utilisateur déjà connecté - récupérer ses informations depuis la base de données
      const query = 'SELECT * FROM session WHERE Login = ?';
      
      connection.query(query, [req.session.user.login], (err, results) => 
      {
        if (err || results.length === 0) 
        {
          //Erreur ou utilisateur introuvable - retour au login
          return res.render('pages/accueil', { error: null });
        }
        
        const user = results[0];
        
        //Si niveau 3, récupérer tous les utilisateurs
        if (user.NiveauDroit === 3) 
        {
          const allUsersQuery = 'SELECT Login, Password, TxtAccueil, NiveauDroit FROM session ORDER BY NiveauDroit DESC, Login ASC'; //Requête SQL pour récupérer les informations de tous les utilisateurs
          
          //Requête SQL pour récupérer les informations de tous les utilisateurs
          connection.query(allUsersQuery, (err, allUsersResults) => 
          {
            //Gestion des erreurs SQL
            if (err) 
            {
              console.error('Erreur SQL lors de la récupération des utilisateurs:', err); //Affichage console d'erreur
            }
            res.render('pages/connexion', 
            { 
              username: user.Login,
              txtAccueil: user.TxtAccueil,
              niveauDroit: user.NiveauDroit,
              success: null,
              error: null,
              allUsers: allUsersResults || []
            });
          });
        } 
        else 
        {
          //Pour les autres niveaux, afficher uniquement leurs propres informations
          res.render('pages/connexion', 
          { 
            username: user.Login,
            txtAccueil: user.TxtAccueil,
            niveauDroit: user.NiveauDroit,
            success: null,
            error: null,
            allUsers: []
          });
        }
      });
    } 
    else 
    {
      //Pas de session active - afficher le formulaire de connexion
      const sesExpiMsg = req.query.expiSession === '1' ? 'Votre session a expiré par inactivité. Veuillez vous reconnecter.' : null;
      res.render('pages/accueil', { error: sesExpiMsg }); //Affichage du message d'expiration si applicable
    }
});

//Route POST - Traiter la connexion normale (identifiants utilisateur)
router.post('/', function(req, res) 
{
  const { username, password } = req.body; //Récupération des données du formulaire

  //Requête SQL pour vérifier les identifiants
  const query = 'SELECT * FROM session WHERE Login = ? AND Password = ?';
  
  //Requête SQL pour récupérer les informations de l'utilisateur
  connection.query(query, [username, password], (err, results) => 
  {
    //Gestion des erreurs SQL 
    if (err) 
    {
      console.error('Erreur SQL:', err);
      //Gestion des erreurs de connexion SQL : afficher un message d'erreur à l'utilisateur
      return res.render('pages/accueil', 
      { 
        error: 'Une erreur est survenue lors de la connexion.' 
      });
    }

    //Vérifier si un utilisateur existe
    if (results.length > 0) 
    {
      //Connexion réussie - afficher la page connexion
      const user = results[0];
      
      //Stocker les informations de l'utilisateur dans la session
      req.session.user = {
        ID: user.Id,
        login: user.Login,
        type: user.NiveauDroit
      };
      
      //Si niveau 3, récupérer les infos tous les utilisateurs
      if (user.NiveauDroit === 3) 
      {
        const allUsersQuery = 'SELECT Login, Password, TxtAccueil, NiveauDroit FROM session ORDER BY NiveauDroit DESC, Login ASC';
        
        //Requête SQL pour récupérer les informations de tous les utilisateurs
        connection.query(allUsersQuery, (err, allUsersResults) => 
        {
          //Gestion des erreurs SQL
          if (err) 
          {
            console.error('Erreur SQL lors de la récupération des utilisateurs:', err);
          }

          //Récupération des informations de tous les utilisateurs
          res.render('pages/connexion', 
          { 
            username: user.Login,
            txtAccueil: user.TxtAccueil,
            niveauDroit: user.NiveauDroit,
            success: null,
            error: null,
            allUsers: allUsersResults || []
          });
        });
      } 
      else 
      {
        //Pour les autres niveaux, afficher uniquement leurs propres informations
        res.render('pages/connexion', 
        { 
          username: user.Login,
          txtAccueil: user.TxtAccueil,
          niveauDroit: user.NiveauDroit,
          success: null,
          error: null,
          allUsers: []
        });
      }
    } 
    else 
    {
      //Identifiants incorrects - rester sur accueil avec affichage d'erreur
      res.render('pages/accueil', 
      {
        error: "Nom d'utilisateur ou mot de passe incorrect."
      });
    }
  });
});

//Route POST - Mettre à jour le message d'accueil (niveau 1, 2 et 3)
router.post('/update-message', function(req, res) 
{
  const { username, txtAccueil } = req.body;

  //Vérifier d'abord le niveau de droit de l'utilisateur
  const checkQuery = 'SELECT * FROM session WHERE Login = ?';
  
  //Requête SQL pour récupérer les informations de l'utilisateur
  connection.query(checkQuery, [username], (err, results) => 
  {
    //Gestion des erreurs SQL 
    if (err) 
    {
      console.error('Erreur SQL:', err);
      //Gestion des erreurs de connexion SQL : afficher un message d'erreur à l'utilisateur
      return res.render('pages/connexion', 
      { 
        username: username,
        txtAccueil: txtAccueil,
        niveauDroit: 1,
        success: null,
        error: 'Une erreur est survenue lors de la vérification.',
        allUsers: []
      });
    }

    //Vérification pour voir si l'utilisateur existe
    if (results.length === 0) 
    {
      return res.redirect('/accueil');
    }

    const user = results[0];

    //Vérifier que l'utilisateur a le niveau de droit 1, 2 ou 3
    if (user.NiveauDroit < 1 || user.NiveauDroit > 3) 
    {
      return res.redirect(`/accueil/modif?user=${encodeURIComponent(username)}&error=droits`);
    }

    //Mettre à jour le message d'accueil
    const updateQuery = 'UPDATE session SET TxtAccueil = ? WHERE Login = ?';
    
    connection.query(updateQuery, [txtAccueil, username], (err, updateResults) => 
    {
      //Gestion des erreurs SQL
      if (err) 
      {
        console.error('Erreur SQL:', err);
        return res.redirect(`/accueil/modif?user=${encodeURIComponent(username)}&error=update`);
      }

      // Redirection vers la page de modification
      res.redirect(`/accueil/modif?user=${encodeURIComponent(username)}&type=message`);
    });
  });
});

// Route POST - Mettre à jour le mot de passe (niveau 2 et 3 uniquement)
router.post('/update-mdp', function(req, res)
{
  const { username, nouvMdp, confirmMdp } = req.body; //Récupération des données du formulaire

  if (nouvMdp !== confirmMdp) //Vérification de la correspondance des mots de passe
  {
    return res.redirect(`/accueil/modif?user=${encodeURIComponent(username)}&error=password-mismatch`);
  }

  //Vérifier d'abord le niveau de droit de l'utilisateur
  const checkQuery = 'SELECT * FROM session WHERE Login = ?';
  
  connection.query(checkQuery, [username], (err, results) => 
  {
    //Gestion des erreurs SQL
    if (err) 
    {
      console.error('Erreur SQL:', err);
      return res.redirect('/accueil');
    }

    //Vérification pour voir si l'utilisateur existe
    if (results.length === 0) 
    {
      return res.redirect('/accueil');
    }

    const user = results[0];

    //Vérification côté serveur même si le frontend cache le formulaire pour les utilisateurs de niveau 0 et 1
    if (user.NiveauDroit < 2 || user.NiveauDroit > 3) 
    {
      console.warn(`Tentative non autorisée de modification du mot de passe par ${username} (niveau ${user.NiveauDroit})`); //Affichage console d'avertissement de bypass des droits
      return res.redirect(`/accueil/modif?user=${encodeURIComponent(username)}&error=droits-mdp`);
    }

    // Mettre à jour le mot de passe
    const updateQuery = 'UPDATE session SET Password = ? WHERE Login = ?';
    
    //Requête SQL pour mettre à jour le mot de passe
    connection.query(updateQuery, [nouvMdp, username], (err, updateResults) => 
    {
      //Gestion des erreurs SQL
      if (err) 
      {
        console.error('Erreur SQL:', err);
        return res.redirect(`/accueil/modif?user=${encodeURIComponent(username)}&error=update-mdp`);
      }

      // Redirection vers la page de modification
      res.redirect(`/accueil/modif?user=${encodeURIComponent(username)}&type=password`);
    });
  });
});

// Route GET - Afficher la page après modification avec succès/erreur
router.get('/modif', function(req, res) 
{
  const username = req.query.user;
  const type = req.query.type;
  const error = req.query.error;

  //Vérifier que le paramètre username est présent
  if (!username) 
  {
    return res.redirect('/accueil');
  }

  // Récupérer les informations de l'utilisateur à partir de son nom d'utilisateur
  const query = 'SELECT * FROM session WHERE Login = ?';
  
  //Requête SQL pour récupérer les informations de l'utilisateur
  connection.query(query, [username], (err, results) => 
  {
    if (err || results.length === 0) //Gestion des erreurs SQL ou utilisateur non trouvé
    {
      return res.redirect('/accueil');
    }

    const user = results[0];
    
    //Déterminer du message de succès ou d'erreur pour la modification du message ou du mot de passe
    let modifMsg = null;
    let erreurMsg = null;

    //Messages de succès pour la modification du mot de passe ou du message d'accueil
    if (type === 'message') 
    {
      modifMsg = "Votre message d'accueil a été mis à jour avec succès !";
    } 
    else if (type === 'password') 
    {
      modifMsg = "Votre mot de passe a été mis à jour avec succès !";
    }

    //Messages d'erreur pour la modification du mot de passe ou du message d'accueil
    if (error === 'password-mismatch') 
    {
      erreurMsg = "Les mots de passe ne correspondent pas.";
    } 
    else if (error === 'droits') 
    {
      erreurMsg = "Vous n'avez pas les droits nécessaires pour modifier le message.";
    } 
    else if (error === 'droits-mdp') 
    {
      erreurMsg = "Vous n'avez pas les droits nécessaires pour modifier le mot de passe.";
    } 
    else if (error === 'update') 
    {
      erreurMsg = "Une erreur est survenue lors de la mise à jour du message.";
    } 
    else if (error === 'update-mdp') 
    {
      erreurMsg = "Une erreur est survenue lors de la mise à jour du mot de passe.";
    }

    //Si niveau de droit 3, récupérer les infos de tous les utilisateurs
    if (user.NiveauDroit === 3) 
    {
      const allUsersQuery = 'SELECT Login, Password, TxtAccueil, NiveauDroit FROM session ORDER BY NiveauDroit DESC, Login ASC';
      
      //Requête SQL pour récupérer les informations de tous les utilisateurs
      connection.query(allUsersQuery, (err, allUsersResults) => 
      {
        //Gestion des erreurs SQL
        if (err) 
        {
          console.error('Erreur SQL lors de la récupération des utilisateurs:', err);
        }
        res.render('pages/connexion', 
        { 
          username: user.Login,
          txtAccueil: user.TxtAccueil,
          niveauDroit: user.NiveauDroit,
          success: modifMsg,
          error: erreurMsg,
          allUsers: allUsersResults || []
        });
      });
    } 
    else 
    {
      //Pour les autres niveaux, afficher uniquement leurs propres informations
      res.render('pages/connexion', 
      { 
        username: user.Login,
        txtAccueil: user.TxtAccueil,
        niveauDroit: user.NiveauDroit,
        success: modifMsg,
        error: erreurMsg,
        allUsers: []
      });
    }
  });
});

// Route POST - Déconnexion (log-out)
router.post('/logout', function(req, res) 
{
  //Réinitialiser les données de session de l'utilisateur
  req.session.user = 
  {
    ID: 0,
    login: '',
    type: 0
  };
  
  //Rediriger vers la page de connexion
  res.redirect('/accueil');
});

module.exports = router;