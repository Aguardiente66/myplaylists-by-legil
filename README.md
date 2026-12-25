# My Playlists by Le Gil

Toutes tes playlists (Spotify, Deezer, YouTube…) rangées à ta façon : application web gratuite, sans compte ni pub. Les playlists restent chez leurs plateformes, l’appli ne garde que des liens.

## Versions

Le numéro est le même partout : en bas de l’accueil (« v27 »), dans les réglages (« Version 27 ») et dans `sw.js` (`mypl-v27`). Il augmente de 1 à chaque mise en ligne.

| Version | Date | Changements |
|---|---|---|
| 34 | 25/12/2026 | « Ajouter une playlist » : le carré de chaque plateforme explique les 3 étapes (« Sur Spotify » : choisis une playlist, appuie sur Partager, choisis My Playlists) avec un bouton pour ouvrir la plateforme, à la place du message qui passait trop vite. Sur iPhone, ordinateur ou si l’appli n’est pas installée (pas de partage possible) : copier le lien, puis bouton « Coller le lien ». |
| 33 | 22/12/2026 | Synchronisation Google : se déconnecter ne retire plus l’autorisation Google (commune aux applis by Le Gil) ; une modification faite pendant une synchronisation n’est plus marquée comme synchronisée par erreur ; les modifications en attente partent quand l’appli passe en arrière-plan. |
| 32 | 21/12/2026 | Accueil : titre retiré, icône « Partager l’application » en haut à gauche (en miroir de l’engrenage), logo de l’appli dans l’aperçu de la section « Playlists ». L’appli s’ouvre sur « Playlists », sauf dans l’heure qui suit l’ouverture d’une playlist dans sa plateforme (elle revient alors sur cette playlist). |
| 31 | 20/12/2026 | Accueil : engrenage en haut à droite qui ouvre « Mes playlists ». Page « Mes playlists » : boutons Exporter et Importer en haut ; flèche pour remonter en haut de la liste (apparaît après défilement). |
| 30 | 20/12/2026 | Bandeau du bas du téléphone (barre de navigation par gestes) en mauve #8141ed, comme celui du haut, dans l’appli et la page Confidentialité. |
| 29 | 19/12/2026 | Bandeaux du téléphone (en haut et en bas) en mauve #8141ed au lieu du bleu, dans l’appli, la page Confidentialité et l’appli installée. |
| 28 | 19/12/2026 | Molette : glisser le doigt sur l’arc le fait tourner exactement comme le joystick (rotation continue, plus bas = plus vite, calage sur la case suivante au lâcher) ; la zone violette reste fixe. |
| 27 | 19/12/2026 | Molette : la case de sélection s’arrête au bord de l’arc (plus de dépassement) ; halo violet le long du bord extérieur de chaque arc affiché. Carré d’aperçu : liseré violet dégradé et halo, comme dans les autres applis. |
| 26 | 19/12/2026 | Marque-page « À découvrir » retiré sous l’aperçu (le choix se fait au partage et dans la fiche) ; le carré d’aperçu gagne la place libérée. |
| 25 | 19/12/2026 | Plus de doublon : une playlist est reconnue par son identifiant (partage ou lien collé). Crayon en bas à droite de toutes les vignettes (sections, ambiances, styles, interprètes, playlists) ; cœur des playlists en bas à gauche ; plus de nom sous l’aperçu. Sections : nom, photo, accès à « Mes playlists et réglages ». Ambiances, styles, interprètes : nom, photo et « Supprimer » (le mot est retiré des playlists). Bouton Supprimer de la fiche en rouge. Fenêtres au-dessus du clavier. |
| 24 | 19/12/2026 | Titres sur les photos : plus de mot coupé (la taille baisse si besoin). Ambiance : crayon en bas à droite du carré (nom et photo dans une même fenêtre) à la place du bouton photo et du nom sous le carré. Toutes les fenêtres : titre centré dans la police des titres et flèche retour en haut à droite. Après un partage : « Où je dois la ranger ? » avec « Mes coups de cœur » et « À découvrir ». |
| 23 | 19/12/2026 | Ambiances : l’aperçu montre une photo avec le nom de l’ambiance (choisie d’après le nom, photo neutre sinon). Bouton photo en bas à gauche du carré : choisir une photo du téléphone (recadrée et réduite) ou une photo de l’appli, ou revenir à la photo d’origine. |
| 22 | 19/12/2026 | Tous les arcs de la molette tournent en boucle, comme le premier : plus de bout ni de case vide, la molette ne bloque jamais (sous-sections, playlists, plateformes). |
| 21 | 19/12/2026 | Clé YouTube ajoutée (limitée au site et à YouTube Data API v3) : le classement automatique des playlists YouTube Music lit désormais leurs morceaux (artistes, styles via Deezer). |
| 20 | 18/12/2026 | Le premier arc de la molette tourne à nouveau en boucle, sans emplacement vide ; les autres arcs gardent leurs emplacements vides et s’arrêtent aux bouts. |
| 19 | 18/12/2026 | Accueil au style clair des autres applis. Molette tactile : toucher une case la choisit, la toucher encore (ou toucher l’aperçu) l’ouvre ; quatre flèches autour du joystick à la place du texte d’aide. Plus de cases répétées : emplacements vides colorés, la molette s’arrête aux bouts. « Plateformes » remplacé par « Ajouter une playlist » (ouvre Spotify, Deezer, YouTube Music, Apple Music ou Amazon Music). Loupe et + du haut retirés : le crayon sous une section ouvre la liste et les réglages. Plus d’écran « Bienvenue ». |
| 18 | 18/12/2026 | L’accueil retient la section et la playlist affichées : si Android ferme l’appli pendant une écoute, elle se rouvre au même endroit (retenu sur l’appareil, sans limite de temps). |
| 17 | 18/12/2026 | Partage : le titre ne garde que le nom de la playlist (« Voir la playlist Pop Culture dans Amazon Music » → « Pop Culture ») ; les titres déjà enregistrés de cette forme sont corrigés à l’ouverture. |
| 16 | 18/12/2026 | Playlist partagée vers l’appli : feuille « La ranger ? » avec les ambiances et styles les plus utilisés (pastilles, « + autre », appui long pour masquer) ; plus de mots reconnus (pop, rap, électro, hits…) ; Interprètes seulement si un artiste fait 90 % des morceaux ou si le titre est du type « This Is… ». |
| 15 | 18/12/2026 | Classement automatique à l’ajout : Ambiances et Styles d’après les mots du titre ; pour Deezer (et YouTube avec une clé Google), styles d’après les genres et les 3 interprètes les plus présents. Seuls les champs vides sont remplis. Bouton « Classer mes playlists » dans les Réglages. |
| 14 | 18/12/2026 | Accueil : le titre de la playlist est écrit sur sa photo (centré en bas, aussi sur chaque vignette de la mosaïque) ; plus de texte sous la photo d’une playlist. |
| 13 | 18/12/2026 | Playlist sans pochette : une photo libre de droits est choisie d’après les mots du titre (route, mer, nuit, jazz…), ou une photo neutre. Elle s’affiche aussi si une pochette ne se charge pas. Photos dans le dossier `img/`. |
| 12 | 17/12/2026 | Sur Android, une playlist Amazon Music s’ouvre directement dans l’appli Amazon Music (page web si elle n’est pas installée). |
| 11 | 17/12/2026 | Partage depuis Android réparé (l’appli ignorait le lien reçu) ; Amazon Music ajouté aux plateformes ; nom mieux nettoyé lors d’un partage. |
| 10 | 17/12/2026 | Cœur en bas à droite de l’aperçu d’une playlist (contour = non, rouge = coup de cœur) ; le ♥ après le nom disparaît ; zone bleue de sélection fixe, les cases défilent dessous. |
| 9 | 17/12/2026 | Fiche d’une playlist : flèche de retour en haut à droite ; boutons « ♥ Mes coups de cœur » et « À découvrir » sous le lien (pâles si non sélectionnés). |
| 8 | 17/12/2026 | Les 7 sections du premier arc sont toujours affichées, même vides (« 0 playlist ») ; une poussée vers le haut sur une section vide ne fait rien. |
| 7 | 17/12/2026 | Numéro de version affiché en bas de l’accueil et dans les réglages ; historique des versions dans ce README. |
| 6 | 17/12/2026 | Glisser-déposer des cases de la molette ; renommer le texte de toutes les cases ; signet « À découvrir » ; « Mes coups de cœur » ; Dossiers retirés de la molette ; compteur « +N » retiré de l’aperçu. |
| 1 à 5 | déc. 2026 | Versions précédentes (non détaillées) : nouvelle page d’accueil avec molette, aperçu en mosaïque, bouton joystick. |

