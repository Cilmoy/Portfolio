{
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeHref = h => { const v = String(h ?? ""); return /^(https?:\/\/|mailto:|#|[A-Za-z0-9_.\/-]+(#[A-Za-z0-9_-]*)?$)/.test(v) && !/^javascript:/i.test(v) ? esc(v) : "#"; };
const root = document.documentElement, page = document.body.dataset.page, main = document.getElementById("main");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} } };

const navHtml = C => `<nav aria-label="Site"><div class="wrap"><a class="brand" href="index.html">${esc(C.site.name)}</a>${C.site.nav.map(n => `<a href="${safeHref(n.href)}"${n.href === page + ".html" ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`).join("")}</div></nav>`;
const footHtml = C => `<footer class="band"><div class="wrap">${esc(C.site.footer)}</div></footer>`;
const btn = (b, i) => `<a class="btn${b.style || i === 0 ? " solid" : ""}" href="${safeHref(b.href)}">${esc(b.label)}</a>`;
const setMeta = (title, desc) => { document.title = title; const m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute("content", desc); };
const list = (a, f) => (a || []).map(f).join("");
const mailHref = C => { const c = C.site.contact; return safeHref(`mailto:${c.email}?subject=${encodeURIComponent(c.subject || "")}`); };
const contactBtn = (C, cls = "btn solid") => `<a class="${cls}" href="${mailHref(C)}">${esc(C.site.contact.label)}</a>`;

function prodHtml(p, locked) {
  const g = p.gate;
  const inner = `<div class="wrap">
    <div class="ph"><div>${p.icon ? `<div class="apphead"><img src="${safeHref(p.icon.src)}" alt="${esc(p.icon.alt)}" width="64" height="64"><span class="label">${esc(p.label)}</span></div>` : `<span class="label">${esc(p.label)}</span>`}<h2 id="${esc(p.key)}h">${esc(p.name)}<span class="mute">${esc(p.headlineRest)}</span></h2><p class="tag">${esc(p.tagline)}</p></div>
      <div class="cta">${p.links.map((b, i) => btn({ ...b, style: i === 0 ? "solid" : "" }, i)).join("")}</div></div>
    ${p.shots && p.shots.length ? `<div class="shots" role="group" aria-label="${esc(p.shotsTitle || p.name)}">${list(p.shots, s => `<figure><div class="${p.shotsFrame === "browser" ? "browser" : "ipad"}"><img src="${safeHref(s.src)}"${s.srcset ? ` srcset="${s.srcset.map(x => `${safeHref(x.src)} ${+x.w}w`).join(", ")}" sizes="(max-width: 600px) 100vw, 45vw"` : ""} alt="${esc(s.alt)}" width="${+s.width || 1600}" height="${+s.height || 1117}" loading="lazy" decoding="async"></div>${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>`)}</div>` : ""}
    <div class="grid2"><div class="card problem"><h3>${esc(p.problemTitle)}</h3>${list(p.problem, t => `<p>${esc(t)}</p>`)}
      <h3 style="margin-top:18px">${esc(p.roleTitle)}</h3><p style="margin:0">${esc(p.role)}</p></div>
      <div><h3 style="margin-bottom:12px">${esc(p.featuresTitle)}</h3><div class="feats">${list(p.features, f => `<div class="feat"><b>${esc(f.title)}</b><p>${esc(f.text)}</p></div>`)}</div></div></div>
    <div class="arch" id="${esc(p.key)}-arch"><div class="board" data-p="${esc(p.id)}" style="grid-template-columns:repeat(${+p.architecture.columns || 3},minmax(0,1fr))"></div><div class="card detail" id="${esc(p.key)}-detail" aria-live="polite"></div></div>
    <div class="stack3"><div class="card" id="${esc(p.key)}-stack"><h3>${esc(p.stackTitle)}</h3><div class="pills">${list(p.stack, s => `<span>${esc(s)}</span>`)}</div></div>
      <div class="card" id="${esc(p.key)}-tests"><h3>${esc(p.testsTitle)}</h3><ul class="rows">${list(p.tests, t => `<li><b>${esc(t.title)}</b><span>${esc(t.text)}</span></li>`)}</ul></div>
      <div class="card" id="${esc(p.key)}-scope"><h3>${esc(p.scopeTitle)}</h3><p>${esc(p.scope)}</p><p class="mute" style="margin:0">${esc(p.status)}</p></div></div>
    ${p.releases && p.releases.length ? `<div class="card rel" id="${esc(p.key)}-releases"><div class="relhead"><h3>${esc(p.releasesTitle)}</h3>${p.releasesLink ? `<a href="${safeHref(p.releasesLink.href)}">${esc(p.releasesLink.label)}</a>` : ""}</div>
      <ul class="rows">${list(p.releases, r => `<li><b>${esc(r.version)}<span class="mute">${esc(r.date)}</span></b><span>${esc(r.text)}</span></li>`)}</ul></div>` : ""}
  </div>`;
  const gate = g ? `<div class="gate"><div class="dlg" role="dialog" aria-labelledby="${esc(p.key)}-gt" aria-describedby="${esc(p.key)}-gb">
      <div class="who">${p.icon ? `<img class="ic" src="${safeHref(p.icon.src)}" alt="" width="52" height="52">` : `<div class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4" width="13" height="10" rx="1.5"/><path d="M7 18h5M9.5 14v4"/><rect x="15" y="9" width="6" height="11" rx="1.5"/></svg></div>`}<h3 id="${esc(p.key)}-gt">${esc(g.title)}</h3></div>
      <p id="${esc(p.key)}-gb">${esc(g.body)}</p>
      <div class="fp"><span>${esc(g.deviceLabel)}</span>${esc(g.deviceValue)}</div>
      <div class="acts"><button class="btn" type="button" data-act="skip">${esc(g.skip)}</button><button class="btn solid" type="button" data-act="yes">${esc(g.accept)}</button></div>
      <p class="status" role="status"></p><div class="bar" aria-hidden="true"><i></i></div></div></div>` : "";
  return `<section class="band prod ${esc(p.key)}${g && locked ? " locked" : ""}" id="${esc(p.id)}" data-z="${esc(p.key)}" aria-labelledby="${esc(p.key)}h">${g ? `<div class="fs-inner"${locked ? " inert" : ""}>${inner}</div>${gate}` : inner}</section>`;
}

function wireGate(p) {
  const sec = document.getElementById(p.id), g = p.gate; if (!g || !sec.classList.contains("locked")) return;
  const dlg = sec.querySelector(".dlg"), st = dlg.querySelector(".status"), bar = dlg.querySelector(".bar i"), acts = dlg.querySelector(".acts"), inner = sec.querySelector(".fs-inner");
  const open = () => { sec.classList.remove("locked"); inner.removeAttribute("inert"); store.set("fs-ok", "1"); const h = document.getElementById(p.key + "h"); h.tabIndex = -1; h.focus({ preventScroll: true }); };
  acts.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.act === "skip" || calm) return open();
    acts.querySelectorAll("button").forEach(x => x.disabled = true);
    st.textContent = g.connecting; bar.style.width = "100%";
    setTimeout(() => { st.textContent = g.connected; setTimeout(open, 300); }, 800);
  });
}

function wireArch(p, draws) {
  const cfg = p.architecture, board = document.querySelector(`.board[data-p="${p.id}"]`), det = document.getElementById(p.key + "-detail");
  board.innerHTML = `<svg aria-hidden="true"></svg>` + list(cfg.edges, e => e.label ? `<span class="elabel" aria-hidden="true">${esc(e.label)}</span>` : "") + list(cfg.nodes, n => `<button class="node" type="button" data-id="${esc(n.id)}" aria-pressed="false" style="grid-column:${+n.col};grid-row:${+n.row}"><b>${esc(n.title)}</b><small>${esc(n.sub)}</small></button>`);
  const svg = board.querySelector("svg");
  const pick = id => { const n = cfg.nodes.find(x => x.id === id); if (!n) return;
    board.querySelectorAll(".node").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false"));
    det.innerHTML = `<div class="k">${esc(n.kicker)}</div><h3>${esc(n.heading)}</h3><p>${esc(n.text)}</p><div class="decide"><b>${esc(cfg.decisionLabel)}</b><p style="margin:4px 0 0">${esc(n.decision)}</p></div><p class="mute" style="font-size:14px;margin:12px 0 0">${esc(cfg.hint)}</p>`; };
  board.addEventListener("click", e => { const b = e.target.closest(".node"); if (b) pick(b.dataset.id); });
  let raf = 0;
  const labels = [...board.querySelectorAll(".elabel")];
  const draw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const bb = board.getBoundingClientRect();
    const boxes = [...board.querySelectorAll(".node")].map(el => { const r = el.getBoundingClientRect(); return { id: el.dataset.id, l: r.left - bb.left, t: r.top - bb.top, w: r.width, h: r.height }; });
    const pt = id => { const r = boxes.find(x => x.id === id); return r ? [Math.round(r.l + r.w / 2), Math.round(r.t + r.h / 2)] : null; };
    const hits = (x, y, w, h) => x < 2 || y < 2 || x + w > bb.width - 2 || y + h > bb.height - 2 || boxes.some(r => x < r.l + r.w + 4 && x + w > r.l - 4 && y < r.t + r.h + 4 && y + h > r.t - 4);
    let li = 0, lines = "";
    for (const e of cfg.edges) { const a = pt(e.from), b = pt(e.to); if (!a || !b) continue;
      lines += `<line${e.dashed ? ' class="dash"' : ""} x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
      if (!e.label) continue;
      const el = labels[li++], w = el.offsetWidth, h = el.offsetHeight, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      const across = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]);
      const tries = [[0, 0]];
      for (let d = 8; d <= 160; d += 8) tries.push(across ? [0, -d] : [d, 0], across ? [0, d] : [-d, 0]);
      let spot = tries.find(([dx, dy]) => !hits(mx + dx - w / 2, my + dy - h / 2, w, h)) || [0, 0];
      el.style.transform = `translate(${Math.round(mx + spot[0] - w / 2)}px,${Math.round(my + spot[1] - h / 2)}px)`;
    }
    svg.innerHTML = lines; }); };
  new ResizeObserver(draw).observe(board); draws.push(draw);
  pick(cfg.start);
}

