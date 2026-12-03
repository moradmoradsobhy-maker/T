const magdyPenaltyImageUrl = "", poetIntroFr = "Selon l'avis du poète :";
const poemFr = `Tout le monde s'éloigne,\nAux croisées des chemins,\nPlus rien ne reste,\nDieu reste.\n\nMon cœur est sauf,\nDieu sait,\nIl repousse\nLe mal loin de moi.\nJe suis encore vivant,\nMalgré le fait que\nJe sois mort une fois,\nEt Il m'a repêché.\n\nDieu a participé\nÀ des batailles\nQue je n'ai pas menées,\nIl m'en a sauvé\nSans que je le sache.\n\nAvec une volonté qui soutient,\nJe comptais\nSur les épaules d'amis,\nDans l'épreuve,\nIls se sont révélés absents.\n\nDieu est le Vainqueur,\nIl a combattu\nDes gens qui déchirent\nMa chair au grand jour,\nDes plumes qui se gonflent.\n\nLa mer s'étend,\nDieu raffermit\nLa volonté des marins,\nQui affrontent le danger\nAu cœur de l'eau.\n\nUn chemin de voyage,\nEt Dieu a pardonné\nTous les péchés.\nMa maison est en verre,\nNe lancez pas de pierres.`;
const qF = (t, q, o, a, h, m, e, v) => ({ type: t, question: q, options: o || [], answer: a, supportHint: h, mmarkAdvice: m, explanation: e, visual: v || "" });
const bF = [
  qF("CHOISIS", "Quelle est la première étape pour trouver la médiane d'une série ?", ["Ranger les données dans l'ordre croissant", "Calculer la moyenne", "Trouver le maximum"], "Ranger les données dans l'ordre croissant", "Classe du plus petit au plus grand.", "Astuce M.MARK : Toujours ordonner d'abord.", "On range les données dans l'ordre croissant ou décroissant."),
  qF("COMPLETE", "La valeur qui divise les données ordonnées en deux moitiés égales s'appelle la ________.", null, "médiane", "Elle est au milieu après classement.", "Astuce M.MARK : Écris médiane.", "La médiane partage la série en deux moitiés égales."),
  qF("CHOISIS", "Combien de points clés résume un diagramme en boîte ?", ["5 points clés", "3 points clés", "2 points clés"], "5 points clés", "Min, Q1, médiane, Q3, Max.", "Astuce M.MARK : Compte les 5 repères.", "Un diagramme en boîte résume la série en 5 points clés."),
  qF("COMPLETE", "Série 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21 : quel est le minimum ?", null, "5", "La plus petite valeur.", "Astuce M.MARK : Plus petit nombre = 5.", "Le minimum est 5."),
  qF("CHOISIS", "Série 5 ; 8 ; 7 ; 15 ; 12 ; 18 ; 21 : quel est le maximum ?", ["21", "18", "15"], "21", "La plus grande valeur.", "Astuce M.MARK : Plus grande valeur = 21.", "Le maximum est 21."),
  qF("COMPLETE", "Le segment à gauche reliant le minimum à Q1 s'appelle la ________.", null, "moustache inférieure", "À gauche vers les petites valeurs.", "Astuce M.MARK : Écris moustache inférieure.", "C'est la moustache inférieure."),
  qF("CHOISIS", "De quel point à quel point va la moustache supérieure à droite ?", ["De Q3 au maximum", "Du minimum à Q1", "Du minimum à la médiane"], "De Q3 au maximum", "À droite vers le maximum.", "Astuce M.MARK : De Q3 au maximum.", "La moustache supérieure relie Q3 au maximum."),
  qF("COMPLETE", "Combien de lignes verticales forment le rectangle (la boîte) ?", null, "3", "Q1, médiane et Q3.", "Astuce M.MARK : Écris 3.", "On trace 3 lignes verticales puis on les relie."),
  qF("CHOISIS", "Série 11 ; 7 ; 6 ; 4 ; 9 : quelle est la médiane ?", ["7", "6", "9"], "7", "Ordre : 4 ; 6 ; 7 ; 9 ; 11.", "Astuce M.MARK : Valeur centrale = 7.", "La médiane est 7."),
  qF("COMPLETE", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quelle est la médiane ?", null, "12", "4ème valeur sur 7.", "Astuce M.MARK : 3 avant et 3 après -> 12.", "La médiane est 12.")
];
const bD = [
  qF("COMPLETE", "Données 12 ; 20 ; 10 ; 6 ; 8 ; 14 : calcule la médiane.", null, "11", "Ordre : 6 ; 8 ; 10 ; 12 ; 14 ; 20 -> (10 + 12) / 2.", "Astuce M.MARK : 22 / 2 = 11.", "Médiane = (10 + 12) / 2 = 11."),
  qF("CHOISIS", "Série 11 ; 7 ; 6 ; 4 ; 9 : quel est le rang de la médiane ?", ["3ème", "2ème", "4ème"], "3ème", "Classe : 4 ; 6 ; 7 ; 9 ; 11.", "Astuce M.MARK : 7 est en 3ème position.", "Le rang de la médiane est 3ème."),
  qF("COMPLETE", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quel est Q1 ?", null, "7", "Moitié inférieure : 5 ; 7 ; 8.", "Astuce M.MARK : Milieu de 5 ; 7 ; 8 = 7.", "Q1 est 7."),
  qF("CHOISIS", "Série 5 ; 7 ; 8 ; 12 ; 15 ; 18 ; 21 : quel est Q3 ?", ["18", "15", "21"], "18", "Moitié supérieure : 15 ; 18 ; 21.", "Astuce M.MARK : Milieu de 15 ; 18 ; 21 = 18.", "Q3 est 18."),
  qF("COMPLETE", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : calcule la médiane.", null, "6.5", "(6 + 7) / 2.", "Astuce M.MARK : 13 / 2 = 6.5.", "Médiane = (6 + 7) / 2 = 6.5."),
  qF("CHOISIS", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : quel est le calcul de Q1 ?", ["(3 + 5) / 2 = 4", "(6 + 7) / 2 = 6.5", "(8 + 8) / 2 = 8"], "(3 + 5) / 2 = 4", "Moitié inférieure : 2 ; 3 ; 5 ; 6.", "Astuce M.MARK : Moyenne de 3 et 5 = 4.", "Q1 = (3 + 5) / 2 = 4."),
  qF("COMPLETE", "Série ordonnée 2 ; 3 ; 5 ; 6 ; 7 ; 8 ; 8 ; 9 : quel est Q3 ?", null, "8", "Moitié supérieure : 7 ; 8 ; 8 ; 9.", "Astuce M.MARK : (8 + 8) / 2 = 8.", "Q3 est 8."),
  qF("CHOISIS", "Extrémités de la moustache supérieure ?", ["De 21 à 24", "De 10 à 12", "De 12 à 21"], "De 21 à 24", "De Q3 (21) à Max (24).", "Astuce M.MARK : De 21 à 24.", "Elle va de 21 à 24.", "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24"),
  qF("COMPLETE", "De quel nombre à quel nombre va la moustache inférieure ?", null, "10 à 12", "De Min (10) à Q1 (12).", "Astuce M.MARK : De 10 à 12.", "Elle va de 10 à 12.", "Min=10 --- [ Q1=12 | Médiane=18 | Q3=21 ] --- Max=24"),
  qF("CHOISIS", "Données 12 ; 20 ; 10 ; 6 ; 8 ; 14 : pair ou impair ?", ["Pair", "Impair"], "Pair", "Il y a 6 valeurs.", "Astuce M.MARK : 6 est pair.", "Il y a 6 valeurs, donc pair.")
];
const bN = [
  qF("COMPLETE", "Précision max : Série 8 ; 6 ; 2 ; 3 ; 7 ; 5 ; 3 ; 9 en ordre croissant (avec ;).", null, "2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9", "Classe les 8 valeurs avec précision.", "Astuce M.MARK : Garde les deux 3.", "Ordre croissant : 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9."),
  qF("CHOISIS", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : valeur exacte de Q1 ?", ["4", "3", "5"], "4", "Moitié inférieure : 2 ; 3 ; 3 ; 5 -> (3 + 5) / 2.", "Astuce M.MARK : (3 + 5) / 2 = 4.", "Q1 = 4."),
  qF("COMPLETE", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : médiane exacte ?", null, "5.5", "(5 + 6) / 2.", "Astuce M.MARK : 11 / 2 = 5.5.", "Médiane = 5.5."),
  qF("CHOISIS", "Précision max : Série 2 ; 3 ; 3 ; 5 ; 6 ; 7 ; 8 ; 9 : valeur exacte de Q3 ?", ["7.5", "8", "7"], "7.5", "Moitié supérieure : 6 ; 7 ; 8 ; 9 -> (7 + 8) / 2.", "Astuce M.MARK : 15 / 2 = 7.5.", "Q3 = 7.5."),
  qF("COMPLETE", "Précision max : Échelle 10 à 32, boîte 14-22, médiane 18, max 26 : quel est le max ?", null, "26", "Extrémité droite.", "Astuce M.MARK : Maximum = 26.", "Le maximum est 26.", "10 -- 12 -- 14 -- 16 -- 18 -- 20 -- 22 -- 24 -- 26 -- 28 -- 30 -- 32"),
  qF("CHOISIS", "Précision max : Boîte entre 14 et 22, médiane à 18 : largeur exacte de la boîte ?", ["8", "4", "12"], "8", "Q3 - Q1 = 22 - 14.", "Astuce M.MARK : 22 - 14 = 8.", "Largeur = 22 - 14 = 8.", "Q1 = 14 | Médiane = 18 | Q3 = 22"),
  qF("COMPLETE", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : médiane ?", null, "18", "4ème valeur sur 7.", "Astuce M.MARK : Centre = 18.", "La médiane est 18."),
  qF("CHOISIS", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : quel est Q1 ?", ["12", "14", "10"], "12", "Moitié inférieure : 10 ; 12 ; 14.", "Astuce M.MARK : Milieu = 12.", "Q1 est 12."),
  qF("COMPLETE", "Précision max : Série 10 ; 12 ; 14 ; 18 ; 20 ; 22 ; 26 : quel est Q3 ?", null, "22", "Moitié supérieure : 20 ; 22 ; 26.", "Astuce M.MARK : Milieu = 22.", "Q3 est 22."),
  qF("CHOISIS", "Précision max : Q1 = 12 et Q3 = 21 : écart interquartile exact (Q3 - Q1) ?", ["9", "11", "33"], "9", "21 - 12.", "Astuce M.MARK : 21 - 12 = 9.", "Q3 - Q1 = 9.")
];
const ex40 = (a, t) => Array.from({ length: 40 }, (_, i) => { const s = a[i % a.length]; return qF(s.type, `[${t} #${i + 1}] ${s.question}`, s.options.length ? [...s.options] : null, s.answer, s.supportHint, s.mmarkAdvice, s.explanation, s.visual); });
const banks = { facile: ex40(bF, "Facile"), difficile: ex40(bD, "Difficile"), nabil: ex40(bN, "Mohamed nabil") };

let activeQ = banks.facile, curDiff = "facile", idx = 0, score = 0, tLeft = 120, tInt = null, isDraw = false, penColor = "#1e293b", eraser = false;
const $ = id => document.getElementById(id);
const gameC = $("game-container"), quizS = $("quiz-screen"), endS = $("end-screen"), restBtn = $("restart-btn"), nextB = $("next-btn");
const qCnt = $("question-counter"), tDisp = $("timer-display"), sDisp = $("score-display"), qBdg = $("q-type"), qTxt = $("question-text"), vAid = $("visual-aid");
const optsB = $("options-container"), inpB = $("input-container"), cInp = $("complete-input"), subB = $("submit-complete-btn");
const supB = $("support-btn"), markB = $("mmark-btn"), hBox = $("help-box");
const fbOv = $("feedback-overlay"), fbCnt = document.querySelector(".feedback-content"), tBdg = $("team-badge"), fbTit = $("feedback-title"), fbExp = $("feedback-explanation"), fScr = $("final-score-text");
const openP = $("open-scratchpad-btn"), padM = $("scratchpad-modal"), closeP = $("close-pad-btn"), clearP = $("clear-pad-btn"), erasB = $("eraser-btn"), cBtns = document.querySelectorAll(".pen-color"), canvas = $("scratchpad-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const utdUrl = "https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg", cityUrl = "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg";

function updBanner() {
  let tag = $("active-level-banner");
  if (!tag && qBdg && qBdg.parentNode) { tag = document.createElement("div"); tag.id = "active-level-banner"; tag.className = "level-banner-tag"; qBdg.parentNode.insertBefore(tag, qBdg); }
  if (!tag) return;
  if (curDiff === "nabil") { tag.textContent = "Mohamed nabil — ماشاءالله (Niveau le plus dur & précis)"; tag.classList.remove("hidden"); }
  else { tag.textContent = ""; tag.classList.add("hidden"); }
}

function makeDiffScreen() {
  if (!gameC || $("difficulty-screen")) return;
  const sc = document.createElement("div"); sc.id = "difficulty-screen"; sc.className = "card difficulty-screen";
  const h = document.createElement("h2"); h.className = "difficulty-title"; h.textContent = "Choisis le niveau de difficulté"; sc.appendChild(h);
  const lst = document.createElement("div"); lst.className = "difficulty-list";
  [{ k: "facile", l: "1. Facile", s: "", n: "", c: "diff-facile" }, { k: "difficile", l: "2. Difficile", s: "", n: "", c: "diff-difficile" }, { k: "nabil", l: "3. Mohamed nabil", s: "ماشاءالله", n: "Niveau le plus dur & précis", c: "diff-nabil" }].forEach(x => {
    const b = document.createElement("button"); b.className = "diff-btn " + x.c; b.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px;";
    const s1 = document.createElement("span"); s1.textContent = x.l; b.appendChild(s1);
    if (x.s) { const s2 = document.createElement("span"); s2.textContent = x.s; s2.style.cssText = "font-size:0.92rem;color:#fde047;"; b.appendChild(s2); }
    if (x.n) { const s3 = document.createElement("span"); s3.textContent = x.n; s3.style.cssText = "font-size:0.78rem;color:#fef08a;opacity:0.95;"; b.appendChild(s3); }
    b.onclick = () => startLvl(x.k); lst.appendChild(b);
  });
  sc.appendChild(lst); gameC.insertBefore(sc, quizS);
}

function startLvl(k) {
  curDiff = k; activeQ = banks[k] || banks.facile; idx = 0; score = 0; updBanner();
  const d = $("difficulty-screen"); if (d) d.classList.add("hidden");
  if (endS) endS.classList.add("hidden"); if (quizS) quizS.classList.remove("hidden"); loadQ();
}

function clrPen() { const e = $("magdy-penalty-box"); if (e) e.remove(); }
function clrPoem() { const i = $("poet-opinion-label"), p = $("poem-french-box"); if (i) i.remove(); if (p) p.remove(); }

function showPen() {
  clrPen(); clrPoem(); if (!fbCnt || !fbTit) return;
  const box = document.createElement("div"); box.id = "magdy-penalty-box"; box.className = "penalty-box"; box.style.cssText = "width:220px;height:auto;flex-direction:column;";
  if (magdyPenaltyImageUrl.trim()) { const img = document.createElement("img"); img.src = magdyPenaltyImageUrl.trim(); img.style.cssText = "width:100%;height:100px;object-fit:cover;"; box.appendChild(img); }
  else { const b = document.createElement("div"); b.textContent = "PENALTY 1990"; b.style.cssText = "width:100%;padding:16px 8px;background:#15803d;color:#fff;font-weight:900;"; box.appendChild(b); }
  const cap = document.createElement("div"); cap.textContent = "N'oublie pas le but de Magdy Abdelghani en Coupe du monde"; cap.style.cssText = "background:#0f172a;color:#fde047;font-size:0.78rem;font-weight:bold;padding:6px 8px;";
  box.appendChild(cap); fbCnt.insertBefore(box, fbTit);
}

function showPoem() {
  clrPoem(); if (!fbCnt || !nextB) return;
  const l = document.createElement("div"); l.id = "poet-opinion-label"; l.className = "poet-opinion-label"; l.textContent = poetIntroFr;
  const p = document.createElement("div"); p.id = "poem-french-box"; p.className = "poem-french-box"; p.textContent = poemFr;
  fbCnt.insertBefore(l, nextB); fbCnt.insertBefore(p, nextB);
}

function showClub(isU) {
  if (!tBdg) return; tBdg.innerHTML = "";
  const img = document.createElement("img"); img.src = isU ? utdUrl : cityUrl;
  img.onerror = () => { img.remove(); const d = document.createElement("div"); d.textContent = isU ? "MAN UNITED" : "MAN CITY"; d.style.fontWeight = "900"; tBdg.appendChild(d); };
  tBdg.appendChild(img);
}

function drawClk() { if (tDisp) tDisp.textContent = String(Math.floor(tLeft / 60)).padStart(2, "0") + ":" + String(tLeft % 60).padStart(2, "0"); }
function startClk() {
  clearInterval(tInt); tLeft = 120; if (tDisp) tDisp.classList.remove("warning"); drawClk();
  tInt = setInterval(() => { tLeft--; drawClk(); if (tLeft <= 20 && tDisp) tDisp.classList.add("warning"); if (tLeft <= 0) { clearInterval(tInt); onTime(); } }, 1000);
}

function wrFb(q, pre) {
  clrPen(); if (tBdg) { tBdg.className = "team-badge man-city"; showClub(false); }
  if (fbTit) { fbTit.textContent = "INCORRECT RÉPONSE"; fbTit.className = "title-incorrect"; }
  if (fbExp) fbExp.innerHTML = (pre ? pre + "<br>" : "") + '<div class="pre-correction-note">À mes connaissances</div><br>Réponse correcte : <strong>' + q.answer + "</strong><br>" + q.explanation;
  showPoem();
}

function onTime() { if (padM) padM.classList.add("hidden"); if (fbOv) fbOv.classList.remove("hidden"); wrFb(activeQ[idx], "Temps écoulé !"); }

function loadQ() {
  const q = activeQ[idx];
  if (qCnt) qCnt.textContent = "Question " + (idx + 1) + " / " + activeQ.length;
  if (sDisp) sDisp.textContent = "Score : " + score; if (qBdg) qBdg.textContent = q.type; if (qTxt) qTxt.textContent = q.question;
  if (hBox) hBox.classList.add("hidden"); if (fbOv) fbOv.classList.add("hidden"); clrPen(); clrPoem(); clrPad();
  if (vAid) { if (q.visual) { vAid.textContent = q.visual; vAid.classList.remove("hidden"); } else vAid.classList.add("hidden"); }
  if (q.type === "CHOISIS") {
    if (optsB) { optsB.classList.remove("hidden"); optsB.innerHTML = ""; q.options.forEach(o => { const b = document.createElement("button"); b.className = "option-btn"; b.textContent = o; b.onclick = () => chkAns(o); optsB.appendChild(b); }); }
    if (inpB) inpB.classList.add("hidden");
  } else {
    if (optsB) optsB.classList.add("hidden"); if (inpB) inpB.classList.remove("hidden");
    if (cInp) { cInp.value = ""; cInp.focus(); }
  }
  startClk();
}

if (subB) subB.onclick = () => { const v = cInp ? cInp.value.trim() : ""; if (v) chkAns(v); };
if (cInp) cInp.onkeypress = e => { if (e.key === "Enter" && subB) subB.click(); };
if (supB) supB.onclick = () => { if (hBox) { hBox.innerHTML = "<strong>SUPPORT :</strong> " + activeQ[idx].supportHint; hBox.classList.remove("hidden"); } };
if (markB) markB.onclick = () => { if (hBox) { hBox.innerHTML = "<strong>CONSULTATION M.MARK :</strong> " + activeQ[idx].mmarkAdvice; hBox.classList.remove("hidden"); } };
const stArt = s => s.trim().toLowerCase().replace(/^(le|la|les)\s+/i, "").replace(/^l'\s*/i, "").trim();

function chkAns(ans) {
  clearInterval(tInt); if (padM) padM.classList.add("hidden");
  const q = activeQ[idx], ok = stArt(ans) === stArt(q.answer);
  if (fbOv) fbOv.classList.remove("hidden");
  if (ok) {
    score++; if (sDisp) sDisp.textContent = "Score : " + score;
    if (tBdg) { tBdg.className = "team-badge man-utd"; showClub(true); }
    showPen(); if (fbTit) { fbTit.textContent = "CORRECT RÉPONSE"; fbTit.className = "title-correct"; }
    if (fbExp) fbExp.textContent = q.explanation;
  } else wrFb(q, "");
}

if (nextB) nextB.onclick = () => { idx++; if (idx < activeQ.length) loadQ(); else { if (quizS) quizS.classList.add("hidden"); if (endS) endS.classList.remove("hidden"); if (fScr) fScr.textContent = "Bravo ! Ton score final est de " + score + " / " + activeQ.length; } };
if (restBtn) restBtn.onclick = () => { idx = 0; score = 0; if (endS) endS.classList.add("hidden"); if (quizS) quizS.classList.add("hidden"); const d = $("difficulty-screen"); if (d) d.classList.remove("hidden"); };

function rszPad() { if (!canvas || !ctx) return; const w = canvas.offsetWidth || 300, h = canvas.offsetHeight || 300; const d = canvas.width && canvas.height ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null; canvas.width = w; canvas.height = h; if (d) ctx.putImageData(d, 0, 0); }
function clrPad() { if (canvas && ctx && canvas.width && canvas.height) ctx.clearRect(0, 0, canvas.width, canvas.height); }
if (openP) openP.onclick = () => { if (padM) padM.classList.remove("hidden"); rszPad(); };
if (closeP) closeP.onclick = () => { if (padM) padM.classList.add("hidden"); };
if (clearP) clearP.onclick = clrPad;
cBtns.forEach(b => { b.onclick = () => { eraser = false; if (erasB) erasB.style.outline = "none"; cBtns.forEach(x => x.classList.remove("active")); b.classList.add("active"); penColor = b.getAttribute("data-color") || "#1e293b"; }; });
if (erasB) erasB.onclick = () => { eraser = true; cBtns.forEach(x => x.classList.remove("active")); erasB.style.outline = "2px solid #fde047"; };
function pt(e) { const r = canvas.getBoundingClientRect(), t = e.touches && e.touches[0]; return { x: (t ? t.clientX : e.clientX) - r.left, y: (t ? t.clientY : e.clientY) - r.top }; }
function dn(e) { if (!ctx) return; isDraw = true; const p = pt(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); }
function mv(e) { if (!isDraw || !ctx) return; e.preventDefault(); const p = pt(e); ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over"; ctx.strokeStyle = penColor; ctx.lineWidth = eraser ? 22 : 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineTo(p.x, p.y); ctx.stroke(); }
function up() { if (!ctx) return; isDraw = false; ctx.closePath(); }
if (canvas) { canvas.onmousedown = dn; canvas.onmousemove = mv; canvas.onmouseup = up; canvas.onmouseleave = up; canvas.addEventListener("touchstart", dn, { passive: false }); canvas.addEventListener("touchmove", mv, { passive: false }); canvas.addEventListener("touchend", up); }
window.onresize = () => { if (padM && !padM.classList.contains("hidden")) rszPad(); };

makeDiffScreen();
if (quizS) quizS.classList.add("hidden");
  
