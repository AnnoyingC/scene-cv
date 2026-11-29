<h1 align="center">SceneCV · Entrez dans votre CV</h1>

<p align="center"><a href="README.md">English</a> · <a href="README.zh-CN.md">简体中文</a> · <b>Français</b> · <a href="README.ja.md">日本語</a><br><sub>Traduit du README anglais (2026-11-28). En cas de différence, la version anglaise fait foi.</sub></p>

<p align="center">
  <a href="https://trendoday.com/github/repo/annoyingc/scene-cv"><img alt="Trendoday Rising — #22, Top 25 Rising Repo of the Day" src="https://trendoday.com/badge/github/repo/annoyingc/scene-cv.svg?v=platform-colors-2" width="343" height="54"></a>
  <br>
  <a href="https://trendoday.com/github/repo/annoyingc/scene-cv"><img alt="Trendoday Rising: Peak #22" src="https://img.shields.io/badge/Trendoday%20Rising-Peak%20%2322-2ea44f"></a>
</p>

<p align="center">
  Un modèle de CV en 3D dans lequel on peut entrer.<br>
  Le vieil ordinateur parle de vous aux visiteurs, les articles sur le bureau sont vos publications (avec une coupure de presse, si un journal a un jour parlé de vous), la télé passe vos travaux, la bibliothèque contient ce que vous avez lu et le bloc-notes porte vos coordonnées. Regardez autour de vous, cliquez sur les objets et faites connaissance avec quelqu'un.
</p>

<p align="center">
  <a href="https://annoyingc.github.io/scene-cv/">Démo en ligne</a> ·
  <a href="#lancer-en-local">Lancer en local</a> ·
  <a href="#le-personnaliser">Le personnaliser</a> ·
  <a href="#ce-que-vous-pouvez-faire">Ce que vous pouvez faire</a> ·
  <a href="#ressources-tierces">Crédits</a>
</p>

https://github.com/user-attachments/assets/072a3eb5-5a7f-4fcb-9067-c764a2a01d85

<p align="center"><sub>Le film, 3 minutes 20. GitHub lance les vidéos sans le son : activez-le pour entendre la musique.<br>Original en pleine qualité : <a href="https://github.com/AnnoyingC/scene-cv/releases/download/film-2026-11/SceneCV-1080p.mp4">SceneCV-1080p.mp4</a> (1080p, 539 Mo) et sous-titres anglais sur la <a href="https://github.com/AnnoyingC/scene-cv/releases/tag/film-2026-11">page de la release</a>.</sub></p>

- **Les objets sont le menu.** Cliquez sur l'ordinateur, les articles, une cassette, la bibliothèque, le tableau en liège ou le bloc-notes : la caméra s'y rend et ouvre la section correspondante. Les livres de la bibliothèque sont de vrais livres : cliquez sur l'un d'eux, il glisse hors de l'étagère, vole jusqu'à vous et s'ouvre. La barre de navigation et la barre d'adresse suivent le mouvement, si bien que chaque vue a un lien que l'on peut partager.
- **La vue est vivante.** La pluie tombe sans cesse sur Tokyo la nuit, sous des nuages bas éclairés par la ville ; les lumières des bureaux et des logements s'allument et s'éteignent, les phares avancent lentement le long des rues et de la voie express, les feux d'obstacle clignotent au sommet des tours et, de temps en temps, quelques gouttes tombent de l'avant-toit dans la gouttière.
- **L'éclairage est précalculé.** Des scripts Blender construisent la pièce et cuisent son éclairage dans des textures : le navigateur n'a plus qu'à l'afficher, et la première visite télécharge environ 13 Mo. Allumer ou éteindre les lampes, ou changer de cassette, modifie quand même la lumière de la pièce.
- **Une page, deux façons de la voir.** La pièce en 3D et la version texte lisent le même `index.html` ; les appareils qui ne peuvent pas faire tourner la 3D reçoivent automatiquement la version texte.
- **Un site statique sans dépendances.** Pas d'étape de build, aucune dépendance npm. Modifiez `index.html` et publiez-le sur GitHub Pages, Vercel ou Netlify.

