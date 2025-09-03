import btpImg from '@/../public/images/btp.png';
import carRacingGameImg from '@/../public/images/carRacingGame.png';
import portfolioImg from '@/../public/images/portfolio.png';
import reactNativeImg from '@/../public/images/reactNative.png';
import secondHandBargainImg from '@/../public/images/secondHandBargain.png';
import { BriefcaseBusinessIcon } from 'lucide-react';
import React from 'react';

type NavLink = {
  name: string;
  id: string;
};

export const links: NavLink[] = [
  {
    name: 'Accueil',
    id: 'home',
  },
  {
    name: 'À propos',
    id: 'about',
  },
  {
    name: 'Projets',
    id: 'projects',
  },
  {
    name: 'Expériences',
    id: 'experience',
  },
  {
    name: 'Compétences',
    id: 'skills',
  },
  {
    name: 'Contact',
    id: 'contact',
  },
] as const;

export const experiencesData = [
  {
    title: 'Développeuse Web',
    location: 'Ozitem - Levallois-Perret, France',
    description: `
      Développer une application de déclarations salariales pour APAS-BTP (gestion des comptes et calcul des cotisations)
      Technologies :  **PHP**, **Symfony**, **MySQL**, **React.js**
      Design responsive avec **Ant Design**, **Bootstrap**, **Sass** et **Media Queries**
      Tests avec **PHPUnit** et **Cypress**
      Déploiement **CI/CD via GitLab et Click&Cloud**
      Méthodologies **UML** et **Merise**
      Méthode **Agile** et **Scrum**
      https://adhesion.apas.asso.fr/
    `,
    icon: React.createElement(BriefcaseBusinessIcon),
    date: 'Octobre 2022 - Décembre 2024',
  },
  {
    title: 'Chargée de développement touristique et relation clientèle',
    location: 'Asie Evasion - Bussy-Saint-Georges, France',
    description: `
 Conseiller et gérer les réservations des voyages
 Proposer des solutions personnalisées
 Assurer le support client`,
    icon: React.createElement(BriefcaseBusinessIcon),
    date: 'Avril 2015 - Novembre 2017',
  },
] as const;

export const projectsData = [
  {
    title: 'Service Adhésion BTP',
    description: `Une plateforme pour gérer les comptes des adhérents et déclarer les salaires mensuels afin de calculer les cotisations finançant les services de l'association`,
    tags: [
      'React.js',
      'PHP',
      'Symfony',
      'MySQL',
      'Apache',
      'Sass',
      'PHPUnit',
      'Cypress',
      'Click&Cloud',
    ],
    imageUrl: btpImg,
    link: 'https://adhesion.apas.asso.fr/',
  },
  {
    title: 'Scan Nfc Tag',
    description: `Scan Nfc Tag est une application mobile avec React Native, afin de tester la fonctionnalité de scan des balises NFC sur un smartphone`,
    tags: ['React Native', 'Node.js', 'Android Studio', 'Emulateurs Android'],
    imageUrl: reactNativeImg,
    link: 'https://github.com/HaThu6989/ReactNative_NFCScanner',
  },
  {
    title: 'Second Hand Bargains',
    description:
      'Une application pour faciliter l’échange entre les personnes qui souhaitent vendre et acheter des anciens produits déjà utilisés.',
    tags: [
      'React.js',
      'Redux Thunk',
      'Docker',
      'Node.js',
      'Express.js',
      'Mongodb',
    ],
    imageUrl: secondHandBargainImg,
    link: 'https://github.com/HaThu6989/Projet-second-hand-bargains',
  },
  {
    title: 'Portfolio',
    description: `Portfolio que vous êtes en train de consulter. Ce projet présente mes réalisations et fournit des informations professionnelles à mon sujet.`,
    tags: ['React.js', 'TypeScript', 'Next.js', 'Framer Motion', 'Tailwind'],
    imageUrl: portfolioImg,
    link: 'https://github.com/HaThu6989',
  },

  {
    title: 'Car Racing Game',
    description:
      'Développement d’un jeu de course automobile comportant 6 niveaux progressifs, collecte de pièces et conditions de victoire/défaite selon le score et les collisions.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    imageUrl: carRacingGameImg,
    link: 'https://github.com/HaThu6989/Project1-Car-Racing-Game',
  },
] as const;

export const skillsData = [
  // Frontend
  ['HTML', '/svgs/file-type-html.svg'],
  ['CSS', '/svgs/file-type-css.svg'],
  ['SASS', '/svgs/Sass.svg'],
  ['JavaScript', '/svgs/javascript-js.svg'],
  ['TypeScript', '/svgs/typescript-icon.svg'],
  ['React', '/svgs/react.svg'],
  ['Redux', '/svgs/redux-original.svg'],
  ['Next.js', '/svgs/nextjs.svg'],
  ['Tailwind', '/svgs/tailwind-css.svg'],

  // Backend
  ['Node.js', '/svgs/node-js.svg'],
  ['Express', '/svgs/express-original.svg'],
  ['PHP', '/svgs/php.svg'],
  ['Symfony', '/svgs/symfony.svg'],

  // Bases de données
  ['MySQL', '/svgs/mysql.svg'],
  ['MongoDB', '/svgs/mongodb-original.svg'],
  ['phpMyAdmin', '/svgs/phpmyadmin-svgrepo-com.svg'],

  // Outils & Plateformes
  ['Docker', '/svgs/Docker.svg'],
  ['CI/CD', '/svgs/cicd.svg'],
  ['Agile', '/svgs/agile.png'],
  ['UML', '/svgs/uml.png'],
  ['Merise', '/svgs/merise.png'],

  // Tests
  ['Jest', '/svgs/jest.svg'],
  ['Cypress', '/svgs/cypress.svg'],
  ['PHPUnit', '/svgs/phpunit.svg'],

  // Divers / autre
  ['', '/svgs/etc.svg'],
] as const;
