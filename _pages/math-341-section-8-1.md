---
layout: lecture-note
permalink: /teaching/math-341/section-8-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "8.1"
title: Pointwise and Uniform Convergence
reading: Bartle & Sherbert, §8.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=257
exercise_set: math341_section_8_1
exercise_source: Bartle & Sherbert, §8.1, pp. 246–247
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=262
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#pointwise">Pointwise convergence</a></li>
    <li><a href="#uniform">Uniform convergence</a></li>
    <li><a href="#norm">The uniform norm</a></li>
    <li><a href="#cauchy">The Cauchy criterion</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>For a fixed \(x\), making \(|x/n|\) smaller than \(0.01\) only requires \(n&gt;100|x|\). On \([0,1]\), the choice \(n&gt;100\) works everywhere. On \(\mathbb R\), the choice \(x=n\) gives an error of \(1\) for every \(n\). The order in which \(x\) and the index bound are chosen determines the type of convergence.</p>

## Pointwise convergence {#pointwise}

<section class="result" id="pointwise-definition">
  <h3>Definition 8.1.1. Pointwise limit</h3>
  <p>Let \(f_n\colon A\to\mathbb R\), where \(A\subseteq\mathbb R\), and let \(E\subseteq A\). We write \(f_n\to f\) <em>pointwise</em> on \(E\) if the numerical sequence \((f_n(x))\) converges to \(f(x)\) for each \(x\in E\).</p>
  <p>The largest possible \(E\) consists of the points where these sequences have finite limits. Uniqueness of numerical limits determines \(f\) on \(E\).</p>
</section>

