---
layout: lecture-note
permalink: /teaching/math-341/section-3-5/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "3.5"
title: The Cauchy Criterion
reading: Bartle & Sherbert, §3.5
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=101
exercise_set: math341_section_3_5
exercise_source: Bartle & Sherbert, §3.5, p. 91
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=107
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#cauchy">Cauchy sequences</a></li>
    <li><a href="#criterion">The Cauchy criterion</a></li>
    <li><a href="#applications">Estimating differences</a></li>
    <li><a href="#contractions">Contractive sequences</a></li>
    <li><a href="#errors">Error estimates</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Return to the sequence $$x_n=(-1)^n/n$$ from [Section 3.1]({{ '/teaching/math-341/section-3-1/' | relative_url }}). How far along the sequence must we go before **every pair** of remaining terms is less than $$1/2$$ apart?

<figure class="number-line">
  <svg viewBox="0 0 520 174" role="img" aria-labelledby="tail-title tail-desc">
    <title id="tail-title">Two tails of the alternating reciprocal sequence</title>
    <desc id="tail-desc">Starting at index three, the smallest and largest terms are minus one third and one quarter. Starting at index four, the smallest term rises to minus one fifth and the largest stays at one quarter. The dots show terms through index ten.</desc>
    <g stroke="currentColor" stroke-width="1.2" fill="none">
      <path d="M88 44H485l-8-4m8 4-8 4M88 128H485l-8-4m8 4-8 4"/>
      <path d="M280 15V144" stroke-dasharray="3 4" opacity=".45"/>
    </g>
    <g stroke="#3478c5" stroke-width="12" opacity=".3">
      <path d="M120 44H400M184 128H400"/>
    </g>
    <g class="interval">
      <circle cx="120" cy="44" r="5"/><circle cx="400" cy="44" r="5"/>
      <circle cx="184" cy="44" r="5"/><circle cx="360" cy="44" r="5"/>
      <circle cx="211.43" cy="44" r="5"/><circle cx="340" cy="44" r="5"/>
      <circle cx="226.67" cy="44" r="5"/><circle cx="328" cy="44" r="5"/>
      <circle cx="400" cy="128" r="5"/><circle cx="184" cy="128" r="5"/>
      <circle cx="360" cy="128" r="5"/><circle cx="211.43" cy="128" r="5"/>
      <circle cx="340" cy="128" r="5"/><circle cx="226.67" cy="128" r="5"/>
      <circle cx="328" cy="128" r="5"/>
    </g>
    <text x="42" y="50">n ≥ 3</text><text x="42" y="134">n ≥ 4</text>
    <text x="120" y="28">−1/3</text><text x="400" y="28">1/4</text>
    <text x="184" y="112">−1/5</text><text x="400" y="112">1/4</text>
    <text x="280" y="164">0</text>
  </svg>
  <figcaption>The first interval has length \(7/12\). Dropping \(x_3\) reduces the length to \(9/20\). Starting at \(n=4\) works, and no earlier start does.</figcaption>
</figure>

## Cauchy sequences {#cauchy}

<section class="result lecture-covered" id="cauchy-definition">
  <h3>Definition 3.5.1. Cauchy sequence</h3>
  <p>A real sequence \((x_n)\) is <em>Cauchy</em> if for every \(\varepsilon&gt;0\) there is an \(H\in\mathbb N\) such that</p>
  \[m,n\ge H\quad\Longrightarrow\quad |x_m-x_n|&lt;\varepsilon.\]
  <p>The same \(H\) must work for every pair of indices in the tail, however far apart the indices may be.</p>
</section>

To disprove the condition, fix one $$\varepsilon_0>0$$ and show that **every** tail contains two terms at least $$\varepsilon_0$$ apart. In this direction it suffices to exhibit one such pair for each starting index.

