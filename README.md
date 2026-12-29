# EventHub

EventHub est un catalogue d’événements fictifs pour une association étudiante. L’application Angular est standalone et s’exécute entièrement dans le navigateur. Le catalogue est défini dans un tableau TypeScript.

## Installation et lancement

Le projet utilise Angular 21.2.28, Angular CLI 21.2.34, TypeScript 5.9.3 et RxJS 7.8.2. Il a été vérifié avec Node.js 24.24.0.

```bash
npm ci
npm start
```

Ouvrir [http://localhost:4200](http://localhost:4200). Lancer `npm run build` pour compiler la version de production.

## Composants

| Composant | Rôle |
| --- | --- |
| App | Affiche l’en-tête commun et le contenu de la route active dans `router-outlet`. |
| Header | Affiche le titre EventHub et signale le lien de navigation actif. |
| EventList | Initialise le catalogue et combine les filtres de catégorie et de favoris avec des Signals. Met à jour les favoris lorsqu’une carte émet un événement. |
| EventCard | Reçoit un événement et son état de favori avec `input()`, affiche sa date et son prix, puis transmet le clic favori avec `output()`. |
| EventDetails | Reçoit l’identifiant de la route, affiche les informations correspondantes et gère les identifiants inconnus. |
| About | Présente l’application. La route charge le composant à la première navigation avec `loadComponent()`. |
| NotFound | Affiche un message lorsque l’URL ne correspond à aucune route et propose de revenir au catalogue. |

Le tableau des événements se trouve dans `src/app/events/events.data.ts`. Le service `Favorites` partage la sélection et son compteur entre le catalogue et les pages de détail. La sélection reste disponible pendant la navigation et se réinitialise après un rechargement.

## Fonctionnalités

- Six événements répartis dans cinq catégories, dont trois événements gratuits.
- Liste responsive avec filtre par catégorie et vue « Mes favoris », combinables.
- Ajout et retrait des favoris depuis les cartes et les détails.
- Redirection de la racine vers `/events`, détail à `/events/:id` et présentation à `/about`.
- États pour une liste sans résultat, un événement introuvable et une URL inconnue.
- Dates en français et prix en dinars tunisiens. Les illustrations générées sont fournies dans `public/assets`.

## Parcours de vérification

1. Ouvrir `/` et vérifier la redirection et les six cartes.
2. Sélectionner « Atelier » pour afficher les deux ateliers.
3. Activer « Mes favoris » sans sélection. Le message « Aucun événement disponible » doit apparaître.
4. Réinitialiser les filtres, ajouter un favori puis le retirer. Le compteur et l’état du bouton doivent suivre.
5. Ouvrir un détail depuis une carte, puis essayer `/events/999` et `/adresse-inconnue`.
6. Ouvrir l’onglet Réseau sur `/events`, puis cliquer sur « À propos ». Vérifier le lien actif et le chargement du module lazy dans les requêtes JavaScript.

## Captures d’écran

### Catalogue sur ordinateur

![Catalogue EventHub sur ordinateur](docs/screenshots/catalogue.png)

### Détail d’un événement

![Détail de l’atelier TypeScript](docs/screenshots/detail.png)

### Catalogue sur téléphone

![Catalogue EventHub sur un écran de 390 pixels](docs/screenshots/mobile.png)
