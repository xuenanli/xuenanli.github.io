---
layout: lecture-note
permalink: /teaching/math-341/section-9-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "9.3"
title: Tests for Nonabsolute Convergence
reading: Bartle & Sherbert, §9.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=293
exercise_set: math341_section_9_3
exercise_source: Bartle & Sherbert, §9.3, pp. 280–281
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=296
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#alternating">Alternating series</a></li>
    <li><a href="#summation">Summation by parts</a></li>
    <li><a href="#tests">Dirichlet’s and Abel’s tests</a></li>
    <li><a href="#trigonometric">Trigonometric series</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>Both \(\sum_{n=1}^{\infty}(-1)^{n+1}/n\) and \(\sum_{n=1}^{\infty}(-1)^{n+1}/\sqrt n\) converge. Taking absolute values gives divergent \(p\)-series with \(p=1\) and \(p=1/2\), respectively. To prove convergence of the original series we keep track of the signs.</p>

## Alternating series {#alternating}

<section class="result" id="alternation">
  <h3>Definition 9.3.1. Alternating signs</h3>
  <p>A sequence of nonzero real numbers is <em>alternating</em> if consecutive terms have opposite signs. Its series is an <em>alternating series</em>. With \(z_n=|x_n|\), the terms are \(x_n=(-1)^{n+1}z_n\) if the first term is positive and \(x_n=(-1)^nz_n\) otherwise.</p>
</section>

<section class="result" id="leibniz">
  <h3>Theorem 9.3.2. Alternating series test</h3>
  <p>If \(z_n&gt;0\), \(z_{n+1}\le z_n\) and \(z_n\to0\), then \(\sum_{n=1}^{\infty}(-1)^{n+1}z_n\) converges. Write \(s_n\) for its partial sums and \(s\) for its sum.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.3.2</span></summary>
    <div class="proof">
      <p>Two consecutive additions change an even partial sum by \(s_{2k+2}-s_{2k}=z_{2k+1}-z_{2k+2}\ge0\). Similarly \(s_{2k+1}-s_{2k-1}=-z_{2k}+z_{2k+1}\le0\). Thus the even sums increase and the odd sums decrease. Since \(s_{2k}\le s_{2k-1}\), both subsequences are bounded between \(s_2\) and \(s_1\).</p>
      <p>Each converges by the monotone convergence theorem. Their limits agree because \(s_{2k-1}-s_{2k}=z_{2k}\to0\). The even and odd terms exhaust the sequence, so \(s_n\to s\).</p>
    </div>
  </details>
</section>

<p>Every even partial sum lies at or below \(s\), and every odd partial sum lies at or above it. Since \(s\) lies between \(s_n\) and \(s_{n+1}\), the first omitted term bounds the error.</p>
<div>\[|s-s_n|\le |s_{n+1}-s_n|=z_{n+1}.\]</div>

<figure class="number-line">
  <svg viewBox="0 0 520 202" role="img" aria-labelledby="alternating-title alternating-desc">
    <title id="alternating-title">Bounds for the alternating harmonic series</title>
    <desc id="alternating-desc">Three nested intervals have left endpoints given by the second, fourth and sixth partial sums, and right endpoints given by the first, third and fifth sums. A vertical dashed line marks their common limit, the natural logarithm of two.</desc>
    <path d="M212.24 29V191" fill="none" stroke="currentColor" stroke-dasharray="4 4" stroke-width="1.5"/>
    <text x="212.24" y="21">ln 2</text>
    <g class="interval">
      <path d="M50 59H470 M120 114H330 M148 169H288" fill="none" stroke="currentColor" stroke-width="3"/>
      <circle cx="50" cy="59" r="5"/><circle cx="470" cy="59" r="5"/>
      <circle cx="120" cy="114" r="5"/><circle cx="330" cy="114" r="5"/>
      <circle cx="148" cy="169" r="5"/><circle cx="288" cy="169" r="5"/>
    </g>
    <text x="27" y="65">s₂</text><text x="493" y="65">s₁</text>
    <text x="97" y="120">s₄</text><text x="353" y="120">s₃</text>
    <text x="125" y="175">s₆</text><text x="311" y="175">s₅</text>
  </svg>
  <figcaption>For \(1-\tfrac12+\tfrac13-\cdots\), the interval \([s_{2k},s_{2k-1}]\) has length \(1/(2k)\). Exercise 15 of §9.2 identifies the sum as \(\ln 2\).</figcaption>
</figure>

