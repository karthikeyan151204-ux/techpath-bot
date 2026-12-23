(function () {
  'use strict';

  var T = window.TECHPATH;
  var DOMAINS = T.domains;
  var chat = document.getElementById('chat');
  var form = document.getElementById('form');
  var input = document.getElementById('input');
  var pill = document.getElementById('pill');

  var cur = null;        // current domain, or null
  var choose = null;     // active "help me choose" quiz, or null
  var contentCount = 0;  // content replies so far, for the automatic joke break
  var usedJokes = {};    // pool name -> indexes already told

  /* ---------- helpers ---------- */
  function rand(list) { return list[Math.floor(Math.random() * list.length)]; }

  function norm(s) {
    return s.toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function has(text, key) { return (' ' + text + ' ').indexOf(' ' + key + ' ') !== -1; }
  function any(text, keys) { return keys.some(function (k) { return has(text, k); }); }

  function byId(id) {
    for (var i = 0; i < DOMAINS.length; i++) if (DOMAINS[i].id === id) return DOMAINS[i];
    return null;
  }

  // pick a joke that has not been told yet from this pool
  function pickJoke(poolName, list) {
    var used = usedJokes[poolName] || (usedJokes[poolName] = []);
    if (used.length >= list.length) used.length = 0;
    var free = [];
    list.forEach(function (_, i) { if (used.indexOf(i) === -1) free.push(i); });
    var i = rand(free);
    used.push(i);
    return list[i];
  }
  function jokeFor(d) { return d ? pickJoke(d.id, d.jokes) : pickJoke('general', T.generalJokes); }

  /* ---------- rendering (textContent only, so user text can never inject HTML) ---------- */
  function fill(el, text) {
    text.split('\n').forEach(function (line, i) {
      if (i > 0) el.appendChild(document.createElement('br'));
      line.split(/(\*\*.+?\*\*|`.+?`)/g).forEach(function (part) {
        if (!part) return;
        var node;
        if (part.slice(0, 2) === '**') { node = document.createElement('strong'); node.textContent = part.slice(2, -2); }
        else if (part[0] === '`') { node = document.createElement('code'); node.textContent = part.slice(1, -1); }
        else { node = document.createTextNode(part); }
        el.appendChild(node);
      });
    });
  }

  function scrollDown() { chat.scrollTop = chat.scrollHeight; }

  function addRow(who) {
    var row = document.createElement('div');
    row.className = 'msg ' + who;
    var bubble = document.createElement('div');
    bubble.className = 'bubble';
    row.appendChild(bubble);
    chat.appendChild(row);
    return { row: row, bubble: bubble };
  }

  function addUser(text) {
    var r = addRow('user');
    r.bubble.textContent = text;
    scrollDown();
  }

  function lockButtons(bubble) {
    if (!bubble) return;
    Array.prototype.forEach.call(bubble.querySelectorAll('button'), function (b) { b.disabled = true; });
  }

  // items: [{label, fn}] or [{heading}]. Sticky buttons stay clickable after use.
  function buildButtons(bubble, items, sticky) {
    var wrap = null;
    items.forEach(function (item) {
      if (item.heading) {
        var h = document.createElement('div');
        h.className = 'grp';
        h.textContent = item.heading;
        bubble.appendChild(h);
        wrap = null;
        return;
      }
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'btns';
        bubble.appendChild(wrap);
      }
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = item.label;
      b.addEventListener('click', function () {
        if (!sticky) lockButtons(bubble);
        item.fn();
      });
      wrap.appendChild(b);
    });
  }

  // typing indicator, then the message. opts: sticky, onShow, delay, cls
  function botSay(text, items, opts) {
    opts = opts || {};
    var r = addRow('bot');
    if (opts.cls) r.bubble.classList.add(opts.cls);
    r.bubble.classList.add('typing');
    r.bubble.setAttribute('aria-label', 'Bot is typing');
    for (var i = 0; i < 3; i++) r.bubble.appendChild(document.createElement('span'));
    scrollDown();
    setTimeout(function () {
      r.bubble.classList.remove('typing');
      r.bubble.removeAttribute('aria-label');
      r.bubble.textContent = '';
      fill(r.bubble, text);
      if (items && items.length) buildButtons(r.bubble, items, opts.sticky);
      if (opts.onShow) opts.onShow(r.bubble);
      scrollDown();
    }, opts.delay || 350);
  }

  /* ---------- domain state ---------- */
  function setDomain(d) {
    cur = d;
    pill.textContent = d ? d.name : 'No domain yet';
    pill.classList.toggle('set', !!d);
  }

  var SECTIONS = [
    { id: 'blueprint', label: 'Blueprint' },
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'concepts', label: 'Concepts' },
    { id: 'projects', label: 'Projects' },
    { id: 'certs', label: 'Certifications' }
  ];

  // navigation buttons shown under a domain reply
  function nav(d, skip) {
    var items = SECTIONS.filter(function (s) { return s.id !== skip; }).map(function (s) {
      return { label: s.label, fn: function () { addUser(s.label); showSection(s.id, d); } };
    });
    items.push({ label: 'Joke', fn: function () { addUser('Joke'); tellJoke(d); } });
    items.push({ label: 'Other domains', fn: function () { addUser('Domains'); showDomains(); } });
    return items;
  }

  // a content reply; every third one is followed by a short joke break
  function content(text, items, opts) {
    botSay(text, items, opts);
    contentCount++;
    if (contentCount % 3 === 0) breakJoke();
  }

  function breakJoke() {
    var d = cur;
    botSay('**Quick break!** ' + jokeFor(d), [
      { label: 'Another joke', fn: function () { addUser('Another joke'); tellJoke(d); } }
    ], { cls: 'break', delay: 1100 });
  }

  /* ---------- domain list and intro ---------- */
  function domainButtons(fn) {
    return DOMAINS.map(function (d) {
      return { label: d.name, fn: function () { addUser(d.name); fn(d); } };
    });
  }

  function showDomains() {
    var lines = DOMAINS.map(function (d) { return '**' + d.name + ':** ' + d.tagline; });
    botSay('There are **' + DOMAINS.length + ' domains** I can guide you through:\n' + lines.join('\n') +
      '\n\nTap one to start. Not sure which? Say **help me choose**.',
      domainButtons(selectDomain).concat([{ label: 'Help me choose', fn: function () { addUser('Help me choose'); startChoose(); } }]),
      { sticky: true });
  }

  function selectDomain(d) {
    setDomain(d);
    botSay('**' + d.name + '**: ' + d.tagline + '.\n' + d.summary + '\n\nWhat would you like to see? You can also type a question, such as "' + d.concepts[0].q.toLowerCase().replace(/\?$/, '') + '".',
      nav(d, null), { sticky: true });
  }

  function askDomain(secId) {
    var label = SECTIONS.filter(function (s) { return s.id === secId; })[0].label.toLowerCase();
    botSay('Which domain do you want the **' + label + '** for?', domainButtons(function (d) { setDomain(d); showSection(secId, d); }), { sticky: true });
  }

  /* ---------- sections ---------- */
  function showSection(id, d) {
    setDomain(d);
    if (id === 'blueprint') return blueprint(d);
    if (id === 'roadmap') return roadmap(d);
    if (id === 'concepts') return conceptList(d);
    if (id === 'projects') return projectList(d);
    if (id === 'certs') return certs(d);
  }

  function blueprint(d) {
    content('**' + d.name + ' blueprint**\n' + d.summary +
      '\n\n**Entry roles:** ' + d.roles.join(', ') +
      '\n**Key skills:** ' + d.skills.join(', ') +
      '\n**Tools:** ' + d.tools.join(', ') +
      '\n**Good fit if** ' + d.fit +
      '\n**Rough time to get started in the field:** ' + d.timeline + '.',
      nav(d, 'blueprint'), { sticky: true });
  }

  function roadmap(d) {
    var out = '**' + d.name + ' roadmap** (' + d.timeline + ')';
    d.stages.forEach(function (s) {
      out += '\n\n**' + s.name + '**';
      s.items.forEach(function (it) { out += '\n\u2022 ' + it; });
    });
    content(out, nav(d, 'roadmap'), { sticky: true });
  }

  function conceptList(d) {
    var items = d.concepts.map(function (c) {
      return { label: c.q, fn: function () { addUser(c.q); showConcept(d, c); } };
    });
    botSay('**' + d.name + ' concepts.** Tap one, or type your own question like "' + d.concepts[1].q.toLowerCase().replace(/\?$/, '') + '".', items, { sticky: true });
  }

  function showConcept(d, c) {
    setDomain(d);
    var items = [{ label: 'More concepts', fn: function () { addUser('Concepts'); conceptList(d); } }];
    items = items.concat(nav(d, 'concepts').filter(function (b) { return b.label === 'Projects' || b.label === 'Joke'; }));
    content('**' + c.q + '**\n' + c.a, items, { sticky: true });
  }

  function projectList(d) {
    var items = d.projects.map(function (p) {
      return { label: p.level + ': ' + p.title, fn: function () { addUser(p.title); projectDetail(d, p); } };
    });
    botSay('**' + d.name + ' projects.** Start with Beginner and move up. Tap one for a step-by-step guide, tools and a resume line.', items, { sticky: true });
  }

  function projectDetail(d, p) {
    setDomain(d);
    var out = '**' + p.title + '** (' + p.level + ')\n**Goal:** ' + p.goal + '\n**Tools:** ' + p.tools + '\n\n**Steps**';
    p.steps.forEach(function (s, i) { out += '\n' + (i + 1) + '. ' + s; });
    out += '\n\n**Resume line:** ' + p.resume +
      '\n**GitHub tip:** write a README with what it does, how to run it and a screenshot, and commit as you go.';
    var items = [
      { label: 'Other projects', fn: function () { addUser('Projects'); projectList(d); } },
      { label: 'Certifications', fn: function () { addUser('Certifications'); certs(d); } },
      { label: 'Joke', fn: function () { addUser('Joke'); tellJoke(d); } }
    ];
    content(out, items, { sticky: true });
  }

  function certs(d) {
    var out = '**' + d.name + ' certifications**';
    d.certs.forEach(function (c) { out += '\n\u2022 **' + c.level + ':** ' + c.name + '. ' + c.note; });
    out += '\n\nExam details, fees and syllabus change, so check the official website before you register.';
    content(out, nav(d, 'certs'), { sticky: true });
  }

  /* ---------- jokes ---------- */
  function tellJoke(d) {
    d = d || cur;
    botSay(jokeFor(d), [{ label: 'Another joke', fn: function () { addUser('Another joke'); tellJoke(d); } }]);
  }

  /* ---------- help me choose ---------- */
  function startChoose() {
    choose = { i: 0, score: {}, group: null };
    botSay('Let us find a good starting domain. **4 quick questions.** Tap an answer, or type its number. Type **quit** to stop.\n\n' + chooseText(), chooseButtons(), {
      onShow: function (b) { if (choose) choose.group = b; }
    });
  }

  function chooseText() {
    return '**Question ' + (choose.i + 1) + ' of ' + T.choose.length + '**\n' + T.choose[choose.i].q + '\n' +
      T.choose[choose.i].options.map(function (o, k) { return (k + 1) + '. ' + o.label; }).join('\n');
  }

  function chooseButtons() {
    var mine = choose, idx = choose.i;
    return T.choose[idx].options.map(function (o, k) {
      return { label: String(k + 1), fn: function () { if (choose === mine && choose.i === idx) chooseAnswer(k); } };
    });
  }

  function chooseAnswer(k) {
    var opt = T.choose[choose.i].options[k];
    lockButtons(choose.group);
    Object.keys(opt.score).forEach(function (id) { choose.score[id] = (choose.score[id] || 0) + opt.score[id]; });
    choose.i++;
    if (choose.i < T.choose.length) {
      botSay(chooseText(), chooseButtons(), { onShow: function (b) { if (choose) choose.group = b; } });
      return;
    }
    var scores = choose.score;
    choose = null;
    var ranked = DOMAINS.filter(function (d) { return scores[d.id] > 0; })
      .sort(function (a, b) { return scores[b.id] - scores[a.id]; })
      .slice(0, 3);
    var labels = ['Best match', 'Also a good fit', 'Worth a look'];
    var out = '**Your results**';
    ranked.forEach(function (d, i) { out += '\n' + labels[i] + ': **' + d.name + '** (' + d.tagline.toLowerCase() + ')'; });
    out += '\n\nThis is only a guide. A good test is to spend a week on a beginner project in your top two and see which you enjoy.';
    botSay(out, domainButtons(selectDomain).filter(function (b) { return ranked.some(function (d) { return d.name === b.label; }); }), { sticky: true });
  }

  function chooseTyped(t) {
    if (any(t, ['quit', 'stop', 'exit', 'cancel'])) {
      lockButtons(choose.group);
      choose = null;
      botSay('No problem. Say **help me choose** any time, or pick a domain yourself.', [{ label: 'Domains', fn: function () { addUser('Domains'); showDomains(); } }]);
      return;
    }
    var n = parseInt(t, 10);
    var count = T.choose[choose.i].options.length;
    if (String(n) === t && n >= 1 && n <= count) { chooseAnswer(n - 1); return; }
    botSay('Please tap an answer, type a number from 1 to ' + count + ', or type **quit**.');
  }

  /* ---------- matching ---------- */
  function detectDomain(t) {
    var best = null, bestScore = 0;
    DOMAINS.forEach(function (d) {
      var score = 0;
      d.keys.forEach(function (k) { if (has(t, k)) score += k.length; });
      if (has(t, norm(d.name))) score += norm(d.name).length;
      if (score > bestScore) { bestScore = score; best = d; }
    });
    return best;
  }

  function exactDomain(t) {
    for (var i = 0; i < DOMAINS.length; i++) {
      if (DOMAINS[i].keys.indexOf(t) !== -1 || norm(DOMAINS[i].name) === t) return DOMAINS[i];
    }
    return null;
  }

  // best concept across all domains; the current domain gets a small bonus
  function findConcept(t) {
    var best = null, bestScore = 0;
    DOMAINS.forEach(function (d) {
      d.concepts.forEach(function (c) {
        var score = 0;
        c.keys.forEach(function (k) { if (has(t, k)) score += k.length; });
        if (score > 0 && d === cur) score += 3;
        if (score > bestScore) { bestScore = score; best = { d: d, c: c }; }
      });
    });
    return best;
  }

  var SECTION_WORDS = [
    ['certs', ['certification', 'certifications', 'certificate', 'certificates', 'certs', 'cert', 'exam', 'exams']],
    ['roadmap', ['roadmap', 'road map', 'learning path', 'study plan', 'how to learn', 'how to start', 'timeline']],
    ['projects', ['project', 'projects', 'project ideas', 'what should i build', 'practice project']],
    ['concepts', ['concepts', 'concept', 'topics', 'interview questions', 'doubts']],
    ['blueprint', ['blueprint', 'overview', 'roles', 'skills', 'career', 'careers', 'jobs']]
  ];

  function findSection(t) {
    for (var i = 0; i < SECTION_WORDS.length; i++) if (any(t, SECTION_WORDS[i][1])) return SECTION_WORDS[i][0];
    return null;
  }

  /* ---------- chit-chat ---------- */
  function help() {
    botSay('Here is what I can do:\n**Choose:** say **help me choose** for a 4-question quiz.\n**Explore:** pick a domain, then see its **blueprint**, **roadmap**, **concepts**, **projects** and **certifications**.\n**Ask:** type a question like "what is mqtt?" or "devops roadmap".\n**Relax:** say **joke**. I also add one after every few answers.', [
      { label: 'Domains', fn: function () { addUser('Domains'); showDomains(); } },
      { label: 'Help me choose', fn: function () { addUser('Help me choose'); startChoose(); } }
    ]);
  }

  function fallback() {
    var items;
    if (cur) {
      items = cur.concepts.slice(0, 3).map(function (c) {
        return { label: c.q, fn: function () { addUser(c.q); showConcept(cur, c); } };
      });
      botSay('I do not know that one yet. Try one of these ' + cur.name + ' concepts, or say **domains**, **roadmap** or **joke**.', items, { sticky: true });
    } else {
      botSay('I do not know that one yet. Pick a domain to start, or say **help me choose**.', domainButtons(selectDomain), { sticky: true });
    }
  }

  /* ---------- routing ---------- */
  function reply(raw) {
    var t = norm(raw);
    if (!t) return;

    if (choose) { chooseTyped(t); return; }

    if (any(t, ['help me choose', 'choose', 'which domain', 'which field', 'suggest a domain', 'recommend a domain', 'what should i learn', 'which career', 'confused', 'not sure'])) {
      startChoose(); return;
    }
    if (any(t, ['help', 'what can you do', 'commands', 'how to use'])) { help(); return; }
    if (any(t, ['domains', 'all domains', 'menu', 'switch domain', 'change domain', 'other domains', 'fields'])) { showDomains(); return; }

    if (any(t, ['joke', 'jokes', 'make me laugh', 'funny', 'laugh'])) { tellJoke(detectDomain(t) || cur); return; }

    var sec = findSection(t);
    if (sec) {
      var d = detectDomain(t) || cur;
      if (d) showSection(sec, d); else askDomain(sec);
      return;
    }

    var ex = exactDomain(t);
    if (ex) { selectDomain(ex); return; }

    var hit = findConcept(t);
    if (hit) { showConcept(hit.d, hit.c); return; }

    var dom = detectDomain(t);
    if (dom) { selectDomain(dom); return; }

    if (any(t, ['who are you', 'your name', 'about you'])) {
      botSay('I am **TechPath Bot**, a small project that helps freshers pick a tech domain and shows the blueprint, roadmap, concepts, projects and certifications for it, with jokes in between.'); return;
    }
    if (any(t, ['thanks', 'thank you', 'thx', 'ty'])) {
      botSay('You are welcome! Want to see a roadmap, a project idea or a joke next?'); return;
    }
    if (any(t, ['bye', 'goodbye', 'see you'])) {
      botSay('Bye! Come back any time. Pick one project and finish it, that matters more than any plan.'); return;
    }
    if (t.split(' ').length <= 3 && any(t, ['hi', 'hii', 'hello', 'hey', 'vanakkam', 'good morning', 'good afternoon', 'good evening'])) {
      botSay('Hello! Shall I help you choose a domain, or do you already have one in mind?', [
        { label: 'Help me choose', fn: function () { addUser('Help me choose'); startChoose(); } },
        { label: 'Domains', fn: function () { addUser('Domains'); showDomains(); } }
      ]); return;
    }
    fallback();
  }

  function send(text) {
    text = text.trim();
    if (!text) return;
    addUser(text);
    reply(text);
  }

  /* ---------- wiring ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = '';
    send(v);
  });

  Array.prototype.forEach.call(document.querySelectorAll('.chips button'), function (b) {
    b.addEventListener('click', function () { send(b.getAttribute('data-say')); input.focus(); });
  });

  pill.addEventListener('click', function () { addUser('Domains'); showDomains(); });

  botSay('Hi, I am **TechPath Bot**. I help you **choose a tech domain**, then show its **blueprint, roadmap, concepts, projects and certifications**. I will add a **joke** now and then.\n\nNot sure where to start? Take the 4-question quiz, or browse the domains.', [
    { label: 'Help me choose', fn: function () { addUser('Help me choose'); startChoose(); } },
    { label: 'Browse domains', fn: function () { addUser('Domains'); showDomains(); } }
  ]);
})();
