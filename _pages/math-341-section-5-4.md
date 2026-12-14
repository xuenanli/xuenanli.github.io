---
layout: lecture-note
permalink: /teaching/math-341/section-5-4/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "5.4"
title: Uniform Continuity
reading: Bartle & Sherbert, §5.4
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=157
exercise_set: math341_section_5_4
exercise_source: Bartle & Sherbert, §5.4, pp. 148–149
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=164
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#uniform">One radius for all pairs</a></li>
    <li><a href="#lipschitz">Lipschitz estimates</a></li>
    <li><a href="#extension">Cauchy sequences and missing endpoints</a></li>
    <li><a href="#approximation">Approximation on a closed interval</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>For \(f(x)=1/x\) on \((0,\infty)\), continuity at \(u&gt;0\) follows from \(|1/x-1/u|\le2|x-u|/u^2\) whenever \(|x-u|&lt;u/2\). The resulting radius shrinks as \(u\) approaches zero. Could a better estimate give a single positive radius for the whole domain?</p>

## One radius for all pairs {#uniform}

<section class="result" id="definition">
  <h3>Definition 5.4.1. Uniform continuity</h3>
  <p>A function \(f\colon A\to\mathbb R\) is <em>uniformly continuous</em> on \(A\) if for every \(\varepsilon&gt;0\) there is a \(\delta&gt;0\) such that</p>
  \[x,y\in A,\quad |x-y|&lt;\delta\quad\Longrightarrow\quad |f(x)-f(y)|&lt;\varepsilon.\]
  <p>The radius is chosen before either input. Fixing one input recovers ordinary continuity at that point.</p>
</section>

