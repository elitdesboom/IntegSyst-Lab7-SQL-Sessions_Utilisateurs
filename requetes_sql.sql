-- =============================================================================
-- Fichier : requetes_sql.sql
-- Auteur  : Éliott Desbordes-Boom (202257861@edu.clg.qc.ca)
-- Date    : 20/10/2025
-- Cours   : 247-GFG-LG - Intégration Systèmes et Interfaces
-- Description : Requêtes SQL pour l'analyse de la base de données paysg20
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Requête 1 : Pays de plus de 100 000 000 d'habitants avec plus de 100 hab/km²
-- -----------------------------------------------------------------------------
SELECT * 
FROM caracpays 
WHERE Nbhab > 100000000 AND DensitePop > 100;

-- -----------------------------------------------------------------------------
-- Requête 2 : Pays identifiés comme visités ET qui ont un PIB > 2000 
--             OU une population > 300 000 000
-- -----------------------------------------------------------------------------
SELECT * 
FROM caracpays 
WHERE DejaVisite = 'O' AND (PIB > 2000 OR Nbhab > 300000000);

-- -----------------------------------------------------------------------------
-- Requête 3 : Pays commençant par 'a' ET dont la capitale contient un 'a'
-- -----------------------------------------------------------------------------
SELECT * 
FROM caracpays 
WHERE Pays LIKE 'a%' AND Capitale LIKE '%a%';

-- -----------------------------------------------------------------------------
-- Requête 4 : Pays :
--   - Soit non visités avec PIB NULL OU densité < 50
--   - Soit visités avec population < 50 000 000
-- -----------------------------------------------------------------------------
SELECT * 
FROM caracpays 
WHERE (DejaVisite = 'N' AND (PIB IS NULL OR DensitePop < 50)) 
   OR (DejaVisite = 'O' AND Nbhab < 50000000);

-- -----------------------------------------------------------------------------
-- Requête 5 : Pays avec le plus grand PIB
-- -----------------------------------------------------------------------------
SELECT * 
FROM caracpays 
WHERE PIB = (SELECT MAX(PIB) FROM caracpays);

-- -----------------------------------------------------------------------------
-- Requête 6 : Pays avec la plus petite population
-- -----------------------------------------------------------------------------
SELECT * 
FROM caracpays 
WHERE Nbhab = (SELECT MIN(Nbhab) FROM caracpays);

-- =============================================================================
-- PARTIE 4 : INSERTION D'UN NOUVEAU PAYS
-- =============================================================================

-- Exemple d'insertion d'un nouveau pays dans la table
-- Note : La densité de population est calculée automatiquement dans le code Node.js
INSERT INTO caracpays (Id, Pays, Capitale, Nbhab, DensitePop, PIB, DejaVisite) 
VALUES (15, 'France', 'Paris', 67000000, 121.45, 2500, 'O');

-- =============================================================================
-- PARTIE 5 : SUPPRESSION D'UN PAYS
-- =============================================================================

-- Exemple de suppression d'un pays par son nom
DELETE FROM caracpays 
WHERE Pays = 'France';
