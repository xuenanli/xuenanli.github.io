---
layout: lecture-note
permalink: /teaching/math-341/section-9-4/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "9.4"
title: Series of Functions
reading: Bartle & Sherbert, §9.4
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=297
exercise_set: math341_section_9_4
exercise_source: Bartle & Sherbert, §9.4, pp. 286–287
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=302
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#series">Series and partial sums</a></li>
    <li><a href="#operations">Continuity, integration and differentiation</a></li>
    <li><a href="#uniform">Tests for uniform convergence</a></li>
    <li><a href="#power">Power series and their radii</a></li>
    <li><a href="#calculus">Calculus of power series</a></li>
    <li><a href="#taylor">Taylor series</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>For each fixed \(x\in(-1,1)\), the geometric series \(\sum_{n=0}^{\infty}x^n\) sums to \(1/(1-x)\). Its terms can still be arbitrarily close to \(1\) if \(x\) is chosen sufficiently close to \(1\) after \(n\) is fixed. This distinction between pointwise and uniform estimates determines where we may apply the results of §8.2.</p>

## Series and partial sums {#series}

<section class="result" id="partial-sums">
  <h3>Definition 9.4.1. Convergence of a series of functions</h3>
  <p>Let \(f_n\colon D\to\mathbb R\), with \(D\subseteq\mathbb R\), and set \(s_N(x)=\sum_{n=1}^N f_n(x)\).</p>
  <ul>
    <li>The series converges <em>pointwise</em> to \(f\) if \(s_N(x)\to f(x)\) at each \(x\in D\).</li>
    <li>It converges <em>absolutely</em> on \(D\) if \(\sum |f_n(x)|\) is finite at every \(x\in D\).</li>
    <li>It converges <em>uniformly</em> to \(f\) if for every \(\varepsilon&gt;0\) there is \(N_0\) such that \(|s_N(x)-f(x)|&lt;\varepsilon\) for every \(N\ge N_0\) and every \(x\in D\).</li>
  </ul>
</section>

## Continuity, integration and differentiation {#operations}

