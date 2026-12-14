---
layout: lecture-note
permalink: /teaching/math-341/section-3-6/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "3.6"
title: Properly Divergent Sequences
reading: Bartle & Sherbert, §3.6
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=107
exercise_set: math341_section_3_6
exercise_source: Bartle & Sherbert, §3.6, pp. 93–94
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=109
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#infinity">Divergence to infinity</a></li>
    <li><a href="#monotone">Monotone sequences</a></li>
    <li><a href="#comparison">Direct comparison</a></li>
    <li><a href="#limit-comparison">Limit comparison</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

The sequence $$x_n=n+2(-1)^n$$ first exceeds $$5$$ at index $$4$$. How far must we go before **every remaining term** exceeds $$5$$?

<figure class="number-line">
  <svg viewBox="0 0 520 270" role="img" aria-labelledby="threshold-title threshold-desc">
    <title id="threshold-title">Crossing a threshold and staying above it</title>
    <desc id="threshold-desc">The first ten terms are minus one, four, one, six, three, eight, five, ten, seven and twelve. The fourth term is above five, the fifth is below five and the seventh equals five. From index eight onward all terms strictly exceed five.</desc>
    <rect x="348" y="10" width="134" height="112" fill="#3478c5" opacity=".12"/>
    <g fill="none" stroke="currentColor" stroke-width="1.2">
      <path d="M48 225V8m-4 8 4-8 4 8M48 202H492m-8-4 8 4-8 4"/>
      <path d="M44 42H52M44 122H52"/>
      <path d="M88 198v8M128 198v8M168 198v8M208 198v8M248 198v8M288 198v8M328 198v8M368 198v8M408 198v8M448 198v8"/>
    </g>
    <path d="M48 122H482" stroke="#3478c5" stroke-width="1.8" stroke-dasharray="6 4"/>
    <g class="interval">
      <circle cx="88" cy="218" r="5"/><circle cx="128" cy="138" r="5"/>
      <circle cx="168" cy="186" r="5"/><circle cx="208" cy="106" r="5"/>
      <circle cx="248" cy="154" r="5"/><circle cx="288" cy="74" r="5"/>
      <circle cx="328" cy="122" r="5"/><circle cx="368" cy="42" r="5"/>
      <circle cx="408" cy="90" r="5"/><circle cx="448" cy="10" r="5"/>
    </g>
    <text x="22" y="48">10</text><text x="22" y="128">5</text><text x="22" y="208">0</text>
    <text x="507" y="208" font-style="italic">n</text>
    <text x="88" y="252">1</text><text x="128" y="252">2</text>
    <text x="168" y="252">3</text><text x="208" y="252">4</text>
    <text x="248" y="252">5</text><text x="288" y="252">6</text>
    <text x="328" y="252">7</text><text x="368" y="252">8</text>
    <text x="408" y="252">9</text><text x="448" y="252">10</text>
  </svg>
  <figcaption>The term \(x_7=5\) lies on the dashed line. For \(n\ge8\), the bound \(x_n\ge n-2\ge6\) places every term strictly above the line.</figcaption>
</figure>

## Divergence to infinity {#infinity}

<section class="result lecture-covered" id="proper-divergence">
  <h3>Definition 3.6.1. Proper divergence</h3>
  <p><strong>(i)</strong> We write \(x_n\to+\infty\) if for each \(a\in\mathbb R\) there exists \(K=K(a)\in\mathbb N\) such that</p>
  \[n\ge K\quad\Longrightarrow\quad x_n&gt;a.\]
  <p><strong>(ii)</strong> We write \(x_n\to-\infty\) if for each \(b\in\mathbb R\) there exists \(K=K(b)\in\mathbb N\) such that</p>
  \[n\ge K\quad\Longrightarrow\quad x_n&lt;b.\]
  <p>A sequence satisfying either condition is <em>properly divergent</em>.</p>
</section>

