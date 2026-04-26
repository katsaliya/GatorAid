-- MySQL dump 10.13  Distrib 9.4.0, for macos15.4 (arm64)
--
-- Host: 127.0.0.1    Database: 648M2db
-- ------------------------------------------------------
-- Server version	9.4.0

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `648M2db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `648M2db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `648M2db`;

--
-- Table: bookings
--
DROP TABLE IF EXISTS `bookings`;
CREATE TABLE `bookings` (
  `bookingId` INT NOT NULL AUTO_INCREMENT,
  `studentId` INT NOT NULL,
  `tutorId` INT NOT NULL,
  `subjectId` INT NOT NULL,
  `dateTime` DATETIME NOT NULL,
  `bookingStatus` ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending',
  PRIMARY KEY (`bookingId`),
  KEY `fk_booking_student` (`studentId`),
  KEY `fk_booking_tutor` (`tutorId`),
  KEY `fk_booking_subject` (`subjectId`),
  CONSTRAINT `fk_booking_student` FOREIGN KEY (`studentId`) REFERENCES `users` (`userId`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_booking_tutor` FOREIGN KEY (`tutorId`) REFERENCES `tutorProfiles` (`tutorId`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_booking_subject` FOREIGN KEY (`subjectId`) REFERENCES `subjects` (`subjectId`) 
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


--
-- Table: log
--
DROP TABLE IF EXISTS `log`;
CREATE TABLE `log` (
  `actionId` INT NOT NULL AUTO_INCREMENT,
  `adminId` INT NOT NULL,
  `actionType` VARCHAR(50) NOT NULL,
  `target` VARCHAR(100),
  `timestamp` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`actionId`),
  KEY `fk_log_admin` (`adminId`),
  CONSTRAINT `fk_log_admin` FOREIGN KEY (`adminId`) REFERENCES `users` (`userId`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


--
-- Table: messages
--
DROP TABLE IF EXISTS `messages`;
CREATE TABLE `messages` (
  `messageId` INT NOT NULL AUTO_INCREMENT,
  `threadId` INT NOT NULL,
  `senderId` INT NOT NULL,
  `receiverId` INT NOT NULL,
  `messageBody` TEXT NOT NULL,
  `timestamp` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`messageId`),
  KEY `fk_message_sender` (`senderId`),
  KEY `fk_message_receiver` (`receiverId`),
  KEY `idx_thread` (`threadId`),
  CONSTRAINT `fk_message_sender` FOREIGN KEY (`senderId`) REFERENCES `users` (`userId`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_message_receiver` FOREIGN KEY (`receiverId`) REFERENCES `users` (`userId`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


--
-- Table: reviews
--
DROP TABLE IF EXISTS `reviews`;
CREATE TABLE `reviews` (
  `reviewId` INT NOT NULL AUTO_INCREMENT,
  `studentId` INT NOT NULL,
  `tutorId` INT NOT NULL,
  `rating` DECIMAL(2,1) NOT NULL,
  `comment` TEXT,
  `timestamp` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`reviewId`),
  KEY `fk_review_student` (`studentId`),
  KEY `fk_review_tutor` (`tutorId`),
  CONSTRAINT `fk_review_student` FOREIGN KEY (`studentId`) REFERENCES `users` (`userId`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_review_tutor` FOREIGN KEY (`tutorId`) REFERENCES `tutorProfiles` (`tutorId`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `chk_rating` CHECK (`rating` >= 0.0 AND `rating` <= 5.0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;


--
-- Table: sessions
--
DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `sessionId` INT NOT NULL AUTO_INCREMENT,
  `studentId` INT NOT NULL,
  `tutorId` INT NOT NULL,
  `subjectId` INT NOT NULL,
  `sessionStatus` ENUM('ongoing','completed','cancelled') NOT NULL DEFAULT 'ongoing',
  `startDate` DATETIME NOT NULL,
  `endDate` DATETIME DEFAULT NULL,
  PRIMARY KEY (`sessionId`),
  KEY `fk_session_student` (`studentId`),
  KEY `fk_session_tutor` (`tutorId`),
  KEY `fk_session_subject` (`subjectId`),
  CONSTRAINT `fk_session_student` FOREIGN KEY (`studentId`) REFERENCES `users` (`userId`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_session_tutor` FOREIGN KEY (`tutorId`) REFERENCES `tutorProfiles` (`tutorId`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_session_subject` FOREIGN KEY (`subjectId`) REFERENCES `subjects` (`subjectId`) 
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Table structure for table `subjects`
--
DROP TABLE IF EXISTS `subjects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subjects` (
  `subjectId` int NOT NULL AUTO_INCREMENT,
  `subjectName` varchar(120) DEFAULT NULL,
  `department` VARCHAR(50) NOT NULL COMMENT 'Department name (M)',
  `description` TEXT DEFAULT NULL,
  PRIMARY KEY (`subjectId`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `subjects`
--

LOCK TABLES `subjects` WRITE;
/*!40000 ALTER TABLE `subjects` DISABLE KEYS */;
INSERT INTO `subjects` VALUES (1,'Accounting 101','BUSINESS','Intro to accounting'),(2,'Marketing Basics','BUSINESS','Principles of marketing'),(3,'Biology I','SCIENCE','Cell biology and genetics'),(4,'Chemistry I','SCIENCE','General chemistry'),(5,'Statics','ENGINEERING','Forces in equilibrium'),(6,'Circuits I','ENGINEERING','Intro to circuits'),(7,'Drawing I','ARTS','Foundations of drawing'),(8,'Art History I','ARTS','Survey of ancient to medieval art');
/*!40000 ALTER TABLE `subjects` ENABLE KEYS */;
UNLOCK TABLES;


--
-- Table structure for table `tutorProfiles`
--

DROP TABLE IF EXISTS `tutorProfiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `tutorProfiles` (
  `tutorId` int NOT NULL AUTO_INCREMENT,
  `userId` int NOT NULL,
  `major` varchar(100) NOT NULL,
  `offeredSubjects` text NOT NULL,
  `availability` text NOT NULL,
  `verificationStatus` enum('approved','pending','rejected') NOT NULL DEFAULT 'pending',
  `totalReviews` int DEFAULT '0',
  `ratingAverage` decimal(3,2) DEFAULT '0.00',
  `bio` text DEFAULT NULL,
  PRIMARY KEY (`tutorId`),
  KEY `fk_tp_user` (`userId`),
  CONSTRAINT `fk_tp_user` FOREIGN KEY (`userId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=105 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tutorProfiles`
--

LOCK TABLES `tutorProfiles` WRITE;
/*!40000 ALTER TABLE `tutorProfiles` DISABLE KEYS */;
INSERT INTO `tutorProfiles` VALUES (101,1,'Business','approved',8,4.70,'Accounting and marketing help'),(102,2,'Science','approved',5,4.50,'Biology and chemistry labs'),(103,3,'Engineering','approved',6,4.60,'Statics and circuits'),(104,4,'Arts','approved',10,4.90,'Drawing fundamentals');
/*!40000 ALTER TABLE `tutorProfiles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table: users
--
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `userId` INT NOT NULL AUTO_INCREMENT,
  `firstName` VARCHAR(25) DEFAULT NULL,
  `lastName` VARCHAR(25) DEFAULT NULL,
  `email` VARCHAR(100) DEFAULT NULL,
  `password` VARCHAR(255) NOT NULL,
  `profileImage` VARCHAR(256) DEFAULT NULL,
  `activeStatus` ENUM('active','suspended') NOT NULL DEFAULT 'active',
  `role` ENUM('student','tutor','admin') DEFAULT NULL,
  PRIMARY KEY (`userId`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Jasmine','Chen','jasmine@sfsu.edu','$2b$10$examplehash1',NULL,'active','tutor'),(2,'Marco','Lopez','marco@sfsu.edu','$2b$10$examplehash2',NULL,'active','tutor'),(3,'Amir','Khan','amir@sfsu.edu','$2b$10$examplehash3',NULL,'active','tutor'),(4,'Sophia','Patel','sophia@sfsu.edu','$2b$10$examplehash4',NULL,'active','tutor'),(5,'Diego','Ramos','diego@sfsu.edu','$2b$10$examplehash5',NULL,'active','student'),(6,'Mina','Nguyen','mina@sfsu.edu','$2b$10$examplehash6',NULL,'active','student');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-11-07  0:57:28