Inspiré de la pièce en 3D de Felix Rieseberg sur [felixrieseberg.com](https://felixrieseberg.com/). Le nom, le CV, les travaux, la liste de lecture, les photos et les coordonnées de ce dépôt sont tous des exemples ; remplacez-les par les vôtres.

## Petit tour

<table>
  <tr>
    <td width="50%">

https://github.com/user-attachments/assets/0c012f05-fda7-4ef7-8263-f7515045f4ca

</td>
    <td width="50%">

https://github.com/user-attachments/assets/33406382-5451-4920-a9b5-262ca0cb8a5f

</td>
  </tr>
  <tr>
    <td><b>Ouverture</b><br>Les trente premières secondes du film : la caméra descend des nuages de pluie au-dessus de Tokyo, la tour de Tokyo apparaît, le titre se pose sur la ville et une ligne de balayage transforme toute l'image en pixel art, celui de l'économiseur d'écran de l'ordinateur.</td>
    <td><b>Les coulisses de la vue</b><br>Comment la ville derrière la fenêtre a été construite : 17 000 bâtiments issus de PLATEAU et d'OpenStreetMap en maquette blanche, des fenêtres découpées dans trois photos de nuit, des données satellite de lumière nocturne pour la lueur au loin, les arbres du palais impérial, un nuage qui a un vrai volume, et le trajet de la caméra jusqu'à la fenêtre.</td>
  </tr>
  <tr>
    <td width="50%">

https://github.com/user-attachments/assets/9bd4adf4-3b86-425b-9b5f-b8c794015703

</td>
    <td width="50%">

https://github.com/user-attachments/assets/02776670-15a5-4dad-9a9a-710481661cf1

</td>
  </tr>
  <tr>
    <td><b>Ordinateur · À propos</b><br>Quand personne ne s'en sert, l'ordinateur affiche un économiseur d'écran : la vue de la fenêtre en pixel art, avec le titre. Cliquez dessus et, au moment où la caméra atteint l'écran, l'économiseur se dissout en un écran composé comme un jeu d'aventure japonais des années 80 : une scène en pixels, une liste de commandes (qui je suis, ce que je fais en ce moment, mon parcours, ma façon de penser, me poser une question) et une boîte de dialogue où le texte s'écrit tout seul, page après page.</td>
    <td><b>Articles</b><br>Cliquez sur la pile à côté du clavier : un journal plié se déplie et deux articles imprimés s'ouvrent en éventail derrière lui. L'article de conférence agrafé soulève un coin et chaque page tourne autour de l'agrafe ; pour l'article de revue, le trombone s'enlève, la première feuille passe derrière et le trombone revient.</td>
  </tr>
  <tr>
    <td>

https://github.com/user-attachments/assets/00c514d9-40ac-4fc0-affc-f9814c34ce23

</td>
    <td>

https://github.com/user-attachments/assets/49e96251-a085-443c-8fb1-bfd7db526b52

</td>
  </tr>
  <tr>
    <td><b>Magnétoscope · Travaux</b><br>Chaque cassette est une courte émission en chapitres, avec des sous-titres sous la télé et, si vous le souhaitez, une narration. Cliquez sur une cassette du présentoir : elle vole dans le magnétoscope ; après un peu de neige, la lecture commence et les couleurs de la télé éclairent la pièce. Quand une émission se termine, la cassette suivante prend le relais. La première cassette d'exemple, Unfog, est un projet inventé, raconté comme une émission terminée.</td>
    <td><b>Bibliothèque · Lectures</b><br>Tournez à gauche vers la bibliothèque. Cliquez sur un livre : il glisse, vole jusqu'à vous et s'ouvre. La page de gauche porte la phrase emblématique du livre, celles de droite vos passages surlignés.</td>
  </tr>
  <tr>
    <td><img src="docs/images/room-photos-v3.jpg" alt="Neuf photos vieillies de Tokyo épinglées sur le tableau en liège"></td>
    <td><img src="docs/images/room-night-v3.jpg" alt="Lumière de la pièce éteinte : il ne reste que la lampe de bureau, les écrans et la ville dehors"></td>
  </tr>
  <tr>
    <td><b>Tableau en liège · Photos</b><br>Sous l'horloge murale, des photos vieillies sont épinglées en deux rangées lâches, les coins recourbés. De près, vous pouvez les déplacer à la souris.</td>
    <td><b>Lumières</b><br>La lampe de bureau et les lumières de la pièce peuvent être éteintes ; il ne reste alors que les écrans et la ville dehors. L'image a un étalonnage cinéma : les lumières chaudes s'entourent d'un halo rouge orangé, les petites lumières vives tracent de fines traînées horizontales, et la mise au point suit ce que regarde la caméra.</td>
  </tr>
  <tr>
    <td><img src="docs/images/room-left-v2.jpg" alt="Tourné vers le mur de gauche : une haute bibliothèque sculptée pleine de livres, et un tableau sur un chevalet dans le coin"></td>
    <td><img src="docs/images/room-record-v2.jpg" alt="La platine sur le buffet avec la face A des Variations Goldberg, sa fiche de disque ouverte"></td>
  </tr>
  <tr>
    <td><b>Tourner à gauche · Bibliothèque</b><br>Faites glisser vers la gauche : la caméra passe devant un tableau posé sur un chevalet dans le coin et arrive à la bibliothèque du mur de gauche. Chaque livre de ses étagères peut être sorti et lu.</td>
    <td><b>Platine · Musique</b><br>Deux disques sont fournis avec le modèle : les faces A et B des Open Goldberg Variations (domaine public). La face A démarre toute seule ; cliquez sur la platine pour changer de disque, régler le volume ou couper le son vinyle.</td>
  </tr>
  <tr>
    <td>

https://github.com/user-attachments/assets/83799c29-4751-493d-af0f-064885b21a7d

</td>
    <td>

https://github.com/user-attachments/assets/3266b5bc-f9f4-431d-9087-a6c6a343a723

</td>
  </tr>
  <tr>
    <td><b>Répondeur · Messages</b><br>Au bout gauche du bureau, le voyant rouge près de la touche MESSAGES clignote une fois pour chaque message que vous n'avez pas écouté. Cliquez sur le répondeur : les messages s'affichent en sous-titres, mot par mot, avec leur auteur en dessous. C'est ce que les autres disent de vous.</td>
    <td><b>Téléphone · Laisser un message</b><br>Décrochez le téléphone à cadran : après la tonalité, le cadran tourne pour trois chiffres et revient en cliquetant, ça sonne une fois et le répondeur prend l'appel. Les visiteurs écrivent dans la même zone de sous-titres, et Entrée envoie le message à votre adresse e-mail via un service de formulaires. Dans ce modèle, la ligne est une démo et rien n'est envoyé.</td>
  </tr>
  <tr>
    <td><img src="docs/images/room-activity.jpg" alt="Un almanach en bois au mur à côté de la bibliothèque : des figures sculptées GitHub, Codex et Claude au-dessus de douze semaines de tuiles en bois teinté"></td>
    <td><a href="docs/images/tokyo-window-night.webp"><img src="docs/images/tokyo-window-night.webp" alt="La ligne d'horizon vue de la fenêtre la nuit, avec la tour de Tokyo illuminée à droite"></a></td>
  </tr>
  <tr>
    <td><b>Activity Almanac · Usage</b><br>Un calendrier en bois sculpté est accroché à côté de la bibliothèque. Chaque tuile est un jour des douze dernières semaines, teintée d'autant plus foncé que la journée a été chargée. Cliquez sur une figure sculptée pour passer des contributions GitHub aux tokens Codex ou Claude, et sur une tuile pour lire ce jour-là. Le modèle affiche des données d'exemple signalées comme telles ; un script local les remplace par les vôtres.</td>
    <td><b>Regarder par la fenêtre</b><br>Cliquez sur la fenêtre pour voir la tour de Tokyo par une nuit de pluie. Faites glisser pour regarder autour de vous, puis choisissez <b>Back to desk</b> pour revenir.</td>
  </tr>
</table>

### Langue de l'interface et polices

L'interface est en anglais : la barre de navigation, les indications sur les objets, les panneaux, la fiche de disque, les jaquettes des cassettes, le mur de photos, les boutons de la visionneuse d'articles, l'écran de chargement, le pied de page et les crédits. Les livres d'exemple de la bibliothèque sont eux aussi en anglais. Le menu de l'ordinateur et le CV peuvent contenir plusieurs langues, et les visiteurs passent de l'une à l'autre à l'écran ou sur la pile de feuilles.

Les polices se trouvent dans `assets/fonts/` (sous-ensembles latins, SIL OFL ; les textes des licences sont dans le même dossier) : Cinzel pour la navigation et les titres, EB Garamond pour les indications, les panneaux et les boutons, Playfair Display pour les grands titres des jaquettes et le gros titre du journal, UnifrakturMaguntia pour le nom du journal et Caveat pour les notes manuscrites sur les articles. Le texte des articles utilise Times, Georgia et Helvetica du système. Le texte chinois se rabat sur Songti ou la police du système. Le site sert ses propres fichiers de polices et n'envoie aucune requête à Google.

## Lancer en local

Il faut Node.js 22 ou plus récent. Aucune dépendance npm, rien à installer ni à compiler :

```bash
node scripts/serve.mjs
```

Ouvrez ensuite http://localhost:5173. `?room=1` force la version 3D et `?plain=1` la version texte. Tout est en fichiers statiques : le dossier peut aller tel quel sur GitHub Pages, Vercel ou Netlify.

Cliquez sur la fenêtre pour passer du bureau à la vitre et contempler le paysage nocturne de Tokyo, créé pour le projet. Faites glisser ou utilisez les flèches pour regarder autour de vous. Choisissez **Back to desk** ou appuyez sur Échap pour revenir. La place à la fenêtre a aussi un lien direct : `?room=1#window`. La comparaison d'éclairage facultative se trouve à `?room=1&window=compare#window`.

**Périmètre :** le dépôt contient la pièce au bureau, ses interactions côté front, les scripts Blender qui la construisent et un serveur local de fichiers statiques. Il n'y a ni comptes, ni base de données, ni API pour enregistrer un CV, ni éditeur en ligne. Three.js et le décodeur Draco se chargent depuis un CDN : le premier lancement demande donc une connexion réseau.

Vérifications : `npm test` couvre les règles d'accès du serveur local et la liste des crédits ; `npm run audit:public` analyse les fichiers suivis à la recherche de chemins locaux, de motifs d'identifiants courants, de coordonnées et de fichiers qui ne devraient pas être publiés. Vous pouvez aussi tenir une liste de mots `.private-terms`, hors de Git, qui recense les mots ne devant pas apparaître dans les fichiers publics (voir `scripts/audit_public.py`). Les analyses automatiques ne remplacent pas une relecture personnelle des nouveaux contenus et des ressources tierces.

## Ce que vous pouvez faire

| Interaction | Détails |
|---|---|
| Vue d'ouverture | La caméra fait face à l'ordinateur posé sur le bureau sous la fenêtre et tourne autour. Faites glisser vers la gauche pour passer devant le tableau sur le chevalet du coin et vous arrêter face à la bibliothèque du mur de gauche, entièrement cadrée (le centre de rotation glisse vers la bibliothèque pendant que vous tournez, et revient quand vous revenez ; quitter la vue de la bibliothèque vous ramène aussi ici) ; faites glisser vers la droite pour voir la platine sur le buffet et le tableau en liège (le centre se décale vers la droite et vers l'avant, la caméra recule et s'incline légèrement vers le bas pour que la platine tienne dans le cadre, puis revient de la même façon). Molette ou pincement pour zoomer. La télé commence à passer vos travaux dès l'ouverture de la page et enchaîne les cassettes |
| Barre de navigation | Votre nom à gauche ; About / Papers / Work / Books / Photos / Contact à droite. Cliquer sur un élément revient à cliquer sur son objet : la caméra s'y rend, le panneau s'ouvre et l'adresse change. Survoler un élément met son objet en surbrillance. L'élément courant est affiché en négatif ; cliquez-le à nouveau ou cliquez sur votre nom pour revenir au bureau. Au début, seuls About / Work / Contact sont lisibles : Papers, Books et Photos sont des emplacements flous, non cliquables (au survol : « Not yet discovered »), jusqu'à ce que le visiteur les trouve dans la pièce (voir Succès). La version texte n'a pas de verrous |
| Succès | À la manière de Steam : la première fois qu'un visiteur trouve quelque chose, une carte de succès glisse en bas à droite (elle s'écarte si un panneau y est ouvert) : prendre les articles sur le bureau (Paper Trail), aller jusqu'à la bibliothèque (Bookworm) et regarder de plus près le tableau en liège (Pinned Memories). Au même moment, l'élément de navigation correspondant devient net et cliquable. Les déblocages sont mémorisés dans le navigateur (localStorage) : un visiteur qui revient n'a pas à les chercher de nouveau |
| Survol | Les objets s'éclaircissent et une indication apparaît à côté ; une cassette se soulève un peu de son présentoir |
| Ordinateur | Au repos, l'écran affiche un économiseur d'écran : la vue de la fenêtre dessinée en pixel art (étoiles qui scintillent, une fenêtre qui s'allume ou s'éteint de temps à autre, feux d'obstacle qui clignotent) sous le titre et le laurier Trendoday. Cliquez sur l'ordinateur et la caméra vole jusqu'à l'écran, où l'économiseur se dissout en un écran composé comme un jeu d'aventure PC-98 : une fenêtre de scène (la même vue en pixels, recadrée pour chaque élément), une fenêtre de commandes qui liste les éléments du `.pc-menu` situé dans `#about`, et une boîte de dialogue. Chaque élément est une page de texte ou une liste que l'on peut ouvrir (une chronologie, des notes, des questions-réponses) ; le texte s'écrit une page à la fois, ▼ signifiant qu'il y a une suite. ↑↓ pour choisir, Entrée / → / Espace pour ouvrir ou tourner la page, Échap / ← pour revenir ; les touches numériques ouvrent directement un élément et L change de langue (un menu par langue). Une entrée de chronologie avec `data-tape` ajoute « Play on the TV » pour la cassette correspondante. Une minute après que le visiteur a quitté l'ordinateur, l'économiseur revient |
| Articles | La pile à gauche du clavier : un journal plié posé en travers d'un article de conférence agrafé et d'un article de revue tenu par un trombone. Cliquez dessus et toute la pile vient au visiteur (`#papers`, `#papers/conference`, `#papers/journal`) : le journal se déplie devant, les articles s'ouvrent en éventail derrière. ← → tournent les pages : les pages du journal tournent sur leur bord gauche ; pour l'article agrafé, le coin de la page se soulève, puis la page se redresse autour de l'agrafe et passe derrière ; pour celui au trombone, le trombone glisse, la première feuille passe derrière les autres et le trombone revient. Après la dernière page, le document suivant passe devant. Les boutons en dessous mènent directement à un document, et un attribut `data-pdf` ajoute un bouton de téléchargement. Les anciens liens `#resume` fonctionnent toujours |
| Répondeur · Messages | Au bout gauche du bureau, derrière un téléphone noir à cadran. Tant qu'il reste des messages que le visiteur n'a pas écoutés, le petit voyant rouge près de la touche MESSAGES clignote une fois par message, puis marque une pause. Cliquez sur le répondeur : la bande démarre, un bip retentit et chaque message apparaît mot par mot en bas de l'écran, avec son auteur en dessous ; cliquez de nouveau pour passer au suivant. Deux bips et « End of messages » terminent la lecture, et le voyant reste éteint pour ce visiteur jusqu'à ce que les messages changent. La caméra ne bouge pas ; Échap arrête la lecture |
| Téléphone · Laisser un message | Le téléphone noir à cadran devant le répondeur. Cliquez dessus : le combiné se décroche, la ligne sonne une fois, le répondeur répond par un bip et son voyant reste allumé pendant que le visiteur écrit. Le message se tape directement dans la zone de sous-titres en bas (même typographie que les messages), avec une ligne facultative pour le nom et le moyen de joindre la personne ; Entrée l'envoie à votre adresse e-mail via un service de formulaires, Échap raccroche et garde le brouillon. Un message par minute. Avec l'adresse d'exemple du modèle, le téléphone fonctionne en démo : tout marche, sauf qu'Entrée n'envoie rien et le dit. Sans aucune adresse, le téléphone ouvre simplement Contact |
| Télé / présentoir à cassettes | Travaux. Les cassettes du présentoir (un modèle Sketchfab) se tiennent debout dans des jaquettes que la page dessine à partir de `#work` : le nom court le long du dos, la face avant ressemble à une vieille cassette de location et le verso porte le résumé et un code-barres (le nom est le texte du `<a>`, la couleur est `data-color`). Cliquez sur n'importe quelle cassette : la précédente retourne à sa place, la nouvelle se soulève d'un bloc et vole dans le magnétoscope ; après la neige, la lecture commence et les couleurs de la télé éclairent la pièce. Une cassette peut être une courte émission en chapitres (carton-titre, animation dessinée en code, cartons de chiffres, images, volets avant/après, vidéo, comparaisons côte à côte, carton de fin), avec sous-titres et marques de chapitres sous la télé ; une émission peut aussi avoir une narration, ses sous-titres apparaissant phrase par phrase au rythme de la voix. ↑↓ ou un clic sur la télé change de chapitre, et à la fin la cassette suivante entre. La télé continue de jouer quand vous regardez ailleurs dans la pièce, mais son son (neige, souffle de bande, narration, bande sonore) ne s'entend que dans la vue Work |
| Panneau | Dans la vue Work, il y a des commandes ◀◀ ■ ▶▶ (touches ← → et Espace) et un lien vers le projet |
| Bloc-notes / téléphone | Les coordonnées sont écrites à la main sur le bloc-notes (un décalque sur le papier précalculé, qui suit la lumière de la lampe de bureau), et le panneau contient des liens cliquables |
| Bibliothèque | Sur le mur de gauche (faites glisser vers la gauche pour vous y tourner). La caméra s'y rend sans ouvrir de liste : l'étagère elle-même est la table des matières, et le visiteur clique sur le livre qu'il veut (le survol montre son titre). Les livres glissent un peu au survol ; au clic, un livre glisse, s'envole et s'ouvre (l'adresse devient `#shelf/<title>`), là encore sans panneau. Les livres riches en passages surlignés ont plusieurs pages : cliquez sur la page de droite pour avancer, sur celle de gauche pour reculer, et ailleurs pour reposer le livre ; ← → tournent les pages et passent au livre suivant à la fin, Échap le referme |
| Tableau en liège · Photos | Sous l'horloge murale, avec des photos vieillies épinglées dessus. Cliquez dessus et la caméra monte jusqu'au tableau, où les photos se regardent sur place (`#photos`) et peuvent être déplacées |
| Platine | Le premier disque démarre tout seul une fois la pièce chargée : les navigateurs ne laissent pas une page émettre de son avant que le visiteur ait fait quelque chose, il démarre donc au premier clic, glissement ou appui sur une touche. Un visiteur qui le met en pause est mémorisé, et le disque ne redémarrera pas tout seul la fois suivante ; couper Sound dans le pied de page le met aussi en pause. Cliquez sur la platine pour ouvrir la fiche de disque : choisir un disque, lancer ou mettre en pause, régler le volume et passer d'un son vinyle à l'enregistrement propre ; le disque sur la platine prend l'étiquette du disque choisi, monte jusqu'à environ 33⅓ tours/minute et ralentit jusqu'à l'arrêt en pause. Deux disques sont fournis avec le modèle : les *Variations Goldberg* de Bach jouées par Kimiko Ishizaka, face A (l'Aria et les variations 1 à 7, par défaut) et face B (variations 13 et 30 et l'Aria finale), toutes deux dans le domaine public (voir Le personnaliser pour utiliser votre propre musique). Sans morceau dans la liste, la platine porte un disque vierge |
| Lampe de bureau, lampadaire, lampe du meuble | Cliquez pour les allumer ou les éteindre ; l'éclairage change en temps réel |
| Crédits | Le lien « Credits » du pied de page (`#credits`) : l'auteur, le lien d'origine, la licence et les modifications de chaque ressource tierce de la pièce. La caméra reste où elle est, seul le panneau s'ouvre |
| Routes | `#about` `#papers` `#work` `#shelf` `#photos` `#online` `#credits` sont de vraies adresses que l'on peut partager ; le bouton retour du navigateur, le « ← Back » de la page, Échap et le nom dans la barre de navigation ramènent tous au bureau |
| Chargement | Une barre de progression du téléchargement (environ 13 Mo) ; les appareils sans WebGL2 passent directement à la version texte |
| Téléphones | Les téléphones reçoivent d'abord la version texte (la pièce est faite pour les grands écrans et télécharge environ 13 Mo), avec en haut un lien pour ouvrir quand même la pièce en 3D ; le choix est mémorisé. Dans la pièce, l'indication dit « Tap » au lieu de « Click » ; en portrait, le panneau se place en bas et la caméra s'incline vers le bas pour garder l'objet au-dessus ; la résolution baisse automatiquement, et le bloom comme la profondeur de champ sont désactivés pour garder une bonne fréquence d'images |

