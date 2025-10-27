-- --------------------------------------------------------
-- Hôte:                         127.0.0.1
-- Version du serveur:           12.0.2-MariaDB - mariadb.org binary distribution
-- SE du serveur:                Win64
-- HeidiSQL Version:             12.11.0.7065
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Listage de la structure de la base pour labo7
CREATE DATABASE IF NOT EXISTS `labo7` /*!40100 DEFAULT CHARACTER SET utf8mb3 COLLATE utf8mb3_general_ci */;
USE `labo7`;

-- Listage de la structure de table labo7. session
CREATE TABLE IF NOT EXISTS `session` (
  `Id` int(1) unsigned NOT NULL AUTO_INCREMENT,
  `Login` tinytext NOT NULL,
  `Password` tinytext NOT NULL,
  `NiveauDroit` tinyint(1) unsigned NOT NULL,
  `TxtAccueil` text NOT NULL,
  PRIMARY KEY (`Id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci COMMENT='La base de donnée pour le laboratoire 7 ';

-- Listage des données de la table labo7.session : ~5 rows (environ)
INSERT INTO `session` (`Id`, `Login`, `Password`, `NiveauDroit`, `TxtAccueil`) VALUES
	(1, 'Éliott', 'pouet', 3, 'Pipou pipou'),
	(2, 'John Cena', 'catch', 2, 'And is name is JOHN CENA!!!!'),
	(3, 'test1', 'test1', 1, 'test1'),
	(4, 'test0', 'test0', 0, 'test0'),
	(5, 'papa', 'papa', 2, 'On modif???');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