function renderHome(C) {
  const H = C.home, M = C.matrix, P = C.projects, W = C.how, A = C.homeAbout;
  setMeta(H.pageTitle, H.metaDescription);
  const locked = !calm && store.get("fs-ok") !== "1";
  const hero = `<header class="band" data-z="home"><div class="wrap hero"><div>
    <h1>${esc(H.headline)}</h1><p class="lede">${esc(H.intro)}</p><p class="mute">${esc(H.note)}</p>
    <div class="cta">${contactBtn(C)}${list(H.buttons, b => btn(b, 1).replace("btn solid", "btn"))}</div></div>
    <div class="doors"><p class="mute" style="margin:0">${esc(H.doorsLabel)}</p>${list(H.doors, d => `<a class="door ${d.key === "fs" ? "fs" : "bt"}" href="${safeHref(d.href)}">${d.icon ? `<img class="dicon" src="${safeHref(d.icon)}" alt="" width="56" height="56">` : ""}<small>${esc(d.label)}</small><b>${esc(d.title)}</b><span>${esc(d.sub)}</span></a>`)}</div></div></header>`;
  const tick = (target, p, name) => target ? `<a class="tick ${esc(p.key)}" href="#${esc(target)}" aria-label="${esc(p.name)}: ${esc(name)}">✓</a>` : "";
  const skills = `<section class="band sheet" id="skills" data-z="home" aria-labelledby="mxh"><div class="wrap"><header><h2 id="mxh">${esc(M.title)}</h2>
      <div class="chips" role="group" aria-label="Filter"><button class="chip" type="button" data-g="all" aria-pressed="true">${esc(M.allLabel)}</button>${list(M.groups, g => `<button class="chip" type="button" data-g="${esc(g.id)}" aria-pressed="false">${esc(g.label)}</button>`)}</div></header>
      <div class="scroll"><table class="mx"><thead><tr><th scope="col">${esc(M.skillHeading)}</th>${list(P, p => `<th class="c" scope="col">${esc(p.name)}</th>`)}</tr></thead>
      <tbody id="mxb">${list(M.rows, r => `<tr data-g="${esc(r.group)}"><td>${esc(r.name)}${r.detail ? `<small>${esc(r.detail)}</small>` : ""}</td>${list(P, p => `<td class="c">${tick(r[p.id], p, r.name)}</td>`)}</tr>`)}</tbody></table></div>
      <p class="legend">${esc(M.hint)}</p></div></section>`;
  const how = `<section class="band how" id="how" data-z="home" aria-labelledby="howh"><div class="wrap"><h2 id="howh">${esc(W.title)}</h2><p class="mute" style="margin-top:12px">${esc(W.intro)}</p>
    <div class="steps" role="tablist" aria-label="${esc(W.title)}" id="steps">${list(W.steps, (x, i) => `<button class="step" type="button" role="tab" id="st${i}" aria-selected="${i ? "false" : "true"}" tabindex="${i ? -1 : 0}" aria-controls="stepbody"><b>${i + 1}. ${esc(x.title)}</b><span>${esc(x.sub)}</span></button>`)}</div>
    <div class="stepbody" role="tabpanel" id="stepbody"></div></div></section>`;
  const about = `<section class="band" id="about" data-z="home" aria-labelledby="abh"><div class="wrap about2"><div><h2 id="abh">${esc(A.title)}</h2><p style="margin-top:14px">${esc(A.text)}</p><div class="cta"><a class="btn" href="about.html">${esc(A.linkLabel)}</a></div></div>
    <div class="links">${list(A.links, l => `<a href="${safeHref(l.href)}">${esc(l.label)} <span>${esc(l.detail)}</span></a>`)}</div></div></section>`;
  main.innerHTML = navHtml(C) + hero + list(P, p => prodHtml(p, locked)) + skills + how + about + footHtml(C);

  const draws = [];
  P.forEach(p => { wireArch(p, draws); wireGate(p); });
  if (document.fonts) document.fonts.ready.then(() => draws.forEach(d => d()));

  const chips = [...document.querySelectorAll(".chip")], body = document.getElementById("mxb");
  chips.forEach(c => c.addEventListener("click", () => { chips.forEach(x => x.setAttribute("aria-pressed", x === c ? "true" : "false")); const g = c.dataset.g; body.querySelectorAll("tr").forEach(tr => tr.classList.toggle("off", g !== "all" && tr.dataset.g !== g)); }));

  const tabs = document.getElementById("steps"), sb = document.getElementById("stepbody");
  const show = i => { [...tabs.children].forEach((b, j) => { b.setAttribute("aria-selected", j === i ? "true" : "false"); b.tabIndex = j === i ? 0 : -1; }); sb.setAttribute("aria-labelledby", "st" + i);
    sb.innerHTML = `<ul>${list(W.steps[i].points, x => `<li>${esc(x)}</li>`)}</ul><p>${esc(W.steps[i].example)}</p>`; };
  tabs.addEventListener("click", e => { const b = e.target.closest(".step"); if (b) show(+b.id.slice(2)); });
  tabs.addEventListener("keydown", e => { const cur = [...tabs.children].findIndex(b => b.getAttribute("aria-selected") === "true"); const n = W.steps.length; let k;
    if (e.key === "ArrowRight") k = (cur + 1) % n; else if (e.key === "ArrowLeft") k = (cur + n - 1) % n; else return;
    e.preventDefault(); show(k); tabs.children[k].focus(); });
  show(0);

  // Theme follows whichever section crosses the middle of the screen.
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) root.dataset.zone = e.target.dataset.z; }), { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll("[data-z]").forEach(s => io.observe(s));
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
}