## Le personnaliser

Tout le contenu se trouve dans `index.html` : la version 3D le lit, et la version texte est ce HTML lui-même. La manière d'écrire chaque section est expliquée dans des commentaires à l'intérieur d'`index.html`.

- Navigation : chaque `<section>` portant un attribut `data-nav` obtient un élément dans la barre du haut, avec la valeur de `data-nav` pour libellé. Si vous ajoutez une section qui n'a pas encore d'objet dans la pièce, son élément de navigation ouvre cette section de la version texte.
- Nom et présentation : `<h1>`, `.tagline` et `#about`. Le menu de l'ordinateur est le `.pc-menu` situé dans `#about` (un par langue).
- Articles : `#papers` contient trois documents (`article.pp-doc`), de l'avant vers l'arrière, comme on les tient en main : un journal (la une et une page intérieure), un article de conférence sur deux colonnes et un article de revue sur deux colonnes. `data-bind` fixe la façon dont chacun est tenu (`fold`, `staple`, `clip`), `data-tabs` ajoute des onglets adhésifs, `data-pdf` un bouton de téléchargement ; chaque page est une mise en page fixe de 794 × 1123 (`.pp-news` pour la une, `.pp-news.pp-news-in` pour une page intérieure, `.pp-conf`, `.pp-jour`). Les annotations au stylo rouge et les surlignages sont des marques facultatives que vous pouvez supprimer. Ne gardez une page de journal que pour un article réellement paru. Vos propres articles peuvent aller dans `assets/papers/papers.html` à la place (même balisage ; le dossier est ignoré par Git). Le bureau montre la première page de chaque document sous forme de texture précalculée : après les avoir modifiés, lancez `node scripts/render-papers.mjs` puis précalculez de nouveau la pièce.
- Travaux : chaque `<li>` de `#work` est une cassette ; le présentoir sur le bureau en contient 4. `data-tape` choisit ce que montre la télé : `bars` / `synth` / `bounce` / `rain` sont des images dessinées en code, et `show` est une émission en chapitres dont `data-show` pointe vers le fichier de l'émission (`assets/tapes/<name>/show.json` ; les types de chapitres sont documentés en tête de `js/tapes/show.js`, et il y a des exemples dans `assets/tapes/sample/` : une émission bouche-trou, et Unfog, un projet inventé raconté comme une émission terminée, avec narration). Les animations utilisées dans les émissions sont écrites dans `js/tapes/anims.js`. `data-color` fixe la couleur de la jaquette et de la lumière de la télé.
- Liste de lecture : chaque `<li>` de `#shelf` est un livre : `<a>` contient le titre et le lien, `.by` l'auteur, `<blockquote class="key">` la phrase imprimée seule sur la page de gauche, et les autres `<blockquote>` les passages surlignés des pages de droite. `data-size` (largeur × hauteur × épaisseur en mm), `data-kind` (hardcover / paperback), `data-color` / `data-ink`, `data-style` (le style de la couverture générée) et `data-read` / `data-progress` (quand vous l'avez fini / où vous en êtes) sont expliqués dans les commentaires. Changer le nombre de livres ou leurs dimensions oblige à précalculer de nouveau la pièce, car les livres sont modélisés d'après ces dimensions. Les livres remplissent les étagères dans l'ordre de la liste : d'abord l'étagère à hauteur des yeux, puis celle du dessous, puis celle du haut, et les vides restants sont comblés par de vieux livres. Les vraies couvertures vont dans `assets/books/covers/` avec un `covers.json` (titre → fichier image) ; ce dossier est ignoré par Git, et `js/main.js` ajoute les couvertures par titre au chargement, avec repli sur les couvertures générées.
- Photos : chaque `<li>` de `#photos` est une `<img>` plus une légende facultative. Vieillissez d'abord vos photos : placez les originaux dans `photos-src/` et lancez `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/age_photos.py -- --src photos-src --out assets/photos`. Cela produit `<name>.webp`, `<name>.board.webp` (pour le tableau, 1024 px sur le grand côté) et une liste `photos.json` ; quand cette liste existe, le tableau en liège utilise ces photos, sinon celles de `#photos`. Le vieillissement, c'est le jaunissement, la décoloration, les taches irrégulières et les points de moisissure, les coins usés et les plis ; les coins recourbés sont une vraie géométrie dans la page. La position des photos est mémorisée dans le navigateur ; lancez `__room.cmd('photos-reset')` dans la console pour les remettre en place. Le vieillissement réencode les images, donc les données EXIF des originaux (date de prise de vue, position GPS) ne sont pas conservées. `photos-src/` et `assets/photos/` sont ignorés par Git ; le modèle utilise neuf photographies vieillies de Tokyo. [Photographes et sources CC0](assets/photos-sample/SOURCES.txt).
- Coordonnées : `#online`, affiché à la fois sur le bloc-notes et dans le panneau. Vous pouvez aussi les écrire dans `assets/resume/contact.html` (quelques `<li>`, ignoré par Git) ; `js/main.js` les substitue dans `#online` au chargement.
- Messages : chaque `<li>` de `#messages` est un message sur le répondeur, destiné à ce que les autres disent de vous : `data-when` est l'heure annoncée par le répondeur, le `<blockquote>` est ce que la personne a dit (gardez un ton parlé, comme sur une messagerie vocale), `<p class="from">` contient `<b>Name</b>, role`, et un `data-audio` facultatif pointe vers un enregistrement (sinon les mots apparaissent au rythme de la lecture, sur un léger souffle de bande). Les vrais messages peuvent aller dans `assets/messages/messages.html` à la place (ignoré par Git). Sans message, le voyant reste éteint et un clic ne produit qu'un bip.
- Laisser un message : le `<form class="leave-message">` à la fin de `#messages`. Mettez l'adresse de votre service de formulaires dans `action` (par exemple un formulaire Formspree, `https://formspree.io/f/…`, qui vous envoie chaque soumission par e-mail) ; le téléphone de la pièce et la version texte permettent alors aux visiteurs de vous écrire. Le modèle est livré avec l'adresse d'exemple `https://formspree.io/f/your-form-id` : le téléphone fonctionne alors en démo (rien n'est envoyé, et les visiteurs en sont informés) et la version texte masque le formulaire. Laissez `action` vide et le téléphone ouvre Contact à la place. Si vous copiez ce modèle, changez l'adresse pour que les messages n'arrivent pas chez quelqu'un d'autre.
- Affiche murale et gravures : le mur entre le chevalet du coin et la fenêtre peut accueillir une grande affiche et, en dessous, cinq petites gravures (scotchées comme des impressions dans un labo ; leurs tailles et emplacements sont `POSTERS` dans `blender/bake_room.py`, clés `poster`, `poster_2` … `poster_6`). Vieillissez chaque image avec `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/age_poster.py -- --src <image> --out assets/posters --name <name> --key <key> --title "<hover text>"` : une couverture de magazine reçoit une encre passée, un papier jauni, un côté décoloré par le soleil, des marques de pliure, des bords usés et de légères traces d'eau ; pour une figure d'article, ajoutez `--sheet 1.414 --margin 0.06 --folds 0 --age 0.45` pour la poser sur une feuille de papier blanc légèrement vieillie. Chaque exécution ajoute son entrée à `assets/posters/posters.json` ; le dossier est ignoré par Git, car les couvertures et les figures sont généralement l'œuvre de quelqu'un d'autre. Le modèle public utilise *Decomposition of Light* comme affiche principale, avec cinq gravures scientifiques historiques en dessous. Les deux jeux partagent l'éclairage précalculé de la pièce et le ruban adhésif blanc aux coins. [Gravures et sources](assets/posters-sample/SOURCES.txt).
- Mode personnel : les fichiers privés ci-dessus (`assets/papers/`, `assets/resume/`, `assets/books/covers/`, `assets/photos/photos.json`, `assets/posters/posters.json`) ne sont lus que lorsque la page est ouverte avec `?personal` (par exemple `http://localhost:5173/?personal`) ou que la balise `<html>` porte un attribut `data-personal`. La vue par défaut utilise les exemples du modèle, même si des ressources privées existent sur votre machine.
- Musique : le dépôt est livré avec deux disques, les faces A et B de [The Open Goldberg Variations](https://opengoldbergvariations.org/) (Bach joué par Kimiko Ishizaka, publié sous CC0 ; les fichiers et leur fabrication sont dans `assets/records/`). Pour écouter votre propre musique, placez des fichiers mp3 dans `assets/audio/` (ignoré par Git, la plupart des musiques étant protégées par le droit d'auteur) et remplacez ou complétez la liste de `js/music-tracks.js` (`id`, titre, artiste, chemin du mp3, ainsi que la couleur et le texte de l'étiquette du disque ; le fichier contient un exemple) : la platine fonctionne alors. Le premier disque de la liste démarre tout seul une fois la pièce chargée, un morceau tourne en boucle une fois lancé, le volume par défaut est de 30 %, le disque choisi et le volume sont mémorisés dans le navigateur, et l'audio ne se charge que lorsque vous appuyez sur lecture. Le son vinyle adoucit les aigus et ajoute en temps réel un léger souffle et quelques craquements épars ; les fichiers eux-mêmes ne sont pas modifiés.
- Un nouveau type d'image pour la télé : écrivez un module dans `js/tapes/` avec l'interface `mount({ ctx, width, height, tape }) → { frame(t, dt) }` et enregistrez-le dans `js/tapes/index.js`.

### Activity Almanac

Ouvrez `?room=1#activity` ou cliquez sur le calendrier en bois à côté de la bibliothèque. Choisissez une figure sculptée pour changer de source et une tuile pour lire un jour. Les touches 1 à 3 choisissent une source, les flèches un jour. Le mug a son propre gros plan à `?room=1#mug`.

Le modèle inclut un exemple de 12 semaines, signalé comme tel. Pour voir votre propre usage en local, lancez `python3 scripts/sync-activity.py` (les jours suivent le fuseau horaire de votre ordinateur ; `--timezone Asia/Tokyo` en choisit un autre) avec une GitHub CLI authentifiée et Agent HUD en marche sous macOS, puis ouvrez `?room=1&usage#activity`. Relancez la commande pour actualiser. GitHub fournit les contributions quotidiennes, Agent HUD les tokens d'entrée et de sortie indexés localement. Les tuiles grises signalent un historique indisponible. L'instantané ignoré `assets/activity-local/daily.json` contient des comptes quotidiens et des horodatages, et il est exclu du build Pages.

## Organisation du code

| Fichier | Rôle |
|---|---|
| `js/main.js` | Vérifie l'appareil et charge la version 3D ou la version texte ; construit la barre de navigation ; substitue les articles, la liste de contacts et la liste de couvertures locaux quand ils existent ; met les articles à l'échelle dans la version texte |
| `js/nav.js` | La barre de navigation : construite à partir des éléments `section[data-nav]` ; en 3D, elle appelle le `go()` de la scène (le même point d'entrée qu'un clic sur un objet), dans la version texte elle utilise des ancres dans la page ; les éléments pas encore trouvés sont verrouillés (flous, non cliquables) |
| `js/achievements.js` | Les succès : la liste, la carte façon Steam dans le coin, le déverrouillage des éléments de navigation, la mémorisation dans localStorage |
| `js/content.js` | Lit le contenu dans le HTML (présentation, menu, travaux, livres, photos, contacts) |
| `js/baked.js` | Charge la scène précalculée (avec progression), le shader de lightmap, la surbrillance des zones cliquables, le décalque du bloc-notes, et découpe les cassettes en objets qui peuvent bouger indépendamment |
| `js/room.js` | L'interaction : la caméra (orbite autour de l'ordinateur et vol vers les objets), la sélection, le routage, les panneaux, les animations de cassettes, les sous-titres de la télé, les lumières |
| `js/grade.js` | Le rendu et le look d'ensemble : la passe de scène (multiéchantillonnée) avec balance des blancs et profondeur de champ, les traînées lumineuses horizontales, puis l'étalonnage, le vignettage, l'accentuation / l'adoucissement, le bruit / grain et l'effet VHS, avec plusieurs préréglages |
| `js/pc.js` | L'écran de l'ordinateur : la mise en page de jeu d'aventure PC-98 (fenêtre de scène, fenêtre de commandes, boîte de dialogue), la pagination et la frappe, le clavier et la souris, le changement de langue, et le passage de l'économiseur au menu |
| `js/screensaver.js` / `js/pc-pixel.js` | L'animation de l'économiseur d'écran (reflet sur le titre, étoiles, lumières des fenêtres, feux d'obstacle, apparition du laurier) et les outils de dessin en pixels que l'écran partage avec lui : la palette, les lettres en 5 × 7, le texte système seuillé pour ressembler à une police bitmap 16 points, les masques de fondu de Bayer |
| `js/papers.js` | Les articles sur le bureau : la pile qui monte du bureau, le journal qui se déplie, la façon de tourner les pages selon la reliure (journal, agrafe avec coin soulevé, trombone), le changement de document, la lecture de près |
| `js/sleeves.js` | Les jaquettes des cassettes : dessinées à partir de `#work` ; jaquette et cassette sont fusionnées en une seule boîte, avec le haut ouvert de la jaquette et les encoches pour les doigts comblés |
| `js/tv.js` / `js/tapes/` | La télé et l'image de chaque cassette (dessinée sur un canvas 2D utilisé comme texture) ; `show.js` joue les émissions en chapitres, `anims.js` contient les animations dessinées en code |
| `js/books.js` | Les vrais livres de l'étagère : couvertures (dos et couverture dessinés sur canvas, ou vraies couvertures), glissement au survol, vol jusqu'au visiteur et ouverture en un livre éclairé en direct (phrase emblématique et état de lecture sur la page de gauche, passages surlignés à partir de la page de droite, débordant sur les pages suivantes, avec une page qui se courbe en tournant) |
| `js/photos.js` | Le mur de photos : une couche de liège sur le tableau, des photos vieillies épinglées dessus (punaises, ombres, coins recourbés), déplaçables |
| `js/music.js` / `js/turntable.js` / `js/vinyl-audio.js` / `js/music-tracks.js` | La fiche de disque et la lecture, le disque qui tourne sur la platine, le son vinyle, la liste des morceaux |
| `js/window-view.js` | La nuit pluvieuse dehors : deux couches de panorama urbain (lues depuis des cartes de données : une fenêtre qui s'allume ou s'éteint de temps à autre, la circulation, les feux d'obstacle), un ciel en direct (pour Tokyo : des nuages de pluie bas éclairés en gris chaud par la ville ; pour l'ancienne ville procédurale : étoiles, Voie lactée tournant autour du pôle, lune, nuages qui dérivent) et la pluie |
| `js/deskcal.js` | Le calendrier perpétuel du bureau : ses cubes, son rouleau des jours et ses barrettes des mois se tournent sur la date du jour ; cliquez dessus pour les mélanger |
| `js/answering.js` | Le répondeur au bout gauche du bureau : le voyant de messages qui clignote, la lecture de `#messages` en sous-titres, et les bips et le souffle de bande (générés dans le navigateur, sans fichiers sonores) |
| `js/phone.js` | Le téléphone à cadran : la rédaction d'un message dans la zone de sous-titres, l'envoi à l'adresse du formulaire dans `#messages` ; une démo qui n'envoie rien avec l'adresse d'exemple du modèle, et Contact quand aucune adresse n'est définie |
| `js/dial.js` | Le cadran du téléphone (séparé dans `blender/bake_room.py`, `manifest.phone.wheel`) : composer un chiffre le fait tourner dans le sens horaire jusqu'à la butée, puis il revient à dix crans par seconde, un tic par cran, comme avec un vrai régulateur |
| `js/activity/` | L'Activity Almanac à côté de la bibliothèque (`board.js` : le panneau sculpté, les figures et les tuiles des jours ; `calendar.js` : douze semaines de données d'exemple, ou l'instantané local avec `?usage`) et la vapeur au-dessus du mug (`steam.js`) |
| `js/sfx.js` / `js/sfx-synth.js` | Le son : la pluie dehors avec, de temps à autre, une goutte qui tombe de l'avant-toit, une bande sonore discrète, le souffle de bande et la narration quand la télé passe un projet, et de courts effets pour les livres (selon le poids de chaque livre), les articles, les photos, les interrupteurs, les cassettes, le calendrier et le menu de l'ordinateur. Chaque effet est d'abord ramené au même volume perçu, et le fond sonore suit votre regard : vers la télé, la pluie et le disque reculent ; vers la fenêtre, la pluie s'avance. Les gouttes et le magnétoscope qui avale une cassette sont synthétisés dans `sfx-synth.js` plutôt qu'enregistrés. Le son démarre après le premier clic (les navigateurs ne le permettent pas avant) ; le lien « Sound on / off » en bas est mémorisé. Les fichiers, leurs sources CC0 et le mixage mesuré sont dans [`assets/sfx/README.md`](assets/sfx/README.md) |
| `js/paint.js` | La page du bloc-notes |
| `blender/` | Les scripts Python qui rendent la vue nocturne, construisent la pièce et précalculent son éclairage ; `age_photos.py` / `age_poster.py` vieillissent les photos et l'affiche murale |
| `blender/answering_prep.py` | Reconstruit le répondeur scanné en une coque propre (la surface du scan est bosselée) et y cuit les couleurs du scan ; à lancer une fois après le téléchargement du modèle, avant de précalculer la pièce |
| `blender/render_view.py` et ses auxiliaires | La vue dehors : `plateau_prep.py` convertit le CityGML de PLATEAU, `osm_city.py` construit les bâtiments et les routes d'OpenStreetMap ainsi que la tour de Tokyo, `street_detail.py` les poteaux électriques, les arbres, les jardins et les devantures, `window_atlas.py` / `sign_atlas.py` fabriquent les atlas de photos de façades et d'enseignes, `postfx.py` ajoute le bloom et le tone mapping AgX |
| `assets/vendor/` | La liste des ressources 3D tierces (`credits.json`) et des notes sur leurs licences |
| `scripts/fetch_assets.mjs` | Télécharge dans `vendor-src/` (hors du dépôt) les fichiers tiers d'origine utilisés dans la pièce |
| `scripts/fetch_city.mjs` | Télécharge dans `vendor-src/` les données de la ville pour la vue (OpenStreetMap, PLATEAU, trois photos de nuit) et construit les fichiers intermédiaires |
| `scripts/credits_html.mjs` | Génère la liste des crédits dans `index.html` à partir de `credits.json` |
| `scripts/render-papers.mjs` | Capture la première page de chaque document de `#papers` dans `output/papers-tex/` : ce sont les textures de la pile d'articles sur le bureau (à lancer avant de précalculer la pièce) |
| `scripts/sync-activity.py` | Écrit vos propres contributions GitHub quotidiennes et vos comptes de tokens Codex / Claude dans `assets/activity-local/daily.json` (hors du dépôt) pour l'Activity Almanac |
| `scripts/make_screensaver.py` | Dessine l'économiseur d'écran dans `assets/screensaver/` : projette les deux panoramas depuis la fenêtre (en suivant `turn` et `moon` dans `view.json`) et les repeint couche par couche en pixel art 320 × 240, avec le titre, le sous-titre et le laurier (`--title`, `--subtitle`, `--no-badge`) ; à relancer après un nouveau rendu de la vue |
| `scripts/make_sample_tape.py` | Dessine les images de la cassette d'exemple Unfog (une capture d'application en fil de fer et un avant/après brumeux / net) |
| `scripts/render-sfx-synth.mjs` | Écrit en fichiers WAV les sons synthétisés de `js/sfx-synth.js`, pour les écouter |
| `scripts/serve.mjs` | Serveur local de fichiers statiques (écoute sur localhost, ne sert que les types de fichiers autorisés) |

