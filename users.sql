-- phpMyAdmin SQL Dump
-- version 5.1.3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: May 18, 2026 at 06:13 PM
-- Server version: 5.7.33
-- PHP Version: 7.4.19

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `task_app`
--

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `token` varchar(32) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `token`) VALUES
(1, 'Melani@21', '$2y$10$wr6dLosTKyT4rMts09yXmOtiSoJSzkFI5Lrk3sKBBWa.u3nP9.kby', NULL),
(2, 'testuser123', '$2y$10$92mW/ngSIpiQpfw4g9LjSOtzQpA58jV13ZvQwy31T3AxbPhDdSjhC', NULL),
(3, 'testuser999', '$2y$10$k/hjkcP9FDk399xX911sHeQd7TkHeNfE9Wmo60tOIGxTBoZn9eeBO', NULL),
(6, 'newuser2024', '$2y$10$LaLWmyqkAuNULq89b1YbAuTnAPMlhf/2dDQL1gCfjBGEAMiqrPhHG', 'eccaea0a2a61ff5a5ddf9c0cfed84cc3'),
(7, 'Melani', '$2y$10$IImxdwcpPA1B.L51C/s5ceSgBxzwNxeE0t6ZqLxZ8UfIaCulS2OYm', '3c982b9de7a848a6f6bae1618c0978c4'),
(8, 'Sadiyan2', '$2y$10$8mMt5NN1Rf/bfPgNXXp3J.w1P.A5KkiAYd/Zs3ie9NkT81gju1tSS', NULL),
(9, 'Sadiyan', '$2y$10$qXtVfpqCRMvZRVPqpzbNpO3Ryt4OzRMeWrf/ZoTjV9KV7X4nAtKuC', '4fde5038985439422027457bae24b9cc');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
