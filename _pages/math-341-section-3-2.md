---
layout: lecture-note
permalink: /teaching/math-341/section-3-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "3.2"
title: Limit Theorems
reading: Bartle & Sherbert, §3.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=79
exercise_set: math341_section_3_2
exercise_source: Bartle & Sherbert, §3.2, pp. 69–70
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=85
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#boundedness">Bounded sequences</a></li>
    <li><a href="#arithmetic">Arithmetic of limits</a></li>
    <li><a href="#order">Limits and inequalities</a></li>
    <li><a href="#squeeze">The squeeze theorem</a></li>
    <li><a href="#examples">Choosing a limit theorem</a></li>
    <li><a href="#roots">Absolute values and square roots</a></li>
    <li><a href="#ratios">Ratios of successive terms</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

The sequences $$\dfrac{2n+1}{n+5}$$ and $$\dfrac{\sin n}{n}$$ are both quotients. Dividing the first numerator and denominator by $$n$$ produces two convergent sequences. In the second example, a bound on the numerator gives all the information we need. How can we tell which argument applies?

## Bounded sequences {#boundedness}

<section class="result lecture-covered" id="bounded">
  <h3>Definition 3.2.1. Boundedness</h3>
  <p>A real sequence \((x_n)\) is <em>bounded</em> if some \(M&gt;0\) satisfies \(|x_n|\le M\) for every \(n\in\mathbb N\). Equivalently, a single interval \([-M,M]\) contains its entire range.</p>
</section>

<section class="result" id="convergent-bounded">
  <h3>Theorem 3.2.2. Boundedness of convergent sequences</h3>
  <p class="claim">Every convergent real sequence is bounded.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.2</span></summary>
    <div class="proof">
      Suppose \(x_n\to x\). Apply the <a href="{{ '/teaching/math-341/section-3-1/' | relative_url }}#limit">definition of convergence</a> with \(\varepsilon=1\). For all \(n\ge K\) we have
      \[|x_n|\le |x_n-x|+|x|&lt;1+|x|.\]
      The first \(K-1\) terms form a finite list. The number
      \[M=\max\{1+|x|,|x_1|,\ldots,|x_{K-1}|\}\]
      bounds the absolute values of both the initial terms and the tail. When \(K=1\), take \(M=1+|x|\).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="finite-prefix" title="A large first term"
  problem="Let \(x_1=10^6\) and \(x_n=1/n\) for \(n\ge2\). Find the limit and the smallest bound \(M\) in Definition 3.2.1."
  hint="Which part of the sequence controls the limit? Which term has the largest absolute value?"
  solution="The tail agrees with the tail of \((1/n)\), so \(x_n\to0\). Every bound must be at least \(|x_1|=10^6\), and this value works for every term."
%}

## Arithmetic of limits {#arithmetic}

Operations on sequences pair terms at the same index. For example, if $$x_n=2n$$ and $$y_n=1/n$$, then $$x_ny_n=2$$ and $$x_n/y_n=2n^2$$. A quotient requires a nonzero denominator at each index where it is defined.