## Ressources tierces

La pièce utilise 29 ressources tierces : 22 de Sketchfab (CC BY 4.0, qui exige une attribution et une mention des modifications), 6 de Poly Haven et un rideau de l'Innerscene 3D Parts Library (ces deux sources en CC0). La vue est construite à partir de données cartographiques et d'un modèle de ville : OpenStreetMap (© les contributeurs d'OpenStreetMap, ODbL), le modèle 3D PLATEAU de l'arrondissement de Minato publié par le MLIT, le ministère japonais du Territoire (conditions d'utilisation standard du gouvernement japonais, version 2.0, compatibles avec CC BY 4.0), trois photos de nuit CC0 de Wikimedia Commons, et des enseignes lettrées en Noto Sans CJK (SIL OFL, la copie fournie avec Blender ; la police elle-même n'est pas redistribuée). L'attribution figure sur le site sous `#credits`, y compris dans la version texte. La liste est générée dans `index.html` à partir de `credits.json` par `node scripts/credits_html.mjs` ; relancez-le chaque fois que les ressources changent (`npm test` vérifie qu'elle est à jour). Ces ressources gardent leurs propres licences et ne sont pas couvertes par la licence du code du dépôt ; voir [`assets/vendor/README.md`](assets/vendor/README.md) (en chinois). Les fichiers d'origine ne sont pas dans le dépôt ; téléchargez-les à nouveau quand vous en avez besoin :

