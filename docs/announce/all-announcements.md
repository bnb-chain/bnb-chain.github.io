---
title: "All announcements"
---

<!-- SuperIntern keeps this page up to date automatically. To change an announcement, edit it in the SuperIntern review queue — edits made directly to this file are replaced on the next update. -->

<style>
.si-roadmap { --si-brand: var(--doc-text-brand, var(--md-accent-fg-color)); --si-ok: #2EBD85; --si-info: var(--doc-support-info, #3B82F6); --si-muted: var(--doc-text-tertiary, var(--md-default-fg-color--light)); --si-line: var(--doc-border-3, var(--md-default-fg-color--lightest)); --si-card: var(--doc-layer-2, var(--md-code-bg-color)); --si-card-hover: var(--doc-layer-3, var(--md-code-bg-color)); --si-text: var(--doc-text-primary, var(--md-default-fg-color)); --si-text-2: var(--doc-text-secondary, var(--md-default-fg-color--light)); }
.md-typeset ol.si-timeline { list-style: none; margin: 16px 0 40px; padding: 0; position: relative; }
.md-typeset ol.si-timeline > li { margin: 0; padding: 0 0 20px 0; display: grid; grid-template-columns: 132px 28px 1fr; position: relative; }
.md-typeset ol.si-timeline > li p { margin: 0; }
.md-typeset ol.si-timeline > li::before { content: ""; position: absolute; left: 145px; top: 6px; bottom: -6px; width: 2px; background: var(--si-line); }
.md-typeset ol.si-timeline > li:last-child::before { display: none; }
.si-tl__date { text-align: right; padding-right: 4px; padding-top: 1px; }
.si-tl__date time { display: block; color: var(--si-text); font-weight: 500; font-size: 14px; }
.si-tl__date span { display: block; color: var(--si-muted); font-size: 12px; }
.si-tl__date .si-tl__network { color: var(--si-text); font-weight: 700; }
.si-tl__dot { position: relative; z-index: 1; width: 14px; height: 14px; margin: 4px auto 0; border-radius: 50%; background: var(--doc-bg-1, var(--md-default-bg-color)); border: 3px solid var(--si-muted); box-sizing: border-box; }
.si-tl--current .si-tl__dot { border-color: var(--si-ok); background: var(--si-ok); }
.si-tl--activated .si-tl__dot { border-color: var(--si-ok); }
.si-tl--upcoming .si-tl__dot { border-color: var(--si-brand); animation: si-pulse 2s infinite; }
@keyframes si-pulse { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--si-brand) 60%, transparent); } 70% { box-shadow: 0 0 0 10px transparent; } 100% { box-shadow: 0 0 0 0 transparent; } }
.md-typeset .si-tl__card { border: 1px solid var(--si-line); border-radius: 10px; background: var(--si-card); padding: 12px 16px; transition: border-color .15s; }
.md-typeset .si-tl__card:hover { border-color: var(--si-text-2); }
.si-tl--upcoming .si-tl__card { border-color: var(--si-brand); }
.si-tl--current .si-tl__card { border-color: color-mix(in srgb, var(--si-ok) 60%, transparent); }
.si-tl--superseded .si-tl__card { opacity: .72; }
.si-tl__head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.si-tl__version { font-size: 16px; font-weight: 600; color: var(--si-text); margin-right: 4px; }
.si-badge { display: inline-block; font-size: 11px; line-height: 18px; padding: 0 8px; border-radius: 999px; border: 1px solid var(--si-line); color: var(--si-text-2); white-space: nowrap; }
.si-badge--mandatory { border-color: color-mix(in srgb, var(--doc-support-warning-2, #FFA260) 70%, transparent); color: var(--doc-support-warning-2, #FFA260); }
.si-badge--recommended { border-color: color-mix(in srgb, var(--si-info) 70%, transparent); color: var(--si-info); }
.si-badge--fork { background: color-mix(in srgb, #8B5CF6 16%, transparent); border-color: color-mix(in srgb, #8B5CF6 70%, transparent); color: color-mix(in srgb, #8B5CF6 60%, var(--si-text)); font-weight: 600; }
.si-badge--upcoming { background: var(--si-brand); border-color: var(--si-brand); color: #1E2026; font-weight: 600; }
.si-badge--current, .si-badge--activated { background: color-mix(in srgb, var(--si-ok) 18%, transparent); border-color: var(--si-ok); color: var(--si-ok); font-weight: 600; }
.si-tl__countdown { margin-top: 6px; color: var(--si-brand); font-size: 13px; font-weight: 500; }
.md-typeset .si-tl__links { margin-top: 8px; font-size: 13px; }
.md-typeset .si-tl__links a { margin-right: 14px; }
@media (max-width: 767px) {
  .md-typeset ol.si-timeline > li { grid-template-columns: 24px 1fr; }
  .md-typeset ol.si-timeline > li::before { left: 11px; }
  .si-tl__date { grid-column: 2; grid-row: 1; text-align: left; display: flex; flex-wrap: wrap; gap: 2px 8px; margin-bottom: 6px; }
  .si-tl__dot { grid-column: 1; grid-row: 1; margin: 4px 0 0 4px; }
  .si-tl__card { grid-column: 2; }
}
.md-typeset .si-board { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin: 24px 0 36px; }
.md-typeset .si-board p { margin: 0; }
.md-typeset a.si-board__card { display: flex; flex-direction: column; gap: 6px; padding: 16px 18px; border-radius: 12px; border: 1px solid var(--si-line); background: var(--si-card); color: var(--si-text); transition: border-color .15s, transform .15s; }
.md-typeset a.si-board__card:hover { border-color: var(--si-text-2); text-decoration: none; transform: translateY(-1px); }
.md-typeset a.si-board__card--next { border-color: var(--si-brand); background: linear-gradient(135deg, color-mix(in srgb, var(--si-brand) 14%, transparent), transparent 65%), var(--si-card); }
.si-board__client { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--si-text-2); font-weight: 600; }
.si-board__row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 13px; color: var(--si-text-2); }
.si-board__row > span { flex: none; }
.si-board__row strong { font-size: 18px; color: var(--si-text); font-weight: 600; }
.si-board__count { font-size: 13px; font-weight: 500; color: var(--si-brand); }
.si-board__count--none { color: var(--si-muted); font-weight: 400; }
.md-typeset details.si-more { margin: -24px 0 40px 160px; border: 1px solid var(--si-line); border-radius: 10px; background: transparent; box-shadow: none; font-size: 14px; }
.md-typeset details.si-more > summary { padding: 10px 16px 10px 36px; background: transparent; color: var(--si-text-2); font-weight: 500; }
.md-typeset details.si-more > summary::before { left: 12px; top: 12px; background-color: var(--si-text-2); }
.md-typeset details.si-more > summary::after { display: none; }
.md-typeset details.si-more[open] > summary { border-bottom: 1px solid var(--si-line); }
.si-more__year { padding: 12px 16px 4px; font-size: 12px; font-weight: 600; letter-spacing: .08em; color: var(--si-muted); }
.md-typeset ul.si-more__list { list-style: none; margin: 0; padding: 0 8px 8px; }
.md-typeset ul.si-more__list > li { margin: 0; padding: 7px 8px; display: grid; grid-template-columns: 92px 1fr auto; gap: 12px; align-items: center; border-radius: 6px; }
.md-typeset ul.si-more__list > li:hover { background: var(--si-card); }
.md-typeset ul.si-more__list > li p { margin: 0; }
.si-more__date { color: var(--si-text-2); font-size: 13px; }
.si-more__version { color: var(--si-text); font-weight: 600; }
.si-more__what { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; } .si-more__version { margin-right: 4px; }
.md-typeset .si-more__links { font-size: 13px; white-space: nowrap; }
.md-typeset .si-more__links a { margin-left: 10px; }
@media (max-width: 767px) {
  .md-typeset details.si-more { margin-left: 0; margin-top: -8px; }
  .md-typeset ul.si-more__list > li { grid-template-columns: 1fr auto; }
  .si-more__what, .md-typeset .si-more__links { grid-column: 1 / -1; }
  .md-typeset .si-more__links a { margin: 0 12px 0 0; }
}
.si-badge--client { color: var(--si-text); font-weight: 600; }
.si-more__title { color: var(--si-text-2); font-size: 13px; margin-right: 4px; }
.md-typeset .si-archive ul.si-more__list { padding: 0 0 8px; }
.md-typeset .si-archive .si-more__year { padding-left: 8px; }
.md-typeset .si-filter { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 8px; }
.md-typeset .si-filter[hidden], .md-typeset .si-roadmap [hidden] { display: none; }
.md-typeset .si-filter button { font: inherit; font-size: 13px; padding: 4px 14px; border-radius: 999px; border: 1px solid var(--si-line); background: transparent; color: var(--si-text-2); cursor: pointer; }
.md-typeset .si-filter button[aria-pressed="true"] { border-color: var(--si-brand); color: var(--si-text); background: color-mix(in srgb, var(--si-brand) 14%, transparent); }
</style>

# All announcements

Every release and hardfork announcement, newest first. The [Roadmap & Releases](./roadmap.md) page shows which version to run on each client now.

<div class="si-roadmap si-archive" markdown="1">

<div class="si-filter" hidden>
<button type="button" data-si-filter="" aria-pressed="true">All</button>
<button type="button" data-si-filter="bsc-geth" aria-pressed="false">BSC (geth)</button>
<button type="button" data-si-filter="bsc-reth" aria-pressed="false">BSC-Reth</button>
<button type="button" data-si-filter="opbnb" aria-pressed="false">opBNB</button>
</div>

<div class="si-more__year">Mainnet date to be announced</div>
<ul class="si-more__list" markdown="1">
<li markdown="1" data-si-client="bsc-reth"><span class="si-more__date">Mainnet activation<br>TBA</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC-Reth</span><span class="si-more__version">Version to be announced</span><span class="si-more__title">Hooke Upgrade of BSC</span><span class="si-badge si-badge--upcoming">Upcoming</span><span class="si-badge">Hardfork</span></span><span class="si-more__links" markdown="span">[Announcement](./hooke-bsc.md)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>TBA</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">Version to be announced</span><span class="si-more__title">Hooke Upgrade of BSC</span><span class="si-badge si-badge--upcoming">Upcoming</span><span class="si-badge">Hardfork</span></span><span class="si-more__links" markdown="span">[Announcement](./hooke-bsc.md)</span></li>
</ul>
<div class="si-more__year">2027</div>
<ul class="si-more__list" markdown="1">
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet validator upgrade deadline<br>3 Jan 2027</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.8.3</span><span class="si-badge si-badge--upcoming">Upcoming</span><span class="si-badge">Release</span><span class="si-badge si-badge--mandatory">Mandatory for mainnet validators</span></span><span class="si-more__links" markdown="span">[Details](./bsc-mainnet-mandatory-v183-upgrade-for-validators.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.3)</span></li>
</ul>
<div class="si-more__year">2026</div>
<ul class="si-more__list" markdown="1">
<li markdown="1" data-si-client="bsc-reth"><span class="si-more__date">Chapel Testnet activation<br>21 Dec 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC-Reth</span><span class="si-more__version">v1.0.1</span><span class="si-more__title">Hooke Upgrade of BSC</span><span class="si-badge si-badge--activated">Activated</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./hooke-bsc.md) [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v1.0.1)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Chapel Testnet activation<br>21 Dec 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.8.3</span><span class="si-more__title">Hooke Upgrade of BSC</span><span class="si-badge si-badge--activated">Activated</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./hooke-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.3)</span></li>
<li markdown="1" data-si-client="bsc-reth"><span class="si-more__date">Released<br>9 Dec 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC-Reth</span><span class="si-more__version">v1.0.0</span><span class="si-badge si-badge--current">Current</span><span class="si-badge">Release</span></span><span class="si-more__links" markdown="span">[Details](./reth-bsc-v100.md) [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v1.0.0)</span></li>
<li markdown="1" data-si-client="bsc-reth"><span class="si-more__date">Mainnet activation<br>8 Dec 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC-Reth</span><span class="si-more__version">v0.1.4</span><span class="si-more__title">Jenner Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./jenner-bsc.md) [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v0.1.4)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>8 Dec 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.8.2</span><span class="si-more__title">Jenner Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./jenner-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Released<br>3 Dec 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.8.2-hotfix</span><span class="si-badge si-badge--current">Current</span><span class="si-badge">Release</span><span class="si-badge si-badge--recommended">Recommended</span></span><span class="si-more__links" markdown="span">[Details](./bsc-v182-hotfix.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.8.2-hotfix)</span></li>
<li markdown="1" data-si-client="bsc-reth"><span class="si-more__date">Released<br>6 Nov 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC-Reth</span><span class="si-more__version">v0.1.4-hotfix</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Release</span><span class="si-badge si-badge--recommended">Recommended</span></span><span class="si-more__links" markdown="span">[Details](./reth-bsc-v014-hotfix.md) [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v0.1.4-hotfix)</span></li>
<li markdown="1" data-si-client="opbnb"><span class="si-more__date">Released<br>26 Aug 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">opBNB</span><span class="si-more__version">op-node v0.5.6 / op-geth v0.5.11</span><span class="si-more__title">opBNB v0.5.6</span><span class="si-badge si-badge--current">Current</span><span class="si-badge">Release</span></span><span class="si-more__links" markdown="span">[Details](./opbnb-v056.md) [Release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.5.6)</span></li>
<li markdown="1" data-si-client="bsc-reth"><span class="si-more__date">Mainnet activation<br>25 Aug 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC-Reth</span><span class="si-more__version">v0.1.1</span><span class="si-more__title">Pasteur Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./pasteur-bsc.md) [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v0.1.1)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>25 Aug 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.7.7</span><span class="si-more__title">Pasteur Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./pasteur-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.7.7)</span></li>
<li markdown="1" data-si-client="bsc-reth"><span class="si-more__date">Mainnet activation<br>28 Apr 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC-Reth</span><span class="si-more__version">v0.0.9-beta</span><span class="si-more__title">Mendel Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./mendel-bsc.md) [Release notes](https://github.com/bnb-chain/reth-bsc/releases/tag/v0.0.9-beta)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>28 Apr 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.7.2</span><span class="si-more__title">Mendel Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./mendel-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.7.2)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>14 Jan 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.6.4</span><span class="si-more__title">Fermi Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./fermi-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.6.4)</span></li>
<li markdown="1" data-si-client="opbnb"><span class="si-more__date">Mainnet activation<br>7 Jan 2026</span><span class="si-more__what"><span class="si-badge si-badge--client">opBNB</span><span class="si-more__version">op-node v0.5.5 / op-geth v0.5.9</span><span class="si-more__title">Fourier Upgrade of opBNB</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./fourier-opbnb.md) [Release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.5.5)</span></li>
</ul>
<div class="si-more__year">2025</div>
<ul class="si-more__list" markdown="1">
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>30 Jun 2025</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.5.16</span><span class="si-more__title">Maxwell Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./maxwell-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.5.16)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>29 Apr 2025</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.5.10</span><span class="si-more__title">Lorentz Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./lorentz-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.5.10)</span></li>
<li markdown="1" data-si-client="opbnb"><span class="si-more__date">Mainnet activation<br>21 Apr 2025</span><span class="si-more__what"><span class="si-badge si-badge--client">opBNB</span><span class="si-more__version">op-node v0.5.3-hotfix / op-geth v0.5.7</span><span class="si-more__title">Volta Upgrade of opBNB</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./volta-opbnb.md) [Release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.5.3-hotfix)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>20 Mar 2025</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.5.7</span><span class="si-more__title">Pascal Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./pascal-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.5.7)</span></li>
</ul>
<div class="si-more__year">2024</div>
<ul class="si-more__list" markdown="1">
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>26 Sep 2024</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.4.14</span><span class="si-more__title">Bohr Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./bohr-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.4.14)</span></li>
<li markdown="1" data-si-client="opbnb"><span class="si-more__date">Mainnet activation<br>24 Sep 2024</span><span class="si-more__what"><span class="si-badge si-badge--client">opBNB</span><span class="si-more__version">v0.5.0</span><span class="si-more__title">Fjord Upgrade of opBNB</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./fjord-opbnb.md) [Release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.5.0)</span></li>
<li markdown="1" data-si-client="opbnb"><span class="si-more__date">Mainnet activation<br>27 Aug 2024</span><span class="si-more__what"><span class="si-badge si-badge--client">opBNB</span><span class="si-more__version">op-node v0.4.4 / op-geth v0.4.5</span><span class="si-more__title">Wright Upgrade of opBNB</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./wright-opbnb.md) [Release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.4.4)</span></li>
<li markdown="1" data-si-client="opbnb"><span class="si-more__date">Mainnet activation<br>20 Jun 2024</span><span class="si-more__what"><span class="si-badge si-badge--client">opBNB</span><span class="si-more__version">v0.4.2</span><span class="si-more__title">Haber Upgrade of opBNB</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./haber-opbnb.md) [Release notes](https://github.com/bnb-chain/opbnb/releases/tag/v0.4.2)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>20 Jun 2024</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.4.8</span><span class="si-more__title">Haber Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./haber-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.4.8)</span></li>
<li markdown="1" data-si-client="bsc-geth"><span class="si-more__date">Mainnet activation<br>18 Apr 2024</span><span class="si-more__what"><span class="si-badge si-badge--client">BSC (geth)</span><span class="si-more__version">v1.3.13</span><span class="si-more__title">Feynman Upgrade of BSC</span><span class="si-badge si-badge--superseded">Superseded</span><span class="si-badge">Hardfork</span><span class="si-badge si-badge--mandatory">Mandatory</span></span><span class="si-more__links" markdown="span">[Announcement](./feynman-bsc.md) [Release notes](https://github.com/bnb-chain/bsc/releases/tag/v1.3.13)</span></li>
</ul>

</div>
