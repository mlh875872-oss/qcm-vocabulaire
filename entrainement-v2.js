/* Entraînement 130 phrases — v2 : plusieurs situations par phrase, un tour complet puis un écran « Terminé » */
(() => {
  'use strict';
  const SIT = {"1":["Un ami hésite à s'inscrire à un cours de boxe. Tu l'encourages.","Ton cousin hésite à goûter un plat épicé qu'il ne connaît pas. Tu l'incites à tenter.","Une collègue hésite à essayer le nouveau logiciel de gestion. Tu l'encourages.","Ton frère hésite à tester la nouvelle piscine du quartier. Tu l'incites à y aller.","Un ami hésite à essayer le covoiturage pour aller au travail. Tu l'encourages.","Ta sœur hésite à essayer une recette marocaine compliquée. Tu l'incites à la faire."],"2":["Tu sors d'un restaurant que tout le monde recommandait, et tu es déçu.","Tu sors d'un film que toute la critique encensait. Tu es déçu.","Tu passes une nuit dans un hôtel avec d'excellents avis. Tu es déçu.","Tu vas voir en concert un chanteur que tu adores. Tu restes sur ta faim.","Tu testes la nouvelle ligne de bus rapide qu'on vantait partout. Tu la trouves lente.","Tu essaies un appareil photo très cher. Les photos te déçoivent."],"3":["En réunion, un collègue propose un plan ; tu as des doutes, sans être contre.","Ton frère propose de partir vivre à l'étranger en famille. Tu as des doutes.","Un ami veut organiser un mariage à 400 invités. Tu n'es pas vraiment convaincu.","La direction propose de travailler six jours pour gagner un peu plus. Tu restes sceptique.","Un collègue propose de partager un abonnement de covoiturage. Tu hésites encore."],"4":["Un commerçant te fait payer un supplément qu'il n'avait pas annoncé.","Un magasin te facture 2 € pour un sac. Ce n'est pas la somme, c'est la méthode qui te gêne.","Un hôtel te réclame une caution pour la télécommande. Tu trouves la règle injuste.","Un ami te prête 20 € et exige un papier signé. Ce n'est pas l'argent qui te gêne.","La banque te fait payer des frais pour un virement entre tes propres comptes. Tu protestes.","Le garage te facture un lavage que tu n'as pas demandé. Tu refuses de payer."],"5":["Un ami veut arrêter ses cours d'arabe parce qu'il ne progresse pas.","Ton fils veut arrêter le piano après six mois, persuadé de ne pas être doué. Tu l'encourages à continuer.","Un ami qui apprend à conduire a raté deux fois. Il veut tout arrêter.","Ta sœur se décourage après un mois de sport sans résultat visible.","Un collègue veut quitter sa formation parce que les premiers mois sont lents."],"6":["Tu partages un héritage en famille et tu veux un accord qui convienne à tous.","Tu organises les horaires de l'équipe pour le mois d'août. Tu veux que chacun ait ce qui lui faut.","Vous choisissez un restaurant pour un anniversaire de quinze personnes. Tu veux que tout le monde s'y retrouve.","Tu répartis les tâches dans la colocation. Tu veux que personne ne soit lésé.","Vous décidez de la destination des vacances en famille. Tu cherches un compromis."],"7":["Tu repenses à ton déménagement de l'an dernier et tu es de plus en plus convaincu.","Tu repenses à ta démission de l'an dernier. Tu es de plus en plus sûr de ton choix.","Tu penses à la fois où tu as refusé ce poste à Paris. Tu ne regrettes rien.","Tu repenses à ton changement de quartier. Le temps te conforte dans ton choix.","Tu repenses à ta rupture avec ton ancien associé. Tu te dis que tu as bien fait."],"8":["Tu parles d'une injustice qui ne choque personne autour de toi.","Un voisin abandonne son chien dans la cour et personne ne dit rien.","Tu montres des images de guerre à des amis qui changent de chaîne.","Un collègue est humilié en réunion et toute l'équipe reste silencieuse.","Une famille du bâtiment n'a plus de quoi manger et personne ne bouge."],"9":["On te propose encore un projet pour le week-end ; tu refuses.","Un ami te propose de partager un appartement avec trois personnes. Tu refuses.","On te propose des horaires de nuit mieux payés. Tu déclines.","Un ami insiste pour t'emmener en voyage avec un groupe bruyant. Tu préfères rester chez toi.","Ton voisin veut organiser une fête chez lui le samedi soir. Tu lui demandes de la déplacer."],"10":["Quelqu'un te donne des conseils théoriques sur un métier que tu pratiques.","Un jeune diplômé t'explique comment tenir un commerce, sans jamais y avoir mis les pieds.","Un ami te donne des conseils de cuisine tirés de vidéos.","Quelqu'un qui n'a jamais enseigné t'explique comment gérer une classe.","Un ami apprend à conduire avec des tutoriels et te donne des leçons."],"11":["Un adversaire politique a pris une décision risquée ; tu la respectes.","Un collègue que tu n'aimes pas a défendu seul son dossier devant la direction.","Ton concurrent direct a reconnu publiquement son erreur.","Un voisin qui s'oppose à toi a tenu tête à tout l'immeuble.","Un responsable a démissionné plutôt que de mentir."],"12":["Tu dois dire à un ami que son projet ne tient pas debout.","Tu dois dire à ton frère que son attitude blesse sa femme.","Tu dois dire à un collègue que son travail n'est pas au niveau.","Tu dois annoncer à ta famille la vérité sur l'héritage.","Tu dois dire à un ami que son commerce est mal situé."],"13":["Ton association veut organiser un événement, mais sans budget ni bénévoles.","Un ami veut ouvrir une boutique, mais n'a pas un euro d'avance.","La direction veut réduire les horaires sans embaucher personne.","L'école veut monter une pièce de théâtre sans salle ni matériel.","Ta famille veut partir au bled, mais personne n'a mis d'argent de côté."],"14":["La discussion s'éternise au téléphone et tu veux la continuer de vive voix.","Une réunion sur un sujet trop vaste arrive à sa fin, sans avoir rien réglé.","La conversation dévie au marché et tu dois partir.","Un échange de messages devient compliqué à l'écrit.","Vous parlez à la sortie de l'école et le portail ferme."],"15":["Un collègue explique un long plan ; tu as besoin d'une précision.","Un ami t'explique un itinéraire au téléphone et tu veux noter la rue exacte.","Le professeur donne les consignes et tu n'as pas entendu le numéro de la salle.","Un vendeur t'explique un forfait et tu veux connaître le prix.","Un ami raconte une histoire avec trop de personnages et tu veux savoir qui est qui."],"16":["Un ami arrive chez toi pile au moment où tu prenais ton téléphone pour l'appeler.","Ton voisin sonne à ta porte au moment où tu allais lui demander la clé.","Un collègue passe dans le couloir au moment où tu allais lui faire signer un papier.","Le plombier arrive au moment où tu allais le rappeler.","Ta sœur appelle au moment où tu prenais ton téléphone pour l'appeler."],"17":["Tu retrouves un ami qui t'avait parlé d'un projet ; tu veux savoir où il en est.","Tu retrouves un collègue qui suivait une formation. Tu veux savoir où il en est.","Un ami rénove sa maison depuis un an. Tu demandes des nouvelles.","Ton cousin prépare son permis depuis des mois. Tu veux savoir où il en est.","Un ami cherche du travail depuis l'été. Tu demandes où il en est."],"18":["On te coupe pendant que tu expliques quelque chose d'important.","Ton fils te coupe pour te contredire avant que tu aies fini d'expliquer.","Un ami termine tes phrases à ta place, et il se trompe.","Au téléphone, ton interlocuteur parle en même temps que toi.","En réunion, un collègue t'interrompt au milieu d'un point important."],"19":["Tu reformules ce que vient de dire ton ami pour vérifier que tu as bien compris.","Un collègue t'explique ses vacances : tu répètes pour vérifier qu'il part sans personne.","Un ami raconte qu'il va monter sa société sans associé. Tu reformules.","Ton fils annonce qu'il part en voyage sans ses amis. Tu vérifies.","Une amie explique qu'elle va au concert sans son mari. Tu reformules."],"20":["Un ami te raconte une situation que tu as vécue toi aussi.","Un collègue décrit un client très difficile. Tu as vécu la même chose.","Un ami parle d'un quartier que tu connais par cœur.","Une mère te parle des nuits sans sommeil avec un bébé.","Un ami décrit un chef qui change d'avis tous les jours."],"21":["On te montre la photo d'une personne que tu crois connaître.","On te cite un nom au téléphone et il te paraît familier.","Tu entends une chanson que tu connais sans retrouver le chanteur.","Tu passes dans une rue qui te rappelle quelque chose sans savoir quoi.","Un homme te salue au marché et tu n'arrives pas à le situer."],"22":["En pleine conversation, tu hésites sur le mot exact.","Tu veux expliquer un sentiment en réunion et le mot exact ne vient pas.","Au téléphone, tu veux décrire un collègue sans être méchant, et tu cherches comment le dire.","Tu expliques une fuite au vendeur de bricolage et tu ne connais pas le nom de la pièce.","Tu parles de ton fils à son professeur et tu cherches le mot pour ne pas exagérer."],"23":["Un collègue vient de faire une petite erreur et s'excuse.","Ton fils renverse un verre à table et se sent bête.","Une amie a oublié un rendez-vous important et s'en excuse.","Un joueur de ton équipe rate un penalty et baisse la tête.","Un ami a mal garé sa voiture et se sent nul."],"24":["La conversation s'est éparpillée ; tu reviens au point de départ.","Vous parlez depuis dix minutes d'autre chose et tu veux revenir sur la date de la réunion.","Ton frère croit que tu as refusé de l'aider ; tu veux revenir à sa phrase du début.","Au téléphone, la discussion part sur le temps et tu reviens sur le devis.","Un client s'énerve pour une autre raison ; tu reviens sur sa première remarque."],"25":["Tu attends une réponse pour un logement et un ami veut savoir.","Tu attends les résultats d'un entretien et ta sœur veut savoir.","Tu attends la réponse du médecin et ta femme s'inquiète.","Tu attends la réponse de l'école pour ton fils.","Tu attends le devis du garagiste et un ami veut savoir quand la voiture sera prête."],"26":["Tu es au téléphone avec quelqu'un de très occupé et tu veux raccrocher poliment.","Tu discutes avec un collègue devant sa porte, il a un train à prendre.","Ta voisine te raconte sa journée et il est déjà tard.","Tu appelles un commerçant qui est en train de fermer boutique.","Un ami t'héberge et il va se coucher."],"27":["Tu retrouves un ancien collègue que tu n'avais pas vu depuis deux ans.","Tu retrouves ton ancien voisin à la sortie du marché.","Ton cousin que tu n'as pas vu depuis le mariage arrive à la maison.","Tu revois ton ancien professeur à la bibliothèque.","Tu croises un ami d'enfance au bled."],"28":["Tu répètes pour la troisième fois à ton fils de ranger sa chambre.","Tu dis pour la quatrième fois à ton collègue d'envoyer ses factures.","Tu répètes à ta fille de ne pas laisser la porte ouverte.","Tu redis à l'équipe de noter les heures d'arrivée.","Tu répètes à ton frère de rendre les outils qu'il emprunte."],"29":["Un ami rate rarement, mais là il a réussi son permis du premier coup.","Ton fils passe son bac sans réviser et l'obtient du premier coup.","Un collègue réussit son concours du premier essai alors qu'il travaillait de nuit.","Ta sœur vend sa voiture au premier acheteur, au prix demandé.","Un ami répare son ordinateur du premier coup, lui qui n'y connaît rien."],"30":["Tu retrouves quelqu'un qui a vécu trois mois à l'étranger.","Ta femme rentre après deux semaines chez sa mère.","Ton fils revient du camp de vacances après un mois.","Ton ami revient après six mois de travail au Canada.","Ta sœur rentre après un an en Arabie."],"31":["Tu racontes le jour où tu as revu la maison de ton enfance.","Tu repenses à la dernière conversation avec ton père avant sa mort.","Tu penses au jour où ton fils est entré à l'école.","Tu repenses au moment où tu as quitté ton pays.","Tu penses au discours que tu dois prononcer au mariage de ta sœur."],"32":["Ton frère sort enfin de l'hôpital et tout s'est bien passé.","Ton fils passe son examen et rentre content.","L'opération de ta mère se termine sans complication.","La voiture passe le contrôle technique sans problème.","Ton ami arrive sain et sauf après un long trajet de nuit."],"33":["Tu découvres que quelqu'un t'a menti sur un sujet important.","Tu découvres que ton fils t'a caché ses notes.","Un collègue dit qu'il a envoyé le dossier et c'était faux.","Un ami te raconte une histoire à laquelle tu ne crois pas.","Un vendeur t'assure que la pièce est neuve et elle est usée."],"34":["Ton ami a appris une mauvaise nouvelle que tu aurais pu lui dire plus tôt.","Ton ami a acheté une voiture que tu savais défectueuse.","Ta sœur a signé un contrat que tu savais piégé.","Ton collègue a accepté un poste que tu savais mal payé.","Ton frère s'est engagé dans une formation que tu savais fermée."],"35":["Quelqu'un t'a posé une question piège devant tout le monde.","Un client t'insulte au comptoir et tu restes sans voix.","Ton patron te fait une remarque devant l'équipe et tu ne réagis pas.","Un ami te demande de lui prêter une grosse somme et tu ne sais pas quoi dire.","Un inconnu te reproche quelque chose dans la rue."],"36":["Tu racontes une période très dure où tu as failli abandonner ta formation.","Tu racontes la période où ta boutique perdait de l'argent.","Tu racontes tes premiers mois de recherche d'emploi.","Tu racontes ton déménagement seul, avec les cartons et le travail en même temps.","Tu racontes l'année où tu préparais ton permis après deux échecs."],"37":["Un ami t'a aidé sans rien demander pendant ton déménagement.","Ta sœur garde tes enfants une semaine sans rien demander.","Un collègue te couvre quand tu es absent pour ta mère malade.","Un ami t'envoie de l'argent sans que tu demandes.","Ton voisin arrose tes plantes pendant tes vacances."],"38":["Tu détestais la course à pied, et maintenant tu en fais trois fois par semaine.","Tu détestais les réunions de parents, maintenant tu y vas avec plaisir.","Tu ne voulais pas du chat de ta fille, et maintenant tu le câlines.","Tu trouvais le thé fade, aujourd'hui tu en bois trois tasses par jour.","Tu refusais de chanter en public, et maintenant tu chantes au mariage."],"39":["Tes amis ont organisé une collecte pour t'aider à payer ton loyer.","Ta voisine t'a prêté sa voiture pendant un mois.","Ton frère t'a hébergé trois mois après ton divorce.","Un collègue t'a formé bénévolement pendant ses congés.","Ton ami t'a aidé à monter ton dossier pour la banque."],"40":["Tu parles de ta première rencontre avec ta femme.","Tu parles du premier jour dans ton ancien travail.","Tu évoques le mariage de ton frère.","Tu racontes l'achat de ta première voiture.","Tu parles de ton premier appartement."],"41":["Tu racontes ton enfance dans un petit appartement.","Tu racontes tes années d'études, à cinq dans un studio.","Tu racontes l'arrivée en France, à cinq dans un deux-pièces.","Tu évoques le logement de tes parents quand tu étais petit.","Tu racontes tes premiers mois à Paris, avec les enfants dans la même chambre."],"42":["Tu racontes une rencontre inattendue dans le train.","Tu racontes que tu es tombé sur ton ancien professeur dans le train.","Tu racontes que ton voisin était dans le même wagon que toi.","Tu racontes que tu as retrouvé ton cousin dans le train de nuit.","Tu racontes que tu as croisé ton ancien patron dans le TGV."],"43":["Tu racontes la nuit où le téléphone a sonné juste après ton endormissement.","Tu racontes la nuit où le téléphone a sonné cinq minutes après que tu t'es couché.","Tu racontes que le téléphone a sonné dès que tu as fermé les yeux.","Tu racontes la nuit où ton frère a appelé juste après ton coucher.","Tu racontes l'appel du travail venu te réveiller au tout début de la nuit."],"44":["Tu racontes une promenade où la pluie a commencé d'un coup.","Tu racontes le match de foot interrompu par un orage soudain.","Tu racontes le pique-nique terminé sous un déluge.","Tu racontes le trajet à moto sous une pluie soudaine.","Tu racontes la sortie d'école où l'averse est tombée d'un coup."],"45":["Tu racontes une erreur de réservation qui s'est finalement bien terminée.","Tu racontes une erreur de train qui vous a fait visiter une autre ville.","Tu racontes un malentendu au restaurant où vous avez reçu le mauvais plat.","Tu racontes la fois où vous vous êtes trompés de maison pour la fête.","Tu racontes une panne de voiture au milieu des vacances."],"46":["Tu décris une maison d'hôtes où tu t'es senti bien dès l'arrivée.","Tu décris le petit café où le patron connaît tout le monde.","Tu décris la bibliothèque de ton quartier.","Tu décris le salon de ton ami, avec ses tapis et son thé.","Tu décris le club de sport de ton quartier."],"47":["Tu racontes une réunion de famille après un héritage difficile.","Tu racontes une réunion où le patron venait d'annoncer des licenciements.","Tu racontes un dîner entre deux amis fâchés.","Tu racontes la salle d'attente avant les résultats du bac.","Tu racontes la réunion de copropriété après une fuite d'eau."],"48":["Tu racontes une randonnée dans le brouillard.","Tu racontes un trajet de nuit sur une route sans éclairage.","Tu racontes une plongée où l'eau devient trouble.","Tu racontes une réunion où le dossier devient de plus en plus incompréhensible.","Tu racontes une visite de grotte où la lampe faiblit."],"49":["Tu arrives en retard à une fête et tout est déjà terminé.","Tu arrives au marché à midi et les étals sont déjà fermés.","Tu arrives au stade et le match vient de se terminer.","Tu arrives chez le médecin et il est déjà parti.","Tu arrives à la banque et le guichet a fermé."],"50":["Tu décris une amie qui semblait penser à autre chose pendant la conversation.","Tu décris ta collègue en réunion, les yeux dans le vide.","Tu décris ta fille à table, le regard perdu.","Tu décris une cliente au comptoir qui ne répond pas aux questions.","Tu décris ta voisine qui regarde son téléphone sans entendre ce qu'on dit."],"51":["Tu racontes ce que tes erreurs t'ont appris dans ton métier.","Tu racontes tes erreurs de gestion dans ta première boutique.","Tu racontes tes fautes en apprenant le français.","Tu racontes tes erreurs en montant ton premier site.","Tu racontes tes erreurs de conduite au début."],"52":["On te demande si tu regrettes ton choix de carrière.","On te demande si tu regrettes d'avoir quitté ton pays.","On te demande si tu regrettes d'avoir ouvert ta boutique.","On te demande si tu regrettes tes années passées à étudier.","On te demande si tu regrettes d'avoir acheté cette maison."],"53":["On te demande de réparer un site en dix minutes et tu sais que c'est plus compliqué.","On te demande de traduire un texte en cinq minutes.","On te demande de remplacer un pneu sur le bord de la route.","On te demande d'expliquer la grammaire arabe en une page.","On te demande de régler un litige entre deux voisins en un après-midi."],"54":["Tu rends un devoir à un élève : le travail est bon, sauf une faute de calcul.","Tu évalues la rénovation de ta cuisine : tout est bien, sauf une porte mal posée.","Tu relis un rapport : le contenu est bon, sauf une date fausse.","Tu examines une voiture d'occasion : elle est saine, sauf un pneu usé.","Tu regardes une vidéo que ton équipe a montée : tout va bien, sauf le son trop bas."],"55":["Un collègue a raison sur le fond mais t'a parlé sèchement.","Un client critique ton magasin avec des mots durs, mais son reproche est juste.","Ta fille te fait une remarque juste sur un ton insolent.","Un journaliste attaque ta mairie avec un article agressif mais documenté.","Un ami te reproche ton retard en criant, et il a raison."],"56":["Une rumeur accuse un collègue avant toute enquête.","Un élève est accusé d'avoir volé un téléphone avant toute enquête.","Ton voisin est accusé d'avoir cassé la porte, sans témoin.","Un joueur est accusé de triche sur une vidéo floue.","Ta famille accuse ton cousin d'avoir pris l'argent du tonton."],"57":["Un projet a eu des problèmes, mais tu refuses de parler d'échec total.","Le match s'est mal passé mais l'équipe a montré du jeu.","Le mariage a eu des ratés mais les invités étaient contents.","La formation n'a pas attiré assez de monde, mais les participants ont appris.","La rénovation a coûté plus cher, mais le résultat tient debout."],"58":["Deux amis regardent la même situation et n'en tirent pas la même conclusion.","Ton frère voit la fermeture de l'usine comme une catastrophe, toi comme une chance.","Une amie trouve son déménagement triste, tu le trouves excitant.","Un collègue voit le verre à moitié vide, tu le vois à moitié plein.","Deux voisins jugent la même fête : l'un la trouve bruyante, l'autre joyeuse."],"59":["Ton équipe est menée 1 à 0 à la mi-temps, mais rien n'est terminé.","Ton fils est en retard dans ses révisions, mais l'examen est dans deux mois.","La boutique perd des clients, mais la saison commence.","Tu es dernier au classement à trois journées de la fin.","L'entreprise a perdu un gros contrat, mais d'autres appels d'offres arrivent."],"60":["Tu rappelles une date de rendez-vous à un collègue, sans être certain.","Tu rappelles à ta sœur l'heure du rendez-vous chez le médecin.","Tu confirmes à un client la date de la livraison.","Tu rappelles à ton ami l'heure du match.","Tu vérifies avec ta femme la date de la réunion de l'école."],"61":["Tu expliques que tu aimes Paris mais que le bruit t'épuise.","Tu expliques à un ami pourquoi tu ne veux pas habiter au centre-ville.","Un ami te propose un appartement sur un boulevard passant ; tu hésites.","Tu racontes ton séjour à Casablanca : tu as adoré, mais les klaxons t'ont épuisé.","Tu expliques pourquoi tu rentres chez toi le week-end après une semaine en ville."],"62":["Un fait divers ne prouve pas que tous les jeunes sont violents.","Un collègue a mal travaillé ; tu refuses de dire que toute l'équipe est mauvaise.","Une cliente s'est plainte une fois ; tu ne veux pas condamner tous les clients.","Un élève a triché ; tu refuses de dire que la classe est malhonnête.","Un chauffeur a conduit vite une fois ; tu ne veux pas généraliser à tous les chauffeurs."],"63":["Tu dois dire à un ami que son message est confus.","Tu relis le rapport d'un collègue et tu ne comprends pas la deuxième partie.","Tu écoutes l'explication d'un ami sur son projet et tu te perds.","Tu lis l'affiche d'une association et tu ne comprends pas l'horaire.","Tu dois dire à ton frère que sa lettre de motivation est confuse."],"64":["Un ami défend une idée : une partie te convainc, pas le reste.","Un collègue critique la nouvelle organisation et une partie de ses arguments tient.","Ta femme te reproche ton manque de présence et une partie est juste.","Un client se plaint du service et une partie du reproche est fondée.","Un ami dit que ta boutique est mal située ; en partie, il a raison."],"65":["Tu vérifies un contrat : tout semble correct, mais tu veux tout relire.","Tu visites un appartement : tout est propre, mais tu veux vérifier l'humidité.","Tu examines une voiture d'occasion : elle brille, mais tu veux voir le moteur.","Tu regardes les comptes de l'association : tout semble bon, mais tu veux les justificatifs.","Tu évalues un candidat : le CV est parfait, mais tu veux vérifier ses références."],"66":["Tu regrettes de ne pas avoir vérifié une information avant de signer.","Tu as acheté une voiture sans faire d'essai et elle tombe en panne.","Tu as accepté un travail sans lire les horaires.","Tu as réservé un hôtel sans lire les avis.","Tu as confié un chantier à un ami sans demander de devis."],"67":["Le ciel est dégagé mais tu conseilles quand même un parapluie.","Le ciel est gris mais sec ; tu conseilles quand même le parapluie à ta sœur.","Vous partez en randonnée et les nuages arrivent ; tu prends ton parapluie.","Tu glisses un parapluie dans le sac de ton fils avant l'école.","Tu dis à ton ami de prendre un parapluie pour le mariage en plein air."],"68":["Tu préviens un ami que tu risques d'arriver après l'heure.","Tu préviens ta sœur que tu risques d'arriver après le début du repas.","Tu dis à ton collègue que tu peux arriver après la réunion.","Tu préviens le client que tu risques de passer plus tard que prévu.","Tu dis à ta femme que tu pourrais rentrer après le dîner."],"69":["Un ami subit une injustice au travail et hésite à en parler.","Un ami a un problème de santé et repousse la visite chez le médecin.","Ta sœur a des soucis d'argent et n'ose pas en parler à son mari.","Un ami subit des remarques racistes au travail et hésite à le signaler.","Ton fils est harcelé à l'école et n'ose pas le dire au directeur."],"70":["L'équipe bloque sur un problème depuis une heure ; tu proposes une autre approche.","Vous cherchez la panne depuis deux heures sans résultat ; tu proposes de partir du fusible.","Tu rédiges un devis qui ne rentre pas dans le budget ; tu proposes de commencer par le budget.","La réunion tourne en rond sur l'organisation ; tu proposes de commencer par la fin.","Vous cherchez un appartement introuvable ; tu proposes de partir des quartiers que vous aimez."],"71":["Tu prépares un pique-nique pour samedi et tu regardes le ciel.","Tu prépares le mariage de ta sœur en plein air.","Tu as prévu d'emmener les enfants à la plage.","Ton fils joue un match important samedi.","Tu dois repeindre la façade de la maison ce week-end."],"72":["Tu confirmes à un ami que tu seras là à midi, sauf imprévu.","Tu confirmes à ta sœur que tu viens déjeuner dimanche.","Tu dis à ton collègue que tu seras à la réunion de neuf heures.","Tu promets à ton fils d'être au match à quinze heures.","Tu confirmes au client que tu passes dans l'après-midi."],"73":["Un ami change de sujet chaque fois que tu parles de son travail.","Ton collègue évite ton regard quand tu parles du dossier.","Ta fille rentre tard et ne dit pas où elle était.","Le vendeur hésite quand tu demandes l'origine de la marchandise.","Ton frère a fermé son téléphone quand tu es entré."],"74":["Un ami affirme que la solution est ailleurs ; tu veux tester son idée.","Un collègue pense que la panne vient du serveur ; tu veux savoir ce que ça change.","Ta femme pense que le voisin est responsable du bruit ; tu veux tester son idée.","Un ami dit que la ville va fermer la rue ; tu demandes ce que ça change pour la boutique.","Ton fils pense que le professeur s'est trompé ; tu demandes ce que ça change pour la note."],"75":["Un ami n'a pas appelé alors qu'il devait le faire ; tu cherches une explication.","Ton frère devait passer prendre les clés et il n'est pas venu.","Le plombier devait venir hier et personne n'est venu.","Ta sœur devait envoyer le dossier et rien n'est arrivé.","Un ami devait te rejoindre au café et il n'est pas venu."],"76":["Un ami hésite à se lancer dans un concours, persuadé d'échouer.","Un ami veut renoncer à un entretien parce qu'il se croit trop faible.","Ta sœur refuse de passer le permis, persuadée de rater.","Un ami hésite à demander un prêt, sûr d'être refusé.","Ton fils ne veut pas s'inscrire au club, persuadé de ne pas être pris."],"77":["Un ami traverse une période difficile et tu veux le rassurer.","Ton frère attend les résultats de son procès.","Ta sœur passe un examen médical la semaine prochaine.","Un ami vient de perdre son travail.","Ton cousin se marie dans un contexte familial tendu."],"78":["Ton équipe a trois jours pour livrer un travail qui en demande dix.","Tu dois monter une vidéo en une soirée.","L'équipe doit préparer la réunion en deux heures.","Tu dois réviser tout le programme en trois jours.","Le maçon doit finir le mur avant vendredi."],"79":["Ton explication est trop abstraite ; tu décides de donner un cas précis.","Tu expliques les intérêts à ton fils, il ne comprend pas ; tu prends l'exemple de son argent de poche.","Tu formes un nouvel employé sur les remboursements ; tu prends un ticket réel.","Tu expliques la TVA à un ami ; tu prends sa facture d'électricité.","Tu expliques le calcul littéral à un élève ; tu prends un prix du marché."],"80":["Tu critiques un projet : il coûte cher et n'apporte rien.","Tu critiques l'idée d'acheter un deuxième camion : cher et inutile.","Tu refuses un logiciel de gestion : abonnement cher et fonctions dont personne ne se sert.","Tu rejettes le projet de nouvelle machine : investissement lourd et aucun gain.","Tu déconseilles une formation à ton collègue : elle coûte cher et n'apporte rien pour son poste."],"81":["Tu défends le train contre la voiture : plus rapide et moins cher.","Tu défends le paiement par carte contre le chèque : plus rapide et sans frais.","Tu recommandes le vélo pour aller au travail : plus rapide dans les bouchons et moins cher que la voiture.","Tu conseilles le pressing du quartier : plus rapide et moins cher que l'autre.","Tu défends le logiciel en ligne : plus rapide à installer et moins cher que le programme sur l'ordinateur."],"82":["Deux collègues se disputent pour savoir qui a fait l'erreur.","Deux frères se disputent pour un héritage et la famille se bloque.","L'équipe cherche le responsable d'une erreur de commande.","Deux voisins se rejettent la faute pour la fuite d'eau.","Un couple se dispute sur qui a oublié les billets."],"83":["Tu expliques pourquoi les élèves respectent un professeur exigeant.","Tu expliques pourquoi les clients reviennent vers ce garagiste.","Tu expliques pourquoi l'équipe suit ce chef sévère.","Tu expliques pourquoi les parents demandent cette institutrice.","Tu expliques pourquoi le quartier écoute ce commerçant."],"84":["Une dispute s'envenime et tu proposes de revenir aux faits.","Deux collègues s'accusent et la réunion dérape.","Ta famille s'énerve sur l'héritage et tu proposes de regarder les papiers.","Un client crie au comptoir et tu proposes de vérifier le ticket.","Ton frère et ta sœur se disputent sur le mariage ; tu proposes de lister ce qui est déjà décidé."],"85":["Tu montres un tableau de résultats qui prouve ton point sans commentaire.","Tu montres les ventes du mois pour prouver que la campagne a marché.","Tu montres la courbe des retards pour justifier une nouvelle organisation.","Tu montres les notes des élèves pour défendre ta méthode.","Tu montres le relevé de consommation d'électricité pour prouver la fuite."],"86":["Tu conclus une réunion en insistant sur l'urgence d'agir.","On vient de dire que la saison commence dans trois semaines ; tu insistes pour commander.","On vient d'apprendre que le concurrent ouvre en janvier ; tu veux avancer.","Le médecin a dit que ça peut s'aggraver ; tu veux prendre rendez-vous aujourd'hui.","Le toit fuit depuis une semaine ; tu veux faire venir le couvreur tout de suite."],"87":["Un ami veut tout apprendre en une nuit ; tu lui conseilles autre chose.","Un ami veut faire dix heures de sport le dimanche et rien la semaine.","Un élève veut réviser tout le programme en une nuit avant l'examen.","Un ami veut arrêter de fumer d'un coup sans rien changer d'autre.","Ta sœur veut apprendre l'anglais en une semaine avant son voyage."],"88":["Un ami veut signer un contrat de dix ans le jour même.","Un ami veut acheter une voiture neuve le jour même.","Ta sœur veut quitter son travail sans autre offre.","Un ami veut signer un bail de cinq ans pour sa boutique.","Ton fils veut s'engager dans l'armée après une discussion d'une heure."],"89":["Un médecin soigne la douleur sans chercher la cause ; tu critiques cette méthode.","L'école punit les élèves en retard sans regarder les bus supprimés.","La ville repeint le mur humide au lieu de réparer la fuite.","Tu changes la batterie de la voiture sans vérifier l'alternateur.","La boutique baisse les prix sans changer son emplacement."],"90":["Tu conclus une discussion sur le temps de travail et la famille.","Tu conclus une discussion sur le salaire et le temps libre.","Tu tranches un débat sur le sport et le repos.","Tu termines une discussion sur les écrans et les devoirs des enfants.","Tu résumes un débat sur le prix et la qualité."],"91":["Tu appuies ton avis sur les résultats chiffrés de l'an dernier.","Tu appuies ta proposition sur les ventes de l'an dernier.","Tu défends ton programme d'entraînement avec les résultats de l'an dernier.","Tu justifies le budget avec les chiffres de l'an dernier.","Tu montres que la méthode marche grâce aux résultats de l'an dernier."],"92":["Un vendeur te promet une livraison en 24 heures ; tu n'y crois pas.","Un candidat promet de tout changer en trois mois.","Un ami jure qu'il arrêtera de fumer demain.","Le garagiste assure que la réparation tiendra dix ans.","Un commercial affirme que son produit se vend tout seul."],"93":["En réunion, un collègue défend une solution que tu ne partages pas.","Ta sœur veut garder la maison de famille ; tu comprends, mais tu penses autrement.","Un ami préfère l'école privée pour son fils ; tu comprends son choix, sans être d'accord.","Un collègue veut tout automatiser ; tu comprends, mais tu n'es pas convaincu.","Ton frère veut vendre la voiture ; tu comprends, mais tu ne ferais pas pareil."],"94":["Un débat dure depuis une heure et tu vois que vous n'arriverez à rien.","Vous discutez depuis une heure de la meilleure école pour les enfants.","Vous débattez depuis vingt minutes du prix à mettre dans l'annonce.","Vous parlez politique à table et personne ne change d'avis.","Tu discutes avec ton frère du mariage à la mosquée ou dans une salle."],"95":["Tu contredis un responsable plus âgé en réunion, avec respect.","Tu contredis le directeur devant l'équipe, avec respect.","Tu dis à un ancien collègue très respecté qu'il se trompe sur le dossier.","Tu réponds à un inspecteur qui propose une méthode que tu juges mauvaise.","Tu contestes le choix d'un professeur plus âgé, calmement."],"96":["Tu réalises que ton interlocuteur a compris le contraire de ce que tu voulais dire.","Un client croit que tu as refusé de le rembourser.","Ton patron pense que tu as refusé la mission.","Un fournisseur croit que tu annules la commande.","Ta belle-famille croit que tu ne veux pas venir au mariage."],"97":["Un ami conclut une affaire en cinq minutes sans vérifier les détails.","Ton collègue veut embaucher un candidat après un seul entretien.","Ta sœur veut réserver le mariage avant d'avoir le budget.","Un ami veut acheter une maison après une seule visite.","L'équipe veut publier le site sans relire."],"98":["Dans une dispute, l'autre personne dit que c'est toi qui as mal agi.","Un collègue responsable du retard dit que c'est toi qui as mal organisé.","Ton frère a cassé la porte et dit que c'est toi qui l'as poussée.","Le client n'a pas payé et dit que c'est toi qui as mal facturé.","Un ami a oublié le rendez-vous et dit que c'est toi qui as mal noté l'heure."],"99":["Un ami t'explique une histoire de vol qui ne tient pas debout.","Un ami raconte qu'il a perdu son portefeuille juste avant de payer.","Un élève explique qu'il a perdu son cahier trois fois dans le mois.","Un collègue dit que l'ordinateur s'est éteint juste avant l'envoi.","Un ami raconte une soirée dont les détails changent à chaque fois."],"100":["Un collègue présente un dossier et deux dates ne correspondent pas.","Tu vérifies un devis où la livraison est prévue avant la commande.","Tu relis un contrat où la date de signature est après la fin du bail.","Tu regardes les billets de train et l'hôtel réservé un jour avant.","Tu vérifies la facture : la date de la prestation est antérieure au devis."],"101":["Deux amis commencent à s'énerver en parlant politique.","Vous parlez du choix de l'école et les voix montent ; tu proposes de rester calmes.","Ton frère et ta sœur ne sont pas d'accord sur l'héritage et commencent à crier.","Un collègue s'énerve sur la nouvelle organisation ; tu proposes de discuter posément.","Vous parlez religion à table et le ton se tend."],"102":["Un ami mélange le prix du loyer et les charges dans son budget.","Un ami compare le prix du pain et le salaire minimum.","Ton frère confond ton travail et ta vie privée.","Un collègue compare les ventes et la qualité du service.","Un ami mélange ta décision d'arrêter les vidéos et ta fatigue."],"103":["La discussion monte d'un ton et tu veux l'arrêter avant la dispute.","Vous parlez politique au dîner et les voix montent.","Ta femme te reproche une dépense et tu sens la dispute arriver.","La réunion sur les salaires devient tendue.","Ton frère veut reparler de l'héritage à minuit."],"104":["Deux voisins s'opposent sur un mur mitoyen et tu cherches un compromis.","Deux collègues veulent des horaires différents pour la même équipe.","Ton frère et toi n'êtes pas d'accord sur le prix de vente de la maison.","L'école et les parents ne sont pas d'accord sur les devoirs.","Le propriétaire et le locataire négocient le montant des réparations."],"105":["Un ami tourne autour d'un problème sans oser le dire clairement.","Ta fille t'explique qu'elle a un problème sans dire lequel.","Un collègue te parle de son dossier pendant vingt minutes sans dire qu'il veut ton aide.","Ton frère parle de son travail et tu sens qu'il a perdu son poste.","Un client se plaint du service sans dire ce qui ne va pas."],"106":["Un ami veut acheter la voiture avant d'avoir le permis.","Un ami veut réserver la salle avant de fixer la date du mariage.","Ton fils veut acheter le matériel avant de s'inscrire au cours.","Un collègue veut publier le site avant de le tester.","Ta sœur veut chercher un appartement avant de savoir si elle a le poste."],"107":["Un ami te propose de l'aider sur un dossier, mais tu es débordé.","Un ami te demande de l'aider à déménager le week-end où tu bosses.","Un collègue te propose une réunion sur un sujet secondaire.","Ta famille veut organiser une fête pendant tes examens.","Un ami te demande de relire son CV alors que tu prépares ton propre entretien."],"108":["Ton collègue répond mal à tout depuis ce matin.","Ton fils répond mal depuis le petit-déjeuner.","Ta femme ne parle à personne depuis qu'elle s'est levée.","Le patron critique tout depuis ce matin.","Ton frère soupire à chaque question qu'on lui pose aujourd'hui."],"109":["Tu présentes une collègue qui est à la fois prof et traductrice.","Tu présentes une amie qui est infirmière et photographe de mariage.","Tu parles d'une collègue qui gère la caisse et fait les commandes.","Tu décris ta sœur qui est comptable et donne des cours de maths.","Tu présentes un voisin qui est mécanicien et plombier."],"110":["Un ami s'excuse longuement pour une petite erreur sans importance.","Ton fils a renversé du thé sur la nappe.","Un collègue a oublié de te rendre un stylo.","Un ami a dix minutes de retard à un dîner.","Ta sœur a mal écrit ton prénom sur un carton."],"111":["Tu reçois la facture du garagiste et elle est très salée.","Tu reçois la facture du plombier après une fuite.","Tu paies la réparation de ton téléphone.","Tu vois le prix de la location de la salle pour le mariage.","Tu reçois la facture d'électricité de l'hiver."],"112":["Tu donnes à ton frère l'occasion de s'expliquer, mais il se tait.","Tu demandes à ton collègue s'il veut parler du retard, il change de sujet.","Tu proposes à ton fils de t'expliquer sa note, il ne dit rien.","Tu demandes à ta sœur si elle a besoin d'argent, elle répond non.","Tu offres à ton ami de l'aider sur son dossier, il refuse et se plaint ensuite."],"113":["Ton ami a arrêté ses cours de guitare après trois jours.","Ton frère a arrêté son régime au bout de trois jours.","Un ami a abandonné son projet de site après trois jours.","Ta sœur a arrêté la course après trois jours.","Un collègue a laissé tomber la formation après trois jours."],"114":["Tu racontes comment tu as repris contact avec ton frère après une brouille.","Tu racontes comment tu as reconstruit ton couple après une séparation.","Tu racontes comment l'équipe s'est remise après un conflit.","Tu racontes comment tu as repris contact avec ton père après des années.","Tu racontes comment ta famille a retrouvé son équilibre après un deuil."],"115":["Tu parles d'un homme qui connaît des gens importants mais ne s'en sert pas.","Tu parles du directeur qui connaît le maire mais ne demande jamais de passe-droit.","Tu décris un ancien collègue qui a des contacts à la préfecture et fait la queue comme tout le monde.","Tu parles d'un commerçant qui connaît tous les fournisseurs sans casser les prix.","Tu décris ton oncle qui a des amis haut placés et ne s'en sert jamais."],"116":["Une vieille dispute familiale revient sur la table et tu veux passer à autre chose.","Un collègue veut reparler d'une erreur d'il y a cinq ans.","Ta sœur revient sur une dispute du mariage de ton frère.","Un ami veut reparler d'une histoire de lycée.","La famille revient sur un désaccord d'héritage réglé depuis longtemps."],"117":["Un non-dit pourrit l'ambiance de l'équipe depuis des mois.","Personne n'ose dire à ton frère qu'il boit trop.","L'équipe n'ose pas dire au patron que le projet ne marchera pas.","Ta famille évite de parler de la maison depuis des mois.","Un collègue ne dit rien sur le salaire inégal depuis un an."],"118":["Tu présentes un bilan et constates que les résultats se sont améliorés.","Tu présentes le bilan de la boutique : les ventes remontent.","Tu regardes les chiffres de l'école : les résultats montent.","Tu constates que les retards de livraison ont diminué.","Tu fais le point sur la santé de ton père : il va mieux."],"119":["Après un long exposé, tu maintiens qu'une question reste ouverte.","Après la présentation du budget, tu maintiens qu'il faut poser la question du personnel.","Après les explications du médecin, tu veux quand même poser la question du sport.","Après le discours du directeur, tu estimes que la question des salaires reste à poser.","Après la réunion, tu rappelles que la question du terrain doit être posée."],"120":["Tu donnes un conseil à un ami plus âgé et tu veux éviter de le vexer.","Tu donnes un conseil à ton ancien patron qui monte sa société.","Tu expliques à ta belle-mère comment organiser le repas.","Tu suggères une méthode à un collègue plus expérimenté.","Tu donnes un avis à ton père sur sa voiture."],"121":["Tu écris un courrier officiel pour demander une réponse à ta demande.","Tu écris à la mairie pour un dossier bloqué depuis deux mois.","Tu écris à un propriétaire pour une réparation demandée trois fois.","Tu écris à l'école pour obtenir un justificatif d'absence.","Tu écris à une administration pour contester une amende."],"122":["Tu racontes une histoire incroyable mais vraie.","Tu racontes que tu as retrouvé ton portefeuille perdu au marché.","Tu racontes que tu as gagné un voyage dans un tirage.","Tu racontes que ton voisin a réussi à faire pousser des dattiers sous ce climat.","Tu racontes que deux inconnus t'ont rendu service sans rien demander."],"123":["Tu racontes un livre qui a changé ta façon de voir ta famille.","Tu parles d'un livre sur l'alimentation qui a changé tes habitudes.","Tu parles d'un livre sur l'argent qui t'a fait comprendre tes dépenses.","Tu parles d'un livre sur l'école qui t'a fait voir autrement ton fils.","Tu parles d'un livre sur l'histoire de ton pays qui t'a éclairé."],"124":["Tu décris un ancien professeur dont l'avis compte beaucoup.","Tu décris l'imam du quartier dont l'avis calme les disputes.","Tu parles du chef d'équipe que la direction écoute.","Tu décris ton grand-père dont toute la famille suit les conseils.","Tu parles d'un commerçant que les autres écoutent au marché."],"125":["Tu rappelles à ton équipe qu'un jugement peut toujours se tromper.","Tu rappelles à ton fils qu'on peut se tromper sur un ami.","Tu dis à ta sœur qu'un recruteur peut se tromper sur un candidat.","Tu rappelles au comité que le choix du fournisseur peut être une erreur.","Tu dis à ton ami qu'on peut juger quelqu'un trop vite."],"126":["Vous ne pouvez pas tout comprendre d'un texte ancien, mais vous pouvez l'écouter.","Vous ne comprenez pas la décision du maire, mais vous pouvez écouter les habitants.","Tu ne comprends pas la colère de ton fils, mais tu peux l'écouter.","Vous ne comprenez pas la langue du vieux voisin, mais vous pouvez l'écouter.","Tu ne comprends pas la religion de ton voisin, mais tu peux l'écouter."],"127":["Tu racontes que tu as failli abandonner ton projet à deux jours de la fin.","Tu racontes ton concours d'entrée où tu as failli ne pas te présenter.","Tu racontes le dossier administratif que tu as failli abandonner.","Tu racontes ta formation interrompue puis reprise.","Tu racontes la compétition où tu as failli déclarer forfait."],"128":["Un ami reçoit un message de son patron et ne comprend pas le vrai sens.","Un ami reçoit une réponse de la banque qu'il ne comprend pas.","Ta sœur reçoit un mail de son propriétaire qu'elle prend au premier degré.","Un ami te montre une offre d'emploi qui cache des conditions dures.","Ton fils reçoit un message de son professeur qu'il faut décoder."],"129":["Tu racontes le parcours d'un ami qui a tenu bon malgré les difficultés.","Tu racontes le parcours de ta sœur qui a fini ses études en travaillant.","Tu parles d'un collègue qui a monté sa boutique malgré les refus de la banque.","Tu racontes l'histoire d'un élève qui a eu son bac malgré les difficultés familiales.","Tu décris un ami qui a continué son sport après une blessure."],"130":["Tu remercies les personnes qui t'ont soutenu pendant une année difficile.","Tu prends la parole à la fin du repas pour remercier ceux qui t'ont soutenu.","Tu écris un mot de remerciement au personnel de l'hôpital.","Tu remercies publiquement les bénévoles de l'association.","Tu termines ton discours en remerciant ta famille."]};
  const KEY = 'ent130-pass-v2';
  const $ = id => document.getElementById(id);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  /* ---------- état du passage ---------- */
  let state = { queue: [], sitPos: {}, pass: 0, dirty: false, done: false, round: null };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (raw && typeof raw === 'object') {
      if (Array.isArray(raw.queue)) state.queue = raw.queue.filter(it => it && typeof it.n === 'number').map(it => ({ n: it.n, r: it.r ? 1 : 0 }));
      if (raw.sitPos && typeof raw.sitPos === 'object') state.sitPos = raw.sitPos;
      if (typeof raw.pass === 'number') state.pass = raw.pass;
      if (raw.done) state.done = true;
      if (raw.round && typeof raw.round === 'object') state.round = raw.round;
      else if (state.queue.length) state.queue = [];
    }
  } catch (e) {}
  const saveState = () => { try { localStorage.setItem(KEY, JSON.stringify({ queue: state.queue, sitPos: state.sitPos, pass: state.pass, done: state.done, round: state.round })); } catch (e) {} };

  if (state.done) { const c0 = document.getElementById('card'); if (c0) c0.classList.add('hidden'); }

  const sitsOf = n => (SIT[n] && SIT[n].length ? SIT[n] : [(byN[n] && byN[n].sit) || '']);
  const sitFor = n => {
    const list = sitsOf(n);
    let k = state.sitPos[n];
    if (typeof k !== 'number') k = Math.floor(Math.random() * list.length);
    state.sitPos[n] = (k + 1) % list.length;
    return list[k % list.length];
  };

  try { window.__ent130 = state; } catch (e) {}
  let curR = 0; /* 0 = première apparition dans le passage, 1 = retour après une erreur */
  let curAnswered = false; /* la carte affichée a-t-elle déjà été notée dans ce tour ? */

  const startPass = inRange => {
    state.pass++;
    state.queue = shuffle(DATA.filter(p => inRange.has(p.n)).map(p => p.n)).map(n => ({ n: n, r: 0 }));
    state.done = false;
    state.round = { total: state.queue.length, res: {} };
    saveState();
  };

  window.pick = function () {
    const P = pool();
    if (!P.length) { const p = DATA[0]; p.sit = sitFor(p.n); curR = 0; saveState(); return p; }
    if (state.done) { renderDone(); return cur || P[0]; }
    const inRange = new Set(P.map(p => p.n));
    if (state.dirty) { state.queue = []; state.dirty = false; }
    state.queue = state.queue.filter(it => inRange.has(it.n));
    if (!state.round) startPass(inRange);
    if (!state.queue.length) { finishRound(); return cur || P[0]; }
    const it = state.queue.shift();
    curR = it.r;
    curAnswered = false;
    const p = byN[it.n];
    p.sit = sitFor(p.n);
    saveState();
    return p;
  };

  /* une phrase ratée revient une seule fois, plus tard dans le même passage */
  const scheduleReturn = n => {
    if (curR === 1) return;
    const inRange = new Set(pool().map(p => p.n));
    if (!inRange.has(n)) return;
    if (state.queue.some(it => it.n === n)) return;
    const pos = Math.min(state.queue.length, 3 + Math.floor(Math.random() * 3));
    state.queue.splice(pos, 0, { n: n, r: 1 });
    saveState();
  };

  /* ---------- fin de tour ---------- */
  /* une phrase n'est comptée qu'une fois par tour (première fois, puis retour) */
  const countRound = perfect => {
    curAnswered = true;
    const R = state.round;
    if (!R || state.done || !cur) return;
    R.res = R.res || {}; R.resR = R.resR || {};
    const n = cur.n;
    if (curR === 0) { if (!R.res[n]) R.res[n] = perfect ? 'ok1' : 'ko1'; }
    else if (R.res[n] === 'ko1' && !R.resR[n]) { R.resR[n] = perfect ? 'okR' : 'koR'; }
    saveState();
  };

  const roundCounts = () => {
    const R = state.round || { total: 0, res: {} };
    const c = { total: R.total || 0, ok1: 0, ko1: 0, okR: 0, koR: 0 };
    Object.keys(R.res || {}).forEach(k => { const v = R.res[k]; if (v in c) c[v]++; });
    Object.keys(R.resR || {}).forEach(k => { const v = R.resR[k]; if (v in c) c[v]++; });
    return c;
  };

  const keepCurrentCard = () => {
    if (state.done || !state.round || !cur || curAnswered) return;
    if (state.round.res && state.round.res[cur.n]) return;
    state.queue.push({ n: cur.n, r: curR });
    curAnswered = true;
    saveState();
  };

  const doneEl = () => document.getElementById('doneScreen');

  const renderDone = () => {
    const el = doneEl();
    if (!el) return;
    const R = roundCounts();
    const total = R.total;
    const missed = R.ko1;
    let score, detail;
    if (!total) {
      score = 'Aucune phrase dans cette plage';
      detail = '';
    } else {
      const pct = Math.round(100 * R.ok1 / total);
      score = R.ok1 + ' / ' + total + ' du premier coup (' + pct + ' %)';
      if (missed === 1) {
        detail = '<p class="done-line">1 phrase à revoir : elle est revenue une fois' + (R.koR ? ' et elle est encore à revoir.' : ', réussie au retour.') + '</p>';
      } else if (missed > 1) {
        detail = '<p class="done-line">' + missed + ' phrases à revoir : elles sont revenues une fois chacune, ' + R.okR + ' réussie' + (R.okR > 1 ? 's' : '') + ' au retour' + (R.koR ? ' et ' + R.koR + ' encore à revoir' : '') + '.</p>';
      } else {
        detail = '<p class="done-line">Aucune faute : toutes les phrases sont passées du premier coup.</p>';
      }
    }
    el.innerHTML = '<h2>Tour terminé ✅</h2>'
      + '<p class="done-score">' + score + '</p>'
      + detail
      + '<p class="done-line">Plage ' + S.de + '–' + S.seuil + ' · tour n° ' + state.pass + '</p>'
      + '<button type="button" id="btnRestart">🔄 Recommencer un tour</button>'
      + '<p class="tiny">Rien ne recommence tout seul. Appuie sur le bouton : le nouveau tour reprend la même plage, dans un autre ordre et avec d’autres situations.</p>';
    el.classList.remove('hidden');
    document.getElementById('btnRestart').onclick = () => startRound();
    const c = document.getElementById('card'); if (c) c.classList.add('hidden');
    const f = document.getElementById('flashCard'); if (f) f.classList.add('hidden');
    const d = document.getElementById('discuss'); if (d) d.classList.add('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const finishRound = () => {
    if (state.done) { renderDone(); return; }
    state.done = true;
    state.queue = [];
    saveState();
    renderDone();
  };

  const startRound = (scroll = true) => {
    const inRange = new Set(pool().map(p => p.n));
    state.done = false;
    state.dirty = false;
    startPass(inRange);
    const el = doneEl(); if (el) el.classList.add('hidden');
    if (flashOn) {
      document.getElementById('card').classList.add('hidden');
      document.getElementById('flashCard').classList.remove('hidden');
      drawFlash();
    } else {
      document.getElementById('flashCard').classList.add('hidden');
      document.getElementById('card').classList.remove('hidden');
      cur = pick(); lastN = cur.n; render(scroll);
    }
  };

  /* ---------- branchement sur l'entraînement ---------- */
  const baseRecord = window.record;
  if (typeof baseRecord === 'function') {
    window.record = function (perfect, score) {
      baseRecord(perfect, score);
      countRound(perfect);
      if (!perfect && cur) scheduleReturn(cur.n);
    };
  }

  /* ---------- interface flashcards ---------- */
  const style = document.createElement('style');
  style.textContent = `
.mode-switch{display:flex;gap:10px;margin:12px 0 14px}
.mode-switch button{flex:1;width:50%;min-height:58px;margin:0;font-size:18px;border:2px solid #123a6b;background:#fff;color:#123a6b}
.mode-switch button[aria-pressed="true"]{background:#123a6b;color:#fff}
.fc-flip{display:block;width:100%;min-height:300px;margin:0 0 12px;padding:20px;background:#fff;color:#16181d;border:3px solid #d8dbe2;text-align:left;box-shadow:0 2px 8px rgba(20,20,40,.08)}
.fc-front,.fc-back{display:block}
.fc-side-label{display:block;font-size:15px;font-weight:800;letter-spacing:.7px;text-transform:uppercase;color:#8a6d3b;margin-bottom:12px}
.fc-situation{display:block;font-size:25px;line-height:1.4;font-weight:700;margin:10px 0 26px;overflow-wrap:anywhere}
.fc-tap{display:block;text-align:center;font-size:17px;color:#5d6470;font-weight:600}
.fc-phrase{display:block;font-size:25px;line-height:1.4;font-weight:800;overflow-wrap:anywhere;margin:0 0 12px}
.fc-image{display:block;width:100%;max-height:45vh;object-fit:contain;border-radius:14px;background:#f4f1ea}
.fc-image-note{display:block;font-size:15px;font-weight:500;color:#5d6470;margin-top:8px}
.fc-rate{display:flex;gap:10px}
.fc-rate button{flex:1;min-width:0;min-height:66px;margin:0;padding:12px 8px;font-size:18px;line-height:1.25;overflow-wrap:anywhere}
#fcKnow{background:#23733b}
#fcReview{background:#a84327}
.fc-status{min-height:28px;margin:8px 0 0;color:#4a505b;font-size:16px;text-align:center}
@media(max-width:380px){.fc-rate{gap:8px}.fc-rate button{font-size:17px;padding:10px 6px}.fc-situation,.fc-phrase{font-size:23px}}
.done-score{font-size:31px;font-weight:800;line-height:1.25;margin:4px 0 12px;color:#123a6b}
.done-line{font-size:19px;margin:0 0 12px}
#doneScreen h2{font-size:27px;margin:0 0 8px}
#btnRestart{min-height:66px;font-size:21px}
`;
  document.head.appendChild(style);
  document.querySelector('.sub').insertAdjacentHTML('afterend', `
<div class="mode-switch" role="group" aria-label="Choisir le mode d’entraînement">
  <button type="button" id="modeTrain" aria-pressed="true">Entraînement</button>
  <button type="button" id="modeFlash" aria-pressed="false">Flashcards</button>
</div>`);
  $('card').insertAdjacentHTML('afterend', `
<section class="card hidden" id="flashCard" aria-label="Mode flashcards">
  <div class="badge"><span id="fcNumBadge">Phrase 1</span><span id="fcPoolBadge">1–20</span></div>
  <button type="button" class="fc-flip" id="fcFlip" aria-expanded="false" aria-label="Retourner la carte pour voir la phrase">
    <span class="fc-front" id="fcFront"><span class="fc-side-label">Situation</span><span class="fc-situation" id="fcSitText">…</span><span class="fc-tap">Appuie sur la carte pour voir la phrase</span></span>
    <span class="fc-back hidden" id="fcBack"><span class="fc-side-label">Phrase exacte et image-ancre</span><span class="fc-phrase" id="fcPhrase"></span><img class="fc-image" id="fcImg" alt=""><span class="fc-image-note">Regarde l’image pour ancrer la phrase.</span></span>
  </button>
  <div class="fc-rate hidden" id="fcRate" role="group" aria-label="Auto-notation"><button type="button" id="fcKnow">Je savais</button><button type="button" id="fcReview">À revoir</button></div>
  <p class="fc-status" id="fcStatus" role="status" aria-live="polite"></p>
</section>
<section class="card hidden" id="doneScreen" aria-live="polite"></section>`);

  let flashOn = false;

  const passStatus = () => {
    const left = state.queue.length;
    return 'Passage ' + state.pass + ' · ' + left + ' carte' + (left > 1 ? 's' : '') + ' restante' + (left > 1 ? 's' : '') + ' dans ta plage';
  };

  const drawFlash = () => {
    if (state.done) { renderDone(); return; }
    const p = pick();
    cur = p;
    $('fcNumBadge').textContent = 'Phrase ' + p.n;
    $('fcPoolBadge').textContent = S.de + '–' + S.seuil;
    $('fcSitText').textContent = p.sit;
    $('fcPhrase').textContent = p.t;
    const img = $('fcImg'); img.src = p.img; img.alt = 'Image-ancre de la phrase ' + p.n;
    $('fcFlip').setAttribute('aria-expanded', 'false');
    $('fcFlip').setAttribute('aria-label', 'Retourner la carte pour voir la phrase');
    $('fcFront').classList.remove('hidden');
    $('fcBack').classList.add('hidden');
    $('fcRate').classList.add('hidden');
    $('fcStatus').textContent = passStatus();
  };

  const flip = () => {
    const back = $('fcBack').classList.contains('hidden');
    $('fcFront').classList.toggle('hidden', back);
    $('fcBack').classList.toggle('hidden', !back);
    $('fcRate').classList.toggle('hidden', !back);
    $('fcFlip').setAttribute('aria-expanded', String(back));
    $('fcFlip').setAttribute('aria-label', back ? 'Phrase et image-ancre' : 'Retourner la carte pour voir la phrase');
  };

  const rate = knew => {
    const p = cur, st = S.stats[p.n] || { ok: 0, ko: 0 };
    S.tries++;
    if (knew) { st.ok++; S.exact++; S.streak++; S.best = Math.max(S.best || 0, S.streak); st.last = 'ok'; }
    else { st.ko++; S.streak = 0; st.last = 'ko'; }
    st.score = knew ? 100 : 0;
    S.stats[p.n] = st;
    save(); updateStats();
    countRound(knew);
    if (!knew) scheduleReturn(p.n);
    if (state.done) renderDone(); else drawFlash();
  };

  const baseSetRange = window.setRange;
  if (typeof baseSetRange === 'function') {
    const normBound = (v, d) => Math.max(1, Math.min(130, Math.round(Number(v) || d)));
    window.setRange = function (low, high, changed) {
      const wasDone = state.done;
      let lo = normBound(low, 1), hi = normBound(high, 20);
      if (lo > hi) { if (changed === 'low') hi = lo; else lo = hi; }
      if (!wasDone && lo === S.de && hi === S.seuil) { baseSetRange(low, high, changed); return; }
      state.dirty = true;
      state.done = false;
      state.round = null;
      cur = null;
      baseSetRange(low, high, changed);
      const el = doneEl(); if (el) el.classList.add('hidden');
      startRound(false);
    };
  }

  $('modeTrain').onclick = () => {
    flashOn = false; $('modeTrain').setAttribute('aria-pressed', 'true'); $('modeFlash').setAttribute('aria-pressed', 'false');
    if (state.done) { renderDone(); return; }
    $('card').classList.remove('hidden'); $('flashCard').classList.add('hidden'); $('discuss').classList.add('hidden'); render(false); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  $('modeFlash').onclick = () => {
    flashOn = true; $('modeTrain').setAttribute('aria-pressed', 'false'); $('modeFlash').setAttribute('aria-pressed', 'true');
    if (state.done) { renderDone(); return; }
    keepCurrentCard();
    $('card').classList.add('hidden'); $('flashCard').classList.remove('hidden'); $('discuss').classList.add('hidden'); drawFlash(); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  $('fcFlip').onclick = flip;
  $('fcKnow').onclick = () => rate(true);
  $('fcReview').onclick = () => rate(false);

  /* ---------- départ : on reprend le tour en cours, ou l'écran Terminé ---------- */
  if (state.done) {
    renderDone();
  } else {
    cur = pick(); lastN = cur.n;
    render(false);
  }
})();