<section class="result" id="continuous">
  <h3>Theorem 9.4.2. Continuity of the sum</h3>
  <p>If each \(f_n\) is continuous on \(D\) and \(\sum f_n\) converges uniformly on \(D\) to \(f\), then \(f\) is continuous on \(D\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.2</span></summary>
    <div class="proof">
      <p>Each finite sum \(s_N\) is continuous. Given \(c\in D\) and \(\varepsilon&gt;0\), choose \(N\) with \(|f-s_N|&lt;\varepsilon/3\) throughout \(D\). For \(x\in D\) sufficiently near \(c\), continuity gives \(|s_N(x)-s_N(c)|&lt;\varepsilon/3\). Adding the two approximation errors and this difference gives \(|f(x)-f(c)|&lt;\varepsilon\).</p>
    </div>
  </details>
</section>

<section class="result" id="integrate">
  <h3>Theorem 9.4.3. Termwise integration</h3>
  <p>Suppose \(f_n\in\mathcal R[a,b]\) for all \(n\) and \(\sum f_n\) converges uniformly to \(f\) on \([a,b]\). Then \(f\in\mathcal R[a,b]\) and</p>
  \[\int_a^b f(x)\,dx=\sum_{n=1}^{\infty}\int_a^b f_n(x)\,dx.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.3</span></summary>
    <div class="proof">
      <p>The partial sums are Riemann integrable. Theorem 8.2.4 applied to \(s_N\to f\) gives integrability of \(f\) and \(\int_a^b s_N\to\int_a^b f\). By linearity \(\int_a^b s_N=\sum_{n=1}^N\int_a^b f_n\), proving the identity.</p>
    </div>
  </details>
</section>

<section class="result" id="differentiate">
  <h3>Theorem 9.4.4. Termwise differentiation</h3>
  <p>Let the functions \(f_n\) be differentiable on \([a,b]\). Assume \(\sum f_n(c)\) converges at some \(c\in[a,b]\) and the derivative series \(\sum f_n'\) converges uniformly on \([a,b]\). Then \(\sum f_n\) converges uniformly on \([a,b]\) to a differentiable function \(f\), and \(f'=\sum f_n'\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.4</span></summary>
    <div class="proof">
      <p>We know \(s_N(c)\) converges. Since \(s_N'=\sum_{n=1}^N f_n'\), the derivatives of the partial sums converge uniformly. Theorem 8.2.3 applies to the sequence \((s_N)\), yielding both uniform convergence and the formula for the derivative.</p>
    </div>
  </details>
</section>

## Tests for uniform convergence {#uniform}

<section class="result" id="cauchy">
  <h3>Theorem 9.4.5. Uniform Cauchy criterion</h3>
  <p>The series \(\sum f_n\) converges uniformly on \(D\) precisely when for every \(\varepsilon&gt;0\) there is an integer \(N\) such that</p>
  \[\left|\sum_{k=n+1}^m f_k(x)\right|&lt;\varepsilon\qquad(m&gt;n\ge N,\ x\in D).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.5</span></summary>
    <div class="proof">
      <p>For uniform convergence, choose \(N\) so the errors in \(s_n\) and \(s_m\) are each below \(\varepsilon/2\). Their difference is the indicated tail.</p>
      <p>Conversely, at each \(x\) the partial sums are Cauchy, so they have a real limit \(f(x)\). Use the tail condition with \(\varepsilon/2\) and let \(m\to\infty\). This gives \(|f(x)-s_n(x)|\le\varepsilon/2\) for every \(x\) and every \(n\ge N\).</p>
    </div>
  </details>
</section>

<p>Taking \(m=n+1\) shows that \(f_n\to0\) uniformly is necessary for uniform convergence of a series. This condition fails for the geometric series on \((-1,1)\).</p>

<section class="result" id="weierstrass">
  <h3>Theorem 9.4.6. Weierstrass M-test</h3>
  <p>If \(|f_n(x)|\le M_n\) for all \(x\in D\) and \(\sum M_n&lt;\infty\), then \(\sum f_n\) converges absolutely and uniformly on \(D\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.6</span></summary>
    <div class="proof">
      <p>Comparison gives absolute convergence at each point. Moreover,</p>
      \[\left|\sum_{k=n+1}^m f_k(x)\right|\le\sum_{k=n+1}^m |f_k(x)|\le\sum_{k=n+1}^m M_k.\]
      <p>The right side becomes arbitrarily small for all \(m&gt;n\) once \(n\) is large, independently of \(x\). Apply Theorem 9.4.5.</p>
    </div>
  </details>
</section>

## Power series and their radii {#power}

<section class="result" id="power-definition">
  <h3>Definition 9.4.7. Power series</h3>
  <p>A <em>power series</em> centered at \(c\) has the form \(\sum_{n=0}^{\infty}a_n(x-c)^n\), with real coefficients \(a_n\) and constant term \(a_0\). Replacing \(x\) by \(x-c\) in a series centered at zero gives this general form.</p>
</section>

<p>The series \(\sum n!x^n\), \(\sum x^n\) and \(\sum x^n/n!\) converge on \(\{0\}\), \((-1,1)\) and \(\mathbb R\), respectively. For \(x\ne0\) the successive absolute ratios are \((n+1)|x|\), \(|x|\) and \(|x|/(n+1)\). At \(x=\pm1\) the geometric terms have magnitude one.</p>

<section class="result" id="radius">
  <h3>Definition 9.4.8. Radius of convergence</h3>
  <p>For \(\sum a_nx^n\), set \(\rho=\limsup_{n\to\infty}|a_n|^{1/n}\), allowing \(+\infty\). Its <em>radius of convergence</em> is</p>
  \[R=\begin{cases}
    +\infty &amp; \rho=0,\\
    1/\rho &amp; 0&lt;\rho&lt;+\infty,\\
    0 &amp; \rho=+\infty.
  \end{cases}\]
  <p>The open interval of convergence is \((-R,R)\). For center \(c\) translate it to \((c-R,c+R)\). The series always converges at its center, including when \(R=0\).</p>
</section>

<section class="result" id="cauchy-hadamard">
  <h3>Theorem 9.4.9. Cauchy–Hadamard theorem</h3>
  <p>The series \(\sum a_nx^n\) converges absolutely for \(|x|&lt;R\) and diverges for \(|x|&gt;R\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.9</span></summary>
    <div class="proof">
      <p>For \(x\ne0\), the upper limit of the roots \(|a_nx^n|^{1/n}\) is \(|x|\rho\). When this is below \(1\), choose \(q\) strictly between it and \(1\). Eventually \(|a_nx^n|\le q^n\), proving absolute convergence. If the upper limit exceeds \(1\), then \(|a_nx^n|&gt;1\) infinitely often, so the terms fail to vanish. These arguments also apply to \(\rho=0\) and \(\rho=+\infty\), respectively. At \(x=0\) the sum is \(a_0\).</p>
    </div>
  </details>
</section>

<p>Each series below has radius \(1\), since \(n^{1/n}\to1\). At the two endpoints use the term test, the alternating series test and the convergence of \(\sum 1/n^2\) as appropriate.</p>

<figure class="number-line">
  <svg viewBox="0 0 520 220" role="img" aria-labelledby="endpoints-title endpoints-desc">
    <title id="endpoints-title">Four possible endpoint behaviors at radius one</title>
    <desc id="endpoints-desc">Each series converges between minus one and one. The geometric series excludes both endpoints. The series with terms x to the n divided by n includes only minus one. Reversing x includes only plus one. Dividing by n squared instead includes both endpoints.</desc>
    <text x="218" y="24">−1</text><text x="346" y="24">0</text><text x="474" y="24">1</text>
    <text x="92" y="60">Σ xⁿ</text><text x="92" y="107">Σ xⁿ / n</text>
    <text x="92" y="154">Σ (−x)ⁿ / n</text><text x="92" y="201">Σ xⁿ / n²</text>
    <path d="M346 36V211" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 5" fill="none"/>
    <g class="interval" stroke="currentColor" stroke-width="2.5">
      <path d="M225 54H467 M225 101H467 M225 148H467 M225 195H467" fill="none"/>
      <g fill="none">
        <circle cx="218" cy="54" r="7"/><circle cx="474" cy="54" r="7"/>
        <circle cx="474" cy="101" r="7"/><circle cx="218" cy="148" r="7"/>
      </g>
      <circle cx="218" cy="101" r="7"/><circle cx="474" cy="148" r="7"/>
      <circle cx="218" cy="195" r="7"/><circle cx="474" cy="195" r="7"/>
    </g>
  </svg>
  <figcaption>For these series starting at \(n=1\), a filled circle means convergence at that endpoint. An open circle means divergence.</figcaption>
</figure>

{% include practice-problem.html
  id="endpoints" title="Moving the center"
  problem="Find every real \(x\) for which \(\sum_{n=1}^{\infty}(x-2)^n/(3^n n)\) converges."
  hint="Use the second row of the diagram with \(u=(x-2)/3\)."
  solution="The condition \(-1\le u<1\) is equivalent to \(-1\le x<5\). At the left endpoint the series alternates, and at the right endpoint it is harmonic."
%}

## Calculus of power series {#calculus}

<section class="result" id="compact">
  <h3>Theorem 9.4.10. Uniform convergence on closed subintervals</h3>
  <p>For a power series of radius \(R\), convergence is uniform on every closed bounded interval \(K\subset(-R,R)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.10</span></summary>
    <div class="proof">
      <p>Take \(r=\max_{x\in K}|x|&lt;R\). By Theorem 9.4.9, \(\sum |a_n|r^n\) converges. Since \(|a_nx^n|\le |a_n|r^n\) on \(K\), the M-test proves the assertion.</p>
    </div>
  </details>
</section>

<section class="result" id="power-integral">
  <h3>Theorem 9.4.11. Continuity and integration of power series</h3>
  <p>The sum \(f(x)=\sum_{n=0}^{\infty}a_nx^n\) is continuous for \(|x|&lt;R\). If \([a,b]\subset(-R,R)\), then</p>
  \[\int_a^b f(x)\,dx=\sum_{n=0}^{\infty}a_n\frac{b^{n+1}-a^{n+1}}{n+1}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.11</span></summary>
    <div class="proof">
      <p>Every interior point lies in a closed neighborhood inside \((-R,R)\). On such a neighborhood the partial sums are continuous polynomials converging uniformly by Theorem 9.4.10. Apply Theorem 9.4.2 for continuity. On \([a,b]\), Theorem 9.4.3 permits integration of the individual monomials.</p>
    </div>
  </details>
</section>

<section class="result" id="power-derivative">
  <h3>Theorem 9.4.12. Differentiation of power series</h3>
  <p>The derivative series has the same radius \(R\) as the original series, and</p>
  \[f'(x)=\sum_{n=1}^{\infty}na_nx^{n-1}\qquad(|x|&lt;R).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.12</span></summary>
    <div class="proof">
      <p>Since \(n^{1/n}\to1\), multiplication by \(n\) preserves the upper limit of the coefficient roots (Exercise 8). Hence \(\sum_{n\ge1}na_nx^n\) has radius \(R\). For \(x\ne0\), division by \(x\) preserves convergence. At zero the derivative series reduces to \(a_1\). Thus its radius is also \(R\).</p>
      <p>Fix \(|x|&lt;r&lt;R\). The derivative series converges uniformly on \([-r,r]\) by Theorem 9.4.10, and the original series converges at zero. Apply Theorem 9.4.4 on that interval.</p>
    </div>
  </details>
</section>

<p>Endpoint convergence can change. For example, \(\sum_{n=1}^{\infty}x^n/n^2\) converges at both endpoints, but \(\sum_{n=1}^{\infty}x^{n-1}/n\) converges at \(-1\) and diverges at \(1\). Inside the interval repeated differentiation gives</p>
<div>\[f^{(k)}(x)=\sum_{n=k}^{\infty}\frac{n!}{(n-k)!}a_n x^{n-k},\qquad f^{(k)}(0)=k!a_k.\]</div>

<section class="result" id="unique">
  <h3>Theorem 9.4.13. Uniqueness of the coefficients</h3>
  <p>If \(\sum a_nx^n\) and \(\sum b_nx^n\) represent the same function on \((-r,r)\) for some \(r&gt;0\), then \(a_n=b_n\) for every \(n\ge0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 9.4.13</span></summary>
    <div class="proof">
      <p>At zero, equality gives \(a_0=b_0\). For each \(k\ge1\), the \(k\)th derivative of the common function at zero equals both \(k!a_k\) and \(k!b_k\). Divide by \(k!\).</p>
    </div>
  </details>
</section>

## Taylor series {#taylor}

<p>For a function with derivatives of every order at \(c\), its <em>Taylor series</em> is</p>
<div>\[\sum_{n=0}^{\infty}\frac{f^{(n)}(c)}{n!}(x-c)^n.\]</div>
<p>Write \(P_N\) for the sum through degree \(N\). This series represents \(f(x)\) precisely when the remainder \(f(x)-P_N(x)\) tends to zero. Exercise 12 gives a smooth function for which the series converges everywhere but agrees with the function only at its center.</p>

<section class="result" id="expansions">
  <h3>Examples 9.4.14. Trigonometric and exponential expansions</h3>
  <p><strong>(a)</strong> For all real \(x\),</p>
  \[\sin x=\sum_{n=0}^{\infty}\frac{(-1)^nx^{2n+1}}{(2n+1)!},\qquad
    \cos x=\sum_{n=0}^{\infty}\frac{(-1)^nx^{2n}}{(2n)!}.\]
  <p><strong>(b)</strong> For all real \(x,c\),</p>
  \[e^x=\sum_{n=0}^{\infty}\frac{x^n}{n!}
       =\sum_{n=0}^{\infty}\frac{e^c}{n!}(x-c)^n.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 9.4.14</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> The even derivatives of sine vanish at zero, and the derivative of order \(2n+1\) there equals \((-1)^n\). Every derivative is bounded by one in magnitude, so Taylor’s theorem bounds the error after degree \(N\) by \(|x|^{N+1}/(N+1)!\). The ratio of successive bounds tends to zero for \(x\ne0\), and the error at zero vanishes. Differentiate the resulting series using Theorem 9.4.12 to obtain the cosine formula.</p>
      <p><strong>(b)</strong> All derivatives of the exponential at zero equal one. The remainder bound \(e^{|x|}|x|^{N+1}/(N+1)!\) tends to zero for the same reason. Substitute \(x-c\) and multiply the result by \(e^c\) for the expansion at \(c\).</p>
    </div>
  </details>
</section>