## Crédits photos

Photos du dossier `img/`, toutes sous licence CC0 ou dans le domaine public, trouvées sur Wikimedia Commons.

| Fichier | Auteur | Licence | Source |
|---|---|---|---|
| route1.jpg | Andrew Ruiz andrewruiz | CC0 | [Road to mountains (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Road_to_mountains_(Unsplash).jpg) |
| route2.jpg | Sébastien Marchand sebas_m04 | CC0 | [Infinite road (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Infinite_road_(Unsplash).jpg) |
| route3.jpg | Bernd Schulz rappel | CC0 | [Foggy fall road (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Foggy_fall_road_(Unsplash).jpg) |
| mer1.jpg | Israel Sundseth kappuru | CC0 | [Ocean wave on beach (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Ocean_wave_on_beach_(Unsplash).jpg) |
| mer2.jpg | Esther Cuan esthercuan | CC0 | [Ocean and waves (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Ocean_and_waves_(Unsplash).jpg) |
| mer3.jpg | Daniel Rose daniel_rose | CC0 | [Vermont ocean wave (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Vermont_ocean_wave_(Unsplash).jpg) |
| nuit1.jpg | Billy Huynh billy_huy | CC0 | [Milky Way (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Milky_Way_(Unsplash).jpg) |
| nuit2.jpg | Aperture Vintage aperturevintage | CC0 | [Golden Night Milky Way (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Golden_Night_Milky_Way_(Unsplash).jpg) |
| pluie1.jpg | Charos Pix | CC0 | [Summer rain on window pane. - Flickr - Charos Pix.jpg](https://commons.wikimedia.org/wiki/File:Summer_rain_on_window_pane._-_Flickr_-_Charos_Pix.jpg) |
| pluie3.jpg | Akashpandey91 | CC0 | [RainDrops.jpg](https://commons.wikimedia.org/wiki/File:RainDrops.jpg) |
| soiree1.jpg | Melanie van Leeuwen strompictures | CC0 | [Front row audience (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Front_row_audience_(Unsplash).jpg) |
| soiree2.jpg | Catboy69 | CC0 | [Mirrored Disco Ball with Light and Motor.jpg](https://commons.wikimedia.org/wiki/File:Mirrored_Disco_Ball_with_Light_and_Motor.jpg) |
| soiree3.jpg | Greyson Joralemon greyson_joralemon1 | CC0 | [Disco Ball (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Disco_Ball_(Unsplash).jpg) |
| ete1.jpg | Summer Stock | CC0 | [Sunflower field at sunset.jpg](https://commons.wikimedia.org/wiki/File:Sunflower_field_at_sunset.jpg) |
| ete2.jpg | ExclusiveRelief17 | CC0 | [Sunflowers and Wheat Fields Under Summer Sky.jpg](https://commons.wikimedia.org/wiki/File:Sunflowers_and_Wheat_Fields_Under_Summer_Sky.jpg) |
| ete3.jpg | ExclusiveRelief17 | CC0 | [Summer Fields With Sunflowers, Wheat, and Green Forest Line.jpg](https://commons.wikimedia.org/wiki/File:Summer_Fields_With_Sunflowers,_Wheat,_and_Green_Forest_Line.jpg) |
| noel1.jpg | Annie Spratt anniespratt | CC0 | [Beaulieu Christmas Trees (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Beaulieu_Christmas_Trees_(Unsplash).jpg) |
| noel2.jpg | Catherine Zaidova catherinezaidova | CC0 | [Christmas tree (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Christmas_tree_(Unsplash).jpg) |
| noel3.jpg | thr3 eyes thr3eyes | CC0 | [Christmas Lights Bokeh Effect (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Christmas_Lights_Bokeh_Effect_(Unsplash).jpg) |
| cafe1.jpg | Toni Cuenca | CC0 | [Coffee cup on coffee beans.jpg](https://commons.wikimedia.org/wiki/File:Coffee_cup_on_coffee_beans.jpg) |
| cafe2.jpg | mcfoodie | CC0 | [Coffee cup and coffee bean.jpg](https://commons.wikimedia.org/wiki/File:Coffee_cup_and_coffee_bean.jpg) |
| cafe3.jpg | Christoph | CC0 | [Coffee beans spilling out of a cup.jpg](https://commons.wikimedia.org/wiki/File:Coffee_beans_spilling_out_of_a_cup.jpg) |
| calme1.jpg | April Portrais aprilanne147 | CC0 | [Boat on Lake Louise (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Boat_on_Lake_Louise_(Unsplash).jpg) |
| calme2.jpg | Nitish Meena nitishm | CC0 | [Paxson Lake reflection (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Paxson_Lake_reflection_(Unsplash).jpg) |
| calme3.jpg | Robert Katzki ro_ka | CC0 | [Seton Lake, Canada (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Seton_Lake,_Canada_(Unsplash).jpg) |
| sport1.jpg | Alex wong killerfvith | CC0 | [Running along the beach (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Running_along_the_beach_(Unsplash).jpg) |
| sport3.jpg | Isaac Wendland isaacwendland | CC0 | [Running in the winter (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Running_in_the_winter_(Unsplash).jpg) |
| guitare1.jpg | Hans Braxmeier (Hans) from Neu-Ulm, Deutschland | CC0 | [Early-style steel-string acoustic guitar engraving signs (2013-05-19 by Hans Braxmeier) pixabay - 122816.jpg](https://commons.wikimedia.org/wiki/File:Early-style_steel-string_acoustic_guitar_engraving_signs_(2013-05-19_by_Hans_Braxmeier)_pixabay_-_122816.jpg) |
| guitare2.jpg | Wilfredo Rodríguez (Wilfredor) | CC0 | [Acoustic guitar against a radiator, Quebec City.jpg](https://commons.wikimedia.org/wiki/File:Acoustic_guitar_against_a_radiator,_Quebec_City.jpg) |
| piano1.jpg | Isaac Ibbott wanderingimagery | CC0 | [Piano reflection (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Piano_reflection_(Unsplash).jpg) |
| piano2.jpg | Gabriel Barletta gabebarletta | CC0 | [Fingers on the piano keys (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Fingers_on_the_piano_keys_(Unsplash).jpg) |
| piano3.jpg | Kimberleigh Aleksandra kimberleigh | CC0 | [Piano hammers in close-up (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Piano_hammers_in_close-up_(Unsplash).jpg) |
| jazz1.jpg | Mariusz Prusaczyk curioso | CC0 | [Hands of the man playing the trumpet (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Hands_of_the_man_playing_the_trumpet_(Unsplash).jpg) |
| jazz2.jpg | Andre Benz trapnation | CC0 | [Trombone (Unsplash CfZfLxKKlso).jpg](https://commons.wikimedia.org/wiki/File:Trombone_(Unsplash_CfZfLxKKlso).jpg) |
| jazz3.jpg | Jens Thekkeveettil jensth | CC0 | [Colorful jazz concert (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Colorful_jazz_concert_(Unsplash).jpg) |
| rock1.jpg | Tim Wright timdwright | CC0 | [Guitar performance near the amplifier (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Guitar_performance_near_the_amplifier_(Unsplash).jpg) |
| rock2.jpg | William White wrwhite3 | CC0 | [Guitarist on stage with blue and red lights (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Guitarist_on_stage_with_blue_and_red_lights_(Unsplash).jpg) |
| rock3.jpg | Sergio Alejandro Ortiz aljandro | CC0 | [Guitarist bathed in red light (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Guitarist_bathed_in_red_light_(Unsplash).jpg) |
| flamenco1.jpg | Wilfredo Rodríguez (Wilfredor) | CC0 | [Grupo Texera de Musica espanola en Maracaibo 03.JPG](https://commons.wikimedia.org/wiki/File:Grupo_Texera_de_Musica_espanola_en_Maracaibo_03.JPG) |
| flamenco2.jpg | Rijksmuseum | CC0 | [Castagnetten, BK-NM-11430-78.jpg](https://commons.wikimedia.org/wiki/File:Castagnetten,_BK-NM-11430-78.jpg) |
| flamenco3.jpg | Gerda Arendt | CC0 | [Flamenco, Madrid, clapping.jpg](https://commons.wikimedia.org/wiki/File:Flamenco,_Madrid,_clapping.jpg) |
| classique1.jpg | Baher Khairy baher366 | CC0 | [Violin and string from above (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Violin_and_string_from_above_(Unsplash).jpg) |
| classique2.jpg | Dan Gold danielcgold | CC0 | [Dusty violin (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Dusty_violin_(Unsplash).jpg) |
| classique3.jpg | Marko Milivojevic (milim84) | CC0 | [Čelo and Violin with bow on the small table (2019-06-30 13.00.34 by Marko Milivojevic @PIXNIO 2590929).jpg](https://commons.wikimedia.org/wiki/File:%C4%8Celo_and_Violin_with_bow_on_the_small_table_(2019-06-30_13.00.34_by_Marko_Milivojevic_@PIXNIO_2590929).jpg) |
| neutre1.jpg | Samuel Zeller samuelzeller | CC0 | [Orange vinyl and stylus (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Orange_vinyl_and_stylus_(Unsplash).jpg) |
| neutre2.jpg | Lee Campbell leecampbell | CC0 | [Minimal vinyl player (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Minimal_vinyl_player_(Unsplash).jpg) |
| neutre3.jpg | Jack Hamilton jackhamilton | CC0 | [Spinnin' Record (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Spinnin%27_Record_(Unsplash).jpg) |
| neutre4.jpg | Corey Blaz blazphoto | CC0 | [Headphones on wood in black and white (Unsplash).jpg](https://commons.wikimedia.org/wiki/File:Headphones_on_wood_in_black_and_white_(Unsplash).jpg) |
