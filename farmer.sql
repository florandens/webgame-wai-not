-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Gegenereerd op: 13 mei 2024 om 23:30
-- Serverversie: 10.4.32-MariaDB
-- PHP-versie: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `farmer`
--

-- --------------------------------------------------------

--
-- Tabelstructuur voor tabel `names`
--

CREATE TABLE `names` (
  `user_id` int(11) NOT NULL,
  `user_name` varchar(30) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Gegevens worden geëxporteerd voor tabel `names`
--

INSERT INTO `names` (`user_id`, `user_name`) VALUES
(4, 'Henk k.'),
(5, 'plop z.'),
(6, 'kwebel p.'),
(7, 'zotek j.'),
(8, 'Sophie B.'),
(9, 'Noah V.'),
(10, 'Sophia M.'),
(11, 'Liam S.'),
(13, 'Olivia K.'),
(88, 'jelte h.'),
(123, 'idk p.'),
(995, 'vincent p.');

-- --------------------------------------------------------

--
-- Tabelstructuur voor tabel `scores`
--

CREATE TABLE `scores` (
  `game_id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `score` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Gegevens worden geëxporteerd voor tabel `scores`
--

INSERT INTO `scores` (`game_id`, `user_id`, `score`) VALUES
(4, 4, 18),
(4, 5, 5),
(4, 6, 18),
(4, 7, 20),
(4, 8, 3),
(4, 9, 1),
(4, 10, 3),
(4, 11, 2),
(4, 12, 29),
(4, 13, 1),
(4, 88, 4),
(4, 123, 11),
(4, 995, 5);

--
-- Indexen voor geëxporteerde tabellen
--

--
-- Indexen voor tabel `names`
--
ALTER TABLE `names`
  ADD PRIMARY KEY (`user_id`);

--
-- Indexen voor tabel `scores`
--
ALTER TABLE `scores`
  ADD PRIMARY KEY (`user_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
