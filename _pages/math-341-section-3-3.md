---
layout: lecture-note
permalink: /teaching/math-341/section-3-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "3.3"
title: Monotone Sequences
reading: Bartle & Sherbert, §3.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=86
exercise_set: math341_section_3_3
exercise_source: Bartle & Sherbert, §3.3, p. 77
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=93
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#monotonicity">Increasing and decreasing sequences</a></li>
    <li><a href="#monotone-convergence">The Monotone Convergence Theorem</a></li>
    <li><a href="#recursion">Sequences defined by recursion</a></li>
    <li><a href="#square-roots">Approximating square roots</a></li>
    <li><a href="#euler">Euler’s number</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Consider the sequence $$x_n=1-2^{-n}$$. How many terms must we check to know that every term from some point on lies within $$1/8$$ of $$1$$?

<figure class="number-line">
  <svg viewBox="0 0 520 240" role="img" aria-labelledby="strip-title strip-desc">
    <title id="strip-title">An increasing sequence approaching one from below</title>
    <desc id="strip-desc">The third term equals seven eighths. The fourth is strictly between seven eighths and one. Every later point remains in this shaded strip.</desc>
    <path class="interval" d="M60 30H487V70H60Z" opacity=".11"/>
    <g fill="none" stroke="currentColor" stroke-width="1.3">
      <path d="M60 211V10m-4 8 4-8 4 8M60 211H494m-8-4 8 4-8 4"/>
      <path d="M55 190H65M55 110H65M55 70H65M55 30H487"/>
      <path d="M60 70H487" stroke-dasharray="5 4"/>
      <path d="M263 50V211" stroke-dasharray="3 5" opacity=".45"/>
    </g>
    <g class="interval">
      <circle cx="95" cy="190" r="5"/><circle cx="151" cy="110" r="5"/>
      <circle cx="207" cy="70" r="5"/><circle cx="263" cy="50" r="5"/>
      <circle cx="319" cy="40" r="5"/><circle cx="375" cy="35" r="5"/>
      <circle cx="431" cy="32.5" r="5"/><circle cx="487" cy="31.25" r="5"/>
    </g>
    <text x="33" y="36">1</text><text x="33" y="76">⅞</text>
    <text x="33" y="116">¾</text><text x="33" y="196">½</text>
    <text x="95" y="233">1</text><text x="151" y="233">2</text>
    <text x="207" y="233">3</text><text x="263" y="233">4</text>
    <text x="319" y="233">5</text><text x="375" y="233">6</text>
    <text x="431" y="233">7</text><text x="487" y="233">8</text>
    <text x="507" y="216" font-style="italic">n</text>
  </svg>
  <figcaption>The third term lies on the boundary. Once \(x_4=15/16\) enters the strip, monotonicity and the upper bound keep every later term inside.</figcaption>
</figure>

## Increasing and decreasing sequences {#monotonicity}

<section class="result lecture-covered" id="monotone">
  <h3>Definition 3.3.1. Monotonicity</h3>
  <p>A sequence \((x_n)\) is <em>increasing</em> if \(x_n\le x_{n+1}\) for every \(n\), and <em>decreasing</em> if \(x_n\ge x_{n+1}\) for every \(n\). Either condition makes the sequence <em>monotone</em>.</p>
  <p>Equality is allowed. A constant sequence satisfies both conditions. Replacing the inequalities by strict inequalities gives the corresponding notions of <em>strictly increasing</em> and <em>strictly decreasing</em>.</p>
</section>

