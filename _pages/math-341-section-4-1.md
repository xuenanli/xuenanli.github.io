---
layout: lecture-note
permalink: /teaching/math-341/section-4-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "4.1"
title: Limits of Functions
reading: Bartle & Sherbert, §4.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=119
exercise_set: math341_section_4_1
exercise_source: Bartle & Sherbert, §4.1, p. 110
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=126
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#cluster-points">Cluster points</a></li>
    <li><a href="#definition">The definition of a limit</a></li>
    <li><a href="#estimates">Choosing the input radius</a></li>
    <li><a href="#sequential">The sequential criterion</a></li>
    <li><a href="#divergence">Disproving a limit</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

## Cluster points {#cluster-points}

<p>A limit describes the values of a function at inputs arbitrarily close to a point \(c\). We begin with the domain. Are there any such inputs other than \(c\) itself?</p>

<section class="result lecture-covered" id="cluster">
  <h3>Definition 4.1.1. Cluster point</h3>
  <p>Let \(A\subseteq\mathbb R\). A number \(c\) is a cluster point of \(A\) if every \(\delta&gt;0\) admits an \(x\in A\) with \(0&lt;|x-c|&lt;\delta\). The point \(c\) may lie outside \(A\). A point of \(A\) that fails this condition is called isolated.</p>
</section>