{% include practice-problem.html
  id="tail-size" title="Accuracy of the alternating sum"
  problem="For the alternating harmonic series, how many terms suffice to guarantee an error of at most \(0.001\) by the first omitted term bound?"
  hint="When the last denominator included is \(n\), the next denominator is \(n+1\)."
  solution="The estimate gives \(1/(n+1)\le 0.001\) once \(n\ge999\). Thus \(999\) terms suffice."
%}

## Summation by parts {#summation}

<section class="result" id="abel-lemma">
  <h3>Lemma 9.3.3. Abel’s lemma</h3>
  <p>Let \((x_k)\) and \((y_k)\) be real sequences. Put \(s_0=0\) and \(s_k=\sum_{j=1}^k y_j\). For integers \(0\le n&lt;m\),</p>
  \[\sum_{k=n+1}^{m} x_k y_k
    =x_m s_m-x_{n+1}s_n+\sum_{k=n+1}^{m-1}(x_k-x_{k+1})s_k.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 9.3.3</span></summary>
    <div class="proof">
      <p>Substitute \(y_k=s_k-s_{k-1}\) in the left side and shift the index in the second sum to get</p>
      \[\sum_{k=n+1}^{m}x_k s_k-\sum_{k=n}^{m-1}x_{k+1}s_k.\]
      <p>The terms involving \(s_m\) and \(s_n\) each occur once. Collect the coefficients of the other partial sums to get the formula, with an empty sum if \(m=n+1\).</p>
    </div>
  </details>
</section>

## Dirichlet’s and Abel’s tests {#tests}

<section class="result" id="dirichlet">
  <h3>Theorem 9.3.4. Dirichlet’s test</h3>
  <p>Suppose \(x_n\) decreases to zero and the partial sums \(s_n=\sum_{j=1}^n y_j\) satisfy \(|s_n|\le B\). Then \(\sum x_n y_n\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.3.4</span></summary>
    <div class="proof">
      <p>Here \(x_n\ge0\) and every difference \(x_k-x_{k+1}\) is nonnegative. Lemma 9.3.3 and telescoping give</p>
      \[\left|\sum_{k=n+1}^{m} x_k y_k\right|
        \le B\left(x_m+x_{n+1}+\sum_{k=n+1}^{m-1}(x_k-x_{k+1})\right)
        =2Bx_{n+1}.\]
      <p>The last quantity tends to zero independently of \(m&gt;n\). The Cauchy criterion for series proves convergence.</p>
    </div>
  </details>
</section>

<section class="result" id="abel">
  <h3>Theorem 9.3.5. Abel’s test</h3>
  <p>If \(x_n\) is monotone with a finite limit and \(\sum y_n\) converges, then \(\sum x_n y_n\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.3.5</span></summary>
    <div class="proof">
      <p>Write \(L=\lim x_n\) and \(u_n=|x_n-L|\). Monotonicity gives \(u_n\downarrow0\) and \(x_n=L+\sigma u_n\) for a fixed \(\sigma\in\{1,-1\}\). The partial sums of \(\sum y_n\) are bounded because they converge. By Dirichlet’s test \(\sum u_n y_n\) converges, so adding \(\sum Ly_n\) to \(\sigma\sum u_ny_n\) proves the assertion.</p>
    </div>
  </details>
</section>

## Trigonometric series {#trigonometric}

<section class="result" id="sines-cosines">
  <h3>Examples 9.3.6. Cosine and sine sums</h3>
  <p>Let \(a_n\downarrow0\).</p>
  <p><strong>(a)</strong> The series \(\sum_{n=1}^{\infty}a_n\cos(nx)\) converges for \(x\notin 2\pi\mathbb Z\). At a multiple of \(2\pi\), it reduces to \(\sum a_n\).</p>
  <p><strong>(b)</strong> The series \(\sum_{n=1}^{\infty}a_n\sin(nx)\) converges for every real \(x\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 9.3.6</span></summary>
    <div class="proof">
      <p>The angle addition formulas give two telescoping sums.</p>
      \[2\sin(x/2)\sum_{k=1}^{n}\cos(kx)=\sin((n+1/2)x)-\sin(x/2),\]
      \[2\sin(x/2)\sum_{k=1}^{n}\sin(kx)=\cos(x/2)-\cos((n+1/2)x).\]
      <p>For \(x\notin 2\pi\mathbb Z\), each unweighted partial sum has absolute value at most \(1/|\sin(x/2)|\), so Dirichlet’s test applies. At the remaining points \(\sin(kx)=0\) and \(\cos(kx)=1\) for all \(k\).</p>
    </div>
  </details>
</section>
