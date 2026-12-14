---
layout: lecture-note
permalink: /teaching/math-341/section-2-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "2.2"
title: Absolute Value and the Real Line
reading: Bartle & Sherbert, §2.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=48
exercise_set: math341_section_2_2
exercise_source: Bartle & Sherbert, §2.2, pp. 35–36
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=51
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#absolute-value">Absolute value</a></li>
    <li><a href="#triangle-inequality">The triangle inequality</a></li>
    <li><a href="#solving-inequalities">Solving inequalities</a></li>
    <li><a href="#neighborhoods">Distance and neighborhoods</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Which points on the real line lie less than three units from $$-1$$? Starting at $$-1$$ and moving three units in either direction gives the endpoints $$-4$$ and $$2$$. The word *less* excludes both endpoints.

<figure class="number-line">
  <svg viewBox="0 0 520 108" role="img" aria-labelledby="distance-title distance-desc">
    <title id="distance-title">An open interval centered at minus one</title>
    <desc id="distance-desc">The segment from minus four to two has two open endpoints. Each is three units from the center, minus one.</desc>
    <path d="M12 65H74M446 65H508m-8-4 8 4-8 4M20 61l-8 4 8 4" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <path d="M140 60v10m60-10v10m120-10v10m60-10v10" stroke="currentColor"/>
    <g class="interval">
      <path d="M86 65H434" stroke="currentColor" stroke-width="4"/>
      <path d="M80 43V34H156M184 34H260V43M260 34H336M364 34H440V43" stroke="currentColor" fill="none" stroke-width="1.4"/>
      <text x="170" y="40">3</text><text x="350" y="40">3</text>
      <g fill="none" stroke="currentColor" stroke-width="2.2">
        <circle cx="80" cy="65" r="6"/><circle cx="440" cy="65" r="6"/>
      </g>
      <circle cx="260" cy="65" r="5"/>
    </g>
    <text x="80" y="95">−4</text><text x="260" y="95">−1</text>
    <text x="320" y="95">0</text><text x="440" y="95">2</text>
  </svg>
  <figcaption>The statements \(|x+1|&lt;3\) and \(-4&lt;x&lt;2\) describe the same interval.</figcaption>
</figure>

## Absolute value

<section class="result lecture-covered" id="absolute-value-definition">
  <h3>Definition 2.2.1. Absolute value</h3>
  <p>The <em>absolute value</em> of \(a\in\mathbb{R}\) is the distance from \(a\) to zero. Algebraically,</p>
  \[
    |a|=\begin{cases}
      a &amp; \text{if } a\ge 0,\\
      -a &amp; \text{if } a&lt;0.
    \end{cases}
  \]
  <p>Thus \(|a|=\max\{a,-a\}\), so \(|-a|=|a|\). We always have \(|a|\ge 0\), with equality exactly when \(a=0\).</p>
</section>

<section class="result" id="absolute-value-rules">
  <h3>Theorem 2.2.2. Products, squares, and bounds</h3>
  <p>For real \(a,b\), the following properties hold.</p>
  <ol type="a" class="claim">
    <li>\(|ab|=|a|\,|b|\).</li>
    <li>\(|a|^2=a^2\).</li>
    <li>For \(c\ge 0\), \(|a|\le c\) if and only if \(-c\le a\le c\).</li>
    <li>\(-|a|\le a\le |a|\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.2.2</span></summary>
    <div class="proof">
      Start with (b). Squaring either \(a\) or \(-a\) gives \(a^2\).
      <p>For (a), both \(|ab|\) and \(|a|\,|b|\) are nonnegative. By (b) their squares are equal, since \((ab)^2=a^2b^2\). Two nonnegative numbers with equal squares are equal by §2.1.</p>
      <p>For (c), the larger of \(a\) and \(-a\) is at most \(c\) exactly when both \(a\le c\) and \(-a\le c\). The latter inequality is equivalent to \(a\ge -c\).</p>
      <p>For (d), put \(c=|a|\) in (c).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="strict-bound" title="Strict bounds"
  problem="Let \(r>0\). Show that \(|t|<r\) is equivalent to \(-r<t<r\). How does the answer change for \(|t|\ge r\)?"
  hint="First bound both \(t\) and \(-t\). Then negate the pair of strict inequalities."
  solution="The maximum of \(t\) and \(-t\) is less than \(r\) exactly when \(t<r\) and \(-t<r\). This gives \(-r<t<r\). Its negation is \(t\le -r\) or \(t\ge r\), including both endpoints."
%}

## The triangle inequality {#triangle-inequality}

