---
layout: lecture-note
permalink: /teaching/math-341/section-4-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "4.2"
title: Limit Theorems
reading: Bartle & Sherbert, §4.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=127
exercise_set: math341_section_4_2
exercise_source: Bartle & Sherbert, §4.2, p. 116
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=132
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#local">Local boundedness</a></li>
    <li><a href="#arithmetic">Arithmetic of limits</a></li>
    <li><a href="#squeeze">Order and the squeeze theorem</a></li>
    <li><a href="#applications">Trigonometric limits and oscillation</a></li>
    <li><a href="#sign">The sign near a nonzero limit</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

## Local boundedness {#local}

<p>If \(f(x)\) approaches a finite number, how large can \(|f(x)|\) be near the point of approach? Throughout this section, \(c\) is a cluster point of \(A\subseteq\mathbb R\), and the functions are real-valued.</p>

<section class="result" id="bounded">
  <h3>Definition 4.2.1. Boundedness near a point</h3>
  <p>A function \(f\colon A\to\mathbb R\) is bounded on a neighborhood of \(c\) if there are \(r&gt;0\) and \(B&gt;0\) such that \(|f(x)|\le B\) for every \(x\in A\) with \(|x-c|&lt;r\). This includes \(x=c\) if \(c\in A\).</p>
</section>

<section class="result lecture-covered" id="local-bound">
  <h3>Theorem 4.2.2. A finite limit gives a local bound</h3>
  <p>If \(\lim_{x\to c} f(x)=L\in\mathbb R\), then \(f\) is bounded on a neighborhood of \(c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.2.2</span></summary>
    <div class="proof">
      Request accuracy \(1\). There is an \(r&gt;0\) such that \(0&lt;|x-c|&lt;r\) implies \(|f(x)-L|&lt;1\) on the domain. Thus \(|f(x)|&lt;1+|L|\) there. If \(c\in A\), use \(B=\max\{1+|L|,|f(c)|\}\) to include the center as well.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="bound-check" title="Can boundedness decide a limit?"
  problem="Give two functions bounded by \(1\) in absolute value near zero such that only one has a limit there."
  hint="Compare a constant function with a function that changes sign at zero."
  solution="The constant function \(1\) has limit \(1\). The sign function is also bounded by \(1\) but has different limits along \(1/n\) and \(-1/n\)."
%}

## Arithmetic of limits {#arithmetic}

<section class="result" id="operations">
  <h3>Definition 4.2.3. Operations on functions</h3>
  <p>For \(f,g\colon A\to\mathbb R\) and \(b\in\mathbb R\), define pointwise</p>
  \[\begin{aligned}
    (f\pm g)(x)&amp;=f(x)\pm g(x),\\
    (fg)(x)&amp;=f(x)g(x),\\
    (bf)(x)&amp;=b f(x).
  \end{aligned}\]
  <p>The quotient \(f/g\) has value \(f(x)/g(x)\) at each point of \(A\) for which \(g(x)\ne0\).</p>
</section>

<section class="result lecture-covered" id="algebra">
  <h3>Theorem 4.2.4. Limit laws</h3>
  <p>Suppose \(f(x)\to L\) and \(g(x)\to M\) as \(x\to c\).</p>
  <p><strong>(a)</strong> For any fixed real \(b\), the limits of \(f+g,\ f-g,\ fg,\ bf\) are \(L+M,\ L-M,\ LM,\ bL\), respectively.</p>
  <p><strong>(b)</strong> If \(h(x)\to H\ne0\), then \(f(x)/h(x)\to L/H\) on the quotient domain.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.2.4</span></summary>
    <div class="proof">
      Choose any sequence \(x_n\in A\setminus\{c\}\) approaching \(c\). The sequential criterion gives \(f(x_n)\to L\) and \(g(x_n)\to M\). Apply the sequence limit laws to the sums, differences, products and scalar multiples. Since the sequence was arbitrary, the sequential criterion gives (a).
      <p>For (b), the tolerance \(|H|/2\) guarantees \(|h(x)|&gt;|H|/2\) near \(c\) away from the center. Thus a whole punctured neighborhood in \(A\) is available for division. Along every such input sequence the quotient rule for sequences gives \(f(x_n)/h(x_n)\to L/H\), proving (b).</p>
    </div>
  </details>
</section>