<section class="result" id="cauchy-examples">
  <h3>Examples 3.5.2. Testing the definition</h3>
  <p><strong>(a)</strong> The sequence \((1/n)\) is Cauchy.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.5.2(a)</span></summary>
    <div class="proof">
      Choose \(H&gt;1/\varepsilon\). For \(m,n\ge H\), both reciprocals belong to \((0,1/H]\). Thus
      \[\left|\frac1m-\frac1n\right|\le\frac1H&lt;\varepsilon.\]
    </div>
  </details>
  <p><strong>(b)</strong> The sequence \(x_n=1+(-1)^n\) fails the Cauchy condition.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.5.2(b)</span></summary>
    <div class="proof">
      Set \(\varepsilon_0=2\). For every \(H\in\mathbb N\) the indices \(2H\) and \(2H+1\) lie in the tail. Their terms are \(2\) and \(0\), so their distance equals \(\varepsilon_0\).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="cauchy-cutoff" title="Choosing one cutoff for a whole tail"
  problem="For \(x_n=(-1)^n/n\), give an \(H\) that works in Definition 3.5.1 for arbitrary \(\varepsilon>0\)."
  hint="Bound the distance between two terms by the sum of their distances from zero."
  solution="Take \(H>2/\varepsilon\). For \(m,n\ge H\), the triangle inequality gives \(|x_m-x_n|\le1/m+1/n\le2/H<\varepsilon\). The definition allows any sufficient cutoff."
%}

## The Cauchy criterion {#criterion}

<section class="result" id="convergent-cauchy">
  <h3>Lemma 3.5.3. Convergence implies the Cauchy condition</h3>
  <p class="claim">Every convergent real sequence is Cauchy.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 3.5.3</span></summary>
    <div class="proof">
      Suppose \(x_n\to x\). Given \(\varepsilon&gt;0\), choose \(H\) so that \(|x_j-x|&lt;\varepsilon/2\) for every \(j\ge H\). If \(m,n\ge H\), then
      \[|x_m-x_n|\le |x_m-x|+|x-x_n|&lt;\frac{\varepsilon}{2}+\frac{\varepsilon}{2}=\varepsilon.\]
    </div>
  </details>
</section>

<section class="result" id="cauchy-bounded">
  <h3>Lemma 3.5.4. Boundedness</h3>
  <p class="claim">Every Cauchy sequence of real numbers is bounded.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 3.5.4</span></summary>
    <div class="proof">
      Take \(\varepsilon=1\) and choose \(H\) from the definition. Keep one index fixed at \(H\). For \(n\ge H\),
      \[|x_n|\le|x_n-x_H|+|x_H|&lt;1+|x_H|.\]
      The number \(1+\max_{1\le j\le H}|x_j|\) bounds both this tail and all earlier terms.
    </div>
  </details>
</section>

<section class="result lecture-covered" id="cauchy-criterion">
  <h3>Theorem 3.5.5. Cauchy convergence criterion</h3>
  <p class="claim">A real sequence converges if and only if it is Cauchy.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.5.5</span></summary>
    <div class="proof">
      Lemma 3.5.3 proves the forward implication. Conversely, let \((x_n)\) be Cauchy. Lemma 3.5.4 makes the sequence bounded, so the <a href="{{ '/teaching/math-341/section-3-4/' | relative_url }}">Bolzano–Weierstrass theorem</a> gives a subsequence \(x_{n_k}\to x\) for some \(x\in\mathbb R\).
      <p>Given \(\varepsilon&gt;0\), choose \(H\) so that every pair of terms from index \(H\) onward is less than \(\varepsilon/2\) apart. Choose <em>one</em> \(k\) large enough that \(n_k\ge H\) and \(|x_{n_k}-x|&lt;\varepsilon/2\). For every \(n\ge H\),</p>
      \[|x_n-x|\le |x_n-x_{n_k}|+|x_{n_k}-x|&lt;\varepsilon.\]
      Hence the entire sequence converges to \(x\).
    </div>
  </details>
</section>

The subsequence supplies a candidate for the limit. The Cauchy condition then controls all the terms between successive indices of that subsequence. The existence of a real subsequential limit is where completeness enters the argument.

## Estimating differences {#applications}

To prove the Cauchy condition we may assume $$m>n$$ by symmetry. The useful estimate is one that becomes small as $$n$$ grows, uniformly over all $$m>n$$.