<section class="result" id="nonuniform">
  <h3>Theorem 5.4.2. Nonuniform Continuity Criteria</h3>
  <p>The following three statements are equivalent.</p>
  <p><strong>(i)</strong> Uniform continuity fails on \(A\).</p>
  <p>(ii) Some \(\varepsilon_0&gt;0\) has the following property. For each \(\delta&gt;0\) there are \(x,y\in A\) with \(|x-y|&lt;\delta\) and \(|f(x)-f(y)|\ge\varepsilon_0\).</p>
  <p>(iii) For some \(\varepsilon_0&gt;0\) there are sequences \(x_n,y_n\) in \(A\) with \(x_n-y_n\to0\) and \(|f(x_n)-f(y_n)|\ge\varepsilon_0\) for all \(n\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.2</span></summary>
    <div class="proof">
      <p>Negating Definition 5.4.1 gives (ii). Use \(\delta=1/n\) in (ii) to obtain the sequences in (iii). Conversely, for any proposed \(\delta&gt;0\), a sufficiently late pair from (iii) is closer than \(\delta\) while its outputs are still separated by at least \(\varepsilon_0\). This contradicts uniform continuity.</p>
    </div>
  </details>
</section>

<p>For the reciprocal take \(x_n=1/n\) and \(y_n=1/(n+1)\). The input distance \(1/(n(n+1))\) tends to zero, yet the output distance is always \(1\). This rules out every possible uniform radius for error \(1\).</p>

<figure class="number-line">
  <svg viewBox="0 0 520 306" role="img" aria-labelledby="reciprocal-title reciprocal-desc">
    <title id="reciprocal-title">Two pairs of points on the reciprocal graph</title>
    <desc id="reciprocal-desc">The inputs one and one half differ by one half. The inputs one fourth and one fifth differ by only one twentieth. The output values in both pairs differ by exactly one.</desc>
    <path d="M47 12V260H496" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M47 215H472V260" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5"/><text x="25" y="221">1</text>
    <path d="M47 170H259.5V260" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5"/><text x="25" y="176">2</text>
    <path d="M47 80H153.25V260" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5"/><text x="25" y="86">4</text>
    <path d="M47 35H132V260" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 5"/><text x="25" y="41">5</text>
    <g class="interval">
      <path d="M472 215L442.47 211.64L416.78 208.28L394.22 204.92L374.26 201.56L356.47 198.2L340.51 194.84L326.12 191.48L313.07 188.12L301.19 184.76L290.32 181.4L280.35 178.04L271.16 174.68L262.66 171.32L254.79 167.96L247.47 164.6L240.65 161.24L234.28 157.88L228.31 154.52L222.72 151.16L217.45 147.8L212.5 144.44L207.82 141.08L203.4 137.72L199.22 134.36L195.26 131L191.49 127.64L187.92 124.28L184.51 120.92L181.27 117.56L178.17 114.2L175.22 110.84L172.39 107.48L169.69 104.12L167.1 100.76L164.62 97.4L162.24 94.04L159.95 90.68L157.75 87.32L155.64 83.96L153.61 80.6L151.65 77.24L149.76 73.88L147.93 70.52L146.18 67.16L144.48 63.8L142.84 60.44L141.25 57.08L139.71 53.72L138.23 50.36L136.79 47L135.39 43.64L134.04 40.28L132.73 36.92L131.46 33.56L130.22 30.2L129.03 26.84L127.86 23.48L126.73 20.12L125.63 16.76L124.55 13.4" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="472" cy="215" r="4.5"/>
      <circle cx="259.5" cy="170" r="4.5"/>
      <circle cx="153.25" cy="80" r="4.5"/>
      <circle cx="132" cy="35" r="4.5"/>
    </g>
    <text x="472" y="286">1</text>
    <text x="259.5" y="286">½</text>
    <text x="166" y="291">¼</text>
    <text x="114" y="291">⅕</text>
    <path d="M132 264l-12 9M153.25 264l10 9" fill="none" stroke="currentColor" stroke-width="1.2"/>
    <text x="358" y="135">y = 1/x</text>
  </svg>
  <figcaption>For \(f(x)=1/x\), the pairs \((1,1/2)\) and \((1/4,1/5)\) both give an output difference of \(1\). The input distance shrinks from \(1/2\) to \(1/20\).</figcaption>
</figure>

<section class="result" id="uniform-theorem">
  <h3>Theorem 5.4.3. Uniform Continuity Theorem</h3>
  <p>Every continuous function on a closed bounded interval \([a,b]\) is uniformly continuous there.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.3</span></summary>
    <div class="proof">
      <p>Otherwise take the two sequences from Theorem 5.4.2. Bolzano–Weierstrass and closedness give a subsequence \(x_{n_k}\to c\in[a,b]\). Since \(y_{n_k}-x_{n_k}\to0\), the matching subsequence \(y_{n_k}\) also tends to \(c\). Continuity forces both image subsequences to tend to \(f(c)\), contradicting their fixed positive separation.</p>
    </div>
  </details>
</section>

## Lipschitz estimates {#lipschitz}

<section class="result" id="lipschitz-definition">
  <h3>Definition 5.4.4. Lipschitz function</h3>
  <p>We call \(f\) <em>Lipschitz</em> on \(A\) if a constant \(K&gt;0\) satisfies \(|f(x)-f(y)|\le K|x-y|\) for every \(x,y\in A\).</p>
</section>

<section class="result" id="lipschitz-uniform">
  <h3>Theorem 5.4.5. Lipschitz functions are uniformly continuous</h3>
  <p>A Lipschitz constant \(K\) gives a uniform radius \(\delta=\varepsilon/K\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.5</span></summary>
    <div class="proof">
      <p>For any pair closer than \(\delta\), the output distance is at most \(K|x-y|&lt;K\delta=\varepsilon\).</p>
    </div>
  </details>
</section>

<section class="result" id="examples">
  <h3>Examples 5.4.6. Squares and square roots</h3>
  <p><strong>(a)</strong> On \([0,b]\) for \(b&gt;0\), squaring is Lipschitz. It fails to be Lipschitz on \([0,\infty)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.4.6(a)</span></summary>
    <div class="proof">
      <p>We have \(|x^2-y^2|=|x+y||x-y|\). The first factor is at most \(2b\) on \([0,b]\), while on the whole half line the quotient for distinct inputs \(n,n+1\) is \(2n+1\).</p>
    </div>
  </details>
  <p><strong>(b)</strong> On \([0,2]\) the square root is uniformly continuous and fails the Lipschitz condition.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.4.6(b)</span></summary>
    <div class="proof">
      <p>Theorem 5.4.3 gives uniform continuity. With \(y=0\) and \(x&gt;0\), the ratio of output to input distance equals \(1/\sqrt x\), which is unbounded near zero.</p>
    </div>
  </details>
  <p><strong>(c)</strong> The square root is uniformly continuous on \([0,\infty)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.4.6(c)</span></summary>
    <div class="proof">
      <p>On \([1,\infty)\) rationalizing gives \(|\sqrt x-\sqrt y|\le |x-y|/2\). On \([0,2]\) take the uniform radius from part (b). Use the minimum of these two radii and \(1\). Any pair closer than this lies together in at least one of the two intervals.</p>
      <p>A direct estimate is also available. The inequality \(|\sqrt x-\sqrt y|\le\sqrt{|x-y|}\) from Section 5.2 gives \(\delta=\varepsilon^2\) everywhere.</p>
    </div>
  </details>
</section>

## Cauchy sequences and missing endpoints {#extension}

<section class="result" id="cauchy">
  <h3>Theorem 5.4.7. Preservation of Cauchy sequences</h3>
  <p>If \(f\) is uniformly continuous on \(A\) and \((x_n)\) is a Cauchy sequence in \(A\), then \((f(x_n))\) is Cauchy in \(\mathbb R\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.7</span></summary>
    <div class="proof">
      <p>Given \(\varepsilon&gt;0\), choose a uniform radius \(\delta\). There is \(N\) with \(|x_n-x_m|&lt;\delta\) for all \(n,m\ge N\). Thus \(|f(x_n)-f(x_m)|&lt;\varepsilon\) for those same indices. The argument never needs an input limit in \(A\).</p>
    </div>
  </details>
</section>

<section class="result" id="continuous-extension">
  <h3>Theorem 5.4.8. Continuous Extension Theorem</h3>
  <p>For real \(a&lt;b\), a function \(f\) on \((a,b)\) is uniformly continuous exactly when it admits a continuous extension to \([a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.8</span></summary>
    <div class="proof">
      <p>A continuous extension is uniformly continuous by Theorem 5.4.3. Its restriction inherits the same radii.</p>
      <p>Conversely, suppose \(f\) is uniformly continuous. Take a sequence in \((a,b)\) tending to \(a\). It is Cauchy, so its images are Cauchy by Theorem 5.4.7 and converge to some \(L\) by completeness. Interleave any other sequence approaching \(a\) with the original one. The interleaved sequence still tends to \(a\), hence its images converge. One subsequence already tends to \(L\), forcing the other to have that same limit.</p>
      <p>By the sequential criterion for limits, \(f(x)\to L\) as \(x\to a\) from the right. Set \(F(a)=L\). Repeat at \(b\) from the left and keep \(F=f\) in the interior. These endpoint limits give continuity of \(F\) on \([a,b]\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="oscillation" title="Extending an oscillating function"
  problem="Which of \(\sin(1/x)\) and \(x\sin(1/x)\) is uniformly continuous on \((0,1)\)?"
  hint="Check the one-sided limits at both endpoints."
  solution="Both extend at \(1\). Only the second has a limit at zero, because its magnitude is at most \(x\) while the first visits \(1\) and \(-1\) arbitrarily close to zero. Theorem 5.4.8 gives uniform continuity only for the second."
%}

## Approximation on a closed interval {#approximation}

<p>To approximate \(f\) on \(I=[a,b]\) within \(\varepsilon\), we want one simple function \(g\) satisfying \(|f(x)-g(x)|&lt;\varepsilon\) at every \(x\in I\). Uniform continuity gives a length small enough to control every part of the interval at once.</p>

<section class="result" id="step">
  <h3>Definition 5.4.9. Step function</h3>
  <p>A <em>step function</em> is constant on each member of a finite partition of \(I\) into disjoint intervals. Endpoint conventions specify which value to use at a division point.</p>
</section>

<section class="result" id="step-approx">
  <h3>Theorem 5.4.10. Approximation by step functions</h3>
  <p>For continuous \(f\) on \([a,b]\) and \(\varepsilon&gt;0\), there is a step function \(s\) with \(|f(x)-s(x)|&lt;\varepsilon\) everywhere on \([a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.10</span></summary>
    <div class="proof">
      <p>Take a uniform radius \(\delta\) for error \(\varepsilon\). Split the interval into finitely many pieces of lengths below \(\delta\), assigning shared endpoints to just one piece. Choose one sample point in each piece and give \(s\) the constant value of \(f\) at that point. Every input is within \(\delta\) of its sample point, as required.</p>
    </div>
  </details>
</section>

<section class="result" id="equal-steps">
  <h3>Corollary 5.4.11. Equal steps and right endpoints</h3>
  <p>One can use \(m\) equal lengths \(h=(b-a)/m\) and sample at each right endpoint \(a+kh\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 5.4.11</span></summary>
    <div class="proof">
      <p>For \(a&lt;b\), take \(m&gt;(b-a)/\delta\). Use the first piece \([a,a+h]\) and later pieces \((a+(k-1)h,a+kh]\). Any input in a piece is at most \(h&lt;\delta\) from its right endpoint. For a singleton the constant function suffices.</p>
    </div>
  </details>
</section>

<section class="result" id="linear">
  <h3>Definition 5.4.12. Piecewise linear functions</h3>
  <p>A <em>piecewise linear function</em> agrees with some affine formula \(mx+d\) on each of finitely many intervals partitioning its domain. For continuity the adjoining segments must agree at their shared endpoints.</p>
</section>

<section class="result" id="linear-approx">
  <h3>Theorem 5.4.13. Approximation by continuous piecewise linear functions</h3>
  <p>A continuous \(f\) on \([a,b]\) can be approximated within any \(\varepsilon&gt;0\) throughout the interval by a continuous piecewise linear function \(g\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.13</span></summary>
    <div class="proof">
      <p>Take a subdivision of mesh below the uniform radius for \(\varepsilon\). On each segment \([u,v]\) with \(u&lt;v\), put \(t=(x-u)/(v-u)\) and</p>
      \[g(x)=(1-t)f(u)+tf(v).\]
      <p>The formulas agree at shared endpoints. Since \(x\) is within the chosen radius of both ends and \(0\le t\le1\),</p>
      \[|f(x)-g(x)|\le(1-t)|f(x)-f(u)|+t|f(x)-f(v)|&lt;\varepsilon.\]
      <p>If \(a=b\), use the constant \(f(a)\).</p>
    </div>
  </details>
</section>

<section class="result" id="weierstrass">
  <h3>Theorem 5.4.14. Weierstrass Approximation Theorem</h3>
  <p>For a continuous \(f\) on \([a,b]\) and any \(\varepsilon&gt;0\), there is a polynomial \(p\) with \(|f(x)-p(x)|&lt;\varepsilon\) throughout \([a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.4.14</span></summary>
    <div class="proof">
      <p>Here is a proof using Bernstein polynomials. A singleton is immediate. For \(a&lt;b\), apply the argument on \([0,1]\) to \(F(t)=f(a+(b-a)t)\). At the end substitute \(t=(x-a)/(b-a)\), which preserves polynomial form.</p>
      <p>For \(n\ge2\) let</p>
      \[w_k(t)=\binom nk t^k(1-t)^{n-k},\qquad B_n(t)=\sum_{k=0}^n F(k/n)w_k(t).\]
      <p>The weights are nonnegative and sum to one by the binomial theorem. Using \(k\binom nk=n\binom{n-1}{k-1}\) and \(k(k-1)\binom nk=n(n-1)\binom{n-2}{k-2}\) in the corresponding sums gives \(\sum k w_k=nt\) and \(\sum k(k-1)w_k=n(n-1)t^2\). Expand the square to obtain</p>
      \[\sum_{k=0}^n (k/n-t)^2w_k(t)=\frac{t(1-t)}{n}\le\frac1{4n}.\]
      <p>Take \(M&gt;0\) bounding \(|F|\) and a uniform radius \(\delta\) for error \(\varepsilon/2\). Terms with \(|k/n-t|&lt;\delta\) contribute at most \(\varepsilon/2\) to the weighted sum of \(|F(k/n)-F(t)|\). For the remaining terms the total weight is at most \(1/(4n\delta^2)\) by the square estimate, and the difference is at most \(2M\). Thus</p>
      \[|B_n(t)-F(t)|\le\varepsilon/2+\frac{M}{2n\delta^2}.\]
      <p>Choosing \(n&gt;M/(\varepsilon\delta^2)\) works simultaneously for every \(t\).</p>
    </div>
  </details>
</section>
