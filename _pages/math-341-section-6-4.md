---
layout: lecture-note
permalink: /teaching/math-341/section-6-4/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "6.4"
title: Taylor’s Theorem
reading: Bartle & Sherbert, §6.4
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=204
exercise_set: math341_section_6_4
exercise_source: Bartle & Sherbert, §6.4, pp. 196–197
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=212
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#polynomial">The Taylor polynomial and the remainder</a></li>
    <li><a href="#estimates">Estimating numbers and proving inequalities</a></li>
    <li><a href="#extrema">The first nonzero derivative</a></li>
    <li><a href="#convexity">Convexity and second derivatives</a></li>
    <li><a href="#newton">Newton’s Method</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>A tangent line matches a function’s value and first derivative at a point. A quadratic can also match the second derivative. To use either polynomial for a numerical answer, we need to know how much the function can depart from it between the center and the point of evaluation.</p>

## The Taylor polynomial and the remainder {#polynomial}

<p>Put \(f^{(0)}=f\) and \(f^{(k+1)}=(f^{(k)})'\) whenever this derivative exists. At a center \(x_0\) where the derivatives through order \(n\) exist, the <em>Taylor polynomial of order \(n\)</em> is</p>
\[P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k.\]
<p>Why the factorial? Taking \(j\) derivatives and evaluating at \(x_0\) kills all terms except the one with \(k=j\), whose power contributes \(j!\). Thus \(P_n^{(j)}(x_0)=f^{(j)}(x_0)\) for \(0\le j\le n\). The same calculation determines every coefficient uniquely among polynomials of degree at most \(n\).</p>

<section class="result" id="taylor">
  <h3>Theorem 6.4.1. Taylor’s Theorem</h3>
  <p>Assume \(n\ge1\), the functions \(f,f',\ldots,f^{(n)}\) are continuous on \([a,b]\), and \(f^{(n+1)}\) exists on \((a,b)\). Given distinct \(x_0,x\in[a,b]\), there is a \(c\) strictly between them such that</p>
  \[f(x)=P_n(x)+R_n(x),\qquad R_n(x)=\frac{f^{(n+1)}(c)}{(n+1)!}(x-x_0)^{n+1}.\]
  <p>This is the <em>Lagrange remainder</em>. At \(x=x_0\) the error is exactly zero.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.4.1</span></summary>
    <div class="proof">
      <p>Fix \(x\) and \(x_0\). Choose \(A=[f(x)-P_n(x)]/(x-x_0)^{n+1}\) so that the auxiliary function</p>
      \[H(t)=f(t)-P_n(t)-A(t-x_0)^{n+1}\]
      <p>vanishes at \(x\). Matching derivatives gives \(H^{(j)}(x_0)=0\) for \(0\le j\le n\).</p>
      <p>Rolle’s Theorem between \(x_0\) and \(x\) produces a zero of \(H'\) strictly between them. Apply it to \(H'\) between that zero and \(x_0\) to get a zero of \(H''\). Repeating, using continuity through order \(n\) and differentiability of each preceding derivative on the interior, gives an interior \(c\) where \(H^{(n+1)}(c)=0\).</p>
      <p>Since \(P_n\) has degree at most \(n\), we obtain \(0=f^{(n+1)}(c)-(n+1)!A\). Substitute this value of \(A\) into its defining equation.</p>
    </div>
  </details>
</section>

<p>If \(|f^{(n+1)}|\le M\) between the center and \(x\), the unknown point disappears from the estimate</p>
\[|R_n(x)|\le\frac{M}{(n+1)!}|x-x_0|^{n+1}.\]
<p>For a fixed interval, increasing \(n\) changes the derivative being bounded. A proof that \(R_n(x)\to0\) must account for that dependence. Exercise 10 shows what can happen even when derivatives of every order exist.</p>

## Estimating numbers and proving inequalities {#estimates}

<section class="result" id="numerical">
  <h3>Examples 6.4.2. A fixed degree and a fixed accuracy</h3>
  <p><strong>(a)</strong> For \(x&gt;-1\), the order two polynomial for \(\sqrt[3]{1+x}\) at zero is \(1+x/3-x^2/9\). It gives \(\sqrt[3]{1.3}\approx1.09\) with error less than \(1/600\).</p>
  <p><strong>(b)</strong> The sum \(\sum_{k=0}^8 1/k!\) approximates \(e\) with error below \(10^{-5}\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.4.2</span></summary>
    <div class="proof">
      <p>In (a), \(f(0)=1\), \(f'(0)=1/3\), \(f''(0)=-2/9\) and \(f'''(t)=10(1+t)^{-8/3}/27\). Thus</p>
      \[R_2(x)=\frac{5x^3}{81(1+c)^{8/3}}\]
      <p>for \(c\) between \(0\) and \(x\). At \(x=0.3\), the polynomial gives \(1+0.1-0.01=1.09\) and \(0&lt;R_2(0.3)&lt;5(0.3)^3/81=1/600\).</p>
      <p>In (b) expand \(e^x\) at zero and take \(x=1\). Every derivative is \(e^x\), bounded above by \(3\) on \([0,1]\). The error is positive and below \(3/(n+1)!\). Since \(9!=362880&gt;300000\), taking \(n=8\) suffices.</p>
    </div>
  </details>
</section>

<section class="result" id="bounds">
  <h3>Examples 6.4.3. Using the sign of the remainder</h3>
  <p><strong>(a)</strong> \(1-x^2/2\le\cos x\) for every real \(x\).</p>
  <p><strong>(b)</strong> Put \(S_n(x)=\sum_{j=1}^n(-1)^{j-1}x^j/j\). For \(x&gt;0\) and \(k\ge1\),</p>
  \[S_{2k}(x)&lt;\ln(1+x)&lt;S_{2k+1}(x).\]
  <p><strong>(c)</strong> \(e^\pi&gt;\pi^e\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.4.3</span></summary>
    <div class="proof">
      <p>For (a), the first-order Taylor polynomial of cosine at zero is \(1\). The remainder is \(-(\cos c)x^2/2\ge-x^2/2\). At zero equality is immediate.</p>
      <p>For (b), differentiating \(\ln(1+t)\) repeatedly gives \((-1)^{j-1}(j-1)!/(1+t)^j\) at order \(j\ge1\). Hence</p>
      \[\ln(1+x)-S_n(x)=\frac{(-1)^n x^{n+1}}{(n+1)(1+c)^{n+1}},\qquad 0&lt;c&lt;x.\]
      <p>This quantity is positive for even \(n\) and negative for odd \(n\).</p>
      <p>For (c), the first-order expansion gives \(e^u=1+u+e^c u^2/2&gt;1+u\) when \(u\ne0\). Taking \(u=\pi/e-1&gt;0\) yields \(e^{\pi/e-1}&gt;\pi/e\). Multiply by \(e\) and raise both sides to the positive power \(e\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="polynomial-order" title="A zero coefficient saves an order"
  problem="For \(\sin x\) at zero, why can the cubic approximation \(x-x^3/6\) have error bounded by \(|x|^5/120\)?"
  hint="Look at the fourth derivative at the center."
  solution="The fourth derivative is \(\sin x\), zero at the center. Thus the order four polynomial still equals \(x-x^3/6\). The fifth derivative is cosine, bounded in magnitude by \(1\), giving the claimed bound."
%}

## The first nonzero derivative {#extrema}

<section class="result" id="higher-test">
  <h3>Theorem 6.4.4. A higher derivative test for extrema</h3>
  <p>Let \(x_0\) be an interior point and let \(f\) have continuous derivatives through order \(n\ge2\) near \(x_0\). Suppose \(f'(x_0)=\cdots=f^{(n-1)}(x_0)=0\) and \(f^{(n)}(x_0)\ne0\).</p>
  <p>For even \(n\), a positive \(n\)th derivative gives a strict relative minimum, and a negative one gives a strict relative maximum. For odd \(n\), neither kind of extremum occurs.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.4.4</span></summary>
    <div class="proof">
      <p>Continuity preserves the sign of \(f^{(n)}\) on a small interval about \(x_0\). Use Taylor’s Theorem of order \(n-1\) for \(x\) in this interval, \(x\ne x_0\), to obtain</p>
      \[f(x)-f(x_0)=\frac{f^{(n)}(c)}{n!}(x-x_0)^n.\]
      <p>For even \(n\) the power is positive on both sides, giving the two strict comparisons. For odd \(n\) the power changes sign across the center, so \(f\) takes both larger and smaller values arbitrarily close to \(x_0\).</p>
    </div>
  </details>
</section>

## Convexity and second derivatives {#convexity}

<section class="result" id="convex">
  <h3>Definition 6.4.5. Convexity</h3>
  <p>A real function \(f\) on an interval \(I\) is <em>convex</em> if for every \(u,v\in I\) and \(0\le t\le1\),</p>
  \[f((1-t)u+tv)\le(1-t)f(u)+tf(v).\]
  <p>The left side is the height of the graph. The right side is the height of the chord at the same horizontal coordinate.</p>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 242" role="img" aria-labelledby="convex-title convex-desc">
    <title id="convex-title">A convex parabola and one chord</title>
    <desc id="convex-desc">At an intermediate point z the graph is lower than the chord. A vertical segment marks the gap between the two heights.</desc>
    <g fill="none" stroke="currentColor">
      <path d="M24 206H499m-8-4 8 4-8 4" stroke-width="1.3"/>
      <path d="M60 104V206M300 176.5V206M444 40V206" stroke-width="1.2" opacity=".55" stroke-dasharray="4 4"/>
      <path d="M60 104Q252 312 444 40" stroke-width="3"/>
    </g>
    <g class="interval">
      <path d="M60 104L444 40M300 64V176.5" stroke="currentColor" stroke-width="2.3" fill="none"/>
      <circle cx="60" cy="104" r="5"/><circle cx="444" cy="40" r="5"/>
      <circle cx="300" cy="64" r="5"/><circle cx="300" cy="176.5" r="5"/>
      <text x="264" y="48">chord</text>
    </g>
    <text x="342" y="192">graph</text>
    <g font-style="italic"><text x="60" y="230">u</text><text x="300" y="230">z</text><text x="444" y="230">v</text></g>
  </svg>
  <figcaption>At \(z=(1-t)u+tv\), the vertical gap equals \((1-t)f(u)+tf(v)-f(z)\). Convexity says this gap is nonnegative for every chord.</figcaption>
</figure>

<p>The function \(|x|\) is convex by the triangle inequality and has a corner at zero. For functions with two derivatives we have an exact test.</p>

<section class="result" id="convex-test">
  <h3>Theorem 6.4.6. Second derivative criterion for convexity</h3>
  <p>On an open interval \(I\), a twice differentiable function \(f\) is convex if and only if \(f''(x)\ge0\) for all \(x\in I\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.4.6</span></summary>
    <div class="proof">
      <p>If \(f\) is convex, apply the definition at the midpoint of \(a-h\) and \(a+h\) to get \(f(a+h)-2f(a)+f(a-h)\ge0\). Divide by \(h^2\) for \(h\ne0\) and pass to the limit. The symmetric quotient tends to \(f''(a)\) by Exercise 16, so \(f''(a)\ge0\).</p>
      <p>Conversely assume \(f''\ge0\) and set \(z=(1-t)u+tv\). Taylor’s Theorem of order one about \(z\) gives, for \(w=u,v\),</p>
      \[f(w)\ge f(z)+f'(z)(w-z)\]
      <p>because the remainder is \(f''(c)(w-z)^2/2\ge0\) when \(w\ne z\). Equality is immediate when \(w=z\). Multiply the two inequalities by \(1-t\) and \(t\) respectively and add. The linear terms cancel because \((1-t)(u-z)+t(v-z)=0\). What remains is the convexity inequality.</p>
    </div>
  </details>
</section>

## Newton’s Method {#newton}

<p>At an estimate \(x_n\) of a zero, replace the function by its tangent line. Solving \(f(x_n)+f'(x_n)(x-x_n)=0\) gives the next estimate. The second derivative governs the error made in this replacement.</p>

<section class="result" id="newton-method">
  <h3>Theorem 6.4.7. Local convergence of Newton’s Method</h3>
  <p>Suppose \(f\) is twice differentiable on \([a,b]\), \(f(a)f(b)&lt;0\), \(|f'|\ge m&gt;0\) and \(|f''|\le M\) there. Set \(K=M/(2m)\). There is a unique zero \(r\) and a closed interval about \(r\) in which every starting point \(x_1\) gives iterates</p>
  \[x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}\]
  <p>that remain in that interval, converge to \(r\) and satisfy</p>
  \[|x_{n+1}-r|\le K|x_n-r|^2.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.4.7</span></summary>
    <div class="proof">
      <p>Continuity and the endpoint signs give an interior zero. A second zero would contradict the lower bound on \(|f'|\) by Rolle’s Theorem. Write \(N(x)=x-f(x)/f'(x)\). For \(x\ne r\), expand at \(x\) and evaluate at \(r\) to get</p>
      \[0=f(x)+f'(x)(r-x)+\frac{f''(c)}2(r-x)^2.\]
      <p>Rearranging yields \(N(x)-r=f''(c)(x-r)^2/[2f'(x)]\). Thus \(|N(x)-r|\le K|x-r|^2\), also true at \(x=r\).</p>
      <p>Choose \(\delta&gt;0\) with \([r-\delta,r+\delta]\subseteq[a,b]\) and \(q=K\delta&lt;1\). For \(|x-r|\le\delta\), the estimate gives \(|N(x)-r|\le q|x-r|\le\delta\). Induction keeps all iterates in the interval and gives \(|x_n-r|\le q^{n-1}|x_1-r|\) for \(n\ge2\), proving convergence.</p>
    </div>
  </details>
</section>

<section class="result" id="root-two">
  <h3>Example 6.4.8. The square root iteration revisited</h3>
  <p>For \(f(x)=x^2-2\) and \(x_1=1\), Newton’s Method gives</p>
  \[x_{n+1}=\frac12\left(x_n+\frac2{x_n}\right),\qquad x_5=\frac{665857}{470832}.\]
  <p>This fifth iterate determines \(\sqrt2\) to eleven decimal places.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 6.4.8</span></summary>
    <div class="proof">
      <p>Substitute \(f'(x)=2x\) into the iteration and simplify. The successive values after \(1\) are \(3/2\), \(17/12\), \(577/408\) and \(665857/470832\). For the last fraction \(p/q\), direct squaring gives \(p^2-2q^2=1\). Hence</p>
      \[\frac{2q}{p}&lt;\sqrt2&lt;\frac pq,\qquad \frac pq-\frac{2q}{p}=\frac1{pq}.\]
      <p>Both endpoints round to \(1.41421356237\), certifying the digits.</p>
    </div>
  </details>
</section>

<p>Newton’s method may fail to converge if the initial estimate is poorly chosen or the root lies too close to an endpoint of the interval. One approach is to use bisection to obtain a closer estimate of the root before applying Newton’s method.</p>
