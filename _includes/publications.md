<section id="publications" class="page-section publications-section">
<div class="pub-header-row">
<div class="pub-header-left">
<h2 class="section-title">Publications</h2>
<p class="pub-footnote">(*Equal contribution, †Corresponding authors)</p>
</div>
<div class="pub-filter-bar" role="tablist" aria-label="Filter publications by category">
<button type="button" class="pub-filter-btn is-active" data-filter="selected" role="tab" aria-selected="true">
<span>Selected</span>
<span class="filter-count" data-count-for="selected"></span>
</button>
<button type="button" class="pub-filter-btn" data-filter="physical-ai" role="tab" aria-selected="false">
<span class="filter-dot filter-dot-physical" aria-hidden="true"></span>
<span>Physical AI</span>
<span class="filter-count" data-count-for="physical-ai"></span>
</button>
<button type="button" class="pub-filter-btn" data-filter="3d-4d-perception" role="tab" aria-selected="false">
<span class="filter-dot filter-dot-perception" aria-hidden="true"></span>
<span>3D/4D Perception</span>
<span class="filter-count" data-count-for="3d-4d-perception"></span>
</button>
</div>
</div>

<ol class="pub-list" id="pubList">
{% for link in site.data.publications.main %}
{% assign cat_list = link.categories | join: "," %}
<li class="pub-item" data-selected="{{ link.selected | default: true }}" data-categories="{{ cat_list }}">
<article class="pub-card">
{% if link.image %}
<button type="button" class="pub-media-btn pub-media-{{ link.image_fit | default: 'contain' }}" data-lightbox-src="{{ link.image }}" data-lightbox-title="{{ link.title | escape }}" data-lightbox-venue="{{ link.conference | escape }}" aria-label="Enlarge teaser image for {{ link.title | escape }}">
<img src="{{ link.image }}" alt="{{ link.title | escape }} teaser" class="pub-teaser" loading="lazy" decoding="async" />
{% if link.conference_short %}
<span class="pub-venue-badge">{{ link.conference_short }}</span>
{% endif %}
<span class="pub-zoom-hint" aria-hidden="true">
<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
</span>
</button>
{% endif %}

<div class="pub-content">
<div class="pub-meta-row">
{% for cat in link.categories %}
{% if cat == "physical-ai" %}
<span class="pub-cat-pill"><span class="cat-dot cat-dot-physical" aria-hidden="true"></span>Physical AI</span>
{% elsif cat == "3d-4d-perception" %}
<span class="pub-cat-pill"><span class="cat-dot cat-dot-perception" aria-hidden="true"></span>3D/4D Perception</span>
{% endif %}
{% endfor %}
<span class="pub-venue-text">{{ link.conference }}</span>
</div>

<h3 class="pub-title">
{% if link.paper %}
<a href="{{ link.paper }}" target="_blank" rel="noopener">{{ link.title }}</a>
{% else %}
{{ link.title }}
{% endif %}
</h3>

<div class="pub-authors">{{ link.authors }}</div>

<div class="pub-actions">
{% if link.paper %}
<a href="{{ link.paper }}" class="action-pill" target="_blank" rel="noopener">
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
<span>Paper</span>
</a>
{% endif %}
{% if link.page %}
<a href="{{ link.page }}" class="action-pill" target="_blank" rel="noopener">
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
<span>Project</span>
</a>
{% endif %}
{% if link.code %}
<a href="{{ link.code }}" class="action-pill" target="_blank" rel="noopener">
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
<span>Code</span>
</a>
{% elsif link.hide_code != true %}
<button type="button" class="action-pill action-pill-disabled" disabled aria-disabled="true" title="Code not yet released">
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
<span>Code</span>
</button>
{% endif %}
{% if link.tldr %}
<button type="button" class="action-pill action-pill-toggle" data-drawer-toggle="tldr" aria-expanded="false">
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="14" y2="15"/></svg>
<span>TL;DR</span>
</button>
{% endif %}
{% if link.bibtex %}
<button type="button" class="action-pill action-pill-toggle" data-drawer-toggle="bibtex" aria-expanded="false">
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
<span>BibTeX</span>
</button>
{% endif %}
{% if link.notes %}
<span class="pub-note">{{ link.notes }}</span>
{% endif %}
</div>

{% if link.tldr %}
<div class="pub-drawer pub-tldr-drawer" data-drawer="tldr" hidden>
<p class="pub-tldr-text">{{ link.tldr }}</p>
</div>
{% endif %}

{% if link.bibtex %}
<div class="pub-drawer pub-bib-drawer" data-drawer="bibtex" hidden>
<div class="bib-toolbar">
<span class="bib-filename">citation.bib</span>
<button type="button" class="bib-copy-btn" data-copy-bib>Copy BibTeX</button>
</div>
<pre class="bib-code"><code>{{ link.bibtex | strip | escape }}</code></pre>
</div>
{% endif %}
</div>
</article>
</li>
{% endfor %}
</ol>
</section>