<section class="result" id="triangle">
  <h3>Theorem 2.2.3. Triangle inequality</h3>
  <p class="claim">For all real \(a,b\),</p>
  \[|a+b|\le |a|+|b|.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of the triangle inequality</span></summary>
    <div class="proof">
      Add the two bounds in Theorem 2.2.2(d), one for \(a\) and one for \(b\). This gives
      \[-(|a|+|b|)\le a+b\le |a|+|b|.\]
      Apply part (c) with \(c=|a|+|b|\).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="equality-case" number="2" title="When does equality hold?"
  problem="Prove that \(|a+b|=|a|+|b|\) exactly when \(ab\ge 0\). Include the case where one summand is zero."
  hint="Both sides are nonnegative. Compare their squares and use \(|a|\,|b|=|ab|\)."
  solution="The squares are \(a^2+2ab+b^2\) and \(a^2+2|ab|+b^2\). They agree exactly when \(ab=|ab|\), which means \(ab\ge 0\). Equality therefore holds for two summands of the same sign and whenever either summand is zero."
%}

<section class="result" id="reverse-triangle">
  <h3>Corollary 2.2.4. Comparing distances</h3>
  <ol type="a" class="claim">
    <li>\(\bigl||a|-|b|\bigr|\le |a-b|\) (reverse triangle inequality).</li>
    <li>\(|a-b|\le |a|+|b|\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 2.2.4</span></summary>
    <div class="proof">
      (a) Write \(a=(a-b)+b\). The triangle inequality gives \(|a|-|b|\le |a-b|\). Interchanging \(a\) and \(b\) gives \(|b|-|a|\le |a-b|\). Together these bound the absolute value of the difference.
      <p>(b) Apply the triangle inequality to \(a+(-b)\) and use \(|-b|=|b|\).</p>
    </div>
  </details>
</section>

<section class="result" id="finite-sums">
  <h3>Corollary 2.2.5. Finite sums</h3>
  <p class="claim">For \(n\ge 1\) and real \(a_1,\ldots,a_n\),</p>
  \[\left|\sum_{k=1}^n a_k\right|\le\sum_{k=1}^n |a_k|.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 2.2.5</span></summary>
    <div class="proof">
      For \(n=1\) we have equality. Assume the result for \(n\) terms and put \(s_n=a_1+\cdots+a_n\). Apply the triangle inequality once and then the induction hypothesis.
      \[|s_n+a_{n+1}|\le |s_n|+|a_{n+1}|
        \le\sum_{k=1}^{n+1}|a_k|.\]
    </div>
  </details>
</section>

## Solving inequalities

<section class="result" id="absolute-value-examples">
  <h3>Examples 2.2.6. Choosing a method</h3>
  <ol type="a">
    <li><strong>Two bounds.</strong> Solve \(|3x-2|&lt;4\).</li>
    <li><strong>Two distances.</strong> Which points are closer to \(-2\) than to \(4\)?</li>
    <li><strong>A variable bound.</strong> Solve \(|2x+1|\le x+4\).</li>
    <li><strong>A uniform bound.</strong> Find a constant \(M\) such that \(\left|\frac{x+2}{1-x}\right|\le M\) whenever \(|x|\le\frac12\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> solutions<span class="proof-label"> for Examples 2.2.6</span></summary>
    <div class="solutions">
      <p>(a) We need \(-4&lt;3x-2&lt;4\). Adding \(2\) and dividing by \(3\) gives \(-2/3&lt;x&lt;2\).</p>
      <p>(b) The midpoint is \(1\). To verify which side to take, square the two nonnegative distances.</p>
      \[|x+2|&lt;|x-4|\iff (x+2)^2&lt;(x-4)^2.\]
      <p>Cancellation gives \(12x&lt;12\), so \(x&lt;1\). At \(1\) the two distances agree.</p>
      <p>(c) First require \(x+4\ge0\). The two inequalities \(-(x+4)\le 2x+1\) and \(2x+1\le x+4\) give \(x\ge-5/3\) and \(x\le3\). Every point of \([-5/3,3]\) meets the first requirement.</p>
      <p>(d) Bound the numerator from above and the denominator away from zero. The triangle inequality gives \(|x+2|\le 5/2\). The reverse triangle inequality gives \(|1-x|\ge 1-|x|\ge 1/2\). Thus \(M=5\) works. At \(x=1/2\) the quotient equals \(5\), so no smaller bound works.</p>
    </div>
  </details>
</section>

<section class="result" id="textbook-graphs">
  <h3>Reading inequalities from graphs</h3>
  <p>In Bartle &amp; Sherbert’s Examples 2.2.6(b) and (c), the hatching on the \(x\)-axis marks the solutions. At each intersection, decide whether equality is allowed.</p>
  <div class="textbook-graphs">
    {% include math341-figure.html
      number="2.2.1" pdf_page="49" width="1032" height="714"
      alt="Two V-shaped graphs with vertices at 0 and 1 intersect at x = 1/2. The graph with vertex at 1 lies lower to the right of the intersection."
      caption="The inequality \(|x-1|<|x|\) holds for \(x>\tfrac12\). The midpoint is excluded."
    %}
    {% include math341-figure.html
      number="2.2.2" pdf_page="50" width="1041" height="720"
      alt="The line y = x + 1 crosses the graph of y = |2x − 1| at (0, 1) and (2, 3). The V lies below the line between these points."
      caption="The inequality \(|2x-1|\le x+1\) holds on \([0,2]\). Both endpoints are included."
    %}
  </div>
</section>

{% include practice-problem.html
  id="check-sign" title="Checking the sign before squaring"
  problem="A student squares both sides of \(|x-1|\le x-3\) and obtains \(x\le2\). Which values actually solve the original inequality?"
  hint="What must be true of \(x-3\) before squaring is reversible?"
  solution="The original inequality requires \(x\ge3\). On that domain it becomes \(x-1\le x-3\), which is impossible. The solution set is empty."
%}

## Distance and neighborhoods {#neighborhoods}

<p>The distance from \(x\) to \(a\) is \(|x-a|\).</p>

{% include math341-figure.html
  number="2.2.3" pdf_page="50" width="1545" height="327"
  alt="A number line from −4 to 4 with the five-unit span between −2 and 3 marked underneath."
  caption="The distance from \(-2\) to \(3\) is \(|-2-3|=5\)."
%}

<p>By the triangle inequality,</p>
<div>\[|x-z|\le |x-y|+|y-z|.\]</div>
<p>Traveling from \(x\) to \(z\) by way of \(y\) adds no distance exactly when \(y\) lies between \(x\) and \(z\), including the endpoints. You will prove this in Exercise 3.</p>

<section class="result lecture-covered" id="neighborhood">
  <h3>Definition 2.2.7. An ε-neighborhood</h3>
  <p>For \(a\in\mathbb R\) and \(\varepsilon&gt;0\), the <em>ε-neighborhood</em> of \(a\) consists of points whose distance to \(a\) is strictly less than \(\varepsilon\).</p>
  \[V_\varepsilon(a)=\{x\in\mathbb R:|x-a|&lt;\varepsilon\}.\]
  <p>Equivalently, \(a-\varepsilon&lt;x&lt;a+\varepsilon\). The center belongs to the neighborhood and the two endpoints are excluded. The opening diagram shows \(V_3(-1)\).</p>
</section>

{% include math341-figure.html
  number="2.2.4" pdf_page="51" width="1425" height="165"
  alt="An open interval centered at a, extending a distance ε to the left and right. The center is included."
  caption="The circle marks the center \(a\) of \(V_\varepsilon(a)\). Only the endpoints \(a-\varepsilon\) and \(a+\varepsilon\) are excluded from the segment."
%}

<section class="result" id="all-radii">
  <h3>Theorem 2.2.8. A point in every neighborhood</h3>
  <p class="claim">If a fixed \(x\) belongs to \(V_\varepsilon(a)\) for every \(\varepsilon&gt;0\), then \(x=a\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.2.8</span></summary>
    <div class="proof">
      If \(x\ne a\), choose \(\varepsilon=|x-a|&gt;0\). The point \(x\) would lie exactly at an endpoint of this neighborhood. Membership would require \(|x-a|&lt;|x-a|\), a contradiction.
    </div>
  </details>
</section>

<section class="result" id="choosing-radii">
  <h3>Examples 2.2.9. Choosing a radius</h3>
  <ol type="a">
    <li>For \(0&lt;a&lt;1\), how large can \(r\) be if \(V_r(a)\subseteq(0,1)\)?</li>
    <li>Can a neighborhood of \(0\) fit inside \([0,1]\)?</li>
    <li>If \(x\in V_r(a)\) and \(y\in V_r(b)\), how far can \(x+y\) be from \(a+b\)?</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> solutions<span class="proof-label"> for Examples 2.2.9</span></summary>
    <div class="solutions">
      <p>(a) Choose \(r=\min\{a,1-a\}\), the distance to the nearer endpoint. Then \(a-r\ge0\) and \(a+r\le1\). The neighborhood excludes its endpoints, so this radius works. Any larger radius includes at least one of \(0,1\).</p>
      <p>(b) For every \(r&gt;0\), the point \(-r/2\) lies in \(V_r(0)\) and outside \([0,1]\).</p>
      <p>(c) By the triangle inequality,</p>
      \[\begin{aligned}
        |(x+y)-(a+b)|&amp;\le |x-a|+|y-b|\\
                         &amp;&lt;2r.
      \end{aligned}\]
      <p>The radius \(r\) alone can fail. Take \(x=a+3r/4\) and \(y=b+3r/4\). The sum is \(3r/2\) away from \(a+b\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="error-budget" title="Choosing the two input radii"
  problem="Given \(\varepsilon>0\), choose \(\delta>0\) so that \(x\in V_\delta(a)\) and \(y\in V_\delta(b)\) guarantee \(x+y\in V_\varepsilon(a+b)\)."
  hint="The preceding estimate bounds the error in the sum by the sum of the two errors."
  solution="Choose \(\delta=\varepsilon/2\). Then \(|(x+y)-(a+b)|\le |x-a|+|y-b|<2\delta=\varepsilon\)."
%}
