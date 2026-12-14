---
layout: lecture-note
permalink: /teaching/math-341/section-7-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "7.1"
title: Riemann Integral
reading: Bartle & Sherbert, §7.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=215
exercise_set: math341_section_7_1
exercise_source: Bartle & Sherbert, §7.1, pp. 206–207
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=222
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#partitions">Tagged partitions and sums</a></li>
    <li><a href="#integrability">The integral and its uniqueness</a></li>
    <li><a href="#estimates">Four ways to control the error</a></li>
    <li><a href="#properties">Linearity, order and boundedness</a></li>
    <li><a href="#thomae">Dense spikes with zero integral</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>How much can the area estimate change if we move each sampling point to the other end of its interval? The answer depends on the longest interval and on how much the function varies inside it.</p>

## Tagged partitions and sums {#partitions}

<p>For \(a&lt;b\), a <strong>partition</strong> of \([a,b]\) consists of points \(a=x_0&lt;x_1&lt;\cdots&lt;x_n=b\). Write \(I_i=[x_{i-1},x_i]\) and \(\Delta x_i=x_i-x_{i-1}\). A tag \(t_i\) belongs to \(I_i\). Adjacent intervals may share a tag at their common endpoint. Write \(P\) for the resulting tagged partition.</p>

<p>The <strong>mesh</strong> or norm \(\|P\|=\max_i\Delta x_i\) measures the largest width. The Riemann sum uses signed rectangle areas.</p>
<div>\[S(f,P)=\sum_{i=1}^n f(t_i)\,\Delta x_i.\]</div>

<figure class="number-line">
  <svg viewBox="0 0 510 226" role="img" aria-labelledby="tags-title tags-desc">
    <title id="tags-title">Sampling the identity function on three unequal intervals</title>
    <desc id="tags-desc">The intervals have lengths one, two, and one. Tags at one half, two, and four give the three rectangle heights.</desc>
    <g fill="currentColor" fill-opacity=".09" stroke="currentColor" stroke-width="1.4">
      <path d="M50 185V165H150V185Z M150 185V105H350V185Z M350 185V25H450V185Z"/>
      <path fill="none" d="M50 10V185H480 M50 185L450 25"/>
    </g>
    <g class="interval">
      <path fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3" d="M100 165V185 M250 105V185 M450 25V185"/>
      <circle cx="100" cy="165" r="5"/><circle cx="250" cy="105" r="5"/><circle cx="450" cy="25" r="5"/>
      <text x="100" y="150">½</text><text x="250" y="90">2</text><text x="470" y="30">4</text>
    </g>
    <text x="50" y="210">0</text><text x="150" y="210">1</text><text x="350" y="210">3</text><text x="450" y="210">4</text>
  </svg>
  <figcaption>For \(f(x)=x\) the three terms give \(\tfrac12\cdot1+2\cdot2+4\cdot1=8.5\). The middle interval sets the mesh at \(2\).</figcaption>
</figure>

{% include practice-problem.html
  id="mesh" title="Many points, one long interval"
  problem="Divide \([0,1]\) into \(n\) equal pieces and leave \([1,2]\) intact. Does the mesh on \([0,2]\) tend to zero? For \(f(x)=x\), how far apart can two sums be if only the last tag changes?"
  hint="Compare the two choices \(1\) and \(2\)."
  solution="The mesh is always \(1\). Changing the last tag from \(1\) to \(2\) increases the sum by \((2-1)\cdot1=1\), regardless of \(n\)."
%}

## The integral and its uniqueness {#integrability}

<section class="result" id="riemann">
  <h3>Definition 7.1.1. Riemann integrability</h3>
  <p>A real function \(f\) on \([a,b]\) belongs to \(\mathcal R[a,b]\) if there is a number \(L\) such that for every \(\varepsilon&gt;0\) some \(\delta&gt;0\) works for <strong>every tagged partition</strong> of this interval in the following implication.</p>
  \[\|P\|&lt;\delta\quad\Longrightarrow\quad |S(f,P)-L|&lt;\varepsilon.\]
  <p>We write \(L=\int_a^b f=\int_a^b f(x)\,dx\). The same \(\delta\) must handle arbitrary widths and tags.</p>
</section>

