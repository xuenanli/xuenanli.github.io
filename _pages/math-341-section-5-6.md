---
layout: lecture-note
permalink: /teaching/math-341/section-5-6/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "5.6"
title: Monotone and Inverse Functions
reading: Bartle & Sherbert, §5.6
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=169
exercise_set: math341_section_5_6
exercise_source: Bartle & Sherbert, §5.6, p. 160
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=176
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#limits">One-sided limits of monotone functions</a></li>
    <li><a href="#jumps">Jump size and the set of discontinuities</a></li>
    <li><a href="#inverse">Continuous inverse functions</a></li>
    <li><a href="#powers">Roots and rational powers</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>An increasing function may skip values. For example, take \(f(x)=x\) for \(x\le0\) and \(f(x)=x+1\) for \(x&gt;0\). It is strictly increasing and misses every value in \((0,1]\). What can such a gap tell us about continuity and the inverse?</p>

## One-sided limits of monotone functions {#limits}

<p>On an interval \(I\), an <em>increasing</em> function satisfies \(f(x)\le f(y)\) whenever \(x&lt;y\). A <em>strictly increasing</em> function satisfies the strict inequality for every such pair. Reversing the output inequalities defines <em>decreasing</em> and <em>strictly decreasing</em>. Either direction gives a <em>monotone</em> function. Negating a decreasing function turns it into an increasing one.</p>

