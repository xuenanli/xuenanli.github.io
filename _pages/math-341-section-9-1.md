---
layout: lecture-note
permalink: /teaching/math-341/section-9-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "9.1"
title: Absolute Convergence
reading: Bartle & Sherbert, §9.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=283
exercise_set: math341_section_9_1
exercise_source: Bartle & Sherbert, §9.1, pp. 269–270
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=285
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#absolute">Absolute and conditional convergence</a></li>
    <li><a href="#grouping">Grouping consecutive terms</a></li>
    <li><a href="#rearrangements">Rearrangements</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>The alternating harmonic series \(1-\tfrac12+\tfrac13-\tfrac14+\cdots\) converges, but the harmonic series \(1+\tfrac12+\tfrac13+\tfrac14+\cdots\) diverges. Taking absolute values removes the cancellation between terms. Throughout this section \(s_n=\sum_{k=1}^n x_k\).</p>

## Absolute and conditional convergence {#absolute}

<section class="result" id="types">
  <h3>Definition 9.1.1. Two kinds of convergence</h3>
  <p>The series \(\sum x_n\) converges <strong>absolutely</strong> if \(\sum |x_n|\) has a finite sum. It converges **conditionally** if \(\sum x_n\) has a finite sum and \(\sum |x_n|\) diverges.</p>
  <p>The alternating harmonic series is conditionally convergent. For nonnegative terms, convergence and absolute convergence coincide.</p>
</section>