<section class="result" id="difference-examples">
  <h3>Examples 3.5.6. Three different tails</h3>
  <p><strong>(a) Repeated averaging.</strong> Let \(x_1=1\), \(x_2=2\), and \(x_{n+2}=(x_{n+1}+x_n)/2\). The first terms are \(1,2,3/2,7/4,13/8,\ldots\). This sequence converges to \(5/3\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.5.6(a)</span></summary>
    <div class="proof">
      Every average stays in \([1,2]\) by induction. To track the oscillation, put \(d_n=x_{n+1}-x_n\). Then \(d_1=1\) and \(d_{n+1}=-d_n/2\). For \(m&gt;n\), summing consecutive differences gives
      \[|x_m-x_n|\le\sum_{j=n}^{m-1}|d_j|=\sum_{j=n}^{m-1}2^{1-j}&lt;2^{2-n}.\]
      The bound tends to zero, so the sequence is Cauchy and has a limit \(x\).
      <p>Passing to the limit in the averaging rule gives only \(x=x\). Instead observe that \(2x_{n+2}+x_{n+1}=2x_{n+1}+x_n\). This quantity always equals \(2x_2+x_1=5\). Taking limits now yields \(3x=5\).</p>
    </div>
  </details>
  <p><strong>(b) Alternating factorial terms.</strong> The partial sums \(y_n=\sum_{j=1}^n(-1)^{j+1}/j!\) converge to a real number \(y\), and \(|y-y_n|\le 2^{1-n}\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.5.6(b)</span></summary>
    <div class="proof">
      Since each factor from \(2\) through \(j\) is at least \(2\), we have \(j!\ge2^{j-1}\). For \(m&gt;n\), the first \(n\) terms cancel, giving
      \[|y_m-y_n|\le\sum_{j=n+1}^{m}\frac1{j!}\le\sum_{j=n+1}^{m}2^{1-j}&lt;2^{1-n}.\]
      This proves the Cauchy condition. Once convergence is established, keep \(n\) fixed and let \(m\to\infty\) to obtain \(|y-y_n|\le 2^{1-n}\). For example, \(n=21\) guarantees an error below \(10^{-6}\).
    </div>
  </details>
  <p><strong>(c) Harmonic sums.</strong> Let \(h_n=\sum_{j=1}^n1/j\). Although \(h_{n+1}-h_n\to0\), the sequence diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.5.6(c)</span></summary>
    <div class="proof">
      Doubling the index gives a block of \(n\) terms, each at least \(1/(2n)\). Thus
      \[h_{2n}-h_n=\sum_{j=n+1}^{2n}\frac1j\ge n\cdot\frac1{2n}=\frac12.\]
      Taking \(n=H\) and \(m=2H\) violates the Cauchy condition at \(\varepsilon_0=1/2\) for every \(H\). Theorem 3.5.5 gives divergence.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="fixed-step" title="How far apart may the indices be?"
  problem="For any fixed positive integer \(p\), show that \(h_{n+p}-h_n\to0\). Why does this agree with Example 3.5.6(c)?"
  hint="Count the terms that remain after cancellation. Compare the choices \(p=10\) and \(p=n\)."
  solution="The difference is at most \(p/(n+1)\), which tends to zero for each fixed \(p\). The cutoff obtained this way depends on \(p\). The Cauchy condition needs one cutoff for every gap, including \(p=n\), for which the difference is at least \(1/2\)."
%}

## Contractive sequences {#contractions}

<section class="result lecture-covered" id="contractive">
  <h3>Definition 3.5.7. Contractive sequence</h3>
  <p>A sequence \((x_n)\) is <em>contractive</em> if some fixed \(C\) with \(0&lt;C&lt;1\) satisfies</p>
  \[|x_{n+2}-x_{n+1}|\le C|x_{n+1}-x_n|\quad(n\ge1).\]
  <p>We call \(C\) a <em>contraction constant</em>. For the averages in Example 3.5.6(a), we may take \(C=1/2\).</p>
</section>

<section class="result" id="contractive-convergence">
  <h3>Theorem 3.5.8. Convergence of contractive sequences</h3>
  <p class="claim">Every contractive real sequence is Cauchy and hence converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.5.8</span></summary>
    <div class="proof">
      Write \(D=|x_2-x_1|\). Iterating the contraction inequality gives \(|x_{j+1}-x_j|\le C^{j-1}D\). If \(m&gt;n\), the finite geometric sum gives
      \[\begin{aligned}
      |x_m-x_n|&amp;\le\sum_{j=n}^{m-1}|x_{j+1}-x_j|\\
      &amp;\le D C^{n-1}\frac{1-C^{m-n}}{1-C}\\
      &amp;\le\frac{D C^{n-1}}{1-C}.
      \end{aligned}\]
      Since <a href="{{ '/teaching/math-341/section-3-1/' | relative_url }}#powers">\(C^n\to0\)</a>, choose \(H\) with \(DC^{H-1}/(1-C)&lt;\varepsilon\). This bounds the distance for every \(m&gt;n\ge H\). Interchanging the indices covers \(n&gt;m\), and equal indices give zero. Apply Theorem 3.5.5.
    </div>
  </details>
</section>

<section class="result" id="fibonacci">
  <h3>Example 3.5.9. Ratios of consecutive Fibonacci numbers</h3>
  <p>Let \(f_1=f_2=1\) and \(f_{n+2}=f_{n+1}+f_n\). The ratios \(x_n=f_n/f_{n+1}\) begin with \(1,1/2,2/3,3/5,5/8,\ldots\). They converge to \((\sqrt5-1)/2\), the reciprocal of the golden ratio.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.5.9</span></summary>
    <div class="proof">
      Dividing the Fibonacci recursion by \(f_{n+1}\) gives \(x_{n+1}=1/(1+x_n)\). The map \(t\mapsto1/(1+t)\) takes \([1/2,1]\) into \([1/2,2/3]\). Starting from \(x_1=1\), all terms therefore lie in \([1/2,1]\). Subtracting consecutive reciprocals yields
      \[|x_{n+2}-x_{n+1}|=\frac{|x_{n+1}-x_n|}{(1+x_{n+1})(1+x_n)}\le\frac49|x_{n+1}-x_n|.\]
      Theorem 3.5.8 supplies a limit \(x\in[1/2,1]\). Now \(x=1/(1+x)\), so \(x^2+x-1=0\). Only the positive root lies in that interval.
    </div>
  </details>
</section>

## Error estimates {#errors}

<section class="result" id="error-bounds">
  <h3>Corollary 3.5.10. Two bounds for the error</h3>
  <p>Suppose \((x_n)\) is contractive with constant \(C\) and limit \(x^*\). The first step determines the following bound for any later index.</p>
  \[\text{(i)}\quad |x^*-x_n|\le\frac{C^{n-1}}{1-C}|x_2-x_1|\quad(n\ge1).\]
  <p>Once \(x_n\) has been computed, the most recent step gives a second bound.</p>
  \[\text{(ii)}\quad |x^*-x_n|\le\frac{C}{1-C}|x_n-x_{n-1}|\quad(n\ge2).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 3.5.10</span></summary>
    <div class="proof">
      For (i), fix \(n\) in the proof of Theorem 3.5.8 and let \(m\to\infty\).
      <p>For (ii), start the contraction estimate at the step from \(x_{n-1}\) to \(x_n\). The next step has size at most \(C|x_n-x_{n-1}|\). For \(m&gt;n\),</p>
      \[|x_m-x_n|\le\sum_{k=1}^{m-n} C^k|x_n-x_{n-1}|\le\frac{C}{1-C}|x_n-x_{n-1}|.\]
      Let \(m\to\infty\) again.
    </div>
  </details>
</section>

<section class="result" id="cubic">
  <h3>Example 3.5.11. Approximating a root of a cubic</h3>
  <p>Find the root of \(x^3-7x+2=0\) in \((0,1)\) with a guaranteed error below \(10^{-6}\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> solution<span class="proof-label"> of Example 3.5.11</span></summary>
    <div class="proof">
      Write \(T(t)=(t^3+2)/7\) and set \(x_{n+1}=T(x_n)\), starting with \(x_1=1/2\). The map sends \([0,1]\) into \([2/7,3/7]\). For \(s,t\in[0,1]\),
      \[|T(s)-T(t)|=\frac{s^2+st+t^2}{7}|s-t|\le\frac37|s-t|.\]
      Theorem 3.5.8 gives a limit \(r\), which satisfies \(r=T(r)\) by the limit laws. Thus \(r\) solves the cubic. A second fixed point \(s\) in the interval would satisfy \(|r-s|\le(3/7)|r-s|\), forcing \(s=r\).
      <p>Keeping full precision during the iteration and displaying nine decimal places gives</p>
      \[\begin{aligned}
      x_2&amp;\approx0.303571429,&amp; x_3&amp;\approx0.289710830,\\
      x_4&amp;\approx0.289188016,&amp; x_5&amp;\approx0.289169244,\\
      x_6&amp;\approx0.289168571.
      \end{aligned}\]
      <p>With \(C=3/7\) and \(|x_2-x_1|&lt;0.2\), bound (i) gives an error below \(0.0051\) at \(n=6\). The last step satisfies \(|x_6-x_5|&lt;6.74\cdot10^{-7}\), so (ii) gives</p>
      \[|r-x_6|\le\frac34|x_6-x_5|&lt;5.06\cdot10^{-7}.\]
      Even allowing for rounding to nine decimal places, \(0.289168571\) meets the required tolerance.
    </div>
  </details>
</section>
