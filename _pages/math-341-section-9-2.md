---
layout: lecture-note
permalink: /teaching/math-341/section-9-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "9.2"
title: Tests for Absolute Convergence
reading: Bartle & Sherbert, §9.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=286
exercise_set: math341_section_9_2
exercise_source: Bartle & Sherbert, §9.2, pp. 276–277
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=292
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#comparison">Limit comparison</a></li>
    <li><a href="#geometric">Root and ratio tests</a></li>
    <li><a href="#integral">The integral test and remainder bounds</a></li>
    <li><a href="#raabe">Raabe’s test</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>Write \(u_n=|x_n|\) and \(s_n=\sum_{k=1}^n x_k\). Absolute convergence is a question about the nonnegative terms \(u_n\). Changing finitely many terms affects neither convergence nor absolute convergence, so an estimate that holds from some index \(K\) onward is sufficient.</p>

## Limit comparison {#comparison}

<section class="result" id="compare">
  <h3>Theorem 9.2.1. Limit comparison test, second form</h3>
  <p>Suppose \(x_n\) and \(y_n\) are nonzero and \(|x_n/y_n|\to r\) for a finite \(r\). If \(r&gt;0\), the two series converge absolutely together or both fail to converge absolutely. If \(r=0\), absolute convergence of \(\sum y_n\) implies absolute convergence of \(\sum x_n\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.2.1</span></summary>
    <div class="proof">
      <p>When \(r&gt;0\), all sufficiently large indices satisfy \((r/2)|y_n|\le |x_n|\le (3r/2)|y_n|\). Apply the comparison test in both directions. When \(r=0\), eventually \(|x_n|\le |y_n|\), which proves the second assertion.</p>
    </div>
  </details>
</section>

## Root and ratio tests {#geometric}

<section class="result" id="root">
  <h3>Theorem 9.2.2. Root test</h3>
  <p>(a) If \(\sqrt[n]{u_n}\le r\) for all \(n\ge K\) with \(0\le r&lt;1\), then \(\sum x_n\) converges absolutely.</p>
  <p>(b) If \(\sqrt[n]{u_n}\ge 1\) for all \(n\ge K\), then \(\sum x_n\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.2.2</span></summary>
    <div class="proof">
      <p>In (a) the geometric bound \(u_n\le r^n\) makes the absolute tail summable. In (b) we have \(u_n\ge1\), so the terms cannot tend to zero.</p>
    </div>
  </details>
</section>

<section class="result" id="root-limit">
  <h3>Corollary 9.2.3. Limiting form of the root test</h3>
  <p>Suppose \(\sqrt[n]{u_n}\to L\). If \(L&lt;1\) there is absolute convergence. If \(L&gt;1\) there is divergence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 9.2.3</span></summary>
    <div class="proof">
      <p>When \(L&lt;1\), choose \(r\) strictly between \(L\) and \(1\). Eventually the roots lie below \(r\). If \(L&gt;1\), they eventually exceed \(1\). Apply the two parts of the root test.</p>
    </div>
  </details>
</section>

<section class="result" id="ratio">
  <h3>Theorem 9.2.4. Ratio test</h3>
  <p>Assume \(x_n\ne0\) for \(n\ge K\) and write \(q_n=u_{n+1}/u_n\).</p>
  <p>(a) If \(q_n\le r\) for all \(n\ge K\) with \(0&lt;r&lt;1\), then \(\sum x_n\) converges absolutely.</p>
  <p>(b) If \(q_n\ge1\) for all \(n\ge K\), then \(\sum x_n\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.2.4</span></summary>
    <div class="proof">
      <p>For (a), repeated multiplication gives \(u_{K+j}\le u_K r^j\) for \(j\ge0\). Hence the absolute tail is bounded by \(u_K/(1-r)\). In (b), \(u_n\ge u_K&gt;0\) on the tail, violating the necessary condition \(x_n\to0\).</p>
    </div>
  </details>
</section>

<section class="result" id="ratio-limit">
  <h3>Corollary 9.2.5. Limiting form of the ratio test</h3>
  <p>If \(q_n\to L\), the series converges absolutely for \(L&lt;1\) and diverges for \(L&gt;1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 9.2.5</span></summary>
    <div class="proof">
      <p>For \(L&lt;1\), choose \(L&lt;r&lt;1\). Then \(q_n\le r\) eventually. For \(L&gt;1\), eventually \(q_n\ge1\). These are precisely the hypotheses in Theorem 9.2.4.</p>
    </div>
  </details>
</section>

<p>The limit \(1\) is inconclusive for both corollaries. For example, \(1/n\) and \(1/n^2\) have the same limiting root and ratio. Their series have different convergence behavior.</p>

## The integral test and remainder bounds {#integral}

<p>If \(f\) is Riemann integrable on each \([a,b]\) with \(b&gt;a\), the <strong>improper integral</strong> \(\int_a^\infty f(t)\,dt\) is the limit of \(\int_a^b f(t)\,dt\) as \(b\to\infty\), provided that limit is finite.</p>

<section class="result" id="integral-test">
  <h3>Theorem 9.2.6. Integral test</h3>
  <p>Let \(f\) be positive and decreasing on \([1,\infty)\). The series \(\sum_{k=1}^\infty f(k)\) converges if and only if \(\int_1^\infty f(t)\,dt\) converges. If the sum is \(s\) and its first \(n\) terms sum to \(s_n\), then</p>
  \[\int_{n+1}^\infty f(t)\,dt\ \le\ s-s_n\ \le\ \int_n^\infty f(t)\,dt.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.2.6</span></summary>
    <div class="proof">
      <p>On \([k,k+1]\) the values lie between \(f(k+1)\) and \(f(k)\). Integrate and sum to obtain \(s_m-f(1)\le\int_1^m f(t)\,dt\le s_{m-1}\). Both the partial sums and the integrals increase, so boundedness of either implies convergence of both. For noninteger endpoints, use the two neighboring integers.</p>
      <p>The same rectangle bounds applied to a finite tail give</p>
      \[\int_{n+1}^{m+1} f(t)\,dt\le\sum_{k=n+1}^{m} f(k)\le\int_n^m f(t)\,dt.\]
      <p>Let \(m\to\infty\).</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 516 254" role="img" aria-labelledby="rect-title rect-desc">
    <title id="rect-title">Bounding the area under a decreasing function</title>
    <desc id="rect-desc">For one over t from one to five, the shaded rectangles use each right endpoint and fit below the curve. Dashed tops mark the larger rectangles using left endpoints.</desc>
    <path d="M41 218H480 M64 16V218" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <g class="interval" fill-opacity=".12" stroke="currentColor" stroke-width="1.2">
      <path d="M64 218V128H160V218Z M160 218V158H256V218Z M256 218V173H352V218Z M352 218V182H448V218Z"/>
    </g>
    <path d="M64 38H160V128H256V158H352V173H448V182" fill="none" stroke="currentColor" stroke-dasharray="5 4" stroke-width="1.35"/>
    <polyline points="64,38 68.8,46.57 73.6,54.36 78.4,61.48 83.2,68 88,74 92.8,79.54 97.6,84.67 102.4,89.43 107.2,93.86 112,98 116.8,101.87 121.6,105.5 126.4,108.91 131.2,112.12 136,115.14 140.8,118 145.6,120.7 150.4,123.26 155.2,125.69 160,128 164.8,130.2 169.6,132.29 174.4,134.28 179.2,136.18 184,138 188.8,139.74 193.6,141.4 198.4,143 203.2,144.53 208,146 212.8,147.41 217.6,148.77 222.4,150.08 227.2,151.33 232,152.55 236.8,153.71 241.6,154.84 246.4,155.93 251.2,156.98 256,158 260.8,158.98 265.6,159.94 270.4,160.86 275.2,161.75 280,162.62 284.8,163.45 289.6,164.27 294.4,165.06 299.2,165.83 304,166.57 308.8,167.3 313.6,168 318.4,168.68 323.2,169.35 328,170 332.8,170.63 337.6,171.25 342.4,171.85 347.2,172.43 352,173 356.8,173.56 361.6,174.1 366.4,174.63 371.2,175.14 376,175.65 380.8,176.14 385.6,176.62 390.4,177.09 395.2,177.55 400,178 404.8,178.44 409.6,178.87 414.4,179.29 419.2,179.7 424,180.11 428.8,180.5 433.6,180.89 438.4,181.27 443.2,181.64 448,182" fill="none" stroke="currentColor" stroke-width="2.25"/>
    <text x="304" y="83" font-style="italic">f(t) = 1/t</text>
    <text x="39" y="44">1</text><text x="39" y="134">½</text>
    <text x="64" y="243">1</text><text x="160" y="243">2</text><text x="256" y="243">3</text><text x="352" y="243">4</text><text x="448" y="243">5</text><text x="496" y="224" font-style="italic">t</text>
  </svg>
  <figcaption>On each unit interval the shaded area is a lower bound. The dashed top gives the upper bound.</figcaption>
</figure>

<section class="result" id="powers">
  <h3>Examples 9.2.7. Four tests on the \(p\)-series</h3>
  <p>(a) Limit comparison with a telescoping series proves convergence for \(p=2\).</p>
  <p>(b) The root limit and (c) the ratio limit for \(\sum n^{-p}\) both equal \(1\) for every real \(p\).</p>
  <p>(d) The series converges exactly for \(p&gt;1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 9.2.7</span></summary>
    <div class="proof">
      <p>(a) The ratio of \(1/n^2\) to \(1/(n(n+1))\) is \((n+1)/n\to1\). The comparison series sums to \(1\) since \(1/(n(n+1))=1/n-1/(n+1)\).</p>
      <p>(b) The root is \(\exp(-p\ln n/n)\to1\). (c) The ratio is \((1+1/n)^{-p}\to1\).</p>
      <p>(d) For \(p\le0\) the terms fail to tend to zero. For \(p&gt;0\) the integral test applies, and</p>
      \[\int_1^b t^{-p}\,dt=\begin{cases}\ln b,&amp;p=1,\\ \dfrac{b^{1-p}-1}{1-p},&amp;p\ne1.\end{cases}\]
      <p>Only \(p&gt;1\) gives a finite limit. In this case the error after \(n\) terms is at most \(n^{1-p}/(p-1)\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="square-tail" title="Estimating a remainder"
  problem="Use the integral test to bound the sum of the terms of \(\sum_{k=1}^\infty 1/k^2\) after the first 100 terms."
  hint="For \(a>0\), evaluate \(\int_a^\infty t^{-2}\,dt\)."
  solution="The integral is \(1/a\). With \(n=100\), the two bounds in Theorem 9.2.6 give \(1/101\le\sum_{k=101}^\infty 1/k^2\le1/100\)."
%}

## Raabe’s test {#raabe}

<section class="result" id="raabe-test">
  <h3>Theorem 9.2.8. Raabe’s test</h3>
  <p>Assume \(u_n&gt;0\) on a tail, and set \(q_n=u_{n+1}/u_n\).</p>
  <p>(a) If \(q_n\le1-a/n\) for all sufficiently large \(n\) and some \(a&gt;1\), then \(\sum x_n\) converges absolutely.</p>
  <p>(b) If \(q_n\ge1-a/n\) for all sufficiently large \(n\) and some \(a\le1\), then \(\sum |x_n|\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.2.8</span></summary>
    <div class="proof">
      <p>Choose \(K\ge2\) large enough for the appropriate inequality. In (a), rearrange to obtain</p>
      \[(a-1)u_k\le(k-1)u_k-ku_{k+1}.\]
      <p>Summing from \(k=K\) to \(m\) gives \((a-1)\sum_{k=K}^m u_k\le(K-1)u_K-mu_{m+1}\le(K-1)u_K\). The absolute partial sums are bounded.</p>
      <p>In (b), \(ku_{k+1}\ge(k-a)u_k\ge(k-1)u_k\). Hence \(nu_{n+1}\ge(K-1)u_K&gt;0\) for \(n\ge K\). Comparison with the harmonic series proves divergence of the absolute series.</p>
    </div>
  </details>
</section>

<section class="result" id="raabe-limit">
  <h3>Corollary 9.2.9. Limiting form of Raabe’s test</h3>
  <p>Suppose \(A=\lim_{n\to\infty}n(1-q_n)\) exists. Absolute convergence holds for \(A&gt;1\) and fails for \(A&lt;1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 9.2.9</span></summary>
    <div class="proof">
      <p>For \(A&gt;1\), choose \(1&lt;a&lt;A\). Then eventually \(n(1-q_n)&gt;a\), giving part (a). For \(A&lt;1\) choose \(A&lt;a&lt;1\). Eventually \(n(1-q_n)&lt;a\), so part (b) applies.</p>
    </div>
  </details>
</section>

<section class="result" id="raabe-examples">
  <h3>Examples 9.2.10. Two applications of Raabe’s test</h3>
  <p>(a) For \(x_n=n^{-p}\), the limit in Corollary 9.2.9 equals \(p\).</p>
  <p>(b) For \(x_n=n/(n^2+1)\), both the ratio limit and the Raabe limit equal \(1\). The inequality in Theorem 9.2.8(b) still proves divergence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 9.2.10</span></summary>
    <div class="proof">
      <p>(a) Put \(t=1/n\). Then \(n(1-q_n)=[1-(1+t)^{-p}]/t\to p\) by differentiation at \(t=0\). Thus \(p&gt;1\) gives convergence and \(p&lt;1\) gives divergence. The limiting test does not settle \(p=1\).</p>
      <p>(b) Direct subtraction gives</p>
      \[q_n-\frac{n-1}{n}=\frac{n+3}{n((n+1)^2+1)}&gt;0.\]
      <p>Thus \(q_n\to1\), \(n(1-q_n)\to1\), and \(q_n\ge1-1/n\). Part (b) of Raabe’s test rules out absolute convergence. Since all terms are positive, the series diverges.</p>
    </div>
  </details>
</section>

<p>The sum of the reciprocal squares is \(\pi^2/6\). A different constant arises from the difference between the harmonic sum and the integral of \(1/t\). Exercise 15 proves existence of the limit</p>
\[\gamma=\lim_{n\to\infty}\left(\sum_{k=1}^n\frac1k-\ln n\right).\]