<section class="result lecture-covered" id="limit-laws">
  <h3>Theorem 3.2.3. Arithmetic of limits</h3>
  <p>Suppose \(x_n\to x\) and \(y_n\to y\) in \(\mathbb R\).</p>
  <p><strong>(a)</strong> For every fixed \(c\in\mathbb R\),</p>
  \[x_n\pm y_n\to x\pm y,\qquad x_ny_n\to xy,\qquad cx_n\to cx.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.3(a)</span></summary>
    <div class="proof">
      Fix \(\varepsilon&gt;0\). Choose an index for each sequence so that its error is less than \(\varepsilon/2\) from that index onward. For \(n\) at least the larger index, the triangle inequality gives
      \[|(x_n\pm y_n)-(x\pm y)|\le |x_n-x|+|y_n-y|&lt;\varepsilon.\]
      <p>For products, insert \(x_ny\) between \(x_ny_n\) and \(xy\). Theorem 3.2.2 gives a constant \(M\ge1\) large enough that \(|x_n|\le M\) for every \(n\) and \(|y|\le M\). Thus</p>
      \[\begin{aligned}
        |x_ny_n-xy|&amp;\le |x_n|\,|y_n-y|+|y|\,|x_n-x|\\
        &amp;\le M\bigl(|y_n-y|+|x_n-x|\bigr).
      \end{aligned}\]
      Eventually each error is less than \(\varepsilon/(2M)\), so the last expression is less than \(\varepsilon\). The constant multiple follows by taking \(y_n=c\) in the product rule.
    </div>
  </details>
  <p><strong>(b)</strong> If \(y_n\ne0\) for all \(n\) and \(y\ne0\), then</p>
  \[\frac{x_n}{y_n}\longrightarrow\frac{x}{y}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.3(b)</span></summary>
    <div class="proof">
      First prove \(1/y_n\to1/y\). Since \(|y|/2&gt;0\), eventually \(|y_n-y|&lt;|y|/2\). On this tail,
      \[|y_n|\ge |y|-|y_n-y|&gt;\frac{|y|}{2}.\]
      The reciprocal error therefore satisfies
      \[\left|\frac1{y_n}-\frac1y\right|
        =\frac{|y_n-y|}{|y_n||y|}
        \le\frac{2}{|y|^2}|y_n-y|.\]
      Given \(\varepsilon&gt;0\), choose \(n\) sufficiently large that also \(|y_n-y|&lt;\varepsilon |y|^2/2\). The error is then less than \(\varepsilon\). Apply the product rule to \(x_n(1/y_n)\).
    </div>
  </details>
</section>

A nonzero limit $$y$$ guarantees that only finitely many denominators can vanish. In that case the quotient rule applies on the [tail]({{ '/teaching/math-341/section-3-1/' | relative_url }}#tail-limit) where the quotient is defined.

The sum and product rules extend to any **fixed finite number** of convergent sequences. Once the rule holds for $$k$$ sequences, combine their sum or product with the next sequence using Theorem 3.2.3(a). In particular, for fixed $$k\in\mathbb N$$, taking the same factor $$k$$ times gives $$x_n^k\to x^k$$.

{% include practice-problem.html
  id="zero-denominator" title="Two sequences tending to zero"
  problem="With \(y_n=1/n\), find three choices of \(x_n\to0\) for which the quotient \(x_n/y_n\) tends to \(0\), tends to \(1\), or diverges."
  hint="To prescribe a quotient \(q_n\), try \(x_n=q_n/n\)."
  solution="Choose \(x_n=1/n^2,\ 1/n,\ (-1)^n/n\), respectively. In each case \(|x_n|\le1/n\), while the quotients are \(1/n,\ 1,\ (-1)^n\). The last sequence alternates between two distinct values indefinitely."
%}

## Limits and inequalities {#order}

<section class="result" id="nonnegative">
  <h3>Theorem 3.2.4. Nonnegative terms</h3>
  <p class="claim">If \(x_n\ge0\) for every \(n\) and \(x_n\to x\), then \(x\ge0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.4</span></summary>
    <div class="proof">
      If \(x&lt;0\), choose \(\varepsilon=-x&gt;0\). Convergence gives \(x_n&lt;x+\varepsilon=0\) for every sufficiently large \(n\), contradicting \(x_n\ge0\).
    </div>
  </details>
</section>

<section class="result" id="comparison">
  <h3>Theorem 3.2.5. Order of two limits</h3>
  <p class="claim">Suppose \(x_n\to x\) and \(y_n\to y\). If \(x_n\le y_n\) for every \(n\), then \(x\le y\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.5</span></summary>
    <div class="proof">
      The differences \(y_n-x_n\) are nonnegative and converge to \(y-x\) by Theorem 3.2.3(a). Theorem 3.2.4 gives \(y-x\ge0\).
    </div>
  </details>
</section>

<section class="result" id="closed-interval">
  <h3>Theorem 3.2.6. Limits in a closed interval</h3>
  <p class="claim">If \(a\le x_n\le b\) for every \(n\) and \(x_n\to x\), then \(a\le x\le b\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.6</span></summary>
    <div class="proof">
      Apply Theorem 3.2.5 first to the constant sequence \(a\) and \((x_n)\), then to \((x_n)\) and the constant sequence \(b\). Each constant sequence converges to its constant value.
    </div>
  </details>
</section>

Strict inequalities can become equalities in the limit. For instance, $$0<1/n$$ for every $$n$$, while both sides tend to $$0$$.

## The squeeze theorem {#squeeze}

<section class="result lecture-covered" id="squeeze-theorem">
  <h3>Theorem 3.2.7. Squeeze theorem</h3>
  <p class="claim">Suppose \(x_n\le y_n\le z_n\) for every \(n\). If \(x_n\to L\) and \(z_n\to L\), then \(y_n\to L\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.7</span></summary>
    <div class="proof">
      Fix \(\varepsilon&gt;0\). Choose \(K_1\) so that \(x_n&gt;L-\varepsilon\) for \(n\ge K_1\), and \(K_2\) so that \(z_n&lt;L+\varepsilon\) for \(n\ge K_2\). Whenever \(n\ge\max\{K_1,K_2\}\),
      \[L-\varepsilon&lt;x_n\le y_n\le z_n&lt;L+\varepsilon.\]
      Thus \(|y_n-L|&lt;\varepsilon\) throughout this tail.
    </div>
  </details>
</section>

In Theorem 3.2.5 the convergence of both sequences is a hypothesis. The squeeze theorem **establishes convergence** of the middle sequence. In Theorems 3.2.4–3.2.7 the inequalities need only hold eventually, since deleting finitely many initial terms leaves convergence and limits unchanged.

<figure class="number-line">
  <svg viewBox="0 0 520 242" role="img" aria-labelledby="squeeze-title squeeze-description">
    <title id="squeeze-title">The first ten values of sin(n) divided by n</title>
    <desc id="squeeze-description">The dots lie between the bounds minus one over n and one over n at every index. The distance between the bounds decreases toward zero.</desc>
    <path d="M95 20L136 65 177 80 218 87.5 259 92 300 95 341 97.14 382 98.75 423 100 464 101V119L423 120 382 121.25 341 122.86 300 125 259 128 218 132.5 177 140 136 155 95 200Z" fill="#3478c5" fill-opacity=".11"/>
    <path d="M95 20L136 65 177 80 218 87.5 259 92 300 95 341 97.14 382 98.75 423 100 464 101M95 200L136 155 177 140 218 132.5 259 128 300 125 341 122.86 382 121.25 423 120 464 119" fill="none" stroke="#3478c5" stroke-width="1.8" stroke-dasharray="5 3"/>
    <g fill="none" stroke="currentColor" stroke-width="1.2">
      <path d="M54 206V7m-4 8 4-8 4 8M54 110H492m-8-4 8 4-8 4M50 20h8M50 200h8"/>
      <path d="M95 106v8M136 106v8M177 106v8M218 106v8M259 106v8M300 106v8M341 106v8M382 106v8M423 106v8M464 106v8"/>
      <path d="M95 114V207M136 114V207M177 114V207M218 132V207M259 132V207M300 119V207M341 114V207M382 114V207M423 114V207M464 120V207" stroke-dasharray="2 5" opacity=".28"/>
    </g>
    <g class="interval">
      <circle cx="95" cy="34.27" r="4.5"/><circle cx="136" cy="69.08" r="4.5"/>
      <circle cx="177" cy="105.77" r="4.5"/><circle cx="218" cy="127.03" r="4.5"/>
      <circle cx="259" cy="127.26" r="4.5"/><circle cx="300" cy="114.19" r="4.5"/>
      <circle cx="341" cy="101.55" r="4.5"/><circle cx="382" cy="98.87" r="4.5"/>
      <circle cx="423" cy="105.88" r="4.5"/><circle cx="464" cy="114.9" r="4.5"/>
    </g>
    <text x="28" y="26">1</text><text x="28" y="116">0</text><text x="28" y="206">−1</text>
    <text x="165" y="39">1/n</text><text x="165" y="197">−1/n</text>
    <text x="505" y="116" font-style="italic">n</text>
    <text x="95" y="231">1</text><text x="136" y="231">2</text>
    <text x="177" y="231">3</text><text x="218" y="231">4</text>
    <text x="259" y="231">5</text><text x="300" y="231">6</text>
    <text x="341" y="231">7</text><text x="382" y="231">8</text>
    <text x="423" y="231">9</text><text x="464" y="231">10</text>
  </svg>
  <figcaption>At each index \(n\), the dot marks \((\sin n)/n\). The two dashed bounds are \(2/n\) apart.</figcaption>
</figure>

## Choosing a limit theorem {#examples}

<section class="result" id="divergence">
  <h3>Examples 3.2.8(a)–(b). Two ways to diverge</h3>
  <p><strong>(a)</strong> The sequence \((n)\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(a)</span></summary>
    <div class="proof">
      For each \(M&gt;0\), the <a href="{{ '/teaching/math-341/section-2-4/' | relative_url }}#archimedean">Archimedean property</a> gives an integer \(n&gt;M\). The sequence is unbounded, so Theorem 3.2.2 rules out convergence.
    </div>
  </details>
  <p><strong>(b)</strong> The sequence \(\bigl((-1)^n\bigr)\) is bounded and divergent.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(b)</span></summary>
    <div class="proof">
      All absolute values equal \(1\). If the sequence converged to \(L\), every sufficiently late term would have distance less than \(1\) from \(L\). Both signs occur in every tail, forcing
      \[2=|1-(-1)|\le |1-L|+|L+1|&lt;2,\]
      a contradiction.
    </div>
  </details>
</section>

<section class="result" id="quotients">
  <h3>Examples 3.2.8(c)–(f). Quotients</h3>
  <p><strong>(c)</strong> \(\dfrac{2n+1}{n}\to2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(c)</span></summary>
    <div class="proof">
      The quotient equals \(2+1/n\), which tends to \(2+0=2\) by the sum rule.
    </div>
  </details>
  <p><strong>(d)</strong> \(\dfrac{2n+1}{n+5}\to2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(d)</span></summary>
    <div class="proof">
      Both \(2n+1\) and \(n+5\) are unbounded. Divide through by \(n\) to obtain
      \[\frac{2n+1}{n+5}=\frac{2+1/n}{1+5/n}\longrightarrow\frac21=2.\]
      The new denominator is positive and converges to \(1\), so the quotient rule applies.
    </div>
  </details>
  <p><strong>(e)</strong> \(\dfrac{2n}{n^2+1}\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(e)</span></summary>
    <div class="proof">
      Dividing through by \(n\) would leave the unbounded denominator \(n+1/n\). Divide by \(n^2\) instead to obtain
      \[\frac{2n}{n^2+1}=\frac{2/n}{1+1/n^2}\longrightarrow\frac01=0.\]
    </div>
  </details>
  <p><strong>(f)</strong> \(\dfrac{\sin n}{n}\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(f)</span></summary>
    <div class="proof">
      Dividing \(-1\le\sin n\le1\) by \(n&gt;0\) gives
      \[-\frac1n\le\frac{\sin n}{n}\le\frac1n.\]
      Both bounds tend to \(0\), so Theorem 3.2.7 gives the limit.
    </div>
  </details>
</section>

<section class="result" id="polynomials">
  <h3>Examples 3.2.8(g)–(h). Polynomials and rational functions</h3>
  <p>Suppose \(x_n\to x\) and \(p,q\) are real polynomials.</p>
  <p><strong>(g)</strong> Then \(p(x_n)\to p(x)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(g)</span></summary>
    <div class="proof">
      Write \(p(t)=a_0+\sum_{j=1}^k a_jt^j\). Each term \(a_jx_n^j\) tends to \(a_jx^j\) by the product and scalar multiple rules. The constant term stays fixed. The finite sum rule now gives the result.
    </div>
  </details>
  <p><strong>(h)</strong> If \(q(x_n)\ne0\) for every \(n\) and \(q(x)\ne0\), then \(\dfrac{p(x_n)}{q(x_n)}\to\dfrac{p(x)}{q(x)}\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.2.8(h)</span></summary>
    <div class="proof">
      Part (g) gives both polynomial limits. Since \(q(x)\ne0\), Theorem 3.2.3(b) applies to their quotient.
    </div>
  </details>
</section>

## Absolute values and square roots {#roots}

<section class="result" id="absolute-values">
  <h3>Theorem 3.2.9. Absolute values</h3>
  <p class="claim">If \(x_n\to x\), then \(|x_n|\to |x|\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.9</span></summary>
    <div class="proof">
      The reverse triangle inequality gives \(\bigl||x_n|-|x|\bigr|\le |x_n-x|\). For each \(\varepsilon&gt;0\), the right side is eventually less than \(\varepsilon\), so the left side is as well.
    </div>
  </details>
</section>

<section class="result" id="square-roots">
  <h3>Theorem 3.2.10. Square roots</h3>
  <p class="claim">If \(x_n\ge0\) and \(x_n\to x\), then \(\sqrt{x_n}\to\sqrt x\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.10</span></summary>
    <div class="proof">
      By Theorem 3.2.4, \(x\ge0\). Fix \(\varepsilon&gt;0\).
      <p>If \(x=0\), eventually \(0\le x_n&lt;\varepsilon^2\), so \(0\le\sqrt{x_n}&lt;\varepsilon\).</p>
      <p>If \(x&gt;0\), multiply by the conjugate to obtain</p>
      \[\left|\sqrt{x_n}-\sqrt x\right|
        =\frac{|x_n-x|}{\sqrt{x_n}+\sqrt x}
        \le\frac{|x_n-x|}{\sqrt x}.\]
      Eventually \(|x_n-x|&lt;\varepsilon\sqrt x\), giving the desired estimate.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="reverse-absolute" title="Recovering the sign"
  problem="If \(|x_n|\to L\), must \(x_n\) converge? What if \(L=0\)?"
  hint="Compare \((-1)^n\) and \((-1)^n/n\)."
  solution="For \(x_n=(-1)^n\), the absolute values are constantly \(1\) and the original sequence diverges. If \(L=0\), then \(|x_n-0|=|x_n|\to0\), exactly the condition for \(x_n\to0\)."
%}

## Ratios of successive terms {#ratios}

<section class="result lecture-covered" id="ratio-test">
  <h3>Theorem 3.2.11. A ratio test for sequences</h3>
  <p class="claim">Suppose \(x_n&gt;0\) for every \(n\) and \(x_{n+1}/x_n\to L&lt;1\). Then \(x_n\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.2.11</span></summary>
    <div class="proof">
      The ratios are positive, so \(L\ge0\). Choose \(r=(1+L)/2\), giving \(L&lt;r&lt;1\). Apply convergence of the ratios with \(\varepsilon=r-L\). There is an index \(K\) such that \(x_{n+1}&lt;r x_n\) whenever \(n\ge K\).
      <p>Iterating this estimate gives \(0&lt;x_{K+m}\le x_Kr^m\) for every integer \(m\ge0\). By <a href="{{ '/teaching/math-341/section-3-1/' | relative_url }}#powers">Example 3.1.11(b)</a>, \(r^m\to0\). Squeezing this tail between \(0\) and \(x_Kr^m\) proves the result.</p>
    </div>
  </details>
</section>

<section class="result" id="index-power">
  <h3>Example. A linear term divided by a power of two</h3>
  <p>Take \(x_n=n/2^n\). Then</p>
  \[\frac{x_{n+1}}{x_n}=\frac{n+1}{2^{n+1}}\frac{2^n}{n}
    =\frac12\left(1+\frac1n\right)\longrightarrow\frac12.\]
  <p>Since \(1/2&lt;1\), Theorem 3.2.11 gives \(n/2^n\to0\). When the ratio tends to \(1\), several outcomes are possible. See Exercise 17 in the <a href="#practice">practice problems</a>.</p>
</section>