Les effets sonores et la musique sont dans le domaine public (CC0 1.0) : les sources sont listées dans [`assets/sfx/README.md`](assets/sfx/README.md) et [`assets/records/README.md`](assets/records/README.md). La narration de la cassette d'exemple Unfog est une voix de synthèse, réalisée avec [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) de hexgrad (Apache 2.0, voix `am_onyx`) ; le texte, les images et le projet sont inventés pour le modèle.

```bash
node scripts/fetch_assets.mjs
node scripts/fetch_city.mjs      # les données de la vue (environ 1,5 Go, puis quelques minutes de traitement)
```

Le script de précalcul enregistre dans `assets/baked/manifest.json` les boîtes des zones cliquables et le cadrage de la caméra pour les objets précalculés (`hotspots`, `views`, `tapes`, `books`, `photos`). Le panneau d'activité suit les limites de l'étagère, et la vapeur est ancrée à la surface du café exportée. Si vous déplacez un objet précalculé dans Blender, exportez de nouveau.

## Éclairage précalculé (Blender → navigateur)

Deux étapes, deux scripts Python qui tournent sans ouvrir l'interface de Blender :

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/render_view.py -- --width 3840 --samples 64
```

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/bake_room.py -- --size 2048 --samples 1024
```

Quand vous n'avez changé que des choses qui n'affectent pas l'éclairage, comme les zones cliquables ou les vues de la caméra, ajoutez `--skip-bake 1` pour sauter le précalcul et réexporter le modèle et le manifeste en quelques secondes :