<section class="result" id="one-sided">
  <h3>Theorem 5.6.1. One-sided limits from bounds</h3>
  <p>If \(f\) is increasing on \(I\) and \(c\) is an interior point, then both one-sided limits exist in \(\mathbb R\) and</p>
  \[\begin{aligned}f(c-)&amp;=\sup\{f(x)\mid x\in I,\ x&lt;c\},\\f(c+)&amp;=\inf\{f(x)\mid x\in I,\ x&gt;c\}.\end{aligned}\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.6.1</span></summary>
    <div class="proof">
      <p>The left set is nonempty and bounded above by \(f(c)\). Write \(L\) for its supremum. For \(\varepsilon&gt;0\) choose \(u&lt;c\) in \(I\) with \(f(u)&gt;L-\varepsilon\). For \(u&lt;x&lt;c\), monotonicity gives</p>
      \[L-\varepsilon&lt;f(u)\le f(x)\le L.\]
      <p>This proves the left limit using radius \(c-u\). The right set is nonempty and bounded below by \(f(c)\). With \(R\) its infimum, choose \(v&gt;c\) in \(I\) with \(f(v)&lt;R+\varepsilon\). For \(c&lt;x&lt;v\) we have \(R\le f(x)\le f(v)&lt;R+\varepsilon\), proving the right limit.</p>
    </div>
  </details>
</section>

<section class="result" id="continuity">
  <h3>Corollary 5.6.2. Continuity from the two sides</h3>
  <p>For an increasing \(f\) at an interior point \(c\), the following are equivalent.</p>
  <p><strong>(a)</strong> The function is continuous at \(c\).</p>
  <p><strong>(b)</strong> We have \(f(c-)=f(c)=f(c+)\).</p>
  <p><strong>(c)</strong> The supremum of values to the left and the infimum of values to the right both equal \(f(c)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 5.6.2(c)</span></summary>
    <div class="proof">
      <p>Continuity implies both one-sided limits equal the value. Conversely the smaller of the two one-sided radii works at \(c\) when the limits equal \(f(c)\). Theorem 5.6.1 identifies the two limits with the indicated bounds.</p>
    </div>
  </details>
</section>

## Jump size and the set of discontinuities {#jumps}

<p>For an increasing function put \(L_c=f(c-)\) and \(R_c=f(c+)\). At an included left endpoint use \(L_c=f(c)\) in place of the missing limit. At an included right endpoint use \(R_c=f(c)\). Each available one-sided limit exists by the corresponding half of Theorem 5.6.1. The <em>jump</em> is \(j_f(c)=R_c-L_c\).</p>

<figure class="number-line">
  <svg viewBox="0 0 500 225" role="img" aria-labelledby="jump-title jump-desc">
    <title id="jump-title">A strictly increasing function with a jump at zero</title>
    <desc id="jump-desc">The left line ends at the filled origin. A second line starts at an open point one unit higher. The one-sided limits are zero and one.</desc>
    <path d="M38 145H464m-8-4 8 4-8 4M243 205V91M243 79V14m-4 8 4-8 4 8" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M243 85H351M243 145H351" stroke="currentColor" stroke-dasharray="4 4" fill="none"/>
    <path class="interval" d="M67 203L243 145M249 83L423 25" stroke="currentColor" stroke-width="3.5" fill="none"/>
    <circle class="interval" cx="243" cy="145" r="5"/>
    <circle cx="243" cy="85" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M342 85H352M347 85V145M342 145H352" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <text x="226" y="181">0</text><text x="223" y="91">1</text>
    <text x="396" y="122">Jump 1</text><text x="480" y="151">x</text>
    <text x="115" y="131">y = x</text><text x="298" y="41">y = x + 1</text>
  </svg>
  <figcaption>The opening function has \(L_0=0\), \(f(0)=0\) and \(R_0=1\). Moving the value at zero anywhere between the two limits preserves strict increase and leaves the jump unchanged.</figcaption>
</figure>

<section class="result" id="zero-jump">
  <h3>Theorem 5.6.3. Continuity and zero jump</h3>
  <p>An increasing function is continuous at \(c\in I\) exactly when \(j_f(c)=0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.6.3</span></summary>
    <div class="proof">
      <p>Monotonicity gives \(L_c\le f(c)\le R_c\). Thus the jump vanishes exactly when both bounding values equal \(f(c)\). Apply Corollary 5.6.2 at an interior point and the appropriate one-sided test at an included endpoint. A singleton has zero jump and automatic continuity.</p>
    </div>
  </details>
</section>

<section class="result" id="countability">
  <h3>Theorem 5.6.4. Countably many discontinuities</h3>
  <p>A monotone function on an interval has at most countably many discontinuities.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.6.4</span></summary>
    <div class="proof">
      <p>After replacing \(f\) by \(-f\) when necessary, assume it is increasing. For every discontinuity \(c\), the interval \((L_c,R_c)\) is nonempty by Theorem 5.6.3. For two such points \(c&lt;d\), choose \(z\) between them. Then \(R_c\le f(z)\le L_d\), so their open intervals are disjoint.</p>
      <p>Enumerate \(\mathbb Q\). Associate to each discontinuity the first rational in its open interval, which exists by density. Disjointness makes the association injective. This proves countability even on an unbounded interval.</p>
    </div>
  </details>
</section>

<p>For an increasing function on \([a,b]\), the disjoint jump intervals all lie in \([f(a),f(b)]\). Thus any finite collection of jumps sums to at most \(f(b)-f(a)\). In particular, at most \((f(b)-f(a))/\eta\) jumps can have size at least \(\eta&gt;0\).</p>

{% include practice-problem.html
  id="additive" title="A monotone additive function"
  problem="Suppose \(h\) is monotone on \(\mathbb R\) and \(h(x+y)=h(x)+h(y)\). Why must \(h(x)=h(1)x\) everywhere?"
  hint="Find one point of continuity first, then translate increments."
  solution="Since \(\mathbb R\) is uncountable, Theorem 5.6.4 gives some continuity point \(u\). Now \(h(x+t)-h(x)=h(u+t)-h(u)\to0\) as \(t\to0\). Thus \(h\) is continuous everywhere. Repeated addition and division give \(h(r)=rh(1)\) for rational \(r\), and density extends the identity to every real input."
%}

## Continuous inverse functions {#inverse}

<section class="result" id="inverse-theorem">
  <h3>Theorem 5.6.5. Continuous Inverse Theorem</h3>
  <p>Suppose \(f\) is strictly monotone and continuous on an interval \(I\). Its image \(J=f(I)\) is an interval. Its inverse \(g\colon J\to I\) is continuous and strictly monotone in the same direction as \(f\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.6.5</span></summary>
    <div class="proof">
      <p>Theorem 5.3.10 gives the interval \(J\). Strict monotonicity makes \(f\) injective, so each \(y\in J\) has a unique preimage. For strictly increasing \(f\), the inequality \(y_1&lt;y_2\) forces \(g(y_1)&lt;g(y_2)\), since the reverse weak inequality would give \(y_1\ge y_2\).</p>
      <p>If \(g\) had a positive jump at \(c\in J\), take \(z\in(L_c,R_c)\) different from \(g(c)\), using the bounds for \(g\). Values at inputs below \(c\) are at most \(L_c\), and those above \(c\) are at least \(R_c\). Thus \(z\) is missed. Yet there are values of \(g\) on both sides of \(z\). Use points on either side of \(c\) when available and \(c\) itself at an included endpoint. Since \(g(J)=I\) is an interval, it must contain \(z\). This contradiction proves continuity by Theorem 5.6.3.</p>
      <p>If \(f\) is strictly decreasing, apply the result to \(-f\). Its inverse \(h\) is continuous and strictly increasing on \(-J\), and \(g(y)=h(-y)\) is continuous and strictly decreasing.</p>
    </div>
  </details>
</section>

## Roots and rational powers {#powers}

<section class="result" id="roots">
  <h3>Inverting the integer powers</h3>
  <p>For even \(n\ge2\), the function \(x^n\) on \([0,\infty)\) has a continuous strictly increasing inverse \(x^{1/n}\) there. For odd \(n\ge1\), the corresponding inverse is continuous and strictly increasing on all of \(\mathbb R\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Inverting the integer powers</span></summary>
    <div class="proof">
      <p>If \(0\le x&lt;y\), the identity \(y^n-x^n=(y-x)\sum_{k=0}^{n-1}y^{n-1-k}x^k\) gives strict increase, since the first term of the sum is positive. Every \(u\ge0\) lies between \(0^n\) and \((1+u)^n\), so continuity and the Intermediate Value Theorem give a root. For odd \(n\), the identity \((-x)^n=-x^n\) supplies strict increase and all negative values on the other half line. Apply Theorem 5.6.5 on the appropriate interval.</p>
    </div>
  </details>
</section>

<section class="result" id="rational">
  <h3>Definition 5.6.6. Rational powers</h3>
  <p>For \(x&gt;0\), \(m\in\mathbb Z\) and \(n\in\mathbb N\), define</p>
  \[x^{m/n}=(x^{1/n})^m.\]
  <p>Here \(x^0=1\) and negative integer powers use reciprocals. For \(m&gt;0\) the definition also applies to \(x=0\).</p>
</section>

<section class="result" id="interchange">
  <h3>Theorem 5.6.7. Interchanging the root and the power</h3>
  <p>For \(x&gt;0\), \(m\in\mathbb Z\) and \(n\ge1\) an integer,</p>
  \[x^{m/n}=(x^m)^{1/n}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.6.7</span></summary>
    <div class="proof">
      <p>Put \(u=(x^{1/n})^m&gt;0\). The integer exponent rules give \(u^n=((x^{1/n})^n)^m=x^m\). By uniqueness of the positive \(n\)th root, \(u=(x^m)^{1/n}\).</p>
    </div>
  </details>
</section>

<p>If \(m/n=p/q\), raising either candidate to the positive integer power \(nq\) gives \(x^{mq}=x^{np}\). Strict increase of the \(nq\)th power on positive numbers proves the definition is independent of the fraction chosen. For example, \(16^{3/4}=(\sqrt[4]{16})^3=8\).</p>