function renderAbout(C) {
  const A = C.about;
  setMeta(A.pageTitle, A.metaDescription);
  const hero = `<header class="band"><div class="wrap ab-hero"><div>
    <h1>${esc(A.name)}</h1><p class="ab-role">${esc(A.role)}</p><p class="mute" style="margin:0">${esc(A.location)}</p>
    <div class="ab-contact">${contactBtn(C)}<a class="mail" href="${mailHref(C)}">${esc(C.site.contact.email)}</a></div>
    <div class="bio">${list(A.bio, t => `<p>${esc(t)}</p>`)}</div><div class="cta" style="margin-top:8px"><a class="btn" href="${safeHref(A.experienceLink.href)}">${esc(A.experienceLink.label)}</a></div></div>
    <aside aria-labelledby="glh"><h3 id="glh" style="margin-bottom:12px">${esc(A.highlightsTitle)}</h3><div class="glance">${list(A.highlights, h => `<div><strong>${esc(h.value)}</strong><span>${esc(h.label)}</span></div>`)}</div></aside>
  </div></header>`;
  const more = `<section class="band" style="padding-top:0" aria-label="${esc(A.skillsTitle)}"><div class="wrap cols3">
    <div class="card"><h3 style="margin-bottom:12px">${esc(A.projectsTitle)}</h3><div class="plist">${list(A.projects, p => `<a href="${safeHref(p.href)}"><b>${esc(p.name)}</b><span>${esc(p.dates)}</span><p style="margin:4px 0 0">${esc(p.text)}</p></a>`)}</div></div>
    <div class="card"><h3 style="margin-bottom:12px">${esc(A.skillsTitle)}</h3><dl class="skills" style="margin:0">${list(A.skills, s => `<dt>${esc(s.label)}</dt><dd>${(s.items || []).map(esc).join(", ")}</dd>`)}</dl></div>
    <div class="card"><h3 style="margin-bottom:12px">${esc(A.educationTitle)}</h3><ul class="plain">${list(A.education, e => `<li>${esc(e)}</li>`)}</ul></div>
  </div></section>`;
  main.innerHTML = navHtml(C) + hero + more + footHtml(C);
}