<section class="result" id="absolute-implies">
  <h3>Theorem 9.1.2. Absolute convergence implies convergence</h3>
  <p>If \(\sum |x_n|\) converges, then \(\sum x_n\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.1.2</span></summary>
    <div class="proof">
      <p>Given \(\varepsilon&gt;0\), the Cauchy criterion for \(\sum |x_n|\) gives \(N\) such that whenever \(m&gt;n\ge N\),</p>
      \[|s_m-s_n|=\left|\sum_{k=n+1}^m x_k\right|\le \sum_{k=n+1}^m|x_k|&lt;\varepsilon.\]
      <p>Thus \((s_n)\) is Cauchy and has a limit in \(\mathbb R\).</p>
    </div>
  </details>
</section>

## Grouping consecutive terms {#grouping}

<section class="result" id="blocks">
  <h3>Theorem 9.1.3. Grouping theorem</h3>
  <p>Let \(0=k_0&lt;k_1&lt;k_2&lt;\cdots\) be integers. Form a new term from each finite block of consecutive terms by setting</p>
  \[y_j=\sum_{n=k_{j-1}+1}^{k_j} x_n.\]
  <p>If \(\sum x_n=s\), then \(\sum y_j=s\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.1.3</span></summary>
    <div class="proof">
      <p>The first \(m\) blocks contain precisely the terms with indices \(1\) through \(k_m\). Thus \(\sum_{j=1}^m y_j=s_{k_m}\). Every subsequence of the convergent sequence \((s_n)\) has limit \(s\).</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 266" role="img" aria-labelledby="group-title group-desc">
    <title id="group-title">Pairing terms in the alternating harmonic series</title>
    <desc id="group-desc">The first ten partial sums alternate above and below their limit. Pairing successive terms retains the five even partial sums, shown by filled dots below the dashed line.</desc>
    <path d="M52 17V238H482 M47 36H56 M47 216H56" stroke="currentColor" stroke-width="1.4" fill="none"/>
    <path d="M52 146.47H480" fill="none" stroke="currentColor" stroke-dasharray="5 5"/>
    <path d="M78 36L120 216L162 96L204 186L246 114L288 174L330 122.57L372 167.57L414 127.57L456 163.57" stroke="currentColor" stroke-opacity=".5" stroke-width="1.5" fill="none"/>
    <g fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="78" cy="36" r="4.5"/><circle cx="162" cy="96" r="4.5"/><circle cx="246" cy="114" r="4.5"/><circle cx="330" cy="122.57" r="4.5"/><circle cx="414" cy="127.57" r="4.5"/>
    </g>
    <g class="interval">
      <circle cx="120" cy="216" r="5.2"/><circle cx="204" cy="186" r="5.2"/><circle cx="288" cy="174" r="5.2"/><circle cx="372" cy="167.57" r="5.2"/><circle cx="456" cy="163.57" r="5.2"/>
    </g>
    <text x="26" y="42">1</text><text x="26" y="153" font-style="italic">s</text><text x="26" y="222">½</text>
    <text x="120" y="259">2</text><text x="204" y="259">4</text><text x="288" y="259">6</text><text x="372" y="259">8</text><text x="456" y="259">10</text><text x="500" y="244" font-style="italic">n</text>
  </svg>
  <figcaption>In the alternating harmonic series, the first \(m\) pairs sum to \(s_{2m}\). The filled dots are these partial sums.</figcaption>
</figure>

<p>The converse fails. The partial sums of \(1-1+1-1+\cdots\) alternate between \(1\) and \(0\). Grouping consecutive pairs gives \((1-1)+(1-1)+\cdots\), whose partial sums are all zero.</p>

{% include practice-problem.html
  id="paired-sum" title="Pairing the alternating harmonic series"
  problem="After pairing the terms of the alternating harmonic series, does the series of paired terms converge absolutely?"
  hint="Simplify the difference \(1/(2k-1)-1/(2k)\)."
  solution="Yes. Each pair sums to \(1/(2k(2k-1))\), which is positive. The grouped series converges by Theorem 9.1.3, so it also converges absolutely."
%}

## Rearrangements {#rearrangements}

<section class="result" id="permutation">
  <h3>Definition 9.1.4. Permuting the indices</h3>
  <p>A <strong>rearrangement</strong> of \(\sum x_n\) is a series \(\sum y_k\) with \(y_k=x_{\sigma(k)}\) for a bijection \(\sigma\colon\mathbb N\to\mathbb N\). Every index occurs exactly once.</p>
  <p>For example, swapping adjacent pairs in the harmonic series gives \(\tfrac12+1+\tfrac14+\tfrac13+\tfrac16+\tfrac15+\cdots\).</p>
</section>

<section class="result" id="riemann">
  <h3>Riemann’s rearrangement theorem</h3>
  <p>If a real series converges conditionally, then for each \(c\in\mathbb R\) there is a rearrangement with sum \(c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Riemann’s rearrangement theorem</span></summary>
    <div class="proof">
      <p>By Exercise 2, the positive terms sum to \(+\infty\) and the negative terms to \(-\infty\). Take unused positive terms in their original order until the running sum exceeds \(c\), then take unused negative terms until it falls below \(c\). Repeat, inserting one unused zero per round while any remain. If the sum starts above \(c\), start with the negative terms.</p>
      <p>Each crossing takes finitely many terms. Both lists are used in order and infinitely often, so the construction exhausts every index. Since the original terms tend to zero, the overshoot at each crossing tends to zero. Each intermediate sum lies between successive crossing values, which both tend to \(c\).</p>
    </div>
  </details>
</section>

<section class="result" id="rearrangement">
  <h3>Theorem 9.1.5. Rearrangement theorem for absolute convergence</h3>
  <p>If \(\sum x_n\) converges absolutely to \(s\), every rearrangement converges to \(s\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.1.5</span></summary>
    <div class="proof">
      <p>Choose \(N\) so that \(\sum_{n&gt;N}|x_n|&lt;\varepsilon\). Let \(M=\max\{\sigma^{-1}(1),\ldots,\sigma^{-1}(N)\}\). For \(m\ge M\) the sum \(t_m=\sum_{k=1}^m x_{\sigma(k)}\) includes the first \(N\) original terms.</p>
      <p>For any \(q\ge\max\{\sigma(1),\ldots,\sigma(m)\}\), the difference \(s_q-t_m\) consists only of omitted terms with indices greater than \(N\). Thus</p>
      \[|s_q-t_m|\le\sum_{n&gt;N}|x_n|&lt;\varepsilon.\]
      <p>Let \(q\to\infty\) with \(m\) fixed. The same tail bounds \(|s-t_m|\) for every \(m\ge M\), proving the claim.</p>
    </div>
  </details>
</section>
