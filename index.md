---
layout: homepage
---

<section id="about" class="page-section about-section">
<div class="hero-grid">
<div class="hero-main">
<div class="hero-heading-row">
<h1 class="hero-name">{{ site.title }}</h1>
<span class="hero-pill">
<span class="status-dot" aria-hidden="true"></span>
<span>{{ site.position }} · {{ site.affiliation_short | default: site.affiliation }}</span>
</span>
</div>

<div class="about-prose">
<p>I am currently a PhD student at the <a href="https://www.hku.hk/" target="_blank" rel="noopener">University of Hong Kong (HKU)</a>. I received my bachelor’s degree in Artificial Intelligence from <a href="https://english.hust.edu.cn/" target="_blank" rel="noopener">Huazhong University of Science and Technology (HUST)</a>.</p>
{% comment %}
Previous research experience (archived):
Before joining HKU, I worked with Prof. <a href="https://hangzhaomit.github.io/" target="_blank" rel="noopener">Hang Zhao</a> at <a href="https://www.tsinghua.edu.cn/en/" target="_blank" rel="noopener">Tsinghua University</a>, in close collaboration with <a href="https://yimingli-page.github.io/" target="_blank" rel="noopener">Yiming Li</a>, and with Prof. <a href="https://scholar.google.com.tw/citations?hl=zh-CN&user=NeKBuXEAAAAJ" target="_blank" rel="noopener">Yang Xiao</a> at HUST.
{% endcomment %}
</div>

<div class="contact-card">
<span class="contact-label">Contact</span>
<p class="contact-text">Off-screen, you’ll probably find me on a basketball or badminton court. On-screen, I’m always up for a chat about Physical AI, 3D/4D vision, or anything interesting—drop me a line at <a class="email-link" href="mailto:{{ site.email }}">{{ site.email }}</a> or <a class="email-link" href="mailto:{{ site.secondary_email }}">{{ site.secondary_email }}</a>.</p>
</div>

<div class="hero-links">
{% if site.google_scholar %}
<a class="social-pill" href="{{ site.google_scholar }}" target="_blank" rel="noopener">
<i class="ai ai-google-scholar" aria-hidden="true"></i>
<span>Google Scholar</span>
</a>
{% endif %}
{% if site.github_link %}
<a class="social-pill" href="{{ site.github_link }}" target="_blank" rel="noopener">
<i class="fab fa-github" aria-hidden="true"></i>
<span>GitHub</span>
</a>
{% endif %}
{% if site.cv_link %}
<a class="social-pill" href="{{ site.cv_link }}" target="_blank" rel="noopener">
<i class="ai ai-cv" aria-hidden="true"></i>
<span>CV</span>
</a>
{% endif %}
{% if site.email %}
<a class="social-pill" href="mailto:{{ site.email }}">
<i class="fa-regular fa-envelope" aria-hidden="true"></i>
<span>Email</span>
</a>
{% endif %}
</div>
</div>

{% if site.avatar %}
<div class="hero-avatar-col">
<div class="avatar-easter-egg" id="avatarEasterEgg" role="button" tabindex="0" aria-label="Toggle portrait photo" title="Hover or click me">
<img class="avatar-img avatar-primary" src="{{ site.avatar }}" alt="{{ site.title }}" />
{% if site.avatar_hover %}
<img class="avatar-img avatar-secondary" src="{{ site.avatar_hover }}" alt="{{ site.title }} smiling" />
<span class="avatar-hi-badge" aria-hidden="true">Hi! ✌️</span>
{% endif %}
</div>
</div>
{% endif %}
</div>
</section>

<section id="interests" class="page-section">
<div class="section-header">
<h2 class="section-title">Research Interests</h2>
</div>
<div class="interests-grid">
<button type="button" class="interest-card" data-jump-filter="physical-ai" title="View Physical AI publications">
<div class="interest-card-top">
<span class="interest-dot interest-dot-physical" aria-hidden="true"></span>
<h3 class="interest-title">Physical AI</h3>
<span class="interest-arrow" aria-hidden="true">↓</span>
</div>
<p class="interest-desc">Dexterous Manipulation, Tactile Sensing, World Models for Robotics.</p>
</button>

<button type="button" class="interest-card" data-jump-filter="3d-4d-perception" title="View 3D/4D Perception publications">
<div class="interest-card-top">
<span class="interest-dot interest-dot-perception" aria-hidden="true"></span>
<h3 class="interest-title">3D/4D Perception</h3>
<span class="interest-arrow" aria-hidden="true">↓</span>
</div>
<p class="interest-desc">Scene Understanding, Reconstruction, and Tracking.</p>
</button>
</div>
</section>

<section id="news" class="page-section">
<div class="section-header">
<h2 class="section-title">News</h2>
</div>
<div class="news-wrapper" id="newsWrapper">
<ul class="news-list" id="newsList">
<li><span class="news-date">Aug. 2026</span><span class="news-body">⭐ We release <a href="https://tsinghua-mars-lab.github.io/SLAMFormer-Infinity/" target="_blank" rel="noopener"><strong>SLAMFormer-Infinity</strong></a>.</span></li>
<li><span class="news-date">Jun. 2026</span><span class="news-body">🎉 <a href="https://tsinghua-mars-lab.github.io/SLAM-Former/" target="_blank" rel="noopener"><strong>SLAM-Former</strong></a> is accepted to ECCV 2026.</span></li>
<li><span class="news-date">Feb. 2026</span><span class="news-body">🎉 <a href="https://arxiv.org/abs/2603.27300" target="_blank" rel="noopener"><strong>Complet4R</strong></a> is accepted to CVPR 2026.</span></li>
<li><span class="news-date">Jan. 2026</span><span class="news-body">🎉 <a href="https://arxiv.org/abs/2510.13375" target="_blank" rel="noopener"><strong>DepthVLA</strong></a> is accepted to ICRA 2026.</span></li>
<li><span class="news-date">Oct. 2025</span><span class="news-body">⭐ We release <a href="https://arxiv.org/abs/2510.13375" target="_blank" rel="noopener"><strong>DepthVLA</strong></a>.</span></li>
<li><span class="news-date">Sep. 2025</span><span class="news-body">⭐ We release <a href="https://tsinghua-mars-lab.github.io/SLAM-Former/" target="_blank" rel="noopener"><strong>SLAM-Former</strong></a>.</span></li>
<li><span class="news-date">Jun. 2025</span><span class="news-body">🎉 <a href="https://zgchen33.github.io/LONG3R/" target="_blank" rel="noopener"><strong>LONG3R</strong></a> is accepted to ICCV 2025.</span></li>
<li><span class="news-date">Jan. 2025</span><span class="news-body">🎉 <a href="https://github.com/Tsinghua-MARS-Lab/TrackOcc" target="_blank" rel="noopener"><strong>TrackOcc</strong></a> is accepted to ICRA 2025.</span></li>
<li><span class="news-date">Nov. 2023</span><span class="news-body">🎉 <a href="https://github.com/zgchen33/MCGaze" target="_blank" rel="noopener"><strong>MCGaze</strong></a> is accepted to <em>IEEE Signal Processing Letters</em>.</span></li>
</ul>
<button type="button" class="news-toggle-btn" id="newsToggleBtn" hidden>Show all updates</button>
</div>
</section>

{% include_relative _includes/publications.md %}

<section id="services" class="page-section services-section">
<div class="section-header">
<h2 class="section-title">Services</h2>
</div>
<div class="service-row">
<span class="service-role">Reviewer</span>
<span class="service-venues">CVPR, ECCV, NeurIPS, IROS, IEEE RA-L, and others.</span>
</div>
</section>
