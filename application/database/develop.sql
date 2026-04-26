-- MySQL dump 10.13  Distrib 8.0.44, for Linux (x86_64)
--
-- Host: localhost    Database: gatoraid_develop
-- ------------------------------------------------------
-- Server version	8.0.44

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
-- Table structure for table `bookings`
--

DROP TABLE IF EXISTS `bookings`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `bookings` (
  `bookingId` int NOT NULL AUTO_INCREMENT,
  `studentId` int NOT NULL,
  `tutorId` int NOT NULL,
  `subjectId` int NOT NULL,
  `dateTime` datetime NOT NULL,
  `bookingStatus` enum('pending','confirmed','canceled','completed') NOT NULL DEFAULT 'pending',
  PRIMARY KEY (`bookingId`),
  KEY `fk_booking_student` (`studentId`),
  KEY `fk_booking_tutor` (`tutorId`),
  KEY `fk_booking_subject` (`subjectId`),
  CONSTRAINT `fk_booking_student` FOREIGN KEY (`studentId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_booking_subject` FOREIGN KEY (`subjectId`) REFERENCES `subjects` (`subjectId`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_booking_tutor` FOREIGN KEY (`tutorId`) REFERENCES `tutorProfiles` (`tutorId`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `bookings`
--

LOCK TABLES `bookings` WRITE;
/*!40000 ALTER TABLE `bookings` DISABLE KEYS */;
/*!40000 ALTER TABLE `bookings` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `log`
--

DROP TABLE IF EXISTS `log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `log` (
  `actionId` int NOT NULL AUTO_INCREMENT,
  `adminId` int NOT NULL,
  `actionType` varchar(50) NOT NULL,
  `target` varchar(100) DEFAULT NULL,
  `timestamp` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`actionId`),
  KEY `fk_log_admin` (`adminId`),
  CONSTRAINT `fk_log_admin` FOREIGN KEY (`adminId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `log`
--

LOCK TABLES `log` WRITE;
/*!40000 ALTER TABLE `log` DISABLE KEYS */;
/*!40000 ALTER TABLE `log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `messages`
--

DROP TABLE IF EXISTS `messages`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `messages` (
  `messageId` int NOT NULL AUTO_INCREMENT,
  `threadId` int NOT NULL,
  `senderId` int NOT NULL,
  `receiverId` int NOT NULL,
  `messageBody` text NOT NULL,
  `timestamp` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`messageId`),
  KEY `fk_message_sender` (`senderId`),
  KEY `fk_message_receiver` (`receiverId`),
  KEY `idx_thread` (`threadId`),
  CONSTRAINT `fk_message_receiver` FOREIGN KEY (`receiverId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_message_sender` FOREIGN KEY (`senderId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `messages`
--

LOCK TABLES `messages` WRITE;
/*!40000 ALTER TABLE `messages` DISABLE KEYS */;
/*!40000 ALTER TABLE `messages` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `reviews`
--

DROP TABLE IF EXISTS `reviews`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `reviews` (
  `reviewId` int NOT NULL AUTO_INCREMENT,
  `studentId` int NOT NULL,
  `tutorId` int NOT NULL,
  `rating` decimal(2,1) NOT NULL,
  `comment` text,
  `timestamp` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`reviewId`),
  KEY `fk_review_student` (`studentId`),
  KEY `fk_review_tutor` (`tutorId`),
  CONSTRAINT `fk_review_student` FOREIGN KEY (`studentId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_review_tutor` FOREIGN KEY (`tutorId`) REFERENCES `tutorProfiles` (`tutorId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `chk_rating` CHECK (((`rating` >= 0.0) and (`rating` <= 5.0)))
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `reviews`
--

LOCK TABLES `reviews` WRITE;
/*!40000 ALTER TABLE `reviews` DISABLE KEYS */;
INSERT INTO `reviews` VALUES (2,5,2,4.5,'Great tutor!','2025-12-17 22:47:44'),(3,6,2,4.5,'Great tutor!','2025-12-17 22:59:36'),(4,7,2,4.5,'Great tutor!','2025-12-17 23:11:44');
/*!40000 ALTER TABLE `reviews` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sessions`
--

DROP TABLE IF EXISTS `sessions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `sessions` (
  `sessionId` int NOT NULL AUTO_INCREMENT,
  `studentId` int NOT NULL,
  `tutorId` int NOT NULL,
  `subjectId` int NOT NULL,
  `sessionStatus` enum('ongoing','completed','canceled') NOT NULL DEFAULT 'ongoing',
  `startDate` datetime NOT NULL,
  `endDate` datetime DEFAULT NULL,
  PRIMARY KEY (`sessionId`),
  KEY `fk_session_student` (`studentId`),
  KEY `fk_session_tutor` (`tutorId`),
  KEY `fk_session_subject` (`subjectId`),
  CONSTRAINT `fk_session_student` FOREIGN KEY (`studentId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_session_subject` FOREIGN KEY (`subjectId`) REFERENCES `subjects` (`subjectId`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_session_tutor` FOREIGN KEY (`tutorId`) REFERENCES `tutorProfiles` (`tutorId`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sessions`
--

LOCK TABLES `sessions` WRITE;
/*!40000 ALTER TABLE `sessions` DISABLE KEYS */;
/*!40000 ALTER TABLE `sessions` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `subjects`
--

DROP TABLE IF EXISTS `subjects`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `subjects` (
  `subjectId` int NOT NULL AUTO_INCREMENT,
  `subjectName` varchar(120) DEFAULT NULL,
  `department` varchar(50) NOT NULL COMMENT 'Department name (M)',
  `description` text,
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
  `tutorId` int NOT NULL,
  `major` varchar(100) NOT NULL,
  `subject1` int DEFAULT NULL,
  `subject2` int DEFAULT NULL,
  `subject3` int DEFAULT NULL,
  `subject4` int DEFAULT NULL,
  `subject5` int DEFAULT NULL,
  `availability` text NOT NULL,
  `verificationStatus` enum('approved','pending','rejected') NOT NULL DEFAULT 'pending',
  `totalReviews` int DEFAULT '0',
  `ratingAverage` decimal(3,2) DEFAULT '0.00',
  `bio` text,
  PRIMARY KEY (`tutorId`),
  KEY `fk_tp_tutor` (`tutorId`),
  KEY `fk_subject1` (`subject1`),
  KEY `fk_subject2` (`subject2`),
  KEY `fk_subject3` (`subject3`),
  KEY `fk_subject4` (`subject4`),
  KEY `fk_subject5` (`subject5`),
  CONSTRAINT `fk_subject1` FOREIGN KEY (`subject1`) REFERENCES `subjects` (`subjectId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_subject2` FOREIGN KEY (`subject2`) REFERENCES `subjects` (`subjectId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_subject3` FOREIGN KEY (`subject3`) REFERENCES `subjects` (`subjectId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_subject4` FOREIGN KEY (`subject4`) REFERENCES `subjects` (`subjectId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_subject5` FOREIGN KEY (`subject5`) REFERENCES `subjects` (`subjectId`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_tp_tutor` FOREIGN KEY (`tutorId`) REFERENCES `users` (`userId`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `tutorProfiles`
--

LOCK TABLES `tutorProfiles` WRITE;
/*!40000 ALTER TABLE `tutorProfiles` DISABLE KEYS */;
INSERT INTO `tutorProfiles` VALUES (1,'Computer Science',1,7,8,NULL,NULL,'Mon-Fri 1-6pm, Sat 10am-3pm','approved',8,4.70,'UPDATED: Expert tutor with extensive experience!'),(2,'Science',3,4,NULL,NULL,NULL,'Tue 4pm-9pm','approved',3,4.50,'Biology and chemistry labs'),(3,'Engineering',5,6,NULL,NULL,NULL,'Wed 2pm-7pm','approved',6,4.60,'Statics and circuits'),(4,'Arts',7,8,NULL,NULL,NULL,'Fri 3pm-7pm','approved',10,4.90,'Drawing fundamentals');
/*!40000 ALTER TABLE `tutorProfiles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `userId` int NOT NULL AUTO_INCREMENT,
  `firstName` varchar(25) DEFAULT NULL,
  `lastName` varchar(25) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `profileImage` varchar(256) DEFAULT NULL,
  `activeStatus` enum('active','suspended') NOT NULL DEFAULT 'active',
  `role` enum('student','tutor','admin') DEFAULT NULL,
  PRIMARY KEY (`userId`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Jasmine','Chen','jasmine@sfsu.edu','$2b$10$VRcSL0kAzUlqqcjcmVK2UO3drrXJGZ3IEliQ8vtuwXgKigRw8hwUa','images/avatars/persona1.png','active','tutor'),(2,'Marco','Lopez','marco@sfsu.edu','$2b$10$ntgjuCiG0dSdMHW0RfmXu.DrM7tFYlmny23C4g/1v7/VezaMwh9Xm','images/avatars/persona2.png','active','tutor'),(3,'Amir','Khan','amir@sfsu.edu','$2b$10$vwj.tgEXS5.iafl1AgVd7OGMTfEb/DfruOibDxpANMc20/wCztij2','images/avatars/persona3.png','active','tutor'),(4,'Sophia','Patel','sophia@sfsu.edu','$2b$10$M879X6nwmY5PAjGayFfel.KdXerHNxxivTXW5xa1tqPYBo6zMN5wK','images/avatars/persona4.png','active','tutor'),(5,'Diego','Ramos','diego@sfsu.edu','$2b$10$8ucH3rXOdvHbp2B4xSbFNuOdOBu4jf/eyfTmsvdLZ7wcGmT7Ni3LG','images/avatars/persona5.png','active','student'),(6,'Mina','Nguyen','mina@sfsu.edu','$2b$10$JA/rvX2N093gEipWo0aoXuGatxzb5uqnZt6d8MHBJZT6gk1S8GRVW','images/avatars/persona6.png','active','student'),(7,'Test','Student One','teststudent1@sfsu.edu','$2b$10$VnJn5acnfHqr0fgX2I.tq.TCPbTIwcq.7OLb4B71N233rBmNjpMkS','images/avatars/persona7.png','active','student');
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

-- Dump completed on 2025-12-18  4:40:09