<section class="result" id="sequential-cluster">
  <h3>Theorem 4.1.2. Approaching a cluster point</h3>
  <p>A real number \(c\) is a cluster point of \(A\) exactly when there is a sequence \(a_n\in A\setminus\{c\}\) with \(a_n\to c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.1.2</span></summary>
    <div class="proof">
      For a cluster point, choose \(a_n\in A\) so that \(0&lt;|a_n-c|&lt;1/n\). The squeeze theorem gives \(a_n\to c\). Conversely, suppose such a sequence exists and fix \(\delta&gt;0\). Every sufficiently late term satisfies \(0&lt;|a_n-c|&lt;\delta\). Any one of those terms suffices.
    </div>
  </details>
</section>

<section class="result" id="sets">
  <h3>Examples 4.1.3. Which points can be approached?</h3>
  <p><strong>(a)</strong> The cluster points of \((0,1)\) form \([0,1]\). Interior points can be approached from either side. At the endpoints use \(1/(n+1)\) and \(1-1/(n+1)\). A point outside \([0,1]\) has positive distance from the interval.</p>
  <p><strong>(b)</strong> A finite set has no cluster point. After deleting \(c\), the remaining distances to \(c\) have a positive minimum if any remain.</p>
  <p><strong>(c)</strong> The natural numbers have no real cluster point. Each bounded neighborhood contains only finitely many natural numbers, so the preceding argument applies locally.</p>
  <p><strong>(d)</strong> For \(A=\{1/n\mid n\ge1\}\) the only cluster point is \(0\). Near any nonzero \(c\), a neighborhood of radius \(|c|/2\) misses all sufficiently small terms, leaving only finitely many candidates.</p>
  <p><strong>(e)</strong> Every point of \([0,1]\) is a cluster point of \(\mathbb Q\cap[0,1]\) by density of the rationals. Points outside the closed interval cannot be cluster points.</p>
</section>

## The definition of a limit {#definition}

<section class="result lecture-covered" id="limit">
  <h3>Definition 4.1.4. A finite limit at a point</h3>
  <p>Let \(f\colon A\to\mathbb R\) and let \(c\) be a cluster point of \(A\). We write \(\lim_{x\to c} f(x)=L\) if for every \(\varepsilon&gt;0\) there exists \(\delta&gt;0\) such that for all \(x\in A\),</p>
  \[0&lt;|x-c|&lt;\delta\quad\Longrightarrow\quad |f(x)-L|&lt;\varepsilon.\]
  <p>The tolerance \(\varepsilon\) is given first. A single choice of \(\delta\) must then work for every eligible input.</p>
</section>

<figure class="number-line">
  <svg viewBox="0 0 500 306" role="img" aria-labelledby="hole-title hole-desc">
    <title id="hole-title">A limit and the value at the center</title>
    <desc id="hole-desc">The line y equals x plus one has a hole at (2,3). A separate filled dot is at (2,1). For inputs strictly between 1.5 and 2.5 other than 2, all outputs are within one half of 3.</desc>
    <g class="interval"><path d="M52 78H450V128H52Z" opacity=".12"/><path d="M196 78H292V253H196Z" opacity=".1"/></g>
    <g stroke="currentColor" stroke-width="1.35" fill="none">
      <path d="M52 260V12m-4 8 4-8 4 8M45 253H466m-8-4 8 4-8 4"/>
      <path d="M52 78H292V253M52 128H196V253M52 103H244V253" stroke-dasharray="4 4" opacity=".65"/>
      <path d="M48 203h8M48 103h8M244 249v8"/>
    </g>
    <g class="interval">
      <path d="M52 203L237.6 106.33M250.4 99.67L407.2 18" stroke="currentColor" stroke-width="3" fill="none"/>
      <circle cx="244" cy="103" r="7" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="244" cy="203" r="5"/>
    </g>
    <text x="24" y="84">3.5</text><text x="24" y="109">3</text><text x="24" y="134">2.5</text><text x="24" y="209">1</text>
    <text x="196" y="279">1.5</text><text x="244" y="279">2</text><text x="292" y="279">2.5</text>
    <text x="480" y="260" font-style="italic">x</text><text x="29" y="27" font-style="italic">y</text>
    <text x="348" y="209">f(2) = 1</text>
  </svg>
  <figcaption>Take \(f(x)=x+1\) for \(x\ne2\) and \(f(2)=1\). With \(\varepsilon=1/2\), choose \(\delta=1/2\). More generally \(|f(x)-3|=|x-2|\) away from \(2\), so the limit is \(3\).</figcaption>
</figure>

<section class="result" id="unique">
  <h3>Theorem 4.1.5. Uniqueness</h3>
  <p>A function has at most one limit at a cluster point of its domain.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.1.5</span></summary>
    <div class="proof">
      Suppose \(L\ne M\) are both limits. Take \(\varepsilon=|L-M|/2\) and choose a radius for each limit. The cluster point condition supplies a domain point \(x\ne c\) inside the smaller radius. Then \(|L-M|\le |L-f(x)|+|f(x)-M|&lt;2\varepsilon=|L-M|\), a contradiction.
    </div>
  </details>
</section>

<section class="result" id="neighborhoods">
  <h3>Theorem 4.1.6. A neighborhood formulation</h3>
  <p>Write \(V_r(t)=(t-r,t+r)\). The assertion \(\lim_{x\to c}f(x)=L\) is equivalent to the following inclusion for every \(\varepsilon&gt;0\) and some \(\delta&gt;0\) depending on it.</p>
  \[ f\big((A\cap V_\delta(c))\setminus\{c\}\big)\subseteq V_\varepsilon(L).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.1.6</span></summary>
    <div class="proof">
      The input set consists precisely of the \(x\in A\) satisfying \(0&lt;|x-c|&lt;\delta\). Membership of \(f(x)\) in the right side means \(|f(x)-L|&lt;\varepsilon\). This translates the inclusion into Definition 4.1.4 in both directions.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="isolated" title="Why require a cluster point?"
  problem="Consider \(A=\{0\}\cup[1,2]\). What would happen if only the implication in Definition 4.1.4 were used at \(c=0\)?"
  hint="Try \(\delta=1/2\), regardless of the tolerance."
  solution="There is no eligible input. The implication would hold for every proposed \(L\), and uniqueness would fail. The cluster point hypothesis prevents this."
%}

## Choosing the input radius {#estimates}

<p>When the error contains a factor \(|x-c|\), bound the other factors uniformly near \(c\). The final radius must enforce both the preliminary bound and the requested accuracy.</p>

<section class="result" id="direct-examples">
  <h3>Examples 4.1.7. Five direct estimates</h3>
  <p><strong>(a)</strong> For a constant \(b\), we have \(\lim_{x\to c}b=b\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.7(a)</span></summary>
    <div class="proof">
      The error is zero for every input. Any positive radius works.
    </div>
  </details>
  <p><strong>(b)</strong> For the identity function, \(\lim_{x\to c}x=c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.7(b)</span></summary>
    <div class="proof">
      Given \(\varepsilon&gt;0\), take \(\delta=\varepsilon\). The input and output errors coincide.
    </div>
  </details>
  <p><strong>(c)</strong> For any real \(c\), \(\lim_{x\to c}x^2=c^2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.7(c)</span></summary>
    <div class="proof">
      If \(|x-c|&lt;1\), then \(|x+c|\le|x-c|+2|c|&lt;1+2|c|\). Choose \(\delta=\min\{1,\varepsilon/(1+2|c|)\}\). For \(0&lt;|x-c|&lt;\delta\),
      \[|x^2-c^2|=|x-c||x+c|&lt;\delta(1+2|c|)\le\varepsilon.\]
    </div>
  </details>
  <p><strong>(d)</strong> If \(c&gt;0\), then \(\lim_{x\to c}1/x=1/c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.7(d)</span></summary>
    <div class="proof">
      Keeping \(|x-c|&lt;c/2\) ensures \(x&gt;c/2\). Thus \(|1/x-1/c|=|x-c|/(xc)\le 2|x-c|/c^2\). Take \(\delta=\min\{c/2,c^2\varepsilon/2\}\). The same estimate with absolute values works for every \(c\ne0\).
    </div>
  </details>
  <p><strong>(e)</strong> As \(x\to2\), the quotient \((x^3-4)/(x^2+1)\) tends to \(4/5\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.7(e)</span></summary>
    <div class="proof">
      Subtract the proposed limit and factor the numerator.
      \[\left|\frac{x^3-4}{x^2+1}-\frac45\right|=\frac{|x-2|\,|5x^2+6x+12|}{5(x^2+1)}.\]
      <p>For \(|x-2|&lt;1\) we have \(1&lt;x&lt;3\). The second factor in the numerator is at most \(75\), and the denominator is at least \(5\). The choice \(\delta=\min\{1,\varepsilon/15\}\) suffices.</p>
    </div>
  </details>
</section>

## The sequential criterion {#sequential}

<p>Call a sequence admissible at \(c\) if \(x_n\in A\setminus\{c\}\) for all \(n\) and \(x_n\to c\). This condition on the inputs will be used throughout the next two results.</p>

<section class="result lecture-covered" id="sequential-criterion">
  <h3>Theorem 4.1.8. Sequential criterion for limits</h3>
  <p>For \(f\colon A\to\mathbb R\) and a cluster point \(c\) of \(A\), the limit at \(c\) equals \(L\) exactly when \(f(x_n)\to L\) for every admissible sequence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 4.1.8</span></summary>
    <div class="proof">
      Suppose the limit is \(L\). Given \(\varepsilon&gt;0\), take the radius from the definition. Every admissible sequence eventually enters the punctured neighborhood of that radius. Its image therefore lies within \(\varepsilon\) of \(L\) eventually.
      <p>Conversely, if the limit condition fails for \(L\), there is a fixed \(\varepsilon_0&gt;0\) such that every radius admits a violating input. At radius \(1/n\), choose \(x_n\in A\) with</p>
      \[0&lt;|x_n-c|&lt;1/n,\qquad |f(x_n)-L|\ge\varepsilon_0.\]
      <p>Then \(x_n\to c\) but \(f(x_n)\) fails to converge to \(L\). This contradicts the sequential condition.</p>
    </div>
  </details>
</section>

## Disproving a limit {#divergence}

<section class="result lecture-covered" id="criteria">
  <h3>Divergence criteria 4.1.9. One sequence can suffice</h3>
  <p><strong>(a)</strong> The proposed limit \(L\) fails precisely when some admissible sequence has \(f(x_n)\) failing to tend to \(L\).</p>
  <p><strong>(b)</strong> There is no finite limit precisely when some admissible sequence has a divergent image sequence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Divergence criteria 4.1.9</span></summary>
    <div class="proof">
      Part (a) negates the sequential criterion. A divergent image rules out every finite limit. To prove the converse in (b), assume every admissible sequence has a convergent image. Choose one such sequence \((u_n)\) by Theorem 4.1.2 and write \(f(u_n)\to L\). Interleave it with any other admissible sequence \((v_n)\). The combined sequence still tends to \(c\), so its image converges. Its odd terms force its limit to be \(L\). Its even terms give \(f(v_n)\to L\). Theorem 4.1.8 now gives a finite limit at \(c\).
    </div>
  </details>
</section>

<section class="result" id="nonexamples">
  <h3>Examples 4.1.10. Three failures at zero</h3>
  <p><strong>(a)</strong> On \(x&gt;0\), the function \(1/x\) has no finite limit at \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.10(a)</span></summary>
    <div class="proof">
      Choose \(x_n=1/n\). The image sequence is \(n\), which is unbounded.
    </div>
  </details>
  <p><strong>(b)</strong> The sign function, given by \(\operatorname{sgn}(x)=x/|x|\) for \(x\ne0\) and \(\operatorname{sgn}(0)=0\), has no limit at \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.10(b)</span></summary>
    <div class="proof">
      For \(x_n=(-1)^n/n\) the outputs alternate between \(-1\) and \(1\).
    </div>
  </details>
  <p><strong>(c)</strong> The bounded function \(\sin(1/x)\) has no limit at \(0\), even with positive inputs.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 4.1.10(c)</span></summary>
    <div class="proof">
      For \(u_n=1/(2\pi n)\) the outputs are zero. For \(v_n=1/(2\pi n+\pi/2)\) the outputs are one. Both input sequences tend to zero. Interleaving them gives a single sequence with divergent image.
    </div>
  </details>
</section>
