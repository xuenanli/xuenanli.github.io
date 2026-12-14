---
layout: lecture-note
permalink: /teaching/math-341/section-8-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "8.3"
title: The Exponential and Logarithmic Functions
reading: Bartle & Sherbert, §8.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=269
exercise_set: math341_section_8_3
exercise_source: Bartle & Sherbert, §8.3, pp. 259–260
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=275
---

<p style="text-align: center;"><strong>This section will not be covered in class.</strong></p>

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#construction">Construction and uniqueness</a></li>
    <li><a href="#laws">The exponential law and range</a></li>
    <li><a href="#logarithm">The natural logarithm</a></li>
    <li><a href="#powers">Real powers</a></li>
    <li><a href="#other-bases">Logarithms in other bases</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>The initial value problem \(E'=E,\ E(0)=1\) is equivalent to the integral equation</p>
<div>\[E(x)=1+\int_0^x E(t)\,dt.\]</div>
<p>Starting with the constant function \(1\), each substitution on the right gives a new polynomial. Uniform convergence on bounded intervals lets us pass from these polynomials to a solution.</p>

## Construction and uniqueness {#construction}

<section class="result" id="existence">
  <h3>Theorem 8.3.1. Existence of the exponential function</h3>
  <p>There is a differentiable \(E\colon\mathbb R\to\mathbb R\) with \(E'(x)=E(x)\) for all \(x\) and \(E(0)=1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.1</span></summary>
    <div class="proof">
      <p>Let \(E_0(x)=1\) and \(E_{n+1}(x)=1+\int_0^x E_n(t)\,dt\). Integrating the monomials inductively gives</p>
      \[E_n(x)=\sum_{k=0}^n\frac{x^k}{k!},\qquad E_{n+1}'=E_n.\]
      <p>Fix \(A&gt;0\). For \(m&gt;n&gt;2A\) and \(|x|\le A\), bound each term of the tail by \(A^k/k!\). The ratio of successive bounds is \(A/(k+1)&lt;1/2\). Thus</p>
      \[|E_m(x)-E_n(x)|\le\frac{A^{n+1}}{(n+1)!}\sum_{j=0}^{m-n-1}2^{-j}&lt;\frac{2A^{n+1}}{(n+1)!}.\]
      <p>The right side tends to zero by the same ratio estimate. The uniform Cauchy criterion gives uniform convergence on \([-A,A]\) to a continuous limit \(E\). Since \(E_n(0)=1\), we have \(E(0)=1\).</p>
      <p>The derivatives \(E_{n+1}'=E_n\) also converge uniformly there. Theorem 8.2.3 gives \(E'=E\). Every real \(x\) lies inside such an interval, and the pointwise limits agree on overlaps.</p>
    </div>
  </details>
</section>

<section class="result" id="derivatives">
  <h3>Corollary 8.3.2. Higher derivatives</h3>
  <p>For each \(k\in\mathbb N\), the derivative \(E^{(k)}\) exists on \(\mathbb R\) and equals \(E\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 8.3.2</span></summary>
    <div class="proof">
      <p>The case \(k=1\) is Theorem 8.3.1. Differentiating \(E^{(k)}=E\) gives \(E^{(k+1)}=E'=E\).</p>
    </div>
  </details>
</section>

<section class="result" id="linear-bound">
  <h3>Corollary 8.3.3. A lower bound for positive arguments</h3>
  <p>For \(x&gt;0\), \(E(x)&gt;1+x\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 8.3.3</span></summary>
    <div class="proof">
      <p>Every new term is positive. Consequently \(E(x)\ge E_2(x)=1+x+x^2/2&gt;1+x\).</p>
    </div>
  </details>
</section>

<section class="result" id="uniqueness">
  <h3>Theorem 8.3.4. Uniqueness</h3>
  <p>Only one differentiable function on \(\mathbb R\) satisfies \(E'=E\) and \(E(0)=1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.4</span></summary>
    <div class="proof">
      <p>Let \(D\) be the difference of two solutions. Then \(D(0)=0\) and every derivative of \(D\) equals \(D\). For fixed \(x\ne0\), let \(M\) bound \(|D|\) on the closed interval joining \(0\) to \(x\). Taylor’s theorem at zero gives, for each \(n\ge1\),</p>
      \[|D(x)|=\left|\frac{D(c_n)x^n}{n!}\right|\le M\frac{|x|^n}{n!}\]
      <p>for some \(c_n\) in that interval. The bound tends to zero. Hence \(D(x)=0\) everywhere.</p>
    </div>
  </details>
</section>

<section class="result" id="exponential">
  <h3>Definition 8.3.5. The exponential and Euler’s number</h3>
  <p>The unique solution of Theorem 8.3.1 is the <em>exponential function</em>, denoted by \(E(x)=\exp x=e^x\). The constant \(e=E(1)\) is Euler’s number. In particular,</p>
  \[e=\lim_{n\to\infty}\left(1+1+\frac1{2!}+\cdots+\frac1{n!}\right).\]
</section>

## The exponential law and range {#laws}

<section class="result" id="addition">
  <h3>Theorem 8.3.6. The exponential law</h3>
  <p>For \(x,y\in\mathbb R\) and \(r\in\mathbb Q\),</p>
  \[E(x)\ne0,\qquad E(x+y)=E(x)E(y),\qquad E(r)=e^r.\]
  <p>On the right in the last identity, rational powers are understood in the sense of §5.6.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.6</span></summary>
    <div class="proof">
      <p>The product \(E(x)E(-x)\) has derivative \(E(x)E(-x)-E(x)E(-x)=0\) and value \(1\) at zero. Therefore \(E(x)\ne0\) and \(E(-x)=1/E(x)\).</p>
      <p>For fixed \(y\), put \(G(x)=E(x+y)/E(y)\). It satisfies \(G'=G\) and \(G(0)=1\), so uniqueness gives \(G=E\). This proves the product formula.</p>
      <p>Repeated addition and the reciprocal identity give \(E(mx)=E(x)^m\) for \(m\in\mathbb Z\). For \(n\in\mathbb N\), the positive number \(E(1/n)\) has \(n\)th power \(e\), hence is \(e^{1/n}\). It follows that \(E(m/n)=e^{m/n}\).</p>
    </div>
  </details>
</section>

<section class="result" id="range">
  <h3>Theorem 8.3.7. Monotonicity and range</h3>
  <p>The function \(E\) is strictly increasing and maps \(\mathbb R\) onto \((0,\infty)\). Moreover,</p>
  \[\lim_{x\to-\infty} E(x)=0,\qquad \lim_{x\to\infty} E(x)=\infty.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.7</span></summary>
    <div class="proof">
      <p>By Theorem 8.3.6, \(E(x)=E(x/2)^2&gt;0\). Thus \(E'=E&gt;0\), giving strict increase by the mean value theorem. Corollary 8.3.3 forces growth to infinity. The reciprocal formula gives the limit at negative infinity. Continuity and the intermediate value theorem supply every positive value.</p>
    </div>
  </details>
</section>

## The natural logarithm {#logarithm}

<section class="result" id="logarithm-definition">
  <h3>Definition 8.3.8. The natural logarithm</h3>
  <p>The inverse \(L\colon(0,\infty)\to\mathbb R\) of \(E\) is the <em>natural logarithm</em>, written \(\ln\). Thus \(\ln(e^x)=x\) for every real \(x\), and \(e^{\ln y}=y\) for every \(y&gt;0\).</p>
</section>

<figure class="number-line">
  <svg viewBox="0 0 480 354" role="img" aria-labelledby="exp-title exp-desc">
    <title id="exp-title">Exponential and logarithm as inverse functions</title>
    <desc id="exp-desc">Reflection across the dashed line y equals x takes the exponential curve through (1, e) to the logarithm curve through (e, 1). The two curves meet the axes at (0, 1) and (1, 0), respectively.</desc>
    <g stroke="currentColor" fill="none" stroke-width="1.25">
      <path d="M40 204H442l-9 -4m9 4l-9 4M206 341V13l-4 9m4 -9l4 9"/>
      <path d="M76 334L380 30" stroke-dasharray="6 5"/>
    </g>
    <text x="457" y="210">x</text><text x="190" y="22">y</text>
    <text x="172" y="224">0</text><text x="101" y="271">y = x</text>
    <g class="interval">
      <path d="M76 199.73C84.67 199.02 93.33 198.14 102 196.96C110.67 195.79 119.33 194.33 128 192.4C136.67 190.46 145.33 188.06 154 184.87C162.67 181.68 171.33 177.72 180 172.46C188.67 167.2 197.33 160.67 206 152C214.67 143.33 223.33 132.56 232 118.27C240.67 103.98 249.33 86.21 258 62.65C261.1 54.23 264.19 45.06 267.29 35" fill="none" stroke="currentColor" stroke-width="2.7"/>
      <circle cx="258" cy="62.65" r="4"/><circle cx="206" cy="152" r="3.6"/>
      <text x="236" y="48">(1, e)</text><text x="121" y="127">y = exp x</text>
      <path d="M164 128L202 151" stroke="currentColor" fill="none"/>
    </g>
    <path d="M210.27 334C210.98 325.33 211.86 316.67 213.04 308C214.21 299.33 215.67 290.67 217.6 282C219.54 273.33 221.94 264.67 225.13 256C228.32 247.33 232.28 238.67 237.54 230C242.8 221.33 249.33 212.67 258 204C266.67 195.33 277.44 186.67 291.73 178C306.02 169.33 323.79 160.67 347.35 152C355.77 148.9 364.94 145.81 375 142.71" fill="none" stroke="currentColor" stroke-width="2.7"/>
    <circle cx="347.35" cy="152" r="4"/><circle cx="258" cy="204" r="3.6"/>
    <text x="351" y="131">(e, 1)</text><text x="330" y="251">y = ln x</text>
    <path d="M296 240L261 206" stroke="currentColor" fill="none"/>
  </svg>
  <figcaption>Interchanging the coordinates of a point on the exponential graph gives a point on the logarithm graph.</figcaption>
</figure>

<section class="result" id="log-laws">
  <h3>Theorem 8.3.9. Properties of the logarithm</h3>
  <p>The logarithm increases strictly from \((0,\infty)\) onto \(\mathbb R\). For \(x,y&gt;0\) and \(r\in\mathbb Q\),</p>
  \[L'(x)=\frac1x,\qquad L(xy)=L(x)+L(y),\qquad L(x^r)=rL(x).\]
  \[L(1)=0,\quad L(e)=1,\quad \lim_{x\to0^+}L(x)=-\infty,\quad \lim_{x\to\infty}L(x)=\infty.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.9</span></summary>
    <div class="proof">
      <p>Inverting the increasing bijection \(E\) gives the monotonicity, range and values at \(1,e\). The inverse function theorem gives</p>
      \[L'(x)=\frac{1}{E'(L(x))}=\frac1{E(L(x))}=\frac1x.\]
      <p>Writing \(x=E(u)\), \(y=E(v)\) gives \(xy=E(u+v)\). Apply \(L\) to obtain the product law. It yields the integer power law by induction and \(L(1/x)=-L(x)\). For \(r=m/n\), apply \(L\) to \((x^r)^n=x^m\) and divide by \(n\).</p>
      <p>For \(M&gt;0\), \(x&gt;E(M)\) implies \(L(x)&gt;M\), and \(0&lt;x&lt;E(-M)\) implies \(L(x)&lt;-M\). These are the two limits.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="log-derivative-check" title="A limit at one"
  problem="Use the derivative of the logarithm to evaluate \(\lim_{h\to0}\ln(1+3h)/h\)."
  hint="Introduce \(u=3h\) and use \(\ln 1=0\)."
  solution="The quotient is \(3(\ln(1+u)-\ln 1)/u\). Its limit is three times the derivative of the logarithm at \(1\), hence \(3\)."
%}

## Real powers {#powers}

<section class="result" id="real-power">
  <h3>Definition 8.3.10. Real powers of a positive number</h3>
  <p>For \(x&gt;0\) and \(\alpha\in\mathbb R\), define</p>
  \[x^\alpha=E(\alpha L(x)).\]
  <p>For rational \(\alpha\), Theorem 8.3.9 shows that this agrees with the earlier definition via roots.</p>
</section>

<section class="result" id="bases">
  <h3>Theorem 8.3.11. Products and quotients of bases</h3>
  <p>For real \(\alpha\) and positive \(x,y\),</p>
  \[1^\alpha=1,\quad x^\alpha&gt;0,\quad (xy)^\alpha=x^\alpha y^\alpha,\quad (x/y)^\alpha=x^\alpha/y^\alpha.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.11</span></summary>
    <div class="proof">
      <p>Use \(L(1)=0\) and the positivity of \(E\). Substituting \(L(xy)=L(x)+L(y)\) into the definition and using the addition law for \(E\) gives the product formula. Apply it to \((x/y)y=x\) and divide by \(y^\alpha\).</p>
    </div>
  </details>
</section>

<section class="result" id="exponents">
  <h3>Theorem 8.3.12. Laws of exponents</h3>
  <p>For real \(\alpha,\beta\) and \(x&gt;0\),</p>
  \[x^{\alpha+\beta}=x^\alpha x^\beta,\quad (x^\alpha)^\beta=x^{\alpha\beta}=(x^\beta)^\alpha,\quad x^{-\alpha}=1/x^\alpha.\]
  <p>If \(x&gt;1\) and \(\alpha&lt;\beta\), then \(x^\alpha&lt;x^\beta\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.12</span></summary>
    <div class="proof">
      <p>Apply the addition and reciprocal laws to \(E(\alpha L(x))\). The identity \(L(x^\alpha)=\alpha L(x)\) gives the iterated power formula. If \(x&gt;1\), then \(L(x)&gt;0\), so multiplication by \(L(x)\) and application of \(E\) both preserve strict order.</p>
    </div>
  </details>
</section>

<section class="result" id="power-rule">
  <h3>Theorem 8.3.13. The power rule</h3>
  <p>For each real \(\alpha\), the function \(x\mapsto x^\alpha\) is continuous and differentiable on \((0,\infty)\) and</p>
  \[\frac{d}{dx}x^\alpha=\alpha x^{\alpha-1}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 8.3.13</span></summary>
    <div class="proof">
      <p>The chain rule gives \(E'(\alpha L(x))\alpha L'(x)=x^\alpha\alpha/x=\alpha x^{\alpha-1}\). Differentiability implies continuity.</p>
    </div>
  </details>
</section>

## Logarithms in other bases {#other-bases}

<section class="result" id="base-a">
  <h3>Definition 8.3.14. Logarithm to base a</h3>
  <p>For \(a&gt;0\), \(a\ne1\) and \(x&gt;0\), define</p>
  \[\log_a x=\frac{\ln x}{\ln a}.\]
  <p>The denominator is nonzero by strict increase of \(\ln\). The base \(e\) gives the natural logarithm and base \(10\) gives the common logarithm.</p>
</section>
