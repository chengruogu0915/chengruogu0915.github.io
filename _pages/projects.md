---
layout: section
title: "Projects"
section_num: "§ 02"
rubric: "Selected Systems & Datasets"
subtitle: "Deep dives into formal derivation pre-pretraining and unified multimodal geometric problem solving."
permalink: /projects/
author_profile: false
---

<nav class="ed-proj-jump" aria-label="Project Jump Links">
  <a class="ed-pill" href="#logic-before-language">01 · Logic Before Language</a>
  <a class="ed-pill" href="#geouni">02 · GeoUni</a>
  <a class="ed-pill" href="#dfe-gps">03 · DFE-GPS</a>
</nav>

<article id="logic-before-language" class="ed-proj-card">
  <div class="ed-proj-card__head">
    <span class="ed-mono-tag">PROJECT 01 · NEURO-SYMBOLIC PRE-PRETRAINING</span>
    <h2 class="ed-proj-card__title">Logic Before Language: Pre-pretraining on Formal Derivations Fosters Skill Acquisition and Compressibility</h2>
    <div class="ed-proj-metrics">
      <span class="ed-metric-chip">⊢ 100B-Token Scale</span>
      <span class="ed-metric-chip">−36B Tokens to 80% Acc.</span>
      <span class="ed-metric-chip">33% Sparsity Match</span>
    </div>
    <div class="ed-hero__actions">
      <a class="ed-pill ed-pill--primary" href="https://arxiv.org/abs/2608.03930" target="_blank" rel="noopener">Paper (arXiv) ↗</a>
      <a class="ed-pill" href="https://github.com/uos-nesy/DerivationTree" target="_blank" rel="noopener">Project &amp; Code ↗</a>
      <a class="ed-pill" href="https://huggingface.co/datasets/jokucheng/DerivationTree" target="_blank" rel="noopener">🤗 DerivationTree Dataset ↗</a>
    </div>
  </div>

  <figure class="ed-figure-plate">
    <img src="/images/Logic-pipeline.png" alt="Logic Before Language formal derivation generation pipeline" loading="lazy" />
    <figcaption>FIG. 1 · Backward derivation-tree generation, structure-preserving symbol renaming, and next-step derivation construction. (Click image to enlarge)</figcaption>
  </figure>

  <ul>
    <li>Proposed <strong>logic pre-pretraining (Logic-PPT)</strong>, leveraging formal logical derivations to imbue language models with richer structural and compositional biases prior to natural language pretraining.</li>
    <li>Demonstrated markedly faster skill acquisition at the 100B-token scale, reaching 80% accuracy on downstream linguistic tasks with <strong>36B fewer training tokens</strong> than standard random initialization.</li>
    <li>Showed that logic pre-pretraining induces a lower-rank, spectrally concentrated representation space and improves model compressibility, matching dense baseline performance at approximately <strong>33% sparsity</strong>.</li>
  </ul>
</article>

<article id="geouni" class="ed-proj-card">
  <div class="ed-proj-card__head">
    <span class="ed-mono-tag">PROJECT 02 · ACM MULTIMEDIA 2025</span>
    <h2 class="ed-proj-card__title">GeoUni: A Unified Model for Generating Geometry Diagrams, Problems and Problem Solutions</h2>
    <div class="ed-proj-metrics">
      <span class="ed-metric-chip">◯ Unified Generation &amp; Solving</span>
      <span class="ed-metric-chip">Geo-MAGVIT Tokenizer</span>
      <span class="ed-metric-chip">GRPO + LoRA Adapter</span>
    </div>
    <div class="ed-hero__actions">
      <a class="ed-pill ed-pill--primary" href="https://dl.acm.org/doi/10.1145/3746027.3754965" target="_blank" rel="noopener">Paper (ACM MM) ↗</a>
      <a class="ed-pill" href="https://github.com/chengruogu0915/GeoUni" target="_blank" rel="noopener">Project Homepage ↗</a>
      <a class="ed-pill" href="https://www.youtube.com/watch?v=aEnqwphj1Hw" target="_blank" rel="noopener">Demo Video ↗</a>
    </div>
  </div>

  <figure class="ed-figure-plate">
    <img src="/images/overviewgeoouni.png" alt="GeoUni architecture overview" loading="lazy" />
    <figcaption>FIG. 2 · Unified multimodal architecture integrating Geo-MAGVIT diagram tokenization and LoRA-Reasoning adapters. (Click image to enlarge)</figcaption>
  </figure>

  <ul>
    <li>Proposed the first unified multimodal geometry expert model, <strong>GeoUni</strong>, capable of solving geometry problems, generating precise geometric diagrams from both formal and natural language, and creating curriculum-aligned geometry problems from knowledge points.</li>
    <li>Designed <strong>Geo-MAGVIT</strong> for geometric diagram tokenization—incorporating topo-structural awareness loss and text-region loss to substantially improve structural fidelity and label reconstruction.</li>
    <li>Combined GRPO and LoRA to train the <strong>Geo-Reasoning-Adapter</strong>, boosting multi-step geometric deduction within a unified backbone.</li>
    <li>Established novel diagram generation evaluation metrics—<strong>Geometry Semantic Matching Scores (GSMSs)</strong> and <strong>Geometry Pixel Matching Score (GPMS)</strong>—for rigorous diagram synthesis assessment.</li>
  </ul>
</article>

<article id="dfe-gps" class="ed-proj-card">
  <div class="ed-proj-card__head">
    <span class="ed-mono-tag">PROJECT 03 · ICASSP 2025</span>
    <h2 class="ed-proj-card__title">Diagram Formalization Enhanced Geometry Problem Solver (DFE-GPS)</h2>
    <div class="ed-proj-metrics">
      <span class="ed-metric-chip">△ 82.38% on FormalGeo7k</span>
      <span class="ed-metric-chip">SynthGeo228K Corpus</span>
      <span class="ed-metric-chip">Visual ↔ Formal CDL</span>
    </div>
    <div class="ed-hero__actions">
      <a class="ed-pill ed-pill--primary" href="https://arxiv.org/pdf/2409.04214" target="_blank" rel="noopener">Paper (PDF) ↗</a>
      <a class="ed-pill" href="https://github.com/zezeze97/DFE-GPS" target="_blank" rel="noopener">Project Homepage ↗</a>
      <a class="ed-pill" href="https://huggingface.co/datasets/JO-KU/SynthGeo228K" target="_blank" rel="noopener">🤗 SynthGeo228K Dataset ↗</a>
      <a class="ed-pill" href="https://www.youtube.com/watch?v=kI6_DDXweWE" target="_blank" rel="noopener">Demo Video ↗</a>
    </div>
  </div>

  <figure class="ed-figure-plate">
    <img src="/images/pipeline.png" alt="DFE-GPS pipeline diagram" loading="lazy" />
    <figcaption>FIG. 3 · Multimodal geometry problem solving enhanced via explicit diagram formalization. (Click image to enlarge)</figcaption>
  </figure>

  <ul>
    <li>Designed a multimodal framework integrating visual diagram representations and geometric formal languages (<code>consCDL</code> / <code>imgCDL</code>) to solve complex plane geometry problems.</li>
    <li>Constructed the large-scale synthetic geometry corpus <strong>SynthGeo228K</strong> to strengthen diagram parsing and structural grounding.</li>
    <li>Achieved <strong>82.38% accuracy</strong> on the FormalGeo7k benchmark, significantly outperforming existing multimodal and frontier language models including GPT-4.</li>
  </ul>
</article>
