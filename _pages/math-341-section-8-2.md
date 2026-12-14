---
layout: lecture-note
permalink: /teaching/math-341/section-8-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "8.2"
title: Interchange of Limits
reading: Bartle & Sherbert, §8.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=263
exercise_set: math341_section_8_2
exercise_source: Bartle & Sherbert, §8.2, pp. 252–253
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=268
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#examples">Pointwise limits</a></li>
    <li><a href="#continuity">Continuity</a></li>
    <li><a href="#derivatives">Differentiation</a></li>
    <li><a href="#integrals">Integration</a></li>
    <li><a href="#dini">Dini’s theorem</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>Suppose \(f_n(x)\to f(x)\) for each \(x\). Under what conditions can one take limits inside an integral, or differentiate the limit by taking the limit of the derivatives?</p>

## Pointwise limits {#examples}

<section class="result" id="counterexamples">
  <h3>Examples 8.2.1. What can fail under pointwise convergence</h3>
  <p>All four examples have domain \([0,1]\).</p>
  <p><strong>(a)</strong> The continuous functions \(g_n(x)=x^n\) have a limit discontinuous at \(1\).</p>
  <p><strong>(b)</strong> The same functions have continuous derivatives, yet their limit has no derivative at \(1\).</p>
  <p><strong>(c)</strong> For \(n\ge2\), define the continuous triangular function</p>
  \[
    f_n(x)=
    \begin{cases}
      n^2x &amp; 0\le x\le 1/n,\\
      n^2(2/n-x) &amp; 1/n&lt;x\le 2/n,\\
      0 &amp; 2/n&lt;x\le1.
    \end{cases}
  \]
  <p>Then \(f_n\to0\) pointwise but \(\int_0^1 f_n(x)\,dx=1\) for all \(n\ge2\).</p>
  <p><strong>(d)</strong> The smooth functions \(h_n(x)=2nx e^{-nx^2}\) also tend pointwise to zero, while \(\int_0^1 h_n(x)\,dx\to1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 8.2.1</span></summary>
    <div class="proof">
      <p><strong>(a) and (b)</strong> For \(0\le x&lt;1\), \(x^n\to0\), while \(1^n=1\). The left limit at \(1\) differs from the function value. Differentiability there would imply continuity there, even with the one-sided convention.</p>
      <p><strong>(c)</strong> The pieces meet at heights \(n\) and \(0\). At zero every value is zero. At a fixed \(x&gt;0\), every \(n&gt;2/x\) gives \(f_n(x)=0\). The triangle has base \(2/n\) and height \(n\), so its area is \(1\).</p>
      <p><strong>(d)</strong> At \(x=0\) all terms vanish. At \(x&gt;0\) the ratio of successive terms approaches \(e^{-x^2}&lt;1\), giving limit zero. An antiderivative is \(-e^{-nx^2}\), so the integral equals \(1-e^{-n}\to1\).</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 276" role="img" aria-labelledby="triangles-title triangles-desc">
    <title id="triangles-title">Three triangular functions with the same area</title>
    <desc id="triangles-desc">From a common origin, three triangles reach heights two, four, and eight at one half, one quarter, and one eighth. Their right endpoints are one, one half, and one quarter. Each has area one.</desc>
    <g fill="none" stroke="currentColor" stroke-width="1.4">
      <path d="M50 16V236H484 M45 36H50 M45 136H50 M45 186H50 M154 236v6 M258 236v6 M466 236v6"/>
      <path d="M50 236L258 186L466 236" stroke-width="2.2"/>
      <path d="M50 236L154 136L258 236" stroke-dasharray="7 4" stroke-width="2.2"/>
    </g>
    <g class="interval">
      <path d="M50 236L102 36L154 236Z" stroke="currentColor" fill="currentColor" fill-opacity=".08" stroke-width="2.6"/>
      <text x="155" y="45">n = 8</text>
    </g>
    <text x="204" y="144">n = 4</text><text x="311" y="182">n = 2</text>
    <text x="30" y="43">8</text><text x="30" y="143">4</text><text x="30" y="193">2</text>
    <text x="47" y="262">0</text><text x="154" y="262">¼</text><text x="258" y="262">½</text><text x="466" y="262">1</text>
  </svg>
  <figcaption>In Example 8.2.1(c), doubling \(n\) halves the base and doubles the height. Each fixed positive input eventually lies beyond the triangle.</figcaption>
</figure>

## Continuity {#continuity}

<section class="result" id="uniform-limit">
  <h3>Theorem 8.2.2. Continuity of a uniform limit</h3>
  <p>If each \(f_n\colon A\to\mathbb R\) is continuous and \(f_n\rightrightarrows f\) on \(A\), then \(f\) is continuous on \(A\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.2.2</span></summary>
    <div class="proof">
      <p>Fix \(c\in A\) and \(\varepsilon&gt;0\). Select one \(N\) for which \(|f_N(t)-f(t)|&lt;\varepsilon/3\) at every \(t\in A\). Use continuity of this particular \(f_N\) at \(c\) to choose \(\delta&gt;0\) making \(|f_N(x)-f_N(c)|&lt;\varepsilon/3\) for \(x\in A\) with \(|x-c|&lt;\delta\). Then</p>
      \[
      \begin{aligned}
      |f(x)-f(c)|&amp;\le |f(x)-f_N(x)|+|f_N(x)-f_N(c)|\\
      &amp;\quad +|f_N(c)-f(c)|&lt;\varepsilon.
      \end{aligned}
      \]
      <p>Thus \(f\) is continuous at each \(c\in A\).</p>
    </div>
  </details>
</section>

<p>A discontinuous limit of continuous functions rules out uniform convergence. A continuous limit alone leaves the question open, as Example 8.2.1(c) shows.</p>

## Differentiation {#derivatives}

<p>Even uniform convergence of differentiable functions can yield a limit with no derivative at some point. For instance, on \([-1,1]\), the functions \(\sqrt{x^2+1/n}\) approach \(|x|\) with error at most \(1/\sqrt n\). The limit has unequal one-sided derivatives at zero.</p>

<section class="result" id="differentiate">
  <h3>Theorem 8.2.3. Convergence of derivatives</h3>
  <p>Let \(J\) be a bounded interval of positive length and let \(f_n\) be differentiable on \(J\). Suppose \(f_n(x_0)\) converges at one point \(x_0\in J\) and \(f_n'\rightrightarrows g\) on \(J\). Then \(f_n\rightrightarrows f\) on \(J\) for a differentiable limit satisfying \(f'=g\). At an included endpoint, use the corresponding one-sided derivative.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.2.3</span></summary>
    <div class="proof">
      <p><strong>Convergence of the functions.</strong> Let \(D\) be the length of \(J\). For large \(m,n\), set \(d_{mn}=\sup_{t\in J}|f_m'(t)-f_n'(t)|\). Uniform convergence of the derivatives makes this finite and arbitrarily small. By the Mean Value Theorem applied to \(f_m-f_n\) between \(x_0\) and \(x\),</p>
      \[|f_m(x)-f_n(x)|\le |f_m(x_0)-f_n(x_0)|+D d_{mn}.\]
      <p>The right side tends to zero uniformly in \(x\). Thus \((f_n(x))\) is Cauchy for each \(x\). Denote its limit by \(f(x)\). An estimate \(|f_m(x)-f_n(x)|\le\varepsilon/2\) valid for all \(x\) and \(m,n\ge N\) passes to the limit in \(m\), giving uniform convergence.</p>
      <p><strong>Identification of the derivative.</strong> Fix \(c\in J\). For \(x\ne c\), write \(Q_h(x)=(h(x)-h(c))/(x-c)\). A second application of the Mean Value Theorem on the interval between \(c\) and \(x\) gives</p>
      \[|Q_{f_m}(x)-Q_{f_n}(x)|\le d_{mn}.\]
      <p>Given \(\varepsilon&gt;0\), choose \(N\) so that \(d_{mn}&lt;\varepsilon/3\) for \(m,n\ge N\) and \(|f_N'(c)-g(c)|&lt;\varepsilon/3\). Fix \(n=N\) and let \(m\to\infty\). Then \(|Q_f(x)-Q_{f_N}(x)|\le\varepsilon/3\) for every \(x\ne c\). For \(x\) sufficiently close to \(c\), differentiability gives \(|Q_{f_N}(x)-f_N'(c)|&lt;\varepsilon/3\). Adding the three bounds yields \(|Q_f(x)-g(c)|&lt;\varepsilon\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="one-value" title="Convergence at a single point"
  problem="Can the assumption that \(f_n(x_0)\) converges at one point be omitted from Theorem 8.2.3?"
  hint="Adding a constant to a function leaves its derivative unchanged."
  solution="No. On \([0,1]\) take \(f_n(x)=n\). All the derivatives are identically zero, but the values diverge at every point."
%}

## Integration {#integrals}

<section class="result" id="uniform-integral">
  <h3>Theorem 8.2.4. Integration of a uniform limit</h3>
  <p>If each \(f_n\) is Riemann integrable on \([a,b]\) and \(f_n\rightrightarrows f\) there, then \(f\) is Riemann integrable and</p>
  \[\int_a^b f(x)\,dx=\lim_{n\to\infty}\int_a^b f_n(x)\,dx.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.2.4</span></summary>
    <div class="proof">
      <p>By Lemma 8.1.8 the limit is bounded. Write \(e_n=\|f_n-f\|_{[a,b]}\). For each \(n\), the integrable functions \(f_n-e_n\) and \(f_n+e_n\) bound \(f\) from below and above. Thus its lower and upper Darboux integrals satisfy</p>
      \[\int_a^b f_n-(b-a)e_n\le\underline{\int_a^b}f
         \le\overline{\int_a^b}f\le\int_a^b f_n+(b-a)e_n.\]
      <p>The gap is at most \(2(b-a)e_n\to0\). Hence the two integrals agree and \(f\) is Riemann integrable. The same inequalities give \(\left|\int_a^b f-\int_a^b f_n\right|\le(b-a)e_n\to0\).</p>
    </div>
  </details>
</section>

<section class="result" id="bounded-convergence">
  <h3>Theorem 8.2.5. Bounded Convergence Theorem</h3>
  <p>Suppose \(f_n\) and \(f\) are Riemann integrable on \([a,b]\), \(f_n\to f\) pointwise there, and a common constant \(B&gt;0\) satisfies \(|f_n(x)|\le B\) for all \(n,x\). Then \(\int_a^b f_n\to\int_a^b f\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.2.5</span></summary>
    <div class="proof">
      <p><strong>Reduction to intervals.</strong> Let \(u_n=|f_n-f|\). Each \(u_n\) is integrable, \(0\le u_n\le 2B\), and \(u_n(x)\to0\). It suffices to show \(\int_a^b u_n\to0\). Suppose a subsequence, relabeled \(u_n\), satisfies \(\int_a^b u_n\ge\eta&gt;0\). Necessarily \(b&gt;a\). Choose a lower sum greater than \(\eta/2\) for each \(u_n\). Put \(c=\eta/(4(b-a))\).</p>
      <p>Let \(E_n\) be the union of closed partition intervals on which the infimum of \(u_n\) is at least \(c\). Write \(\ell\) for the total length of a finite union of intervals, counting overlaps once. The other intervals contribute at most \(c(b-a)=\eta/4\) to the lower sum, so \(2B\ell(E_n)&gt;\eta/4\). Hence \(\ell(E_n)&gt;d=\eta/(8B)\).</p>
      <p><strong>A point in infinitely many sets.</strong> For each \(k\) let \(L_k\) be the supremum of \(\ell(E_k\cup\cdots\cup E_m)\) over \(m\ge k\). It is at most \(b-a\). Choose \(m_k\) so that \(F_k=E_k\cup\cdots\cup E_{m_k}\) has length greater than \(L_k-d/2^{k+1}\). For each \(j\ge k\),</p>
      \[\ell(E_j\setminus F_k)=\ell(F_k\cup E_j)-\ell(F_k)&lt;d/2^{k+1}.\]
      <p>Indeed, \(F_k\cup E_j\) lies in a finite union beginning at \(E_k\). For each \(r\), less than \(d/2\) of \(E_r\) lies outside \(\bigcap_{k=1}^r F_k\), by summing these estimates. Choose \(x_r\) in that intersection. A convergent subsequence in \([a,b]\) has a limit \(x\) in every \(F_k\), since each \(F_k\) is closed and contains the tail \(x_r\) for \(r\ge k\). For every \(k\) some \(j\ge k\) then satisfies \(u_j(x)\ge c\), contradicting pointwise convergence to zero.</p>
    </div>
  </details>
</section>

## Dini’s theorem {#dini}

<section class="result" id="dini-theorem">
  <h3>Theorem 8.2.6. Dini’s theorem</h3>
  <p>On a closed bounded interval \([a,b]\), suppose \(f_n\) are continuous, the sequence is monotone in \(n\), and \(f_n\to f\) pointwise with \(f\) continuous. Then convergence is uniform.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.2.6</span></summary>
    <div class="proof">
      <p>The continuous errors \(u_n=|f_n-f|\) decrease pointwise to zero. If convergence fails to be uniform, Lemma 8.1.5 gives a fixed \(\varepsilon&gt;0\), increasing indices \(n_k\), and \(x_k\in[a,b]\) with \(u_{n_k}(x_k)\ge\varepsilon\). Passing to a subsequence, take \(x_k\to c\in[a,b]\).</p>
      <p>Fix any \(m\). Eventually \(n_k\ge m\), so \(u_m(x_k)\ge u_{n_k}(x_k)\ge\varepsilon\). Continuity of \(u_m\) gives \(u_m(c)\ge\varepsilon\). This holds for every \(m\), contradicting \(u_m(c)\to0\).</p>
    </div>
  </details>
</section>