<section class="result" id="pointwise-examples">
  <h3>Examples 8.1.2. Finding the limit and its domain</h3>
  <p><strong>(a)</strong> \(f_n(x)=x/n\) tends to \(0\) on \(\mathbb R\).</p>
  <p><strong>(b)</strong> \(g_n(x)=x^n\) converges precisely on \((-1,1]\). Its limit \(g\) vanishes on \((-1,1)\) and satisfies \(g(1)=1\).</p>
  <p><strong>(c)</strong> \(h_n(x)=(x^2+nx)/n\) tends to \(x\) on \(\mathbb R\).</p>
  <p><strong>(d)</strong> \(F_n(x)=\sin(nx+n)/n\) tends to \(0\) on \(\mathbb R\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 8.1.2</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> For each fixed \(x\), multiply \(1/n\to0\) by the constant \(x\).</p>
      <p><strong>(b)</strong> The magnitudes \(|x|^n\) tend to zero for \(|x|&lt;1\) and are unbounded for \(|x|&gt;1\). At \(1\) the values are constant, while at \(-1\) they alternate between \(-1\) and \(1\).</p>
      <p><strong>(c)</strong> Write \(h_n(x)=x+x^2/n\) and apply (a) at \(x^2\).</p>
      <p><strong>(d)</strong> The bound \(|F_n(x)|\le 1/n\) holds simultaneously at all \(x\).</p>
    </div>
  </details>
</section>

<section class="result" id="pointwise-test">
  <h3>Lemma 8.1.3. The pointwise error test</h3>
  <p>Pointwise convergence to \(f\) on \(E\) is equivalent to the following condition. For every \(\varepsilon&gt;0\) and every \(x\in E\), there is an integer \(N=N(\varepsilon,x)\) such that</p>
  \[n\ge N\quad\Longrightarrow\quad |f_n(x)-f(x)|&lt;\varepsilon.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 8.1.3</span></summary>
    <div class="proof">
      <p>Fix \(x\) and apply the definition of convergence to the real sequence \(a_n=f_n(x)\) with proposed limit \(f(x)\). The displayed implication for every positive tolerance is exactly that definition. Requiring it at every \(x\) gives Definition 8.1.1.</p>
    </div>
  </details>
</section>

## Uniform convergence {#uniform}

<section class="result" id="uniform-definition">
  <h3>Definition 8.1.4. Uniform limit</h3>
  <p>We write \(f_n\rightrightarrows f\) <em>uniformly</em> on \(E\) if for every \(\varepsilon&gt;0\) there is a single integer \(N=N(\varepsilon)\) such that</p>
  \[n\ge N,\quad x\in E\quad\Longrightarrow\quad |f_n(x)-f(x)|&lt;\varepsilon.\]
  <p>This \(N\) works for each individual \(x\), so uniform convergence implies pointwise convergence.</p>
</section>

<section class="result" id="failure">
  <h3>Lemma 8.1.5. A criterion for failure of uniform convergence</h3>
  <p>Uniform convergence to \(f\) on \(E\) fails exactly when some \(\varepsilon_0&gt;0\), strictly increasing indices \(n_k\), and points \(x_k\in E\) satisfy</p>
  \[|f_{n_k}(x_k)-f(x_k)|\ge\varepsilon_0\qquad(k\ge1).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 8.1.5</span></summary>
    <div class="proof">
      <p>Negating Definition 8.1.4 gives one positive tolerance for which every proposed \(N\) admits \(n\ge N\) and a point with error at least that tolerance. Start at \(N=1\), then take \(N=n_k+1\) at each subsequent step. This constructs the two sequences.</p>
      <p>Conversely, for any proposed \(N\) choose \(k\) with \(n_k\ge N\). The point \(x_k\) contradicts the required bound for \(\varepsilon_0\).</p>
    </div>
  </details>
</section>

<section class="result" id="moving-points">
  <h3>Examples 8.1.6. Points that depend on the index</h3>
  <p>In Examples 8.1.2(a), (b), and (c), convergence fails to be uniform on the respective full domains of convergence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 8.1.6</span></summary>
    <div class="proof">
      <p>Take \(n_k=k\) in each case.</p>
      <p><strong>(a)</strong> At \(x_k=k\), the error is \(|k/k|=1\).</p>
      <p><strong>(b)</strong> Take \(x_k=2^{-1/k}\). Then \(x_k&lt;1\) and \(g(x_k)=0\), but \(g_k(x_k)=1/2\).</p>
      <p><strong>(c)</strong> At \(x_k=-k\), the error \(x_k^2/k=k\) is at least \(1\).</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 262" role="img" aria-labelledby="powers-title powers-desc">
    <title id="powers-title">A fixed error at moving inputs</title>
    <desc id="powers-desc">The graphs of x, x squared, and x to the eighth cross the horizontal line at height one half at progressively larger inputs below one. The limiting function is zero at all three inputs.</desc>
    <g fill="none" stroke="currentColor" stroke-width="1.4">
      <path d="M58 14V222H478 M53 22H63 M53 122H63 M458 222V228"/>
      <path d="M58 122H458 M458 22V222" stroke-dasharray="5 5"/>
      <path d="M58 222L458 22 M58 222Q258 222 458 22" stroke-width="2"/>
    </g>
    <g class="interval">
      <path d="M58 222C71.3 222 84.7 222 98 222C111.3 222 124.7 222 138 222C151.3 222 164.7 222 178 222C191.3 222 204.7 222 218 221.9C231.3 221.8 244.7 221.6 258 221.2C271.3 220.8 284.7 220.1 298 218.6C311.3 217.1 324.7 214.9 338 210.5C351.3 206.1 364.7 199.6 378 188.4C391.3 177.3 404.7 161.4 418 135.9C431.3 110.4 444.7 75.3 458 22" fill="none" stroke="currentColor" stroke-width="2.6"/>
      <circle cx="258" cy="122" r="4"/><circle cx="340.84" cy="122" r="4"/><circle cx="424.8" cy="122" r="4"/>
      <text x="375" y="154">x⁸</text>
    </g>
    <text x="37" y="28">1</text><text x="37" y="129">½</text>
    <text x="52" y="245">0</text><text x="458" y="245">1</text>
    <text x="244" y="111">x</text><text x="289" y="146">x²</text>
  </svg>
  <figcaption>The points \(x_n=2^{-1/n}\) approach \(1\) from the left. The error at each \(x_n\) stays equal to \(1/2\).</figcaption>
</figure>

## The uniform norm {#norm}

<section class="result" id="uniform-norm">
  <h3>Definition 8.1.7. Uniform norm</h3>
  <p>For a bounded real function \(w\) on a nonempty set \(E\), define</p>
  \[\|w\|_E=\sup_{x\in E}|w(x)|.\]
  <p>Thus \(\|w\|_E\le c\) exactly when \(|w(x)|\le c\) throughout \(E\). The supremum need not be attained.</p>
</section>

<section class="result" id="norm-test">
  <h3>Lemma 8.1.8. Uniform convergence in terms of the norm</h3>
  <p>For bounded functions \(f_n\) on \(E\), uniform convergence to \(f\) is equivalent to \(f\) being bounded and \(\|f_n-f\|_E\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 8.1.8</span></summary>
    <div class="proof">
      <p>Under uniform convergence, choose \(N\) with \(|f(x)-f_N(x)|&lt;1\) everywhere. Then \(|f(x)|\le1+\|f_N\|_E\). Applying uniform convergence again with tolerance \(\varepsilon/2\) gives \(\|f_n-f\|_E\le\varepsilon/2&lt;\varepsilon\) eventually.</p>
      <p>Conversely, \(|f_n(x)-f(x)|\le\|f_n-f\|_E\) for every \(x\). A norm smaller than \(\varepsilon\) bounds all the errors at once.</p>
    </div>
  </details>
</section>

<section class="result" id="norm-examples">
  <h3>Examples 8.1.9. Computing the largest error</h3>
  <p>For the first four sequences in Examples 8.1.2, the domain affects the norm estimates.</p>
  <p><strong>(a)</strong> \(x/n\) tends uniformly to \(0\) on \([0,1]\).</p>
  <p><strong>(b)</strong> \(x^n\) fails to converge uniformly to \(g\) on \([0,1]\).</p>
  <p><strong>(c)</strong> \(x+x^2/n\) tends uniformly to \(x\) on \([0,8]\).</p>
  <p><strong>(d)</strong> \(\sin(nx+n)/n\) tends uniformly to \(0\) on \(\mathbb R\).</p>
  <p><strong>(e)</strong> \(G_n(x)=x^n(1-x)\) tends uniformly to \(0\) on \([0,1]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 8.1.9</span></summary>
    <div class="proof">
      <p><strong>(a) and (c)</strong> The errors \(x/n\) and \(x^2/n\) on the stated intervals are largest at the right endpoints, giving \(1/n\) and \(64/n\). Both errors are unbounded on the entire real line for each fixed \(n\).</p>
      <p><strong>(b)</strong> The error is \(x^n\) below \(1\) and zero at \(1\). For fixed \(n\), \(x^n\to1\) as \(x\uparrow1\), so the supremum is \(1\) for every \(n\).</p>
      <p><strong>(d)</strong> The absolute value is bounded by \(1/n\) independently of \(x\).</p>
      <p><strong>(e)</strong> The derivative \(x^{n-1}(n-(n+1)x)\) changes from positive to negative at \(n/(n+1)\). The endpoints give zero. Thus</p>
      \[\|G_n\|_{[0,1]}=\left(\frac{n}{n+1}\right)^n\frac{1}{n+1}\le\frac{1}{n+1}\to0.\]
    </div>
  </details>
</section>

{% include practice-problem.html
  id="power-restriction" title="Restricting the interval"
  problem="For which \(b\in(0,1]\) does \(x^n\) converge uniformly on \([0,b]\)?"
  hint="Compare the error at the right endpoint with the errors just to its left."
  solution="If \(b<1\), the error relative to zero has maximum \(b^n\to0\). When \(b=1\), the limit has value \(1\) at the endpoint and zero elsewhere, so Example 8.1.9(b) gives error supremum \(1\)."
%}

## The Cauchy criterion {#cauchy}

<section class="result" id="uniform-cauchy">
  <h3>Theorem 8.1.10. Cauchy criterion for uniform convergence</h3>
  <p>A sequence of bounded functions on \(E\) converges uniformly to a bounded function exactly when every \(\varepsilon&gt;0\) admits an \(N\) such that</p>
  \[m,n\ge N\quad\Longrightarrow\quad \|f_m-f_n\|_E\le\varepsilon.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.1.10</span></summary>
    <div class="proof">
      <p>If \(f_n\rightrightarrows f\), choose a tail on which \(\|f_n-f\|_E&lt;\varepsilon/2\). The triangle inequality bounds \(\|f_m-f_n\|_E\) by the sum of the two errors.</p>
      <p>Conversely, the criterion makes \((f_n(x))\) Cauchy for every \(x\). Completeness of \(\mathbb R\) gives \(f(x)=\lim_n f_n(x)\). Choose \(N\) for tolerance \(\varepsilon/2\), fix any \(n\ge N\), and let \(m\to\infty\) in \(|f_m(x)-f_n(x)|\le\varepsilon/2\). This gives \(|f(x)-f_n(x)|\le\varepsilon/2\) for all \(x\), proving uniform convergence. Boundedness follows from Lemma 8.1.8.</p>
    </div>
  </details>
</section>