<p>The <a href="{{ '/teaching/math-341/section-4-1/' | relative_url }}#sequential">sequential criterion</a> lets us apply the <a href="{{ '/teaching/math-341/section-3-2/' | relative_url }}#arithmetic">limit laws for sequences</a> to function values. The condition on the denominator concerns its limit. A denominator can be nonzero at every eligible input and still tend to zero.</p>

<section class="result" id="substitution">
  <h3>Examples 4.2.5. When substitution works</h3>
  <p><strong>(a)</strong> As \(x\to c\), we have \(x^2\to c^2\), and \(1/x\to1/c\) whenever \(c\ne0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.5(a)</span></summary>
    <div class="proof">
      Use \(x\to c\) twice in the product rule. For the reciprocal, divide the constant function \(1\) by \(x\).
    </div>
  </details>
  <p><strong>(b)</strong> As \(x\to2\), \((x^2+1)(x^3-4)\to20\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.5(b)</span></summary>
    <div class="proof">
      The factors tend to \(5\) and \(4\), respectively, so their product tends to \(20\).
    </div>
  </details>
  <p><strong>(c)</strong> As \(x\to2\), \((x^3-4)/(x^2+1)\to4/5\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.5(c)</span></summary>
    <div class="proof">
      The numerator tends to \(4\), and the denominator tends to \(5\ne0\). The quotient rule now applies.
    </div>
  </details>
  <p><strong>(d)</strong> As \(x\to2\), \((x^2-4)/(3x-6)\to4/3\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.5(d)</span></summary>
    <div class="proof">
      For every \(x\ne2\) the expression equals \((x+2)/3\). These are exactly the inputs relevant to the limit, and the simplified expression tends to \(4/3\).
    </div>
  </details>
  <p><strong>(e)</strong> The function \(1/x\) has no finite limit at zero.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.5(e)</span></summary>
    <div class="proof">
      If its limit were \(L\), the product rule would give \(x(1/x)\to0L=0\). The product is identically \(1\) off zero, contradicting uniqueness.
    </div>
  </details>
  <p><strong>(f)</strong> Every polynomial \(p\) satisfies \(\lim_{x\to c}p(x)=p(c)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.5(f)</span></summary>
    <div class="proof">
      Induction with the product rule gives \(x^k\to c^k\) for positive integers \(k\). The constant term is fixed. Multiplying by coefficients and taking a finite sum gives \(p(c)\).
    </div>
  </details>
  <p><strong>(g)</strong> For polynomials \(p,q\) with \(q(c)\ne0\), \(\lim_{x\to c}p(x)/q(x)=p(c)/q(c)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.5(g)</span></summary>
    <div class="proof">
      Apply (f) to each polynomial and then use Theorem 4.2.4(b).
    </div>
  </details>
</section>

## Order and the squeeze theorem {#squeeze}

<section class="result" id="closed-bounds">
  <h3>Theorem 4.2.6. Closed bounds pass to the limit</h3>
  <p>If \(a\le f(x)\le b\) on a punctured neighborhood in the domain and \(f(x)\to L\) at \(c\), then \(a\le L\le b\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.2.6</span></summary>
    <div class="proof">
      Choose a sequence in \(A\setminus\{c\}\) tending to \(c\). Such a sequence exists by Theorem 4.1.2. Its image converges to \(L\) and eventually lies in \([a,b]\). Theorem 3.2.6 applied to this tail places \(L\) in \([a,b]\).
    </div>
  </details>
</section>

<p>The strict inequality \(x^2&gt;0\) holds away from zero, yet its limit at zero equals the lower bound. Thus equality at a limiting endpoint must be allowed.</p>

<section class="result lecture-covered" id="squeeze-theorem">
  <h3>Theorem 4.2.7. Squeeze theorem</h3>
  <p>Suppose \(f(x)\le g(x)\le h(x)\) for \(x\in A\) sufficiently close to \(c\), with \(x\ne c\). If \(f\) and \(h\) tend to the same number \(L\) at \(c\), then \(g(x)\to L\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.2.7</span></summary>
    <div class="proof">
      Fix \(\varepsilon&gt;0\). Take the minimum of the radius for the ordering and the two radii for the outer limits at tolerance \(\varepsilon\). In the resulting punctured neighborhood,
      \[L-\varepsilon&lt;f(x)\le g(x)\le h(x)&lt;L+\varepsilon.\]
      <p>Thus \(|g(x)-L|&lt;\varepsilon\).</p>
    </div>
  </details>
</section>

## Trigonometric limits and oscillation {#applications}

<p>In the following arguments angles are measured in radians. We use the elementary unit-circle inequalities \(|\sin t|\le |t|\) and \(\sin t\le t\le\tan t\) for \(0&lt;t&lt;\pi/2\). The latter follow by comparing the areas of the inscribed triangle, circular sector and tangent triangle.</p>

<section class="result" id="trig-limits">
  <h3>Examples 4.2.8. Choosing useful bounds</h3>
  <p><strong>(a)</strong> For \(x&gt;0\), \(x^{3/2}\to0\) as \(x\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.8(a)</span></summary>
    <div class="proof">
      When \(0&lt;x&lt;1\), \(0&lt;x\sqrt x\le x\). Both bounding functions tend to zero.
    </div>
  </details>
  <p><strong>(b)</strong> As \(x\to0\), \(\sin x\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.8(b)</span></summary>
    <div class="proof">
      Use \(-|x|\le\sin x\le|x|\) and \(|x|\to0\).
    </div>
  </details>
  <p><strong>(c)</strong> As \(x\to0\), \(\cos x\to1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.8(c)</span></summary>
    <div class="proof">
      The double-angle identity gives \(0\le1-\cos x=2\sin^2(x/2)\le x^2/2\). Squeezing gives \(1-\cos x\to0\).
    </div>
  </details>
  <p><strong>(d)</strong> As \(x\to0\), \((\cos x-1)/x\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.8(d)</span></summary>
    <div class="proof">
      For nonzero \(x\), divide the bound from (c) by \(|x|\). The resulting absolute error is at most \(|x|/2\).
    </div>
  </details>
  <p><strong>(e)</strong> As \(x\to0\), \(\sin x/x\to1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.8(e)</span></summary>
    <div class="proof">
      For \(0&lt;x&lt;\pi/2\), the unit-circle inequalities imply \(\cos x\le\sin x/x\le1\). Both bounding functions and the quotient are even, so the bounds also hold for \(-\pi/2&lt;x&lt;0\). Apply (c) and squeeze.
    </div>
  </details>
  <p><strong>(f)</strong> As \(x\to0\), \(x\sin(1/x)\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.2.8(f)</span></summary>
    <div class="proof">
      Since \(|\sin(1/x)|\le1\), we get \(|x\sin(1/x)|\le|x|\to0\). The oscillating factor need have no limit.
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 291" role="img" aria-labelledby="squeeze-title squeeze-desc">
    <title id="squeeze-title">The oscillations of x sine of one over x</title>
    <desc id="squeeze-desc">The graph lies between the lines y equals x and y equals negative x. These lines force the amplitude to vanish at the origin, where the function is undefined.</desc>
    <g fill="none" stroke="currentColor" stroke-width="1.2">
      <path d="M21 145H499m-8-4 8 4-8 4M260 274V14m-4 8 4-8 4 8"/>
      <path d="M39 34.5L481 255.5M39 255.5L481 34.5" stroke-dasharray="5 4"/>
      <path d="M39 140v10M481 140v10"/>
    </g>
    <g class="interval">
      <path d="M39 44.5L42 47.2L47.3 52L53.8 58.3L61 65.8L68.5 74.2L76.3 83.3L84 93.1L91.6 103.4L99 113.9L106.1 124.6L113 135.1L119.6 145.4L125.8 155.2L131.7 164.2L137.3 172.3L142.6 179.3L147.7 185L152.4 189.3L156.9 191.9L161.1 193L165.1 192.4L168.8 190.2L172.4 186.4L175.7 181.3L178.9 175L181.9 167.8L184.7 160L187.4 152L190 144L192.4 136.6L194.7 129.9L196.8 124.3L198.9 120.2L200.8 117.6L202.7 116.6L204.5 117.4L206.2 119.8L207.8 123.6L209.3 128.6L210.8 134.5L212.2 140.8L213.5 147L214.8 152.9L216 158L217.2 161.9L218.3 164.3L219.4 165.2L220.5 164.4L221.5 162.2L222.4 158.6L223.3 154L224.2 148.8L225.1 143.5L225.9 138.6L226.7 134.4L227.4 131.3L228.2 129.6L228.9 129.5L229.5 130.8L230.2 133.5L230.8 137.3L231.4 141.7L232 146.3L232.6 150.6L233.2 154.2L233.7 156.7L234.2 157.8L234.7 157.4L235.2 155.6L235.7 152.7L236.1 148.9L236.6 144.8L237 140.9L237.4 137.5L237.8 135.2L238.2 134.2L238.6 134.6L239 136.3L239.3 139.1L239.7 142.6L240 146.3L240.4 149.7L240.7 152.4L241 154L241.3 154.3L241.6 153.3L241.9 151.1L242.2 148L242.4 144.6L242.7 141.4L243 138.7L243.2 137.1L243.5 136.8L243.7 137.7L244 139.7L244.2 142.6L244.4 145.7L244.6 148.7L244.9 151L245.1 152.2L245.3 152.3L245.5 151L245.7 148.8L245.9 146L246.1 143.1L246.2 140.5L246.4 138.8L246.6 138.3L246.8 139L246.9 140.7L247.1 143.2L247.3 146L247.4 148.5L247.6 150.3L247.7 151.1L247.9 150.7L248 149.2L248.2 146.9L248.3 144.2L248.5 141.8L248.6 140.1L248.7 139.4L248.9 139.8L249 141.3L249.1 143.6L249.2 146.1L249.4 148.3L249.5 149.8L249.6 150.2L249.7 149.5L249.8 147.9L249.9 145.6L250 143.3L250.1 141.4L250.2 140.3L250.3 140.3L250.4 141.4L250.5 143.3L250.6 145.5L250.7 147.6L250.8 149.1L250.9 149.5L251 148.9L251.1 147.4L251.2 145.3L251.3 143.2L251.4 141.5L251.5 140.8L251.5 141L251.6 142.3L251.7 144.2L251.8 146.3L251.9 148L251.9 148.9L252 148.8L252.1 147.8L252.1 146L252.2 144L252.3 142.3L252.4 141.3L252.4 141.3L252.5 142.4L252.6 144.1L252.6 146L252.7 147.6L252.8 148.5L252.8 148.4L252.9 147.4L252.9 145.7L253 143.8L253.1 142.3L253.1 141.6L253.2 141.9L253.2 143L253.3 144.7L253.3 146.5L253.4 147.8L253.5 148.3L253.5 147.8L253.6 146.4L253.6 144.7L253.7 143.1L253.7 142.1L253.8 141.9L253.8 142.8L253.9 144.3L253.9 146L254 147.4L254 148L254.1 147.7L254.1 146.5L254.1 144.9L254.2 143.3L254.2 142.3L254.3 142.2L254.3 143L254.4 144.4L254.4 146L254.4 147.3L254.5 147.8L254.5 147.3L254.6 146.2L254.6 144.6L254.6 143.2L254.7 142.4L254.7 142.5L254.8 143.5L254.8 144.9L254.8 146.4L254.9 147.4L254.9 147.5L254.9 146.8L255 145.4L255 143.9L255 142.8L255.1 142.5L255.1 143.1L255.1 144.4L255.2 145.8L255.2 147L255.2 147.4L255.3 146.9L255.3 145.8L255.3 144.3L255.4 143.2L255.4 142.7L255.4 143.1L255.4 144.2L255.5 145.6L255.5 146.7L255.5 147.2L255.6 146.9L255.6 145.8L255.6 144.4L255.6 143.3L255.7 142.8L255.7 143.2L255.7 144.3L255.7 145.6L255.8 146.7L255.8 147.1L255.8 146.6L255.9 145.5L255.9 144.2L255.9 143.2L255.9 143L256 143.5L256 144.7L256 145.9L256 146.8L256 146.9L256.1 146.2L256.1 145L256.1 143.8L256.1 143.1L256.2 143.2L256.2 144.1L256.2 145.3L256.2 146.4L256.2 146.9L256.3 146.6L256.3 145.6L256.3 144.4L256.3 143.4L256.3 143.2L256.4 143.7L256.4 144.8L256.4 146L256.4 146.7L256.4 146.7L256.5 145.9L256.5 144.7L256.5 143.7L256.5 143.3L256.5 143.6L256.6 144.6L256.6 145.7L256.6 146.5L256.6 146.6L256.6 146L256.7 144.9L256.7 143.9L256.7 143.4L256.7 143.6L256.7 144.5L256.7 145.7L256.8 146.5L256.8 146.6L256.8 145.9L256.8 144.9L256.8 143.9L256.8 143.4L256.9 143.7L256.9 144.6L256.9 145.7L256.9 146.4L256.9 146.5L256.9 145.8L256.9 144.7L257 143.8L257 143.5L257 143.9L257 144.9L257 145.9L257 146.5L257 146.3L257.1 145.5L257.1 144.4L257.1 143.7L257.1 143.6L257.1 144.2L257.1 145.2L257.1 146.1L257.2 146.4L257.2 146L257.2 145L257.2 144.1L257.2 143.6L257.2 143.9L257.2 144.7M481 44.5L478 47.2L472.7 52L466.2 58.3L459 65.8L451.5 74.2L443.7 83.3L436 93.1L428.4 103.4L421 113.9L413.9 124.6L407 135.1L400.4 145.4L394.2 155.2L388.3 164.2L382.7 172.3L377.4 179.3L372.3 185L367.6 189.3L363.1 191.9L358.9 193L354.9 192.4L351.2 190.2L347.6 186.4L344.3 181.3L341.1 175L338.1 167.8L335.3 160L332.6 152L330 144L327.6 136.6L325.3 129.9L323.2 124.3L321.1 120.2L319.2 117.6L317.3 116.6L315.5 117.4L313.8 119.8L312.2 123.6L310.7 128.6L309.2 134.5L307.8 140.8L306.5 147L305.2 152.9L304 158L302.8 161.9L301.7 164.3L300.6 165.2L299.5 164.4L298.5 162.2L297.6 158.6L296.7 154L295.8 148.8L294.9 143.5L294.1 138.6L293.3 134.4L292.6 131.3L291.8 129.6L291.1 129.5L290.5 130.8L289.8 133.5L289.2 137.3L288.6 141.7L288 146.3L287.4 150.6L286.8 154.2L286.3 156.7L285.8 157.8L285.3 157.4L284.8 155.6L284.3 152.7L283.9 148.9L283.4 144.8L283 140.9L282.6 137.5L282.2 135.2L281.8 134.2L281.4 134.6L281 136.3L280.7 139.1L280.3 142.6L280 146.3L279.6 149.7L279.3 152.4L279 154L278.7 154.3L278.4 153.3L278.1 151.1L277.8 148L277.6 144.6L277.3 141.4L277 138.7L276.8 137.1L276.5 136.8L276.3 137.7L276 139.7L275.8 142.6L275.6 145.7L275.4 148.7L275.1 151L274.9 152.2L274.7 152.3L274.5 151L274.3 148.8L274.1 146L273.9 143.1L273.8 140.5L273.6 138.8L273.4 138.3L273.2 139L273.1 140.7L272.9 143.2L272.7 146L272.6 148.5L272.4 150.3L272.3 151.1L272.1 150.7L272 149.2L271.8 146.9L271.7 144.2L271.5 141.8L271.4 140.1L271.3 139.4L271.1 139.8L271 141.3L270.9 143.6L270.8 146.1L270.6 148.3L270.5 149.8L270.4 150.2L270.3 149.5L270.2 147.9L270.1 145.6L270 143.3L269.9 141.4L269.8 140.3L269.7 140.3L269.6 141.4L269.5 143.3L269.4 145.5L269.3 147.6L269.2 149.1L269.1 149.5L269 148.9L268.9 147.4L268.8 145.3L268.7 143.2L268.6 141.5L268.5 140.8L268.5 141L268.4 142.3L268.3 144.2L268.2 146.3L268.1 148L268.1 148.9L268 148.8L267.9 147.8L267.9 146L267.8 144L267.7 142.3L267.6 141.3L267.6 141.3L267.5 142.4L267.4 144.1L267.4 146L267.3 147.6L267.2 148.5L267.2 148.4L267.1 147.4L267.1 145.7L267 143.8L266.9 142.3L266.9 141.6L266.8 141.9L266.8 143L266.7 144.7L266.7 146.5L266.6 147.8L266.5 148.3L266.5 147.8L266.4 146.4L266.4 144.7L266.3 143.1L266.3 142.1L266.2 141.9L266.2 142.8L266.1 144.3L266.1 146L266 147.4L266 148L265.9 147.7L265.9 146.5L265.9 144.9L265.8 143.3L265.8 142.3L265.7 142.2L265.7 143L265.6 144.4L265.6 146L265.6 147.3L265.5 147.8L265.5 147.3L265.4 146.2L265.4 144.6L265.4 143.2L265.3 142.4L265.3 142.5L265.2 143.5L265.2 144.9L265.2 146.4L265.1 147.4L265.1 147.5L265.1 146.8L265 145.4L265 143.9L265 142.8L264.9 142.5L264.9 143.1L264.9 144.4L264.8 145.8L264.8 147L264.8 147.4L264.7 146.9L264.7 145.8L264.7 144.3L264.6 143.2L264.6 142.7L264.6 143.1L264.6 144.2L264.5 145.6L264.5 146.7L264.5 147.2L264.4 146.9L264.4 145.8L264.4 144.4L264.4 143.3L264.3 142.8L264.3 143.2L264.3 144.3L264.3 145.6L264.2 146.7L264.2 147.1L264.2 146.6L264.1 145.5L264.1 144.2L264.1 143.2L264.1 143L264 143.5L264 144.7L264 145.9L264 146.8L264 146.9L263.9 146.2L263.9 145L263.9 143.8L263.9 143.1L263.8 143.2L263.8 144.1L263.8 145.3L263.8 146.4L263.8 146.9L263.7 146.6L263.7 145.6L263.7 144.4L263.7 143.4L263.7 143.2L263.6 143.7L263.6 144.8L263.6 146L263.6 146.7L263.6 146.7L263.5 145.9L263.5 144.7L263.5 143.7L263.5 143.3L263.5 143.6L263.4 144.6L263.4 145.7L263.4 146.5L263.4 146.6L263.4 146L263.3 144.9L263.3 143.9L263.3 143.4L263.3 143.6L263.3 144.5L263.3 145.7L263.2 146.5L263.2 146.6L263.2 145.9L263.2 144.9L263.2 143.9L263.2 143.4L263.1 143.7L263.1 144.6L263.1 145.7L263.1 146.4L263.1 146.5L263.1 145.8L263.1 144.7L263 143.8L263 143.5L263 143.9L263 144.9L263 145.9L263 146.5L263 146.3L262.9 145.5L262.9 144.4L262.9 143.7L262.9 143.6L262.9 144.2L262.9 145.2L262.9 146.1L262.8 146.4L262.8 146L262.8 145L262.8 144.1L262.8 143.6L262.8 143.9L262.8 144.7" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.9"/>
      <circle cx="260" cy="145" r="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    </g>
    <text x="39" y="171">−½</text><text x="481" y="171">½</text>
    <text x="507" y="136" font-style="italic">x</text><text x="241" y="25" font-style="italic">y</text>
    <text x="81" y="30">y = −x</text><text x="443" y="30">y = x</text>
  </svg>
  <figcaption>The dashed lines bound \(x\sin(1/x)\) from both sides. On crossing zero, the upper and lower lines exchange roles.</figcaption>
</figure>

## The sign near a nonzero limit {#sign}

<section class="result lecture-covered" id="sign-preservation">
  <h3>Theorem 4.2.9. Preservation of sign</h3>
  <p>If \(f(x)\to L\) as \(x\to c\) and \(L&gt;0\), then \(f(x)&gt;0\) on a sufficiently small punctured neighborhood in the domain. For \(L&lt;0\) the corresponding values are negative.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.2.9</span></summary>
    <div class="proof">
      Take \(\varepsilon=|L|/2\). Then \(L-|L|/2&lt;f(x)&lt;L+|L|/2\) near \(c\) away from the center. The left endpoint is positive for \(L&gt;0\), and the right endpoint is negative for \(L&lt;0\).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="safe-division" title="Keeping denominators away from zero"
  problem="If \(h(x)\to-4\) at \(c\), find a constant bound for \(|1/h(x)|\) near \(c\) away from \(c\)."
  hint="Request output accuracy \(2\)."
  solution="The inequality \(|h(x)+4|<2\) puts \(h(x)\) in \((-6,-2)\). Thus \(|1/h(x)|<1/2\) throughout the resulting punctured neighborhood."
%}
