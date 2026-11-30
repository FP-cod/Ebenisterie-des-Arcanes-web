# Cahier des charges — L’Ébénisterie des Arcanes

**Version** : 0.2  
**Date** : 30 novembre 2026

## 1. Contexte et vision

Site web professionnel **et outil de gestion d’activité** pour L’Ébénisterie des Arcanes.  
Positionnement public : **luxe discret, mystère, savoir-faire artisanal**.  
Positionnement interne : véritable **CRM léger** pour piloter commandes, clients, communication et historique.

Le site public évoque la discrétion et la révélation progressive.  
L’espace Admin/Employé est un outil de travail quotidien, proche d’une solution CRM.

## 2. Objectifs

### Publics
- Présenter le savoir-faire et les créations de façon élégante et mystérieuse
- Permettre aux clients de découvrir, demander un rendez-vous ou une étude
- Espace client (suivi de commande, documents, historique)

### Internes (Admin / Employés)
- Gérer les commandes de A à Z
- Suivre l’historique client
- Communiquer avec les clients (notes, messages, relances)
- Gérer les paiements, y compris **acomptes et échelonnements**
- Avoir une vision globale de l’activité

## 3. Publics

- Clients particuliers (haut de gamme)
- Architectes / décorateurs
- Administrateur et employés de l’atelier

## 4. Fonctionnalités principales

### Front public
- Accueil (ambiance, phrase d’accroche, dévoilement)
- L’Atelier / Savoir-faire
- Créations (galerie avec dévoilement)
- Contact / Demande de rendez-vous ou d’étude

### Espace Client
- Inscription / connexion
- Tableau de bord personnel
- Suivi de commande(s) en cours
- Historique des commandes
- Documents (devis, factures, plans)
- Messagerie / échanges avec l’atelier

### Espace Admin / Employé (CRM)
- **Tableau de bord** : vue d’ensemble (commandes en cours, CA, alertes)
- **Clients** : fiche client complète (historique, notes, documents, communications)
- **Commandes** :
  - Création / modification
  - Statuts (devis, commande, en fabrication, livrée, etc.)
  - Gestion des **acomptes et échelonnements** de paiement
  - Lien avec le client
- **Communication** : notes internes, messages clients, historique des échanges
- **Paiements** : suivi des encaissements, acomptes, soldes
- Gestion des contenus (créations visibles sur le site)
- Gestion des utilisateurs (rôles : admin, employé)

## 5. Paiements et acomptes

La solution de paiement doit permettre :
- Paiement intégral
- **Acomptes** (pourcentage ou montant fixe)
- **Échelonnements** sur une commande (plusieurs paiements planifiés)
- Suivi du solde restant dû
- Historique des paiements par commande et par client

Solutions à évaluer : Stripe (avec PaymentIntents + schedules ou abonnements adaptés), ou solution française adaptée aux acomptes.

## 6. Direction artistique (front)

- Palette : noir profond / vert-de-gris très sombre, accent laiton/doré
- Typographie : sérif élégante (titres) + sans-serif fine (corps)
- Animations discrètes (dévoilement, transitions lentes)
- Aucune surcharge visuelle
- L’espace admin peut être plus fonctionnel (toujours soigné)

## 7. Stack technique proposée

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Authentification : NextAuth.js (ou Clerk)
- Base de données : PostgreSQL (Prisma ou Drizzle)
- Paiements : Stripe (ou équivalent supportant acomptes)
- Hébergement : Vercel

## 8. Prochaines étapes

1. Valider ce cahier des charges v0.2
2. Modéliser les entités principales (Client, Commande, Paiement, Message, Note)
3. Choisir et intégrer la solution d’authentification
4. Construire le squelette de l’espace Admin/CRM
5. Affiner le parcours client et l’espace personnel

---

*Document évolutif. À compléter ensemble.*