<section class="result" id="uniqueness">
  <h3>Theorem 7.1.2. Uniqueness of the integral</h3>
  <p>At most one number satisfies Definition 7.1.1 for a given \(f\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.1.2</span></summary>
    <div class="proof">
      <p>Suppose \(A\) and \(B\) both work. For \(\varepsilon&gt;0\), obtain mesh bounds for error \(\varepsilon/2\) at both values. Choose \(n\) so large that \((b-a)/n\) lies below the smaller bound. On the equal partition with any tags,</p>
      \[|A-B|\le |A-S(f,P)|+|S(f,P)-B|&lt;\varepsilon.\]
      <p>This holds for every positive \(\varepsilon\), so \(A=B\).</p>
    </div>
  </details>
</section>

<section class="result" id="finite">
  <h3>Theorem 7.1.3. Changing finitely many values</h3>
  <p>Suppose \(g\in\mathcal R[a,b]\) and \(f=g\) outside a finite set \(E\). Then \(f\in\mathcal R[a,b]\) with the same integral.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.1.3</span></summary>
    <div class="proof">
      <p>Each \(c\in E\) can serve as a tag at most twice. Put \(C=2\sum_{c\in E}|f(c)-g(c)|\). On any tagged partition,</p>
      \[|S(f,P)-S(g,P)|\le C\|P\|.\]
      <p>Require the mesh to be below \(\varepsilon/[2(1+C)]\) and below the bound giving error \(\varepsilon/2\) for \(g\). The triangle inequality then gives error less than \(\varepsilon\) for \(f\).</p>
    </div>
  </details>
</section>

## Four ways to control the error {#estimates}

<section class="result" id="sums">
  <h3>Examples 7.1.4. Constants, jumps, lines and spikes</h3>
  <p><strong>(a)</strong> The integral of the constant \(k\) on \([a,b]\) equals \(k(b-a)\).</p>
  <p><strong>(b)</strong> On \([0,3]\) let \(g=2\) on \([0,1]\) and \(g=3\) on \((1,3]\). Then \(\int_0^3 g=8\).</p>
  <p><strong>(c)</strong> The identity function on \([0,1]\) has integral \(1/2\).</p>
  <p><strong>(d)</strong> On \([0,1]\) put \(G(1/n)=1/n\) for \(n\in\mathbb N\), and \(G=0\) elsewhere. Then \(\int_0^1 G=0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.1.4</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> The widths sum to \(b-a\), so every sum is already exact.</p>
      <p><strong>(b)</strong> Let \(w\) be the sum of widths whose tags are at most \(1\). Points below \(1-\|P\|\) must lie in these intervals, and no covered point can exceed \(1+\|P\|\). Thus \(|w-1|\le\|P\|\). The sum \(2w+3(3-w)=9-w\) differs from \(8\) by at most \(\|P\|\).</p>
      <p><strong>(c)</strong> With midpoint tags \(m_i\), each term is \(m_i\Delta x_i=(x_i^2-x_{i-1}^2)/2\). The exact sum is \(1/2\) by cancellation. For any other tags the discrepancy is at most</p>
      \[\sum_i|t_i-m_i|\Delta x_i\le\tfrac12\|P\|\sum_i\Delta x_i=\tfrac12\|P\|.\]
      <p><strong>(d)</strong> Choose \(N\) with \(1/N&lt;\varepsilon/2\). Tags outside the first \(N\) spikes contribute at most \(1/N\) in total. The others occur at most \(2N\) times and contribute at most \(2N\|P\|\), below \(\varepsilon/2\) if \(\|P\|&lt;\varepsilon/(4N)\).</p>
    </div>
  </details>
</section>

## Linearity, order and boundedness {#properties}

<section class="result" id="linear">
  <h3>Theorem 7.1.5. Operations on integrals</h3>
  <p>Suppose \(f,g\in\mathcal R[a,b]\). Write \(I(f)=\int_a^b f\).</p>
  <p><strong>(a)</strong> For \(k\in\mathbb R\), \(kf\) is integrable with \(I(kf)=kI(f)\).</p>
  <p><strong>(b)</strong> The sum \(f+g\) is integrable with \(I(f+g)=I(f)+I(g)\).</p>
  <p><strong>(c)</strong> If \(f\le g\) pointwise, then \(I(f)\le I(g)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.1.5</span></summary>
    <div class="proof">
      <p>The corresponding identities and inequality for sums follow term by term, since widths are positive. For (a) require error less than \(\varepsilon/(1+|k|)\) for \(f\). For (b) take the smaller of two mesh bounds giving error less than \(\varepsilon/2\) for each summand. The combined error is less than \(\varepsilon\) in either case.</p>
      <p>For (c) take a partition satisfying both half-error bounds. Then \(I(f)&lt;S(f,P)+\varepsilon/2\le S(g,P)+\varepsilon/2&lt;I(g)+\varepsilon\). Let \(\varepsilon\) decrease to zero.</p>
    </div>
  </details>
</section>

<section class="result" id="bounded">
  <h3>Theorem 7.1.6. Integrable functions are bounded</h3>
  <p>Every \(f\in\mathcal R[a,b]\) is bounded on the whole interval.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.1.6</span></summary>
    <div class="proof">
      <p>Fix a partition fine enough that all choices of tags give sums within \(1\) of the integral. If \(f\) were unbounded, it would be unbounded on some cell \(I_k\), since there are finitely many cells. Freeze all other tags. The resulting sums have the form \(C+f(t_k)\Delta x_k\). Because \(\Delta x_k&gt;0\), their absolute values would be unbounded, a contradiction.</p>
    </div>
  </details>
</section>

## Dense spikes with zero integral {#thomae}

<section class="result" id="popcorn">
  <h3>Example 7.1.7. Thomae’s function</h3>
  <p>On \([0,1]\) set \(h(x)=0\) for irrational \(x\) and \(h(p/q)=1/q\) for a fraction in lowest terms with \(q&gt;0\), including \(0/1\). Then \(h\) is Riemann integrable with integral zero.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 7.1.7</span></summary>
    <div class="proof">
      <p>Given \(\varepsilon&gt;0\), the set \(E\) on which \(h\ge\varepsilon/2\) is finite. Its denominators satisfy \(q\le 2/\varepsilon\) and each admits only finitely many numerators. Tags outside \(E\) contribute at most \(\varepsilon/2\), while the remaining terms contribute at most \(2|E|\|P\|\). For \(\|P\|&lt;\varepsilon/[4(1+|E|)]\) this yields \(0\le S(h,P)&lt;\varepsilon\).</p>
    </div>
  </details>
</section>
