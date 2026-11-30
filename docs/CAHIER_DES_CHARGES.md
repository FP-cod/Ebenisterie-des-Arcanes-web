# Cahier des charges — L’Ébénisterie des Arcanes

**Version** : 0.1 (brouillon)  
**Date** : 30 novembre 2026

## 1. Contexte et vision

Site web professionnel pour L’Ébénisterie des Arcanes, spécialisée dans les meubles à secret.  
Positionnement : **luxe discret, mystère, savoir-faire artisanal**.  
Le site doit évoquer la discrétion et la révélation progressive, sans jamais être criard.

## 2. Objectifs

- Présenter le savoir-faire et les créations de façon élégante et mystérieuse
- Permettre aux clients de découvrir, demander un rendez-vous ou une étude
- Gérer les comptes clients (espace privé)
- Espace administration pour gérer contenus, demandes et comptes

## 3. Publics

- Clients particuliers (haut de gamme)
- Architectes / décorateurs
- Administrateur interne

## 4. Fonctionnalités principales (v1)

### Front public
- Accueil (ambiance, phrase d’accroche, dévoilement)
- L’Atelier / Savoir-faire
- Créations (galerie avec dévoilement au survol ou au clic)
- Contact / Demande de rendez-vous

### Compte client
- Inscription / connexion
- Espace personnel (demandes en cours, documents)

### Administration
- Tableau de bord
- Gestion des demandes
- Gestion des contenus (créations)
- Gestion des utilisateurs

## 5. Direction artistique

- Palette : noir profond / vert-de-gris très sombre, accent laiton/doré
- Typographie : sérif élégante (titres) + sans-serif fine (corps)
- Animations discrètes (dévoilement, transitions lentes)
- Aucune surcharge visuelle

## 6. Stack technique proposée

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Authentification : NextAuth.js ou Clerk
- Base de données : PostgreSQL (via Prisma ou Drizzle)
- Hébergement : Vercel

## 7. Prochaines étapes

1. Valider ce cahier des charges
2. Affiner les pages et le parcours utilisateur
3. Implémenter l’authentification et les espaces privés
4. Intégrer les visuels (logo, photos de meubles)

---

*Document évolutif. À compléter ensemble.*