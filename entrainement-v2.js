/* Entraînement 130 phrases — v2 : plusieurs situations par phrase, un tour complet puis un écran « Terminé » */
(() => {
  'use strict';
  const SIT = {"1":["Ton cousin hésite à s'inscrire au cours de boxe du quartier ; il a le formulaire sous les yeux. Il te demande : « Tu crois que je devrais m'y mettre ? »"],"2":["Vous sortez du restaurant que tout le monde recommande, l'addition est salée. Ta femme demande : « Alors, c'était bon ? » Tu as trouvé les plats fades."],"3":["En réunion, un collègue présente son plan pour réorganiser le service. Il se tourne vers toi : « Qu'est-ce que tu en penses ? » Le principe te plaît, le calendrier te paraît intenable."],"4":["Un commerçant te réclame un supplément qu'il n'avait pas annoncé. Il dit : « C'est la règle. » La somme est de deux euros, mais il aurait dû te prévenir."],"5":["Un ami veut arrêter ses cours d'arabe : après trois mois, il ne retient rien. Il te dit : « Ça ne sert à rien. » Tu lui rappelles qu'il a mis deux ans à apprendre à nager."],"6":["Vous partagez un héritage en famille. Ton frère demande : « Comment on coupe ? » Tu ne veux pas que l'un de vous se sente lésé."],"7":["Un an après ton déménagement, tu repasses devant l'ancien appartement. Ta femme demande : « Tu ne regrettes pas ? » Tu penses au calme du nouveau quartier."],"8":["Tu parles d'une injustice et personne autour de toi ne réagit. Ta sœur hausse les épaules : « C'est la vie. »"],"9":["Un ami te propose un projet pour tout le week-end. Il insiste : « Tu viens samedi et dimanche ? » Tu refuses, tu veux rester chez toi sans bruit."],"10":["Un ami te donne des conseils sur un métier que tu pratiques depuis dix ans. Il n'y a jamais touché. Il dit : « Fais comme ça. »"],"11":["Un adversaire politique a pris une décision risquée. Ton ami dit : « Il est fou. » Tu ne partages pas ses idées, mais tu le respectes pour ce qu'il a fait."],"12":["Tu dois dire à un ami que son projet ne tient pas debout. Sa femme te prévient : « Il va mal le prendre. » Tu décides de lui parler quand même."],"13":["Ton association veut organiser un événement, mais sans budget ni bénévoles. La présidente demande : « Tu es d'accord ? »"],"14":["La discussion s'éternise au téléphone. Ton ami dit : « On n'en sortira pas comme ça. » Vous habitez à deux rues l'un de l'autre."],"15":["Un collègue t'explique un long plan. Tu as besoin d'une précision avant qu'il continue."],"16":["Un ami arrive chez toi pile au moment où tu prends ton téléphone pour l'appeler. Il dit : « Je te dérange ? »"],"17":["Tu retrouves un ami qui t'avait parlé d'un projet. Depuis, il ne t'a rien raconté."],"18":["On te coupe pendant que tu expliques quelque chose d'important. Ton frère enchaîne : « Oui mais... »"],"19":["Ton ami raconte ses vacances : il a réservé une chambre pour une personne et parle d'un séjour « pour souffler ». Tu veux vérifier."],"20":["Un ami te raconte une situation que tu as vécue toi aussi. Il s'énerve en la racontant."],"21":["On te montre la photo d'une personne que tu crois connaître. Ton cousin demande : « Tu le reconnais ? »"],"22":["En pleine conversation, tu hésites sur le mot exact. Tu t'arrêtes au milieu d'une phrase et ton ami attend."],"23":["Un collègue vient de faire une petite erreur et s'excuse. Il dit : « Je suis désolé, je suis nul. »"],"24":["La conversation s'est éparpillée. Tu reviens au point de départ : ton frère croit que tu as refusé de l'aider."],"25":["Ta femme te demande : « Alors, l'école a répondu pour notre fils ? » Tu n'as encore aucune nouvelle."],"26":["Tu es au téléphone avec quelqu'un de très occupé. Il te dit : « Je suis en réunion, là. »"],"27":["Tu retrouves un ancien collègue que tu n'avais pas vu depuis deux ans. Il te dit : « Ça fait une éternité ! »"],"28":["Pour la troisième fois, tu dis à ton fils de ranger sa chambre. Il ne bouge pas."],"29":["Ton cousin, très distrait, passait l'examen du permis pour la première fois, et personne dans la famille ne pariait un euro sur lui. Ta femme t'appelle : « Ton cousin l'a eu ! »"],"30":["Ta femme rentre après deux semaines chez sa mère. Elle pose sa valise : « Me voilà. »"],"31":["Tu racontes le jour où tu as revu la maison de ton enfance. Ta femme écoute et demande : « Ça te fait quoi ? »"],"32":["Ton frère sort enfin de l'hôpital après son opération. Il t'appelle : « Je suis dehors, je vais bien. »"],"33":["Tu découvres que ton frère t'a menti sur un sujet important. Il dit : « Je ne voulais pas t'inquiéter. »"],"34":["Ton ami a appris une mauvaise nouvelle que tu connaissais depuis une semaine. Il te dit : « Tu le savais ? »"],"35":["Quelqu'un t'a posé une question piège devant tout le monde. Le soir, tu racontes la scène à ta femme."],"36":["Tu racontes à ta femme tes premiers mois de formation, quand tu rentrais épuisé. Elle demande : « Tu as pensé à arrêter ? »"],"37":["Un ami t'a aidé sans rien demander pendant ton déménagement. Il dit : « C'est normal. »"],"38":["Tu détestais la course à pied, et maintenant tu en fais trois fois par semaine. Ta femme s'en étonne : « Toi, courir ? »"],"39":["Tes amis ont organisé une collecte pour t'aider à payer ton loyer. C'est ton voisin qui a eu l'idée, et c'est lui qui te remet l'enveloppe."],"40":["Tu parles de ta première rencontre avec ta femme. Ton ami demande : « C'était quand, déjà ? »"],"41":["Tu racontes ton enfance : deux pièces pour toute la famille. Ton fils demande : « Vous étiez combien ? »"],"42":["Tu rentres de Lyon. Ta femme demande : « Bon voyage ? » Tu as retrouvé ton ancien professeur dans le wagon, sans rien prévoir."],"43":["Ta femme demande : « Tu as bien dormi ? » On t'a appelé cinq minutes après que tu t'es couché."],"44":["Tu racontes à ta femme la promenade de dimanche : une averse vous a surpris en plein parc et vous êtes rentrés trempés."],"45":["Tu racontes l'erreur de réservation de l'été : une nuit dans un autre hôtel, puis une chambre meilleure que la nôtre. Ta femme rit en t'écoutant."],"46":["Tu décris à ta femme une maison d'hôtes où tu as dormi. Le patron t'a servi le thé en arrivant. Elle demande : « C'était bien ? »"],"47":["Tu racontes à ta femme la réunion de famille après l'héritage. Personne ne parlait et ton oncle regardait par la fenêtre."],"48":["Tu racontes à ta femme la randonnée dans le brouillard : au départ on voyait encore le sentier, puis la brume est devenue si épaisse qu'on ne distinguait plus rien à dix mètres."],"49":["Tu arrives en retard à une fête. Ton ami te dit : « Tu arrives trop tard, tout le monde est parti. »"],"50":["Pendant la conversation, une amie regardait le mur et ne répondait pas aux questions. Le soir, tu racontes ça à ta femme."],"51":["Tu racontes à un jeune collègue ce que tes erreurs t'ont appris dans ton métier."],"52":["Ton cousin te demande si, avec le recul, tu choisirais le même métier."],"53":["On te demande de réparer un site en dix minutes. Ton collègue dit : « C'est juste un bouton à changer, non ? »"],"54":["Tu rends un devoir à un élève. Le travail est bon, sauf une faute de calcul. Il demande : « C'est bien ? »"],"55":["Un collègue a raison mais t'a parlé sèchement. Ta femme demande : « Alors, il avait tort ? »"],"56":["Une rumeur accuse un collègue avant toute enquête. Ton chef dit : « Il faut le mettre à l'écart. »"],"57":["Un projet a eu des problèmes. Ton associé dit : « On a tout raté. » Tu n'es pas aussi sévère que lui."],"58":["Deux amis regardent la même scène et n'en tirent pas la même conclusion. L'un se tourne vers toi : « Tu es d'accord avec moi, non ? »"],"59":["Ton équipe est menée 1 à 0 à la mi-temps. Ton ami dit : « C'est perdu. »"],"60":["Tu rappelles une date de rendez-vous à un collègue, sans être certain. Il demande : « C'est bien demain ? »"],"61":["Tu rentres d'une semaine à Paris. Ta femme te demande : « Alors, tu t'y ferais ? » Tu as aimé la ville, mais tu n'as pas fermé l'œil à cause du bruit."],"62":["Un fait divers passe aux informations. Ton ami dit : « Tous les jeunes sont comme ça. »"],"63":["Tu dois dire à un ami que son message est confus. Il demande : « Tu as compris ? »"],"64":["Un ami défend une idée : une partie te convainc, pas le reste. Il demande : « Tu es d'accord ? »"],"65":["Tu vérifies un contrat : tout semble correct, mais tu veux tout relire. Ton associé dit : « On signe ? »"],"66":["Tu as signé un contrat sans vérifier une information, et ça te coûte cher. Ta femme te dit : « Tu aurais pu te renseigner. »"],"67":["Le ciel est dégagé mais tu conseilles quand même un parapluie à ta femme. Elle dit : « Il ne pleut pas. »"],"68":["Tu préviens un ami que tu risques d'arriver après l'heure. Il demande : « Tu seras là à 19 h ? »"],"69":["Un ami subit une injustice au travail et hésite à en parler. Il te demande : « Je fais quoi ? »"],"70":["L'équipe bloque sur un problème depuis une heure. Ton collègue soupire : « On tourne en rond. »"],"71":["Tu prépares un pique-nique pour samedi et tu regardes le ciel. Ta femme demande : « Et s'il pleut ? »"],"72":["Un ami te demande : « Tu viens déjeuner samedi ? » Tu confirmes pour midi, sauf si le rendez-vous du matin se prolonge."],"73":["Un ami change de sujet chaque fois que tu parles de son travail. Ta femme te dit : « Tu as remarqué ? »"],"74":["Un ami affirme que la solution est ailleurs, sans rien proposer de plus. Il te demande : « Tu ne me crois pas ? »"],"75":["Un ami devait t'appeler et il ne l'a pas fait. Ta femme demande : « Il t'a rappelé ? »"],"76":["Un ami hésite à se lancer dans un concours, persuadé d'échouer. Il dit : « À quoi bon ? »"],"77":["Un ami traverse une période difficile. Il te dit : « Je ne sais pas comment je vais m'en sortir. »"],"78":["Ton équipe a trois jours pour livrer un travail qui en demande dix. Ton collègue dit : « On va y arriver ? »"],"79":["Ton explication est trop abstraite. Ton fils dit : « Je n'ai rien compris. »"],"80":["Tu critiques un projet. Ton associé demande : « Tu es contre ? » Le matériel coûte 40 000 € et personne n'en a besoin."],"81":["Tu défends le train contre la voiture. Ton collègue dit : « La voiture, c'est plus simple. » Le trajet est plus court en train et le billet coûte moins que l'essence."],"82":["En réunion, deux collègues se renvoient la faute depuis dix minutes. Ton chef se tourne vers toi : « Ton avis ? »"],"83":["Tu expliques pourquoi les élèves respectent un professeur exigeant. Ta femme demande : « Pourquoi ils l'aiment ? »"],"84":["Une dispute s'envenime. Ta femme te dit : « Tu ne m'écoutes pas ! »"],"85":["Tu montres un tableau de résultats qui prouve ton point. Ton associé dit : « Explique-moi. »"],"86":["On vient de dire que la saison commence dans trois semaines. Ton associé dit : « On a le temps. »"],"87":["Un ami veut tout apprendre en une nuit. Il dit : « Je vais réviser douze heures d'affilée. »"],"88":["Un ami veut signer un contrat de dix ans le jour même. Il te demande : « Je signe ? »"],"89":["Un médecin soigne la douleur sans chercher ce qui la provoque. Tu en parles à ta femme."],"90":["Tu conclus une discussion sur le temps de travail et la famille. Ta femme attend ta réponse."],"91":["Tu appuies ton avis sur les résultats chiffrés de l'an dernier. Ton associé dit : « Tu exagères. »"],"92":["Un vendeur te promet une livraison en 24 heures. Tu n'y crois pas."],"93":["En réunion, un collègue défend une solution que tu ne partages pas. Il te demande : « Tu es avec moi ? »"],"94":["Un débat dure depuis une heure : vous êtes d'accord sur presque tout, sauf sur le budget. Ton collègue dit : « On continue ? »"],"95":["En réunion, un responsable plus âgé vient d'annoncer sa décision devant tout le monde. Il se tourne vers toi : « Vous avez une remarque ? »"],"96":["Tu réalises que ton interlocuteur a compris le contraire de ce que tu voulais dire. Il dit : « Donc vous refusez. »"],"97":["Un ami conclut une affaire en cinq minutes sans vérifier les détails. Il dit : « C'est réglé. »"],"98":["Dans une dispute, l'autre personne dit que c'est toi qui as mal agi. Elle dit : « C'est ta faute. »"],"99":["Un ami t'explique une histoire de vol avec des détails impossibles. Il attend ta réaction."],"100":["Un collègue présente un dossier daté du 3 mars, alors que la réunion qu'il décrit a eu lieu le 28 février. Il demande : « C'est bon ? »"],"101":["Tu débats de politique avec un ami et le ton monte. Il te lance : « Tu ne comprends rien. »"],"102":["Un ami met le loyer et les charges dans le même calcul de budget. Il te demande : « C'est bon ? »"],"103":["La discussion monte d'un ton. Ta femme dit : « Tu ne m'écoutes jamais. »"],"104":["Deux voisins s'opposent sur un mur mitoyen. Ils te demandent de les aider."],"105":["Un ami n'ose pas te dire ce qu'il a sur le cœur : il parle de la pluie, du travail, de tout, sauf du vrai sujet."],"106":["Un ami veut acheter la voiture avant d'avoir le permis. Il dit : « Je l'achète samedi. »"],"107":["Un ami te propose de l'aider sur un dossier, mais tu es débordé. Il insiste : « Tu as cinq minutes ? »"],"108":["Ton collègue répond mal à tout depuis ce matin. Ta voisine de bureau demande : « Qu'est-ce qu'il a ? »"],"109":["Tu présentes une collègue qui est à la fois prof et traductrice. Ton ami demande : « Elle fait quoi exactement ? »"],"110":["Un ami s'excuse longuement pour une petite erreur sans importance. Il dit : « Je vais tout arranger, je suis vraiment désolé. »"],"111":["Tu reçois la facture du garagiste : 1 800 €. Ta femme demande : « C'était combien ? »"],"112":["Tu donnes à ton frère l'occasion de s'expliquer, mais il se tait. Ta femme demande : « Il a dit quoi ? »"],"113":["Ton ami a arrêté ses cours de guitare après trois jours. Il dit : « Ce n'est pas pour moi. »"],"114":["Tu racontes à ta femme comment tu as repris contact avec ton frère après une brouille. Elle demande : « Ça a été dur ? »"],"115":["Tu parles d'un homme qui connaît des gens importants mais ne s'en sert pas. Ton ami dit : « Alors il pourrait nous aider ? »"],"116":["Une vieille dispute familiale revient sur la table. Ton frère dit : « Et l'héritage, on en parle ? »"],"117":["Un non-dit pourrit l'ambiance de l'équipe depuis des mois. Ton collègue dit : « On n'en parle jamais. »"],"118":["Tu présentes un bilan : les chiffres du trimestre sont repassés dans le vert. Ton associé demande : « Alors, ça va mieux ? »"],"119":["Après un long exposé, tu maintiens qu'une question reste ouverte. Ton collègue dit : « C'est réglé, non ? »"],"120":["Tu donnes un conseil à un ancien patron, plus âgé que toi, que tu vouvoies. Il te coupe : « Vous m'expliquez mon métier ? »"],"121":["Tu écris un courrier officiel au service des impôts pour demander une réponse à ta demande. Deux mois passent sans rien."],"122":["Tu racontes une histoire incroyable mais vraie. Ton ami dit : « Tu exagères. »"],"123":["Tu racontes à ta femme un livre qui a changé ta façon de voir ta famille. Elle demande : « À ce point ? »"],"124":["Tu décris un ancien professeur dont l'avis compte beaucoup. Ton ami demande : « Il est si important ? »"],"125":["Tu rappelles à ton équipe que même les plus expérimentés peuvent se tromper sur quelqu'un. Ton collègue dit : « Moi, je ne me trompe jamais. »"],"126":["Vous ne pouvez pas tout comprendre d'un texte ancien. Ta femme dit : « On laisse tomber ? »"],"127":["Tu racontes à ta femme ce projet que tu as fini à deux jours de la date limite. La veille, tu avais décidé d'arrêter."],"128":["Un ami reçoit un message de son patron et ne comprend pas le vrai sens. Il te le lit."],"129":["Tu racontes le parcours d'un ami qui a tenu bon malgré les difficultés. Ta femme demande : « Il n'a jamais arrêté ? »"],"130":["Tu remercies devant la famille les personnes qui t'ont soutenu pendant une année difficile."]};
  const KEY = 'ent130-pass-v2';
  const $ = id => document.getElementById(id);
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };

  /* ---------- texte d'aide (la page garde l'ancien texte en dur) ---------- */
  const HOW = [
    "Tu choisis une plage, par exemple de 1 à 20 ou de 30 à 60.",
    "Une situation s'affiche. Tu ressors la phrase exacte, à voix haute ou en l'écrivant.",
    "La page corrige mot pour mot. Si tu bloques : indice, puis l'image, puis la phrase.",
    "Une phrase ratée revient une seule fois, un peu plus loin dans le même tour, puis elle ne revient plus.",
    "À la fin de ta plage, le tour s'arrête et ton score s'affiche. Rien ne repart tout seul : les compteurs (réussies, série, à revoir) repartent à zéro au tour suivant.",
    "« Comprendre » ouvre la discussion : sens simple, autres exemples, arabe, questions."
  ];
  const howEl = document.querySelector('.how');
  if (howEl) howEl.innerHTML = HOW.map(t => '<li>' + t + '</li>').join('');

  /* ---------- état du passage ---------- */
  let state = { queue: [], sitPos: {}, pass: 0, dirty: false, done: false, round: null, counters: null };
  let hadRoundCounters = false;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    if (raw && typeof raw === 'object') {
      if (Array.isArray(raw.queue)) state.queue = raw.queue.filter(it => it && typeof it.n === 'number').map(it => ({ n: it.n, r: it.r ? 1 : 0 }));
      if (raw.sitPos && typeof raw.sitPos === 'object') state.sitPos = raw.sitPos;
      if (typeof raw.pass === 'number') state.pass = raw.pass;
      if (raw.done) state.done = true;
      if (raw.round && typeof raw.round === 'object') state.round = raw.round;
      else if (state.queue.length) state.queue = [];
      if (raw.counters && typeof raw.counters === 'object') { state.counters = raw.counters; hadRoundCounters = true; }
    }
  } catch (e) {}
  const savedCounters = state.counters;
  state.counters = {
    successes: Math.max(0, Math.floor(Number(savedCounters && savedCounters.successes) || 0)),
    streak: Math.max(0, Math.floor(Number(savedCounters && savedCounters.streak) || 0)),
    review: Array.isArray(savedCounters && savedCounters.review)
      ? Array.from(new Set(savedCounters.review.filter(n => Number.isInteger(n) && n >= 1 && n <= 130))) : []
  };
  /* Les anciennes valeurs cumulées restent dans leurs archives, mais ne doivent plus réapparaître dans les compteurs du tour. */
  S.exact = hadRoundCounters ? state.counters.successes : 0;
  S.streak = hadRoundCounters ? state.counters.streak : 0;
  save();
  const saveState = () => { try { localStorage.setItem(KEY, JSON.stringify({ queue: state.queue, sitPos: state.sitPos, pass: state.pass, dirty: state.dirty, done: state.done, round: state.round, counters: state.counters })); } catch (e) {} };

  const baseUpdateStats = window.updateStats;
  if (typeof baseUpdateStats === 'function') {
    window.updateStats = function () {
      baseUpdateStats();
      $('statScore').textContent = state.counters.successes;
      $('statStreak').textContent = state.counters.streak;
      $('statTodo').textContent = state.counters.review.length;
    };
  }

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
    state.counters = { successes: 0, streak: 0, review: [] };
    S.exact = 0; S.streak = 0;
    save();
    saveState();
    if (typeof window.updateStats === 'function') window.updateStats();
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
    if (perfect) { state.counters.successes++; state.counters.streak++; }
    else { state.counters.streak = 0; }
    if (curR === 0 && !perfect && !state.counters.review.includes(n)) state.counters.review.push(n);
    if (curR === 1 && perfect) state.counters.review = state.counters.review.filter(id => id !== n);
    S.exact = state.counters.successes; S.streak = state.counters.streak;
    save();
    saveState();
    if (typeof window.updateStats === 'function') window.updateStats();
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
      + '<p class="done-line">Plage ' + S.de + '–' + S.seuil + '</p>'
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
#fcRestart{display:block;width:100%;min-height:62px;margin:16px 0 0;padding:12px;font-size:19px;font-weight:700;line-height:1.25;background:#123a6b;color:#fff;border:0;border-radius:12px}
#fcRestart:active{background:#0d2b50}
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
  <button type="button" id="fcRestart">🔄 Recommencer un tour</button>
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
    if (state.done) { renderDone(); return; }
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

  /* Recommencer toujours accessible en flashcards : un appui demande confirmation, le second relance */
  let fcArm = null;
  const fcLabel = () => { const b = $('fcRestart'); if (b) b.textContent = '🔄 Recommencer un tour'; };
  $('fcRestart').onclick = () => {
    if (!fcArm) {
      $('fcRestart').textContent = 'Appuie encore pour recommencer';
      fcArm = setTimeout(() => { fcArm = null; fcLabel(); }, 5000);
      return;
    }
    clearTimeout(fcArm); fcArm = null; fcLabel();
    startRound();
  };

  /* ---------- départ : on reprend le tour en cours, ou l'écran Terminé ---------- */
  if (state.done) {
    renderDone();
  } else {
    cur = pick(); lastN = cur.n;
    render(false);
  }
})();
