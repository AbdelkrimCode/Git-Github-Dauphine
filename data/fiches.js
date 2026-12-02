/* =============================================================
   LES FICHES DU GUIDE

   Chaque fiche est un bloc entre accolades { }, séparé du suivant
   par une virgule. Pour en ajouter une, copiez ce modèle :

     {
       titre: "Le titre de votre fiche",
       categorie: "Vie pratique",
       texte: "Votre conseil, en une ou deux phrases.",
       auteur: "Votre prénom"
     },

   Catégories disponibles :
     "Vie pratique"   "Études"   "Transport"   "Bons plans"

   ATTENTION
     - Ne supprimez ni le crochet [ du début, ni le ]; de la fin.
     - Chaque bloc se termine par une virgule, accolade comprise : },
     - Si votre texte contient une apostrophe, tout va bien :
       les guillemets utilisés ici sont des guillemets droits ".
   ============================================================= */

const FICHES = [
  {
    titre: "WOOCLAP",
    categorie: "Cours",
    texte: "Utiliser wooclap pour répondre aux questions du prof",
    auteur: "Abdelkrim Abdelkrim"
  },

  {
    titre: "La salle de travail du premier",
    categorie: "Études",
    texte: "Silencieuse jusqu'à 16h, beaucoup moins après. Si vous avez un partiel à réviser, venez le matin.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Cours Analyse",
    categorie: "Études",
    texte: "Réviser le cours",
    auteur: "Abdelkrim"
  },
  {
    titre: "Cours Algèbre",
    categorie: "Études",
    texte: "Réviser l'Algèbre",
    auteur: "Abdelkrim"
  },
  {
    titre: "Github",
    categorie: "Études",
    texte: "Réviser le cours de Github",
    auteur: "Abdelkrim"
  },
  {
    titre: "Le distributeur du deuxième",
    categorie: "Vie pratique",
    texte: "Il rend la monnaie. Celui du rez-de-chaussée, non. L'information vaut son pesant de pièces jaunes.",
    auteur: "L'équipe pédagogique"
  },
 
{
    titre: "taxi",
    categorie: "transport",
    texte: "sortez de la maison au plus tot pour trouver un taxi",
    auteur: "mootaz"
  },

 {
    titre: "l'Ardoise",
    categorie: "bon plans",
    texte: "mangez un makloub a restaurant l'ardoise",
    auteur: "mootaz"
  },

 {
    titre: "le respect mutuel",
    categorie: "vie pratique",
    texte: "respectez vos profs et vos camarades",
    auteur: "mootaz"
  },

  {
    titre: "Arriver avant 8h30",
    categorie: "Transport",
    texte: "Entre 8h30 et 9h, le trajet double de durée. Partir vingt minutes plus tôt vous en fait gagner quarante.",
    auteur: "L'équipe pédagogique"
  },
    {
    titre: "Telephone",
    categorie: "Assiduité",
    texte: "Il ne faut pas utiliser son téléphone en classe",
    auteur: "Aziz"
  },
    {
    titre: "Vape",
    categorie: "Respect",
    texte: "Ne pas vape en classe",
    auteur: "Aziz"
  },
    {
    titre: "Triche",
    categorie: "Ethique",
    texte: "Tricher est strictement interdit",
    auteur: "Aziz"
  },
  {
    titre: "Le premier rang n'est pas un piège",
    categorie: "Études",
    texte: "On y comprend mieux, on y pose plus de questions, et on y sort avec moins de choses à revoir le soir.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Refaire un exercice sans ses notes",
    categorie: "Études",
    texte: "Refaites un exercice du TD sans regarder la correction. Notez la première étape où vous bloquez pour savoir quoi revoir.",
    auteur: "Oussema"
  },
  {
    titre: "Vérifier un calcul sur un cas simple",
    categorie: "Études",
    texte: "Testez votre formule sur un exemple facile à calculer. Pour une identité entre polynômes, essayez x = 0 ou x = 1 pour repérer une erreur.",
    auteur: "Oussema"
  },
  {
    titre: "Préparer son sac la veille",
    categorie: "Vie pratique",
    texte: "Vérifiez votre emploi du temps et préparez le matériel du premier cours avant de vous coucher.",
    auteur: "Oussema"
  },

  {
    titre: "Manger sans se ruiner",
    categorie: "Bons plans",
    texte: "Les sandwicheries de la rue derrière sont deux fois moins chères qu'en face du campus, à cinq minutes à pied.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Poser sa question tout de suite",
    categorie: "Études",
    texte: "Une incompréhension non traitée en cours devient une heure de travail le soir. Le calcul est vite fait.",
    auteur: "L'équipe pédagogique"
  },

  // ===== AJOUTEZ VOS FICHES CI-DESSOUS =====
    {
    titre: "Programmation",
    categorie: "Études",
    texte: "Apprendre Python",
    auteur: "mootaz"
  },


  {
    titre: "Manger à midi",
    categorie: "Survie",
    texte: "Manger à midi est important pour rester concentré et productif tout au long de la journée. Prenez le temps de faire une pause et de vous nourrir correctement.",
    auteur: "Abdelkrim Abdelkrim"
  },

  {
    titre: "Github",
    categorie: "Cours",
    texte: "Assister au cours!",
    auteur: "Abdelkrim Abdelkrim"
  },
  {
    titre: "pause",
    categorie: "cafe",
    texte: "cigarette",
    auteur: "mootaz bk"
  },
  {
    titre:"Administration",
    categorie:"aide",
    texte:"recuperez vos docs",
    auteur:"Aziz Ouni"
  },

  // ===== FIN DE VOS FICHES =====

];