```bash
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python blender/bake_room.py -- --skip-bake 1
```

- **La vue dehors** (`blender/render_view.py` + `js/window-view.js`) : une nuit pluvieuse sur le vrai quartier autour de la tour de Tokyo, vue à 70 m au-dessus d'Azabu-Jūban, à 0,8 km de la tour, qui se dresse juste à droite de l'ordinateur. Les bâtiments viennent du modèle 3D PLATEAU de l'arrondissement de Minato publié par le MLIT (17 000 bâtiments, la plupart avec la vraie forme de leur toit, leur hauteur mesurée, leur usage et leur nombre d'étages, sur le vrai relief) et, au-delà de l'arrondissement, d'OpenStreetMap ; les routes suivent le nombre de voies, les ponts et les niveaux d'OpenStreetMap, si bien que la voie express Shuto passe sur des viaducs avec parapets et piles. La tour de Tokyo elle-même est modélisée par script selon son vrai profil : pieds en treillis, arches à sa base, deux plateformes d'observation, mât d'antenne et bandes de peinture rouges et blanches, éclairée en orange. De près (à moins de 280 m environ), les fenêtres sont dessinées étage par étage selon l'usage et la hauteur d'étage de chaque bâtiment : les étages de bureaux allumés ou éteints en entier, les appartements allumés logement par logement dans un mélange de lumières chaudes et froides, quelques rideaux à moitié tirés ; plus loin, les façades sont des échantillons découpés dans des photos de nuit CC0 de ce même quartier, si bien que les fenêtres lointaines ont l'air photographiées. Près de la caméra, il y a des poteaux électriques avec leurs câbles et des lampadaires, des arbres d'alignement, de petits arbres dans les jardins des maisons individuelles, et des devantures — des izakaya avec leurs rangées de lanternes rouges et leurs noren, des cafés avec auvents et plantes, une supérette — avec des enseignes en saillie et sur les toits, lettrées en Noto Sans CJK. Cycles la rend en deux panoramas partiels (équirectangulaires, ±80° à l'horizontale et de −40° à +55° à la verticale, pour qu'aucun angle de caméra n'atteigne un bord) en haute dynamique ; `postfx.py` ajoute un bloom en couches et le tone mapping AgX, et la couche proche est rendue en résolution 1,5× puis accentuée, pour que les détails proches soient plus nets que le lointain. Une couche contient tout ce qui se trouve à moins de 250 m, l'autre le reste, toutes deux en WebP à fond transparent, plaquées dans le navigateur sur des sphères de 10 m et 40 m de rayon centrées sur la fenêtre, de sorte que le proche et le lointain se décalent l'un par rapport à l'autre quand la souris bouge. Chaque couche a une carte de données en demi-résolution (par catégorie : une valeur aléatoire pour chaque fenêtre allumée, les voies de circulation, les feux d'obstacle), que le navigateur utilise pour allumer et éteindre une fenêtre de temps à autre et faire clignoter les feux d'obstacle. Les phares sont dessinés à part : `view.json` stocke le début et la fin de chaque voie, les voitures y roulent à des vitesses réalistes sur la sphère de leur couche, et la carte de données indique si cette direction est une voie ou si elle est cachée derrière un bâtiment. Le ciel est dessiné en direct dans le navigateur : des nuages de pluie bas, éclairés par en dessous en gris chaud par la ville, la lune cachée derrière eux ; dehors, il y a aussi quelques milliers de traînées de pluie instanciées. Une image plate, `view_full.jpg`, n'est rendue que pour éclairer la pièce pendant le précalcul. `--osm ""` ramène l'ancienne ville procédurale au bord de la rivière, avec son ciel étoilé.
- **La pièce** (`blender/bake_room.py`) : un petit cabinet de travail de 3,3 × 3,0 m, tapissé d'un papier peint blanc chaud à texture de lin. Derrière le bureau, une fenêtre blanche à petits carreaux de 2,2 m (un modèle Sketchfab, avec une vitre à peine visible) est centrée sur l'ordinateur et va d'un appui en pierre, juste au-dessus du plateau, jusqu'à la corniche, si bien que son haut n'est jamais visible. Devant elle se tient un bureau en noyer de 1,5 m (un plateau de 5,5 cm au chant biseauté, trois tiroirs à droite et un tiroir peu profond au milieu, tous avec des poignées en laiton ; le veinage du bois est une texture 1024² générée au moment du précalcul, trois planches au veinage en cathédrale). Au milieu, un ordinateur de bureau vintage beige (écran carré, bord fin, le moniteur posé sur une unité centrale horizontale, une disquette dans le lecteur et un post-it sur le côté), avec devant lui un clavier fait maison et une souris à droite. Autour : une lampe de bureau posée sur deux vieux livres, un calendrier perpétuel en bois devant la lampe (un modèle Sketchfab dont la page tourne les cubes de chiffres, le rouleau des jours et les barrettes des mois sur la date du jour), un présentoir à cassettes (quatre cassettes debout dans leurs jaquettes), un mug de café, des lunettes, une télécommande, un bloc-notes et un pot à crayons, et un peu de désordre : un journal plié posé en travers de deux articles imprimés (l'un agrafé, avec des onglets adhésifs, l'autre tenu par un trombone) et, au bout gauche du bureau, un téléphone noir à cadran avec un répondeur beige derrière lui (ses messages sont la section `#messages`). À droite du bureau, une petite desserte porte la télé et le magnétoscope, tournés vers la caméra. Contre le mur de gauche, avancée pour ne pas faire face au bureau, se dresse une bibliothèque en bois sculpté de 2,3 m (un modèle Sketchfab avec un tiroir en bas et cinq étagères), garnie de rangées de vieux livres reliés (Sketchfab aussi), des vrais livres modélisés d'après la liste de lecture, d'une caméra 8 mm, de quelques cassettes et d'un petit pothos retombant ; un monstera se tient à son autre extrémité, et une pile de livres attend par terre devant elle. Dans le coin arrière gauche, détaché des murs, un chevalet d'atelier (Sketchfab) porte un cadre doré (Poly Haven) avec *Impression, soleil levant* de Claude Monet (1872, domaine public) ; le survol affiche le titre. À droite de la fenêtre pend un rideau de lin gris olive retenu par une embrasse, avec des anneaux en laiton ; sur le mur de droite se trouvent un buffet, la platine, un tableau, une horloge et, en dessous, un tableau en liège de 90 cm (le mur de photos). La caméra d'ouverture se tient devant l'ordinateur et tourne autour, l'ordinateur et la fenêtre au centre du cadre et la moitié de la télé visible à droite ; le champ de vision est de 34°, et la caméra ne peut pas se lever jusqu'au plafond. En tournant à gauche, le centre de rotation glisse aussi vers la bibliothèque : la caméra passe devant le tableau du coin et finit face à la bibliothèque ; en tournant à droite, on découvre la platine.
- **Quatre couches de lumière** sont précalculées : ambiante (le clair de lune, la ville dehors et l'écran de l'ordinateur), lumières de la pièce (le lampadaire, la lampe du meuble, une douce lumière invisible le long du haut de la fenêtre et une autre sur la bibliothèque), la lampe de bureau et la télé. Allumer ou éteindre les lumières et changer la couleur de la télé ne modifie que des coefficients dans le shader ; rien n'est recalculé.
- **Le rendu et le look d'ensemble** (`js/grade.js`), en plusieurs passes. `CameraPass` remplace RenderPass : il rend la scène dans un tampon HDR multiéchantillonné 4×, puis applique la balance des blancs et la profondeur de champ en lumière linéaire (modèle de lentille mince : la focale découle du champ de vision et d'une hauteur de film de 24 mm, et la distance de mise au point suit l'objet regardé par la caméra, en glissant lentement quand il change ; un seul échantillonnage en spirale, qui lit les mipmaps là où le flou est fort, si bien que les lumières deviennent du bokeh). Les cinq niveaux de bloom (UnrealBloomPass) peuvent être teintés séparément ; un niveau extérieur rouge orangé imite la halation du film. `StreakPass` étire horizontalement les petites lumières vives, comme un objectif anamorphique : les hautes lumières sont réduites au quart, floutées quatre fois à l'horizontale seulement, puis rajoutées. `GradePass` passe après le tone mapping et s'occupe de l'étalonnage, du vignettage / de l'atténuation naturelle de l'objectif (cos⁴), de l'accentuation / l'adoucissement, de l'aberration chromatique, du bruit de capteur / grain de film et des lignes de balayage pour le look VHS. Par défaut, c'est `cinema` (ACES, bloom chaud avec halo rouge orangé, traînées horizontales sur les petites lumières vives, ombres légèrement bleu-vert et hautes lumières chaudes, légère profondeur de champ à f/4, grain fin) ; `?look=<name>` en choisit un autre (`none` tel que rendu / `real` appareil photo réaliste / `film` film chaud / `cine` film de nuit / `vhs` cassette VHS / `polaroid` tirage passé / `lofi` lo-fi de fin de soirée), et `?looks` affiche une rangée de boutons en bas à gauche pour changer en direct. Tous les paramètres sont dans `LOOKS`, et chaque look peut aussi changer les couleurs du bloom et du halo, les traînées, le tone mapping et l'ouverture.
- **Zones cliquables** : pendant la construction du modèle, `with hot('about'):` étiquette les faces qui appartiennent à l'ordinateur, et l'export calcule des boîtes ajustées à partir de ces étiquettes (elles peuvent pivoter autour de l'axe vertical pour suivre le bloc-notes posé en biais). Dans le navigateur, la boîte qui contient la première face touchée par le rayon est ce qui a été cliqué ; la surbrillance est elle aussi calculée dans le shader à partir de cette boîte, sans géométrie supplémentaire.
- **Les vrais livres de l'étagère** : le script de précalcul lit la liste de lecture dans `index.html` et modélise chaque livre à sa taille (les plats des livres reliés débordent des pages), dispose les UV de la couverture à l'horizontale en [quatrième | dos | couverture], et la page y peint la couverture. Le `books` du manifeste stocke la position et la taille de chaque livre, et `photos` la position et l'orientation de la surface du tableau en liège.
- **Les dimensions partagées** sont dans `blender/shared.py` (taille de la fenêtre, hauteur du bureau, direction de la lune, paramètres de la vue).

Mesuré sur un Apple M5 (GPU 10 cœurs) : la vue de Tokyo (couche lointaine 3840×2280, couche proche 5760×3420, 64 échantillons) prend environ 7 minutes, construction de la scène, cartes de données et image plate comprises ; précalculer la pièce en 2048², 1024 échantillons et quatre couches prend environ une minute.

## Débogage

- La page expose `window.__room` ; les clics de navigation passent aussi par `__room.go(id)`. `__room.go('work')` change de vue, `__room.tick(dt)` avance d'une image à la main (les navigateurs ralentissent les animations dans les onglets en arrière-plan), et `__room.hoverAt(x, y)` / `clickAt(x, y)` simulent la souris.
- Succès : `window.__achievements`. `__achievements.reset()` efface les déblocages (la barre de navigation se reverrouille après un rechargement), et `__achievements.unlock('photos')` en débloque un directement.

## À propos de ce dépôt

Le nom, le CV, les travaux, la liste de lecture, les photos et les coordonnées de ce dépôt sont des exemples. Les vrais CV et coordonnées, les vraies couvertures de livres, les photos personnelles, votre propre musique et les téléchargements tiers d'origine sont tenus hors du dépôt (voir `.gitignore`) et peuvent rester sur votre machine. Les scripts Blender restent modifiables, et les métadonnées de chemins locaux ont été retirées des images et des modèles. Ce qui a été vérifié avant publication est listé dans la [liste de contrôle de publication](docs/PUBLICATION.md), et la configuration de GitHub Pages est décrite dans [docs/PAGES.md](docs/PAGES.md) (tous deux en chinois).

Le code est publié sous [licence MIT](LICENSE). Les ressources 3D tierces gardent leurs propres licences (CC BY 4.0 / CC0 1.0, voir Ressources tierces plus haut) et les polices sont sous SIL OFL ; ni les unes ni les autres ne sont couvertes par la licence MIT.

## Et ensuite

1. La pluie : les traînées de pluie dehors et les ondes sur l'eau sont là ; il manque encore les gouttes sur la vitre et les rues mouillées avec leurs reflets.
2. Compression des modèles (Meshopt) et textures AVIF / KTX2, pour réduire le téléchargement de 13 Mo.