function renderExperience(C) {
  const E = C.experiencePage;
  setMeta(E.pageTitle, E.metaDescription);
  const head = `<header class="band"><div class="wrap ex-head"><div><h1>${esc(E.title)}</h1><p class="lede">${esc(E.intro)}</p></div><div class="cta">${contactBtn(C)}</div></div></header>`;
  const roles = `<section class="band" style="padding-top:0" aria-labelledby="exh"><div class="wrap"><h2 id="exh" class="sr">${esc(E.title)}</h2><ol class="tl">${list(E.roles, x => `<li>
    <div class="when">${esc(x.dates)}${x.place ? `<small>${esc(x.place)}</small>` : ""}</div>
    <div>${x.tag ? `<span class="rtag">${esc(x.tag)}</span>` : ""}<h3>${esc(x.role)}</h3><div class="org">${esc(x.org)}</div>${x.points && x.points.length ? `<ul>${list(x.points, p => `<li>${esc(p)}</li>`)}</ul>` : ""}${x.link ? `<p style="margin:10px 0 0"><a href="${safeHref(x.link.href)}">${esc(x.link.label)}</a></p>` : ""}</div></li>`)}</ol></div></section>`;
  const more = `<section class="band" style="padding-top:0"><div class="wrap about2">
    <div class="card"><h3 style="margin-bottom:12px">${esc(E.earlierTitle)}</h3><ul class="plain">${list(E.earlier, e => `<li>${esc(e)}</li>`)}</ul></div>
    <div class="card"><h3 style="margin-bottom:12px">${esc(E.educationTitle)}</h3><ul class="plain">${list(E.education, e => `<li>${esc(e)}</li>`)}</ul></div></div></section>`;
  main.innerHTML = navHtml(C) + head + roles + more + footHtml(C);
}

fetch("content.json", { cache: "no-cache" })
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(C => { if (page === "about") renderAbout(C); else if (page === "experience") renderExperience(C); else renderHome(C); })
  .catch(() => { main.innerHTML = `<div class="band"><div class="wrap"><p class="err">This page loads its words from content.json and couldn't read it. View it through GitHub Pages or a local web server.</p></div></div>`; });
}
