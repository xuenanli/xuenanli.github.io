---
layout: lecture-note
permalink: /teaching/math-341/section-8-4/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "8.4"
title: The Trigonometric Functions
reading: Bartle & Sherbert, §8.4
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=276
exercise_set: math341_section_8_4
exercise_source: Bartle & Sherbert, §8.4, pp. 265–266
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=281
---

<p style="text-align: center;"><strong>This section will not be covered in class.</strong></p>

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#construction">Construction of the two solutions</a></li>
    <li><a href="#uniqueness">Uniqueness and the general solution</a></li>
    <li><a href="#identities">Symmetry and addition formulas</a></li>
    <li><a href="#bounds">Polynomial bounds</a></li>
    <li><a href="#period">Zeros and periodicity</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>The equation \(f''=-f\) has two solutions of special interest. One starts at height \(1\) with slope \(0\). The other starts at height \(0\) with slope \(1\). We construct both from polynomials and use their first positive zeros to define \(\pi\).</p>

## Construction of the two solutions {#construction}

<section class="result" id="existence">
  <h3>Theorem 8.4.1. Two solutions with prescribed initial values</h3>
  <p>There exist functions \(C,S\colon\mathbb R\to\mathbb R\) satisfying</p>
  \[C''=-C,\qquad S''=-S,\]
  \[C(0)=1,\quad C'(0)=0,\qquad S(0)=0,\quad S'(0)=1.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.4.1</span></summary>
    <div class="proof">
      <p>Set \(C_1(x)=1\) and for \(n\ge1\) define</p>
      \[S_n(x)=\int_0^x C_n(t)\,dt,\qquad C_{n+1}(x)=1-\int_0^x S_n(t)\,dt.\]
      <p>Thus \(S_1(x)=x\). Integrating each monomial shows inductively that</p>
      \[C_n(x)=\sum_{k=0}^{n-1}\frac{(-1)^kx^{2k}}{(2k)!},\qquad S_n(x)=\sum_{k=0}^{n-1}\frac{(-1)^kx^{2k+1}}{(2k+1)!}.\]
      <p>Fix \(A&gt;0\). On \([-A,A]\), for \(m&gt;n\), both \(|C_m-C_n|\) and \(|S_m-S_n|\) are bounded by \(\sum_{j=2n}^{2m-1} A^j/j!\). These tails tend uniformly to zero by the estimate in Theorem 8.3.1. Hence on every such interval the two sequences converge uniformly to continuous limits \(C,S\).</p>
      <p>We can pass to the limit in the defining integrals. For example, the error in replacing \(C_n\) by \(C\) in the first integral is at most \(A\sup_{|t|\le A}|C_n(t)-C(t)|\). Consequently</p>
      \[S(x)=\int_0^x C(t)\,dt,\qquad C(x)=1-\int_0^x S(t)\,dt.\]
      <p>The fundamental theorem of calculus gives \(S'=C\) and \(C'=-S\). Differentiating again gives the two equations. Evaluation at zero yields all four initial values.</p>
    </div>
  </details>
</section>

<section class="result" id="derivatives">
  <h3>Corollary 8.4.2. First and higher derivatives</h3>
  <p>The functions constructed above satisfy \(C'=-S\) and \(S'=C\), and both have derivatives of every order.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 8.4.2</span></summary>
    <div class="proof">
      <p>The two integral identities in Theorem 8.4.1 give the first derivatives. Each differentiation replaces \(C\) by \(-S\) and \(S\) by \(C\), so the process continues indefinitely.</p>
    </div>
  </details>
</section>

<section class="result" id="pythagorean">
  <h3>Corollary 8.4.3. The Pythagorean identity</h3>
  <p>For each \(x\in\mathbb R\), \(C(x)^2+S(x)^2=1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 8.4.3</span></summary>
    <div class="proof">
      <p>The derivative of the left side is \(2C(-S)+2SC=0\). By the mean value theorem the sum is constant, and its value at \(0\) is \(1\).</p>
    </div>
  </details>
</section>

## Uniqueness and the general solution {#uniqueness}

<section class="result" id="uniqueness-result">
  <h3>Theorem 8.4.4. Uniqueness of the two solutions</h3>
  <p>Each pair of initial values in Theorem 8.4.1 determines exactly one solution of \(f''=-f\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.4.4</span></summary>
    <div class="proof">
      <p>Let \(D\) be the difference of any two solutions with matching initial values. Then \(D(0)=D'(0)=0\) and \(D''=-D\). The derivative of \(D^2+(D')^2\) equals \(2D'(D+D'')=0\). The sum vanishes at zero, hence everywhere. Each square is nonnegative, so \(D=0\).</p>
    </div>
  </details>
</section>

<section class="result" id="names">
  <h3>Definition 8.4.5. Cosine and sine</h3>
  <p>The solution with initial data \((1,0)\) is the <em>cosine</em>, written \(\cos x=C(x)\). The solution with initial data \((0,1)\) is the <em>sine</em>, written \(\sin x=S(x)\). In each pair the first entry is the value at zero and the second is the derivative there.</p>
</section>

<section class="result" id="general">
  <h3>Theorem 8.4.6. The general solution</h3>
  <p>Every twice differentiable \(f\colon\mathbb R\to\mathbb R\) satisfying \(f''=-f\) has the representation</p>
  \[f(x)=f(0)C(x)+f'(0)S(x).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.4.6</span></summary>
    <div class="proof">
      <p>Let \(g\) denote the right side. By linearity \(g''=-g\), and the initial data of \(C,S\) give \(g(0)=f(0)\) and \(g'(0)=f'(0)\). Apply the uniqueness argument of Theorem 8.4.4 to \(f-g\).</p>
    </div>
  </details>
</section>

## Symmetry and addition formulas {#identities}

<section class="result" id="addition">
  <h3>Theorem 8.4.7. Symmetry and addition formulas</h3>
  <p>For all \(x,y\in\mathbb R\),</p>
  \[C(-x)=C(x),\qquad S(-x)=-S(x),\]
  \[C(x+y)=C(x)C(y)-S(x)S(y),\]
  \[S(x+y)=S(x)C(y)+C(x)S(y).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.4.7</span></summary>
    <div class="proof">
      <p>The functions \(C(-x)\) and \(-S(-x)\) solve \(f''=-f\) with initial data \((1,0)\) and \((0,1)\), respectively. Uniqueness gives the two symmetries.</p>
      <p>Fix \(y\). As functions of \(x\), both translates \(C(x+y)\) and \(S(x+y)\) solve the same equation. The first has initial data \((C(y),-S(y))\), the second \((S(y),C(y))\). Substitute each pair into Theorem 8.4.6.</p>
    </div>
  </details>
</section>

<p>Taking \(y=x\) gives the double-angle identities</p>
<div>\[C(2x)=C(x)^2-S(x)^2,\qquad S(2x)=2S(x)C(x).\]</div>

{% include practice-problem.html
  id="double-angle-check" title="Doubling the argument"
  problem="Express \(C(2x)\) first in terms of \(C(x)\) alone, then in terms of \(S(x)\) alone."
  hint="Use the cosine addition formula with both arguments equal to \(x\)."
  solution="The addition formula gives \(C(2x)=C(x)^2-S(x)^2\). Using \(C(x)^2+S(x)^2=1\) gives \(C(2x)=2C(x)^2-1=1-2S(x)^2\)."
%}

## Polynomial bounds {#bounds}

<section class="result" id="polynomial-bounds">
  <h3>Theorem 8.4.8. Polynomial estimates</h3>
  <p>For \(x\ge0\) we have</p>
  \[-x\le S(x)\le x,\qquad 1-\frac{x^2}2\le C(x)\le1,\]
  \[x-\frac{x^3}6\le S(x)\le x,\qquad 1-\frac{x^2}2\le C(x)\le1-\frac{x^2}2+\frac{x^4}{24}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.4.8</span></summary>
    <div class="proof">
      <p>Start with \(-1\le C(t)\le1\) from the Pythagorean identity. Integration from \(0\) to \(x\) gives \(-x\le S(x)\le x\). Substitute \(S(t)\le t\) into \(C(x)=1-\int_0^xS(t)\,dt\) to obtain \(C(x)\ge1-x^2/2\).</p>
      <p>Integrate \(1-t^2/2\le C(t)\le1\) to get \(x-x^3/6\le S(x)\le x\). Use the lower bound for \(S\) in the formula for \(C\) to obtain the quartic upper bound.</p>
    </div>
  </details>
</section>

## Zeros and periodicity {#period}

<section class="result" id="first-zeros">
  <h3>Lemma 8.4.9. The first positive zeros</h3>
  <p>The least positive zero \(\gamma\) of \(C\) lies between \(\sqrt2\) and \(\sqrt3\). We have \(C(x)&gt;0\) on \([0,\gamma)\), and \(2\gamma\) is the least positive zero of \(S\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 8.4.9</span></summary>
    <div class="proof">
      <p>Theorem 8.4.8 gives \(S(x)\ge x(1-x^2/6)&gt;0\) for \(0&lt;x\le\sqrt3\). Thus \(C'=-S&lt;0\) there. In particular \(C(x)&lt;1\), and integration gives \(S(x)&lt;x\) on this interval. Integrating again gives \(C(x)&gt;1-x^2/2\), so \(C(\sqrt2)&gt;0\).</p>
      <p>The strict lower bound on \(C\) now gives \(S(x)&gt;x-x^3/6\) by integration. Hence \(C(x)&lt;1-x^2/2+x^4/24\) there. The first positive zero of this last polynomial is \(b=\sqrt{6-2\sqrt3}&lt;\sqrt3\). Since \(C(b)&lt;0\), continuity and strict decrease give a unique \(\gamma\in(\sqrt2,b)\), with \(C&gt;0\) before it on \([0,\gamma)\).</p>
      <p>Now \(S(2\gamma)=2S(\gamma)C(\gamma)=0\). If \(0&lt;x&lt;2\gamma\), then \(S(x/2)\) and \(C(x/2)\) are both positive, so \(S(x)=2S(x/2)C(x/2)&gt;0\).</p>
    </div>
  </details>
</section>

<section class="result" id="pi">
  <h3>Definition 8.4.10. The number π</h3>
  <p>Define \(\pi=2\gamma\), the first positive zero of the sine. The bounds in Lemma 8.4.9 give</p>
  \[2.828&lt;2\sqrt2&lt;\pi&lt;2\sqrt{6-2\sqrt3}&lt;3.185.\]
</section>

<section class="result" id="periodicity">
  <h3>Theorem 8.4.11. Periods and quarter-period shifts</h3>
  <p>For every real \(x\),</p>
  \[C(x+2\pi)=C(x),\qquad S(x+2\pi)=S(x),\]
  \[S(x)=C(\pi/2-x)=-C(x+\pi/2),\]
  \[C(x)=S(\pi/2-x)=S(x+\pi/2).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.4.11</span></summary>
    <div class="proof">
      <p>We know \(C(\pi/2)=0\) and \(S(\pi/2)&gt;0\). The Pythagorean identity gives \(S(\pi/2)=1\). The double-angle formulas then give \((C(\pi),S(\pi))=(-1,0)\) and \((C(2\pi),S(2\pi))=(1,0)\).</p>
      <p>Apply the addition formulas with \(y=2\pi\) to obtain periodicity. Taking \(y=\pi/2\) gives \(C(x+\pi/2)=-S(x)\) and \(S(x+\pi/2)=C(x)\). Replacing \(x\) by \(-x\) and using parity gives the remaining identities.</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 255" role="img" aria-labelledby="one-period-title one-period-desc">
    <title id="one-period-title">One period of cosine and sine</title>
    <desc id="one-period-desc">The dashed cosine curve starts at one and first vanishes at pi over two. The solid sine curve starts at zero, reaches one at pi over two, then vanishes at pi. Both curves repeat after two pi.</desc>
    <g fill="none" stroke="currentColor" stroke-width="1.2">
      <path d="M55 45V218M40 140H495"/>
      <path d="M55 74H471M55 206H471M159 57V218M263 57V218M367 57V218M471 57V218" stroke-dasharray="3 5" opacity="0.45"/>
      <path d="M115 24H156M55 74C72.33 74 89.67 81.11 107 93.33C124.33 105.55 141.67 122.72 159 140C176.33 157.28 193.67 174.45 211 186.67C228.33 198.89 245.67 206 263 206C280.33 206 297.67 198.89 315 186.67C332.33 174.45 349.67 157.28 367 140C384.33 122.72 401.67 105.55 419 93.33C436.33 81.11 453.67 74 471 74" stroke-width="2.5" stroke-dasharray="8 4"/>
    </g>
    <text x="194" y="30">cos x</text>
    <g class="interval">
      <path d="M293 24H334M55 140C72.33 122.72 89.67 105.55 107 93.33C124.33 81.11 141.67 74 159 74C176.33 74 193.67 81.11 211 93.33C228.33 105.55 245.67 122.72 263 140C280.33 157.28 297.67 174.45 315 186.67C332.33 198.89 349.67 206 367 206C384.33 206 401.67 198.89 419 186.67C436.33 174.45 453.67 157.28 471 140" fill="none" stroke="currentColor" stroke-width="2.7"/>
      <text x="372" y="30">sin x</text>
    </g>
    <text x="31" y="80">1</text><text x="31" y="146">0</text><text x="31" y="212">−1</text>
    <text x="55" y="240">0</text><text x="159" y="240">π/2</text><text x="263" y="240">π</text>
    <text x="367" y="240">3π/2</text><text x="471" y="240">2π</text><text x="506" y="146">x</text>
  </svg>
  <figcaption>Shifting the sine curve to the left by \(\pi/2\) gives the cosine curve.</figcaption>
</figure>