The symbols $$+\infty$$ and $$-\infty$$ describe the eventual behavior of the terms. A properly divergent sequence has no real limit, since every sequence with a real limit is bounded.

The order of the quantifiers distinguishes divergence to $$+\infty$$ from unboundedness above. The latter asks for **one term** above each threshold. The former asks for **a whole tail** above each threshold. For example, the even terms of $$(-1)^n n$$ grow arbitrarily large while the odd terms stay negative. This sequence is unbounded in both directions and fails both conditions in Definition 3.6.1.

<section class="result" id="growth-examples">
  <h3>Examples 3.6.2. Choosing a cutoff</h3>
  <p><strong>(a)</strong> \(n\to+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.6.2(a)</span></summary>
    <div class="proof">
      For a given \(a\in\mathbb R\), the <a href="{{ '/teaching/math-341/section-2-4/' | relative_url }}#archimedean">Archimedean property</a> gives a natural number \(K&gt;a\). Then \(n\ge K\) implies \(n&gt;a\).
    </div>
  </details>
  <p><strong>(b)</strong> \(n^2\to+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.6.2(b)</span></summary>
    <div class="proof">
      Choose \(K\in\mathbb N\) with \(K&gt;a\). For \(n\ge K\), the inequality \(n^2\ge n\ge K&gt;a\) proves the claim. This choice also handles negative \(a\).
    </div>
  </details>
  <p><strong>(c)</strong> If \(c&gt;1\), then \(c^n\to+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.6.2(c)</span></summary>
    <div class="proof">
      Let \(d=c-1&gt;0\). Given \(a\in\mathbb R\), take a natural number \(K&gt;a/d\). By <a href="{{ '/teaching/math-341/section-2-1/' | relative_url }}#proving">Bernoulli’s inequality</a>, every \(n\ge K\) satisfies
      \[c^n=(1+d)^n\ge1+nd\ge1+Kd&gt;1+a&gt;a.\]
    </div>
  </details>
</section>

{% include practice-problem.html
  id="negative-threshold" title="A threshold below zero"
  problem="Use the definition to show that \(3-2n\to-\infty\). What is the smallest cutoff for \(b=-9\)?"
  hint="Solve \(3-2n<b\) for \(n\), keeping track of the direction of the inequality."
  solution="Choose a natural number \(K>(3-b)/2\). Then \(n\ge K\) implies \(3-2n\le3-2K<b\). For \(b=-9\) the condition is \(n>6\), so \(K=7\) is the smallest cutoff."
%}

## Monotone sequences {#monotone}

<section class="result" id="monotone-divergence">
  <h3>Theorem 3.6.3. Unbounded monotone sequences</h3>
  <p>A monotone sequence is properly divergent if and only if it is unbounded.</p>
  <ol type="a">
    <li>An unbounded increasing sequence tends to \(+\infty\).</li>
    <li>An unbounded decreasing sequence tends to \(-\infty\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.6.3</span></summary>
    <div class="proof">
      Proper divergence implies unboundedness directly from the definition.
      <p>For (a), \(x_1\) is a lower bound, so an unbounded increasing sequence must be unbounded above. Given \(a\in\mathbb R\), find \(K\) with \(x_K&gt;a\). Monotonicity gives \(x_n\ge x_K&gt;a\) for every \(n\ge K\).</p>
      <p>For (b), \(x_1\) is an upper bound, so the sequence is unbounded below. Given \(b\in\mathbb R\), choose \(K\) with \(x_K&lt;b\). Then \(x_n\le x_K&lt;b\) for every \(n\ge K\).</p>
    </div>
  </details>
</section>

The [monotone convergence theorem]({{ '/teaching/math-341/section-3-3/' | relative_url }}) covers the bounded case. Together the two theorems classify all monotone real sequences.

{% include practice-problem.html
  id="harmonic-growth" title="The direction of divergence"
  problem="For the harmonic sums \(h_n=\sum_{j=1}^n 1/j\), use \(h_{2n}-h_n\ge1/2\) to prove \(h_n\to+\infty\)."
  hint="Apply the estimate at the indices \(1,2,4,\ldots\)."
  solution="Adding \(k\) successive estimates gives \(h_{2^k}\ge h_1+k/2=1+k/2\), so the sequence is unbounded above. Since \(h_{n+1}-h_n=1/(n+1)>0\), Theorem 3.6.3(a) applies."
%}

## Direct comparison {#comparison}

<section class="result lecture-covered" id="comparison-theorem">
  <h3>Theorem 3.6.4. Comparison by an inequality</h3>
  <p>Suppose \(x_n\le y_n\) for every \(n\) from some index onward.</p>
  <ol type="a">
    <li>If \(x_n\to+\infty\), then \(y_n\to+\infty\).</li>
    <li>If \(y_n\to-\infty\), then \(x_n\to-\infty\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.6.4</span></summary>
    <div class="proof">
      Let \(N\) be the index from which \(x_n\le y_n\) holds. For (a), given \(a\in\mathbb R\), choose \(K\) so that \(x_n&gt;a\) for \(n\ge K\). For \(n\ge\max\{K,N\}\) we have \(a&lt;x_n\le y_n\).
      <p>For (b), given \(b\in\mathbb R\), choose \(K\) so that \(y_n&lt;b\) for \(n\ge K\). Then \(x_n\le y_n&lt;b\) for \(n\ge\max\{K,N\}\).</p>
    </div>
  </details>
</section>

For the opening example, $$n-2\le n+2(-1)^n$$ and $$n-2\to+\infty$$. The lower bound proves proper divergence even though the sequence decreases at every step from an even to an odd index.

The direction of comparison matters. From $$-n\le0\le n$$ we see that an upper bound tending to $$+\infty$$ or a lower bound tending to $$-\infty$$ allows the middle sequence to remain constant.

## Limit comparison {#limit-comparison}

<section class="result lecture-covered" id="positive-ratio">
  <h3>Theorem 3.6.5. Limit comparison</h3>
  <p>Suppose \(x_n,y_n&gt;0\) and \(x_n/y_n\to L\) for a real number \(L&gt;0\). Then</p>
  \[x_n\to+\infty\quad\Longleftrightarrow\quad y_n\to+\infty.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.6.5</span></summary>
    <div class="proof">
      Apply the definition of convergence to \(x_n/y_n\) with tolerance \(L/2\). Multiplying by \(y_n&gt;0\) gives, for all sufficiently large \(n\),
      \[\frac L2y_n&lt;x_n&lt;\frac{3L}{2}y_n.\]
      If \(z_n\to+\infty\) and \(c&gt;0\), then \(cz_n\to+\infty\), since \(z_n&gt;a/c\) eventually for every \(a\).
      <p>Thus if \(y_n\to+\infty\), the lower bound \((L/2)y_n\) forces \(x_n\to+\infty\). Conversely, if \(x_n\to+\infty\), the inequality \(y_n&gt;(2/(3L))x_n\) forces \(y_n\to+\infty\). Both steps use Theorem 3.6.4.</p>
    </div>
  </details>
</section>

The assumption on $$L$$ is essential. For $$x_n=1$$ and $$y_n=n$$ the ratio tends to zero. Switching the sequences makes the ratio tend to $$+\infty$$. In both cases only one sequence tends to $$+\infty$$.

{% include practice-problem.html
  id="linear-comparison" title="Choosing a comparison sequence"
  problem="Use Theorem 3.6.5 to classify \(x_n=(3n^2+1)/(2n+5)\)."
  hint="The degrees of the numerator and denominator differ by one. Compare with \(y_n=n\)."
  solution="Both sequences are positive. Dividing gives \(x_n/n=(3+1/n^2)/(2+5/n)\to3/2\). Since \(n\to+\infty\), Theorem 3.6.5 implies \(x_n\to+\infty\)."
%}