The sequence $$1,1,2,2,3,3,\ldots$$ is increasing. The sequence $$1,1/2,1/3,\ldots$$ is decreasing. The sequence $$(-1)^n$$ changes direction infinitely often. A sequence is *eventually monotone* if some tail is monotone. By the [tail theorem]({{ '/teaching/math-341/section-3-1/' | relative_url }}#tails), discarding finitely many terms preserves convergence and the limit.

## The Monotone Convergence Theorem {#monotone-convergence}

<section class="result lecture-covered" id="mct">
  <h3>Theorem 3.3.2. Monotone Convergence Theorem</h3>
  <p class="claim">A monotone real sequence converges if and only if it is bounded.</p>
  <ol type="a">
    <li>If \((x_n)\) is increasing and bounded above, then \(\displaystyle\lim_{n\to\infty}x_n=\sup\{x_n\mid n\in\mathbb N\}\).</li>
    <li>If \((x_n)\) is decreasing and bounded below, then \(\displaystyle\lim_{n\to\infty}x_n=\inf\{x_n\mid n\in\mathbb N\}\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.3.2</span></summary>
    <div class="proof">
      Every convergent sequence is bounded by Theorem 3.2.2. For the converse, suppose first that the sequence increases and has an upper bound. Its range is nonempty, so the <a href="{{ '/teaching/math-341/section-2-3/' | relative_url }}#completeness">Completeness Property</a> supplies a real supremum \(s\).
      <p>Fix \(\varepsilon&gt;0\). Since \(s-\varepsilon\) is smaller than the least upper bound, some term \(x_K\) exceeds \(s-\varepsilon\). Monotonicity now gives</p>
      \[s-\varepsilon&lt;x_K\le x_n\le s\qquad(n\ge K).\]
      Thus \(|x_n-s|&lt;\varepsilon\) throughout this tail. For a decreasing sequence bounded below, let \(t\) be its infimum. Some \(x_K&lt;t+\varepsilon\), and \(t\le x_n\le x_K&lt;t+\varepsilon\) for all \(n\ge K\). Hence \(x_n\to t\).
    </div>
  </details>
</section>

The supremum property finds **one** term within the prescribed distance of the supremum. Monotonicity gives the estimate for **every later** term. These two steps explain the two hypotheses.

{% include practice-problem.html
  id="missing-hypotheses" title="Testing the hypotheses"
  problem="Find a bounded divergent sequence and an increasing divergent sequence. Which step of the proof fails for each?"
  hint="Try a sequence taking just two values, then try the natural numbers."
  solution="The sequence \((-1)^n\) reaches its supremum \(1\) infinitely often, but each visit is followed by \(-1\). For \(x_n=n\), monotonicity holds and the range has no real upper bound, so there is no real supremum to use."
%}

<section class="result" id="harmonic">
  <h3>Examples 3.3.3. Two monotone sequences</h3>
  <p><strong>(a)</strong> The sequence \(x_n=1/\sqrt n\) converges to \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.3.3(a)</span></summary>
    <div class="proof">
      The terms decrease and are positive. Write \(L\) for their limit, whose existence follows from Theorem 3.3.2. The product rule gives \(L^2=\lim x_n^2=\lim 1/n=0\). Thus \(L=0\).
    </div>
  </details>
  <p><strong>(b)</strong> The harmonic sums \(H_n=\sum_{k=1}^n 1/k\) increase without bound, even though \(H_{n+1}-H_n\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.3.3(b)</span></summary>
    <div class="proof">
      Each time the index doubles, \(n\) new terms enter the sum. Each is at least \(1/(2n)\). Therefore
      \[H_{2n}-H_n=\sum_{k=n+1}^{2n}\frac1k\ge\frac12.\]
      Starting from \(H_1=1\) and doubling \(m\) times yields \(H_{2^m}\ge1+m/2\). This rules out any finite upper bound.
    </div>
  </details>
</section>

## Sequences defined by recursion {#recursion}

For a recurrence $$x_{n+1}=f(x_n)$$, first prove convergence. Once $$x_n\to L$$, the shifted sequence also tends to $$L$$. If the limit laws apply to $$f(x_n)$$, the equation $$L=f(L)$$ identifies possible values of the limit.

<p>For example, let \(y_1=1\) and \(y_{n+1}=2y_n+1\). If the sequence converged to \(L\), then \(L=2L+1\), so \(L=-1\). This is impossible since \(y_n\ge 1\) for every \(n\).</p>

<section class="result" id="recursive-examples">
  <h3>Examples 3.3.4. Finding a limit after proving convergence</h3>
  <p><strong>(a)</strong> Let \(y_1=1\) and \(y_{n+1}=(2y_n+3)/4\). Then \(y_n\to3/2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.3.4(a)</span></summary>
    <div class="proof">
      The identity \(3/2-y_{n+1}=(3/2-y_n)/2\) shows by induction that all terms lie below \(3/2\). Moreover \(y_{n+1}-y_n=(3/2-y_n)/2&gt;0\). Theorem 3.3.2 gives a limit \(L\). Passing to the limit gives \(4L=2L+3\), so \(L=3/2\).
    </div>
  </details>
  <p><strong>(b)</strong> Let \(z_1=1\) and \(z_{n+1}=\sqrt{2z_n}\). Then \(z_n\to2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.3.4(b)</span></summary>
    <div class="proof">
      When \(1\le z_n&lt;2\), we have \(z_n^2&lt;2z_n&lt;4\). Taking square roots gives \(z_n&lt;z_{n+1}&lt;2\). Induction proves the sequence increases and stays in \([1,2)\), so it converges to some \(L\in[1,2]\). Taking limits in \(z_{n+1}^2=2z_n\) gives \(L(L-2)=0\). The lower bound excludes \(0\).
    </div>
  </details>
</section>

## Approximating square roots {#square-roots}

<section class="result" id="heron">
  <h3>Example 3.3.5. An iteration with an error bound</h3>
  <p>Fix \(a&gt;0\) and choose any \(s_1&gt;0\). Average the current estimate with \(a/s_n\) to obtain the next estimate.</p>
  \[s_{n+1}=\frac12\left(s_n+\frac a{s_n}\right).\]
  <p>Then \(s_n\to\sqrt a\). From the second step onward we have</p>
  \[\frac a{s_n}\le\sqrt a\le s_n,\qquad
    0\le s_n-\sqrt a\le\frac{s_n^2-a}{s_n}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.3.5</span></summary>
    <div class="proof">
      All terms are positive. Subtracting \(\sqrt a\) gives the exact identity
      \[s_{n+1}-\sqrt a=\frac{(s_n-\sqrt a)^2}{2s_n}\ge0.\]
      Hence \(s_n\ge\sqrt a\) for \(n\ge2\). For these \(n\), we have \(a/s_n\le\sqrt a\), so the average \(s_{n+1}\le s_n\). The decreasing tail has a limit \(s\ge\sqrt a&gt;0\). The recurrence gives \(2s=s+a/s\), hence \(s=\sqrt a\). Subtracting the lower bound \(a/s_n\) from the upper bound \(s_n\) gives the stated error estimate.
    </div>
  </details>
  <p>For \(a=2\) and \(s_1=1\), the next three estimates are \(3/2,\ 17/12,\ 577/408\). Already \(816/577\le\sqrt2\le577/408\). The width of this interval is \(1/235416\).</p>
</section>

## Euler’s number {#euler}

<section class="result" id="e">
  <h3>Example 3.3.6. A sequence defining \(e\)</h3>
  <p>The numbers \(e_n=(1+1/n)^n\) increase and are bounded above by \(3\). We denote their limit by \(e\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.3.6</span></summary>
    <div class="proof">
      In the binomial expansion the term indexed by \(k\), for \(1\le k\le n\), is
      \[\binom nk\frac1{n^k}=\frac1{k!}\prod_{j=0}^{k-1}\left(1-\frac jn\right).\]
      When \(n\) increases by one, each existing factor stays the same or grows. An additional positive term appears. Thus \(e_{n+1}&gt;e_n\).
      <p>Each product is at most \(1\). Since \(k!\ge2^{k-1}\) for \(k\ge1\), the finite geometric sum gives</p>
      \[e_n\le1+\sum_{k=1}^n\frac1{k!}
        \le1+\sum_{k=1}^n2^{1-k}=3-2^{1-n}&lt;3.\]
      Theorem 3.3.2 proves convergence.
    </div>
  </details>
</section>

The first few values, $$e_1=2$$, $$e_2=2.25$$, and $$e_4=2.44140625$$, illustrate the slow approach to $$e\approx2.71828$$. The proof of convergence uses only finite binomial expansions and a uniform bound.
