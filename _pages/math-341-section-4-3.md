---
layout: lecture-note
permalink: /teaching/math-341/section-4-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "4.3"
title: Some Extensions of the Limit Concept
reading: Bartle & Sherbert, §4.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=132
exercise_set: math341_section_4_3
exercise_source: Bartle & Sherbert, §4.3, p. 123
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=139
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#sides">One-sided limits</a></li>
    <li><a href="#unbounded">Infinite limits at a finite point</a></li>
    <li><a href="#finite-at-infinity">Finite limits at infinity</a></li>
    <li><a href="#growth">Growth and comparison at infinity</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

## One-sided limits {#sides}

<p>The limit definition lets the domain determine the directions from which an input can approach a point. To isolate just one direction, restrict the domain before applying the definition.</p>

<section class="result lecture-covered" id="one-sided">
  <h3>Definition 4.3.1. Limits from the right and left</h3>
  <p>Let \(f\colon A\to\mathbb R\). For a right-hand limit assume \(c\) is a cluster point of \(A\cap(c,\infty)\). We write \(\lim_{x\to c^+}f(x)=L\) if every \(\varepsilon&gt;0\) admits a \(\delta&gt;0\) such that</p>
  \[x\in A,\quad c&lt;x&lt;c+\delta\quad\Longrightarrow\quad |f(x)-L|&lt;\varepsilon.\]
  <p>For a left-hand limit, require \(c\) to be a cluster point of \(A\cap(-\infty,c)\) and use \(c-\delta&lt;x&lt;c\). We write \(\lim_{x\to c^-}f(x)=L\).</p>
</section>

