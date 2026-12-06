/* CricKit QA — headless jsdom, no external resources. */
/* Seed expectations (hand-verified, Sun 6 Dec 2026):
   Fixtures: 6 (3 ODI 13/16/19 Dec 2PM, 3 T20I 22/24/27 Dec 7PM).
   Squads: 15 players x 2 formats x 2 teams. ODI IND captain Gill, VC Rahul.
   Seed watch: m2 (Bengaluru ODI) on, checks [true,false,false] -> 1/3 ready.
   Suggested XI: Gill, Rohit, Kohli, Iyer, Rahul(WK), Jadeja(AR), Sundar(AR),
   Nitish(AR), Kuldeep, Bumrah, Siraj -> 11 players, WK 1, batters(BAT+WK) 5,
   bowling options (BOWL+AR) 6 -> valid.
   Predictor: 6 questions, weights 20+20+15+15+15+15 = 100.
   Quiz: 8 questions; Q1 answer index 1 (Sri Lanka 2-0).
   Venues 6, guides 6, checklist 3 items per fixture.
   Countdown target: 2026-12-13T14:00:00+05:30.
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/publish/washkit/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message;
  if (/Could not load|getContext|Not implemented/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', e => errors.push('console.error: ' + (e && e.message ? e.message : e)));

let pass = 0, fail = 0;
function ok(cond, label) {
  if (cond) { pass++; }
  else { fail++; console.log('FAIL: ' + label); }
}
function eq(a, b, label) { ok(a === b, label + ' (got ' + JSON.stringify(a) + ', want ' + JSON.stringify(b) + ')'); }
function has(str, label) { ok(html.indexOf(str) !== -1, label); }

const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/crickit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc
});
const { window } = dom;
const { document } = window;
const q = s => document.querySelector(s);
const qa = s => Array.prototype.slice.call(document.querySelectorAll(s));
const W = window.CricKit;
const click = el => el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));

/* --- structure --- */
has('<!DOCTYPE html>', 'doctype present');
has('</html>', 'closes html');
ok(!/__HERO__/.test(html) && !/__FLATLAY__/.test(html), 'no image placeholders left');
eq((html.match(/data:image\/webp;base64/g) || []).length, 2, '2 embedded images');
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html), 'no pictographic emoji');
ok(!/[\u2713\u2714\u2605\u25BE\u2715]/.test(html), 'no dingbat glyphs');
ok(!!W, 'CricKit exposed');
eq(qa('img').length, 2, '2 images (hero + flat-lay)');
eq(q('#intro') && q('#introSkip') ? 1 : 0, 1, 'intro + skip present');
W.dismissIntro();
ok(q('#intro').classList.contains('gone'), 'intro dismisses');

/* --- data --- */
eq(W.FIXTURES.length, 6, '6 fixtures');
eq(W.FIXTURES[0].city, 'Visakhapatnam', '1st ODI Vizag');
eq(W.FIXTURES[1].city, 'Bengaluru', '2nd ODI Bengaluru');
eq(W.FIXTURES[2].city, 'Ahmedabad', '3rd ODI Ahmedabad');
eq(W.FIXTURES[3].city, 'Rajkot', '1st T20I Rajkot');
eq(W.FIXTURES[4].city, 'Cuttack', '2nd T20I Cuttack');
eq(W.FIXTURES[5].city, 'Pune', '3rd T20I Pune');
eq(W.FIXTURES.filter(f => f.fmt === 'ODI').length, 3, '3 ODIs');
eq(W.FIXTURES.filter(f => f.fmt === 'T20I').length, 3, '3 T20Is');
eq(W.SQUADS.ODI.IND.length, 15, 'ODI India 15');
eq(W.SQUADS.ODI.SL.length, 15, 'ODI Sri Lanka 15');
eq(W.SQUADS.T20I.IND.length, 15, 'T20I India 15');
eq(W.SQUADS.T20I.SL.length, 15, 'T20I Sri Lanka 15');
eq(W.SQUADS.ODI.IND[0].n, 'Shubman Gill', 'ODI captain Gill first');
eq(W.SQUADS.ODI.IND[0].tag, 'C', 'Gill tagged C');
eq(W.SQUADS.T20I.IND.filter(p => p.tag === 'C')[0].n, 'Shreyas Iyer', 'T20I captain Iyer');
eq(W.SQUADS.ODI.SL[0].n, 'Kusal Mendis', 'SL captain Kusal Mendis');
eq(W.PREDICTOR.length, 6, '6 predictor questions');
eq(W.PREDICTOR.reduce((a, p) => a + p.pts, 0), 100, 'predictor weights sum to 100');
eq(W.QUIZ.length, 8, '8 quiz questions');
eq(W.QUIZ[0].a, 1, 'Q1 answer is Sri Lanka 2-0');
eq(W.VENUES.length, 6, '6 venues');
eq(W.GUIDES.length, 6, '6 guides');
eq(W.SUGGESTED_XI.length, 11, 'suggested XI has 11');