<section class="result" id="side-sequences">
  <h3>Theorem 4.3.2. Sequential criterion on one side</h3>
  <p>The right-hand limit is \(L\) exactly when \(f(x_n)\to L\) for every sequence in \(A\) with \(x_n&gt;c\) and \(x_n\to c\). On the left replace \(x_n&gt;c\) by \(x_n&lt;c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.3.2</span></summary>
    <div class="proof">
      Apply Theorem 4.1.8 to \(f\) restricted to \(A\cap(c,\infty)\). For points in this set the condition \(0&lt;|x-c|&lt;\delta\) is exactly \(c&lt;x&lt;c+\delta\). Restricting instead to \(A\cap(-\infty,c)\) proves the other case.
    </div>
  </details>
</section>

<section class="result lecture-covered" id="two-sides">
  <h3>Theorem 4.3.3. Combining two one-sided limits</h3>
  <p>Suppose \(c\) can be approached through \(A\) from both sides. Then</p>
  \[\lim_{x\to c}f(x)=L\quad\Longleftrightarrow\quad\lim_{x\to c^-}f(x)=L=\lim_{x\to c^+}f(x).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.3.3</span></summary>
    <div class="proof">
      A radius for the two-sided limit works on either side. Conversely, for a fixed \(\varepsilon&gt;0\) take the smaller of the two one-sided radii. Every eligible input with \(0&lt;|x-c|&lt;\delta\) belongs to one of the two intervals and satisfies the required bound.
    </div>
  </details>
</section>

<p>At an endpoint of \([a,b]\) with \(a&lt;b\), only the inward side is available. For a function with that domain the limit at \(a\) is precisely its right-hand limit.</p>

<section class="result" id="side-examples">
  <h3>Examples 4.3.4. Approaching zero from opposite sides</h3>
  <p><strong>(a)</strong> For \(\operatorname{sgn}(x)\), the left-hand limit is \(-1\) and the right-hand limit is \(1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.4(a)</span></summary>
    <div class="proof">
      The function is constant on each open half-line. The two constants differ, so Theorem 4.3.3 rules out a two-sided limit.
    </div>
  </details>
  <p><strong>(b)</strong> The function \(g(x)=e^{1/x}\) tends to zero from the left and is unbounded on every right-hand neighborhood of zero.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.4(b)</span></summary>
    <div class="proof">
      Use the elementary exponential inequality \(e^t\ge1+t\) for \(t&gt;0\). For \(x&lt;0\), we get \(0&lt;e^{1/x}=1/e^{-1/x}&lt;-x\). Squeezing gives the left limit. For \(x&gt;0\), \(e^{1/x}&gt;1/x\), which exceeds any prescribed bound for sufficiently small \(x\).
    </div>
  </details>
  <p><strong>(c)</strong> For \(h(x)=1/(1+e^{1/x})\), the left-hand limit is \(1\) and the right-hand limit is \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.4(c)</span></summary>
    <div class="proof">
      From the left use (b) and the quotient rule. On the right, \(0&lt;h(x)&lt;1/e^{1/x}&lt;x\). Squeezing gives the second limit.
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 275" role="img" aria-labelledby="jump-title jump-desc">
    <title id="jump-title">A function with two different one-sided limits at zero</title>
    <desc id="jump-desc">On negative inputs the graph of one over one plus the exponential of one over x approaches height one. On positive inputs it approaches height zero. Both endpoints are open.</desc>
    <g stroke="currentColor" fill="none" stroke-width="1.2">
      <path d="M20 222H500m-8-4 8 4-8 4M260 244V13m-4 8 4-8 4 8"/>
      <path d="M35 134.5H220M256 134.5H485M35 47H253" stroke-dasharray="5 4" opacity=".5"/>
      <path d="M35 218v8M185 218v8M335 218v8M485 218v8"/>
    </g>
    <g class="interval" fill="none" stroke="currentColor">
      <path d="M258.88 47.00L256.36 47.00L253.84 47.00L251.33 47.03L248.81 47.21L246.30 47.73L243.78 48.70L241.27 50.14L238.75 51.98L236.24 54.15L233.72 56.53L231.21 59.05L228.69 61.62L226.17 64.19L223.66 66.72L221.14 69.18L218.63 71.55L216.11 73.83L213.60 76.00L211.08 78.07L208.57 80.03L206.05 81.89L203.54 83.65L201.02 85.32L198.50 86.90L195.99 88.40L193.47 89.81L190.96 91.16L188.44 92.43L185.93 93.64L183.41 94.78L180.90 95.87L178.38 96.91L175.87 97.89L173.35 98.83L170.83 99.73L168.32 100.58L165.80 101.40L163.29 102.18L160.77 102.92L158.26 103.63L155.74 104.32L153.23 104.97L150.71 105.60L148.20 106.21L145.68 106.78L143.16 107.34L140.65 107.88L138.13 108.39L135.62 108.89L133.10 109.37L130.59 109.83L128.07 110.28L125.56 110.71L123.04 111.12L120.53 111.53L118.01 111.91L115.49 112.29L112.98 112.65L110.46 113.01L107.95 113.35L105.43 113.68L102.92 114.00L100.40 114.31L97.89 114.61L95.37 114.91L92.86 115.19L90.34 115.47L87.82 115.74L85.31 116.00L82.79 116.26L80.28 116.50L77.76 116.74L75.25 116.98L72.73 117.21L70.22 117.43L67.70 117.65L65.19 117.86L62.67 118.07L60.15 118.27L57.64 118.47L55.12 118.66L52.61 118.85L50.09 119.03L47.58 119.21L45.06 119.39L42.55 119.56L40.03 119.73L37.52 119.89L35.00 120.05M261.13 222.00L263.64 222.00L266.16 222.00L268.67 221.97L271.19 221.79L273.70 221.27L276.22 220.30L278.73 218.86L281.25 217.02L283.76 214.85L286.28 212.47L288.79 209.95L291.31 207.38L293.83 204.81L296.34 202.28L298.86 199.82L301.37 197.45L303.89 195.17L306.40 193.00L308.92 190.93L311.43 188.97L313.95 187.11L316.46 185.35L318.98 183.68L321.50 182.10L324.01 180.60L326.53 179.19L329.04 177.84L331.56 176.57L334.07 175.36L336.59 174.22L339.10 173.13L341.62 172.09L344.13 171.11L346.65 170.17L349.17 169.27L351.68 168.42L354.20 167.60L356.71 166.82L359.23 166.08L361.74 165.37L364.26 164.68L366.77 164.03L369.29 163.40L371.80 162.79L374.32 162.22L376.84 161.66L379.35 161.12L381.87 160.61L384.38 160.11L386.90 159.63L389.41 159.17L391.93 158.72L394.44 158.29L396.96 157.88L399.47 157.47L401.99 157.09L404.51 156.71L407.02 156.35L409.54 155.99L412.05 155.65L414.57 155.32L417.08 155.00L419.60 154.69L422.11 154.39L424.63 154.09L427.14 153.81L429.66 153.53L432.18 153.26L434.69 153.00L437.21 152.74L439.72 152.50L442.24 152.26L444.75 152.02L447.27 151.79L449.78 151.57L452.30 151.35L454.81 151.14L457.33 150.93L459.85 150.73L462.36 150.53L464.88 150.34L467.39 150.15L469.91 149.97L472.42 149.79L474.94 149.61L477.45 149.44L479.97 149.27L482.48 149.11L485.00 148.95" fill="none" stroke-width="2.7"/>
      <g fill="var(--body-bg-color)" stroke-width="2.5">
        <circle cx="260" cy="47" r="6"/><circle cx="260" cy="222" r="6"/>
      </g>
    </g>
    <text x="238" y="34">1</text><text x="239" y="141">½</text><text x="239" y="244">0</text>
    <text x="35" y="249">−3</text><text x="185" y="249">−1</text><text x="335" y="249">1</text><text x="485" y="249">3</text>
    <text x="504" y="212" font-style="italic">x</text>
  </svg>
  <figcaption>The graph of \(h(x)=1/(1+e^{1/x})\) has two distinct limiting heights at zero. Choosing a value for \(h(0)\) cannot make those limits agree.</figcaption>
</figure>

## Infinite limits at a finite point {#unbounded}

<section class="result lecture-covered" id="infinite">
  <h3>Definition 4.3.5. Tending to positive or negative infinity</h3>
  <p>For \(c\) a cluster point of \(A\), we write \(\lim_{x\to c} f(x)=+\infty\) if for every real \(B\) some \(\delta&gt;0\) satisfies</p>
  \[x\in A,\quad 0&lt;|x-c|&lt;\delta\quad\Longrightarrow\quad f(x)&gt;B.\]
  <p>For \(-\infty\) the conclusion becomes \(f(x)&lt;B\). These symbols describe eventual inequalities. Neither is a real number.</p>
</section>

<section class="result" id="poles">
  <h3>Examples 4.3.6. A square and a first power</h3>
  <p><strong>(a)</strong> As \(x\to0\), \(1/x^2\to+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.6(a)</span></summary>
    <div class="proof">
      For a prescribed \(B\in\mathbb R\), take \(\delta=1/\sqrt{1+|B|}\). Then \(0&lt;|x|&lt;\delta\) guarantees \(1/x^2&gt;1+|B|&gt;B\).
    </div>
  </details>
  <p><strong>(b)</strong> At zero, \(1/x\) has neither a finite limit nor a two-sided infinite limit.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.6(b)</span></summary>
    <div class="proof">
      Inputs \(1/n\) and \(-1/n\) give outputs \(n\) and \(-n\), respectively. These preclude a common finite limit. Neither inequality \(1/x&gt;0\) nor \(1/x&lt;0\) holds throughout any punctured neighborhood of zero, excluding both infinite limits.
    </div>
  </details>
</section>

<section class="result" id="order">
  <h3>Theorem 4.3.7. Comparison for infinite limits</h3>
  <p>Suppose \(f(x)\le g(x)\) for every domain point in a punctured neighborhood of \(c\). If \(f(x)\to+\infty\), then \(g(x)\to+\infty\). If \(g(x)\to-\infty\), then \(f(x)\to-\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.3.7</span></summary>
    <div class="proof">
      Fix a real threshold \(B\). In the first case shrink the neighborhood so that \(B&lt;f(x)\le g(x)\). In the second case shrink it so that \(f(x)\le g(x)&lt;B\). These are the required bounds for arbitrary \(B\).
    </div>
  </details>
</section>

<section class="result" id="one-side-infinite">
  <h3>Definition 4.3.8. One-sided infinite limits</h3>
  <p>For a domain approaching \(c\) from the right, the statement \(f(x)\to+\infty\) as \(x\to c^+\) means that each threshold \(B\) is exceeded whenever \(x\in A\) and \(c&lt;x&lt;c+\delta\) for some suitable \(\delta&gt;0\). For a left approach use \(c-\delta&lt;x&lt;c\). For \(-\infty\) require \(f(x)&lt;B\) throughout the indicated side.</p>
</section>

<section class="result" id="one-side-infinite-examples">
  <h3>Examples 4.3.9. Infinite limits from one side</h3>
  <p><strong>(a)</strong> As \(x\to0^+\), \(1/x\to+\infty\). As \(x\to0^-\), \(1/x\to-\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.9(a)</span></summary>
    <div class="proof">
      Take \(\delta=1/(1+|B|)\). For \(0&lt;x&lt;\delta\), \(1/x&gt;1+|B|&gt;B\). For \(-\delta&lt;x&lt;0\), \(1/x&lt;-(1+|B|)&lt;B\).
    </div>
  </details>
  <p><strong>(b)</strong> As \(x\to0^+\), \(e^{1/x}\to+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.9(b)</span></summary>
    <div class="proof">
      For \(x&gt;0\) we have \(e^{1/x}&gt;1/x\). Apply (a) and comparison on the right-hand domain.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="paired" title="How much does a sign change matter?"
  problem="Compare the two-sided behavior at zero of \(1/|x|\) and \(1/x\)."
  hint="Use the same input radius on each side of zero."
  solution="For \(0<|x|<1/(1+|B|)\), the value \(1/|x|\) exceeds \(B\) on both sides. Thus the first limit is \(+\infty\). The second function has opposite infinite limits on the two sides."
%}

## Finite limits at infinity {#finite-at-infinity}

<section class="result lecture-covered" id="tail">
  <h3>Definition 4.3.10. A finite limit along a ray</h3>
  <p>Suppose \(A\) contains \((a,\infty)\). We write \(\lim_{x\to+\infty}f(x)=L\in\mathbb R\) if for each \(\varepsilon&gt;0\) there is \(K&gt;a\) such that \(x&gt;K\) implies \(|f(x)-L|&lt;\varepsilon\).</p>
  <p>If \(A\) contains \((-\infty,a)\), use \(K&lt;a\) and require the estimate for \(x&lt;K\) to define the limit at \(-\infty\).</p>
</section>

<section class="result" id="tail-criterion">
  <h3>Theorem 4.3.11. Sequential criterion at infinity</h3>
  <p>On a domain containing \((a,\infty)\), \(f(x)\to L\) as \(x\to+\infty\) if and only if \(f(x_n)\to L\) for every sequence \(x_n\in(a,\infty)\) tending to \(+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.3.11</span></summary>
    <div class="proof">
      Given an output tolerance, the limit supplies a cutoff \(K\). Since \(x_n\to+\infty\), the inputs eventually exceed \(K\), giving convergence of the images.
      <p>If the function limit fails for \(L\), there is a fixed \(\varepsilon_0&gt;0\) for which arbitrarily large inputs violate the bound. For each \(n\) choose \(x_n&gt;\max\{n,a\}\) with \(|f(x_n)-L|\ge\varepsilon_0\). This sequence contradicts the proposed sequential condition. For \(-\infty\) apply the result to \(t\mapsto f(-t)\).</p>
    </div>
  </details>
</section>

<section class="result" id="reciprocals">
  <h3>Examples 4.3.12. Reciprocals at the ends of the line</h3>
  <p><strong>(a)</strong> As \(x\to+\infty\) or \(x\to-\infty\), \(1/x\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.12(a)</span></summary>
    <div class="proof">
      For \(\varepsilon&gt;0\), the condition \(|x|&gt;1/\varepsilon\) gives \(|1/x|&lt;\varepsilon\). This covers both tails.
    </div>
  </details>
  <p><strong>(b)</strong> As \(x\to+\infty\) or \(x\to-\infty\), \(1/x^2\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.12(b)</span></summary>
    <div class="proof">
      Use \(|x|&gt;1/\sqrt\varepsilon\). Then \(1/x^2&lt;\varepsilon\) regardless of the sign of \(x\).
    </div>
  </details>
</section>

## Growth and comparison at infinity {#growth}

<section class="result" id="unbounded-tails">
  <h3>Definition 4.3.13. Infinite limits along a ray</h3>
  <p>For a domain containing \((a,\infty)\), the statement \(f(x)\to+\infty\) as \(x\to+\infty\) means that for each \(B\in\mathbb R\) there is a \(K&gt;a\) for which \(x&gt;K\) implies \(f(x)&gt;B\). To require \(f(x)\to-\infty\), replace the last inequality by \(f(x)&lt;B\). At the negative end of the input axis, use all \(x&lt;K\) on a left ray.</p>
</section>

<section class="result" id="infinite-criterion">
  <h3>Theorem 4.3.14. Sequential criterion for infinite limits</h3>
  <p>Fix one target, \(+\infty\) or \(-\infty\). As \(x\to+\infty\), the function tends to that target exactly when \(f(x_n)\) tends to it for every sequence \(x_n\in(a,\infty)\) tending to \(+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.3.14</span></summary>
    <div class="proof">
      For target \(+\infty\), given \(B\) choose \(K\) so that all \(x&gt;K\) satisfy \(f(x)&gt;B\). Every such input sequence eventually exceeds \(K\). Conversely, failure gives a threshold \(B\) and points \(x_n&gt;\max\{n,a\}\) with \(f(x_n)\le B\). This contradicts the sequence condition. Apply the result to \(-f\) for target \(-\infty\).
    </div>
  </details>
</section>

<section class="result lecture-covered" id="limit-comparison">
  <h3>Theorem 4.3.15. Limit comparison at infinity</h3>
  <p>Suppose \(g(x)&gt;0\) on a right ray and \(f(x)/g(x)\to L\ne0\) as \(x\to+\infty\), with \(L\) finite.</p>
  <p><strong>(a)</strong> If \(L&gt;0\), then \(f\to+\infty\) exactly when \(g\to+\infty\).</p>
  <p><strong>(b)</strong> If \(L&lt;0\), then \(f\to-\infty\) exactly when \(g\to+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.3.15</span></summary>
    <div class="proof">
      When \(L&gt;0\), request accuracy \(L/2\) in the ratio. For all sufficiently large \(x\),
      \[\tfrac L2g(x)&lt; f(x)&lt;\tfrac{3L}2g(x).\]
      <p>The lower bound proves one implication, and \(g(x)&gt;2f(x)/(3L)\) proves the converse. Positive constant multiples preserve divergence to \(+\infty\). For \(L&lt;0\), apply the first case to \(-f\) and \(g\).</p>
    </div>
  </details>
</section>

<section class="result" id="polynomials">
  <h3>Examples 4.3.16. The leading term of a polynomial</h3>
  <p><strong>(a)</strong> For \(n\in\mathbb N\), \(x^n\to+\infty\) as \(x\to+\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.16(a)</span></summary>
    <div class="proof">
      For \(x&gt;\max\{1,B\}\), we have \(x^n\ge x&gt;B\).
    </div>
  </details>
  <p><strong>(b)</strong> As \(x\to-\infty\), \(x^n\to+\infty\) for even \(n\) and \(x^n\to-\infty\) for odd \(n\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.16(b)</span></summary>
    <div class="proof">
      Put \(t=-x\). Then \(t\to+\infty\) and \(x^n=(-1)^nt^n\). Apply (a).
    </div>
  </details>
  <p><strong>(c)</strong> Let \(p(x)=a_n x^n+\cdots+a_0\), where \(n\ge1\) and \(a_n\ne0\). At \(+\infty\), \(p\) tends to \(+\infty\) for \(a_n&gt;0\) and to \(-\infty\) for \(a_n&lt;0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.16(c)</span></summary>
    <div class="proof">
      Dividing by \(x^n\) gives \(p(x)/x^n=a_n+\sum_{j=0}^{n-1}a_j/x^{n-j}\to a_n\). Each inverse power tends to zero by (a). Use Theorem 4.3.15 with \(g(x)=x^n\) on \(x&gt;0\).
    </div>
  </details>
  <p><strong>(d)</strong> At \(-\infty\), the sign of \((-1)^na_n\) determines the direction of divergence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.3.16(d)</span></summary>
    <div class="proof">
      The polynomial \(q(t)=p(-t)\) has leading coefficient \((-1)^na_n\). As \(x\to-\infty\), put \(t=-x\to+\infty\) and apply (c) to \(q\).
    </div>
  </details>
</section>