/* --- countdown --- */
const expDays = Math.floor((new Date('2026-12-13T14:00:00+05:30').getTime() - Date.now()) / 86400000);
eq(q('#cdD').textContent, String(expDays), 'countdown days = ' + expDays);
ok(/^\d+$/.test(q('#cdH').textContent), 'countdown hours numeric');
ok(/^\d+$/.test(q('#cdM').textContent), 'countdown minutes numeric');

/* --- fixtures render + seed --- */
eq(qa('.matchCard').length, 6, '6 fixture cards rendered');
eq(qa('.matchCard .toggle.on').length, 1, '1 watching toggle on (seed m2)');
ok(q('#fixtureRail').textContent.indexOf('1/3 ready') !== -1, 'seed m2 checklist shows 1/3 ready');
has('Bengaluru', 'Bengaluru fixture present');
click(qa('.matchCard .toggle')[0]);
eq(qa('.matchCard .toggle.on').length, 2, 'toggling m1 watching -> 2 on');
eq(W.state().watch.m1.on, true, 'state watch m1 on');

/* --- squads render + tabs --- */
eq(qa('.player').length, 15, '15 player cards rendered (ODI IND default)');
has('Shubman Gill', 'Gill card present');
click(qa('[data-fmt]')[1]);
eq(qa('.player').length, 15, '15 player cards after T20I tab');
has('Vaibhav Sooryavanshi', 'Vaibhav card in T20I squad');
click(qa('[data-team]')[1]);
has('Kusal Mendis', 'SL squad shows Kusal Mendis');
click(qa('[data-fmt]')[0]);
click(qa('[data-team]')[0]);
eq(qa('.player').length, 15, 'back to ODI IND 15 cards');

/* --- XI picker --- */
eq(q('#xiCount').textContent, '0 / 11', 'XI starts 0/11');
click(q('#suggestXi'));
eq(q('#xiCount').textContent, '11 / 11', 'suggested XI fills 11');
eq(q('#mWk .mv').textContent, '1', 'suggested XI has 1 WK');
eq(q('#mBowl .mv').textContent, '6', 'suggested XI has 6 bowling options');
ok(q('#xiMsg').textContent.indexOf('Balanced XI') === 0, 'suggested XI validates as balanced');
eq(qa('#xiSlots .slot.filled').length, 11, '11 filled XI slots');
click(qa('#pickList .pickRow button')[0]); /* remove Gill */
eq(q('#xiCount').textContent, '10 / 11', 'removing a player -> 10/11');
click(qa('#pickList .pickRow button')[0]); /* add Gill back */
eq(q('#xiCount').textContent, '11 / 11', 're-adding -> 11/11');
click(q('#clearXi'));
eq(q('#xiCount').textContent, '0 / 11', 'clear XI -> 0/11');

/* --- predictor --- */
eq(qa('.predQ').length, 6, '6 predictor cards');
click(qa('.predQ .optBtn')[0]);
eq(W.state().pred.p1, 'India 3-0', 'predictor pick saved');
click(qa('#scoreChecks input')[0]); /* mark p1 right */
eq(q('#scoreTxt').textContent, '20', 'scoring p1 right gives 20');
ok(q('#scoreVerdict').textContent.indexOf('Room to grow') === 0, '20/100 verdict is Room to grow');
click(q('#resetPred'));
eq(q('#scoreTxt').textContent, '0', 'reset predictor -> 0');

/* --- quiz --- */
has('Who won the last ODI series', 'quiz Q1 shown');
eq(qa('#quizDots i').length, 8, '8 quiz dots');
click(qa('#quizOpts .quizOpt')[1]); /* correct answer for Q1 */
ok(q('#quizExplain').classList.contains('show'), 'quiz explanation shows after answer');
ok(q('#quizExplain').textContent.indexOf('Correct') === 0, 'Q1 correct verdict');
eq(q('#quizNext').disabled, false, 'next enabled after answering');
click(q('#quizNext'));
has('2011 World Cup final', 'quiz advances to Q2');

/* --- venues + guides --- */
eq(qa('#venueGrid .venue').length, 6, '6 venue cards');
eq(qa('.accItem').length, 6, '6 guide accordions');
click(qa('.accItem .q')[0]);
ok(qa('.accItem')[0].classList.contains('open'), 'guide accordion opens');

/* --- copy summary / erase --- */
ok(typeof q('#copySummary') !== 'undefined' && q('#copySummary') !== null, 'copy summary button present');
ok(typeof q('#eraseAll') !== 'undefined' && q('#eraseAll') !== null, 'erase button present');

/* --- persistence --- */
const saved = JSON.parse(window.localStorage.getItem('crickit-v1'));
ok(saved && saved.v === 1, 'state persisted to localStorage');
eq(saved.watch.m1.on, true, 'persisted watch m1 on');

/* --- errors --- */
eq(errors.length, 0, 'zero uncaught JS errors' + (errors.length ? ' -> ' + errors.join(' | ') : ''));

console.log('\nQA: ' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
