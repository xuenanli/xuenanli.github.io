---
layout: lecture-note
permalink: /teaching/math-341/section-6-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "6.1"
title: The Derivative
reading: Bartle & Sherbert, §6.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=178
exercise_set: math341_section_6_1
exercise_source: Bartle & Sherbert, §6.1, pp. 170–171
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=186
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#definition">A limit of slopes</a></li>
    <li><a href="#rules">Algebra of derivatives</a></li>
    <li><a href="#composition">Factoring a change and composing functions</a></li>
    <li><a href="#inverse">Derivatives of inverse functions</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>For \(f(x)=x^2\), the line through \((c,c^2)\) and \((c+h,(c+h)^2)\) has slope \(2c+h\). As \(h\) shrinks to zero, the two points approach one another and the slopes approach \(2c\). What makes this calculation work for a general function?</p>

<figure class="number-line">
  <svg viewBox="0 0 520 300" role="img" aria-labelledby="derivative-title derivative-desc">
    <title id="derivative-title">A secant and a tangent for the square function</title>
    <desc id="derivative-desc">At x equal to one the graph of x squared has tangent slope two. The secant through the points at one and two has slope three. The dashed right triangle shows a run of one and a rise of three.</desc>
    <path d="M60 16V252H480M54 204H66M54 60H66M230 248v9M400 248v9" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M60 204H400V60H60M230 204V252M400 204V252" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5"/>
    <path d="M145 252L451 79.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="M173.33 252L451 16.8" fill="none" stroke="currentColor" stroke-width="2.1" stroke-dasharray="7 4"/>
    <g class="interval">
      <path d="M60 252L66.23 251.94L72.47 251.74L78.7 251.42L84.93 250.97L91.17 250.39L97.4 249.68L103.63 248.84L109.87 247.87L116.1 246.77L122.33 245.55L128.57 244.19L134.8 242.71L141.03 241.09L147.27 239.35L153.5 237.48L159.73 235.48L165.97 233.35L172.2 231.09L178.43 228.7L184.67 226.19L190.9 223.54L197.13 220.77L203.37 217.86L209.6 214.83L215.83 211.67L222.07 208.38L228.3 204.96L234.53 201.41L240.77 197.73L247 193.92L253.23 189.98L259.47 185.92L265.7 181.72L271.93 177.4L278.17 172.95L284.4 168.36L290.63 163.65L296.87 158.81L303.1 153.84L309.33 148.75L315.57 143.52L321.8 138.16L328.03 132.68L334.27 127.06L340.5 121.32L346.73 115.45L352.97 109.45L359.2 103.32L365.43 97.06L371.67 90.67L377.9 84.15L384.13 77.5L390.37 70.73L396.6 63.82L402.83 56.79L409.07 49.62L415.3 42.33L421.53 34.91L427.77 27.36L434 19.68" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="230" cy="204" r="5"/>
      <circle cx="400" cy="60" r="5"/>
    </g>
    <text x="35" y="210">1</text>
    <text x="35" y="66">4</text>
    <text x="230" y="280">1</text>
    <text x="400" y="280">2</text>
    <text x="434" y="143">rise 3</text>
    <text x="315" y="231">run 1</text>
    <text x="165" y="90">y = x²</text>
  </svg>
  <figcaption>At \(c=1\) and \(h=1\) the dashed secant has slope \((4-1)/(2-1)=3\). The solid tangent at \(1\) has slope \(2\), the limit of \(2+h\) as \(h\to0\).</figcaption>
</figure>

## A limit of slopes {#definition}

<section class="result" id="derivative">
  <h3>Definition 6.1.1. The derivative at a point</h3>
  <p>Let \(f\) be real valued on a nondegenerate interval \(I\) and \(c\in I\). The function is <em>differentiable</em> at \(c\) if a finite number \(L\) satisfies</p>
  \[f'(c)=\lim_{x\to c}\frac{f(x)-f(c)}{x-c}=L.\]
  <p>Explicitly, for every \(\varepsilon&gt;0\) there is a \(\delta&gt;0\) such that for \(x\in I\),</p>
  \[0&lt;|x-c|&lt;\delta\quad\Longrightarrow\quad \left|\frac{f(x)-f(c)}{x-c}-L\right|&lt;\varepsilon.\]
  <p>The limit uses points of \(I\). At an included endpoint this gives a one-sided derivative. The function \(f'\) is defined at the points where the limit exists.</p>
</section>

<p>Writing \(h=x-c\) gives the equivalent quotient \([f(c+h)-f(c)]/h\). For \(f(x)=|x|\) at \(c=0\) this is \(1\) for \(h&gt;0\) and \(-1\) for \(h&lt;0\). The restriction to \([0,\infty)\) has derivative \(1\) there, while the function on \(\mathbb R\) has no derivative at zero.</p>

<section class="result" id="continuity">
  <h3>Theorem 6.1.2. Differentiability implies continuity</h3>
  <p>If \(f'(c)\) exists, then \(f\) is continuous at \(c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.1.2</span></summary>
    <div class="proof">
      <p>For \(x\ne c\), write</p>
      \[f(x)-f(c)=(x-c)\frac{f(x)-f(c)}{x-c}.\]
      <p>The first factor tends to zero and the second has a finite limit. Their product tends to zero, as required.</p>
    </div>
  </details>
</section>

## Algebra of derivatives {#rules}

<section class="result" id="algebra">
  <h3>Theorem 6.1.3. Sums, products and quotients</h3>
  <p>Suppose \(f\) and \(g\) are differentiable at \(c\). In the formulas below, the functions and their derivatives on the right are evaluated at \(c\).</p>
  <p><strong>(a)</strong> \((af)'(c)=af'\) for each real constant \(a\).</p>
  <p><strong>(b)</strong> \((f+g)'(c)=f'+g'\).</p>
  <p><strong>(c)</strong> \((fg)'(c)=f'g+fg'\).</p>
  <p><strong>(d)</strong> If \(g(c)\ne0\), then \((f/g)'(c)=(f'g-fg')/g^2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.1.3</span></summary>
    <div class="proof">
      <p>Write \(Q_f(x)=[f(x)-f(c)]/(x-c)\). The identities \(Q_{af}=aQ_f\) and \(Q_{f+g}=Q_f+Q_g\) give (a) and (b) on taking limits.</p>
      <p>Insert and subtract \(f(c)g(x)\) in the numerator for the product to obtain</p>
      \[Q_{fg}(x)=g(x)Q_f(x)+f(c)Q_g(x).\]
      <p>Theorem 6.1.2 gives \(g(x)\to g(c)\), proving (c). When \(g(c)\ne0\), continuity also ensures \(g(x)\ne0\) near \(c\). Bringing the fractions to a common denominator gives</p>
      \[Q_{f/g}(x)=\frac{g(c)Q_f(x)-f(c)Q_g(x)}{g(x)g(c)}.\]
      <p>The denominator tends to \(g(c)^2\ne0\), so the quotient limit yields (d).</p>
    </div>
  </details>
</section>

<section class="result" id="finite">
  <h3>Corollary 6.1.4. Finite sums and products</h3>
  <p>If \(f_1,\ldots,f_n\) are differentiable at \(c\), then so are their sum and product, with</p>
  \[\left(\sum_{j=1}^n f_j\right)'(c)=\sum_{j=1}^n f_j'(c),\]
  \[\left(\prod_{j=1}^n f_j\right)'(c)=\sum_{j=1}^n f_j'(c)\prod_{i\ne j} f_i(c).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 6.1.4</span></summary>
    <div class="proof">
      <p>For one function the formulas are identities, taking the empty product as \(1\). Assume both formulas for \(n\) functions. Adding \(f_{n+1}\) adds \(f_{n+1}'(c)\) to the derivative. Multiplying by \(f_{n+1}\) multiplies every existing product term by \(f_{n+1}(c)\) and adds \(\bigl(\prod_{i=1}^n f_i(c)\bigr)f_{n+1}'(c)\) by Theorem 6.1.3. This is precisely the formula for \(n+1\).</p>
    </div>
  </details>
</section>

<p>Setting each factor equal to \(f\) gives \((f^n)'=nf^{n-1}f'\). Taking \(f(x)=x\) proves the power rule for positive integers. Applying the quotient rule to \(1/x^n\) gives the rule for negative integers when \(x\ne0\). We use \(Df\) and \(df/dx\) as other names for \(f'\).</p>

## Factoring a change and composing functions {#composition}

<section class="result" id="caratheodory">
  <h3>Theorem 6.1.5. Carathéodory’s Theorem</h3>
  <p>The derivative at \(c\) exists exactly when some function \(\phi\) on \(I\), continuous at \(c\), satisfies</p>
  \[f(x)-f(c)=\phi(x)(x-c)\qquad(x\in I).\]
  <p>In that case \(\phi(c)=f'(c)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.1.5</span></summary>
    <div class="proof">
      <p>If \(f'(c)\) exists, set \(\phi(x)=Q_f(x)\) for \(x\ne c\) and \(\phi(c)=f'(c)\). The limit defining the derivative gives continuity at \(c\), and the identity at \(c\) reads \(0=0\). Conversely the identity forces \([f(x)-f(c)]/(x-c)=\phi(x)\) for \(x\ne c\). Continuity gives the desired limit.</p>
    </div>
  </details>
</section>

<p>For example, \(x^3-c^3=(x-c)(x^2+cx+c^2)\). Substituting \(x=c\) in the second factor gives \(3c^2\). The factorization also lets us handle situations where a tempting cancellation would divide by zero.</p>

<section class="result" id="chain-rule">
  <h3>Theorem 6.1.6. Chain Rule</h3>
  <p>Suppose \(f\) maps an interval \(J\) into an interval \(I\), and \(g\) is defined on \(I\). If \(f\) is differentiable at \(c\in J\) and \(g\) at \(d=f(c)\), then</p>
  \[(g\circ f)'(c)=g'(f(c))f'(c).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.1.6</span></summary>
    <div class="proof">
      <p>Choose the continuous factors at \(c\) and \(d\) from Theorem 6.1.5, so \(f(x)-d=\phi(x)(x-c)\) and \(g(y)-g(d)=\psi(y)(y-d)\). Substitute \(y=f(x)\) to get</p>
      \[g(f(x))-g(d)=\psi(f(x))\phi(x)(x-c).\]
      <p>By Theorem 6.1.2, \(f\) is continuous at \(c\). Thus the coefficient of \(x-c\) is continuous there and its value is \(\psi(d)\phi(c)=g'(d)f'(c)\). Apply Theorem 6.1.5 once more.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="constant-inner" title="A missing quotient"
  problem="Take \(f(x)=4\) for all \(x\) and \(g(y)=y^2\). Why is it unsafe to divide by \(f(x)-f(c)\) when proving the chain rule?"
  hint="Compare this denominator with \(x-c\)."
  solution="Even for \(x\ne c\), the proposed denominator is zero. The factor \(\psi(y)=y+4\) remains defined at \(y=4\). The composition is constant and its derivative is \(8\cdot0=0\)."
%}

<section class="result" id="compositions">
  <h3>Examples 6.1.7. Powers, absolute values and oscillations</h3>
  <p>Let \(f\) be differentiable. For the trigonometric examples take \(D\sin x=\cos x\) and \(D\cos x=-\sin x\) as known.</p>
  <p><strong>(a)</strong> For positive integers \(n\), \(D(f^n)=nf^{n-1}f'\).</p>
  <p><strong>(b)</strong> Wherever \(f\ne0\), \(D(1/f)=-f'/f^2\).</p>
  <p><strong>(c)</strong> Wherever \(f\ne0\), \(D|f|=\operatorname{sgn}(f)f'\). Thus \(|x^2-1|\) has slope \(-2x\) for \(|x|&lt;1\) and \(2x\) for \(|x|&gt;1\), with corners at \(\pm1\).</p>
  <p><strong>(d)</strong> On the respective domains,</p>
  \[D\tan x=\sec^2 x,\qquad D\sec x=\sec x\tan x,\]
  \[D\cot x=-\csc^2 x,\qquad D\csc x=-\csc x\cot x.\]
  <p><strong>(e)</strong> Define \(u(x)=x^2\sin(1/x)\) for \(x\ne0\) and \(u(0)=0\). Then \(u'\) exists everywhere and is discontinuous at zero.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.1.7</span></summary>
    <div class="proof">
      <p>For (a) and (b), compose \(f\) with \(y^n\) and \(1/y\) respectively and use their power rules. For (c), the outer function \(|y|\) equals \(y\) on the positive half-line and \(-y\) on the negative half-line. The chain rule gives the formula. At each of \(\pm1\) the two one-sided slopes disagree.</p>
      <p>For (d), the quotient rule for \(\sin x/\cos x\) gives \((\cos^2 x+\sin^2 x)/\cos^2 x\). Interchanging numerator and denominator gives \(-1/\sin^2 x\). Part (b) gives \(\sin x/\cos^2 x\) for the secant and \(-\cos x/\sin^2 x\) for the cosecant.</p>
      <p>For (e), the product and chain rules give</p>
      \[u'(x)=2x\sin(1/x)-\cos(1/x)\qquad(x\ne0).\]
      <p>At zero the original quotient is \(x\sin(1/x)\), bounded in magnitude by \(|x|\). Hence \(u'(0)=0\). At \(x_n=1/(n\pi)\) the derivatives equal \((-1)^{n+1}\), so they do not converge to \(u'(0)\).</p>
    </div>
  </details>
</section>

## Derivatives of inverse functions {#inverse}

<section class="result" id="inverse-point">
  <h3>Theorem 6.1.8. Inverting a nonzero slope</h3>
  <p>Suppose \(f\) is continuous and strictly monotone on \(I\) with inverse \(g\) on \(J=f(I)\). If \(f'(c)\) exists and is nonzero, then \(g\) is differentiable at \(d=f(c)\) and</p>
  \[g'(d)=\frac{1}{f'(c)}=\frac{1}{f'(g(d))}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.1.8</span></summary>
    <div class="proof">
      <p>The Continuous Inverse Theorem gives \(g(y)\to c\) as \(y\to d\). For \(y\ne d\) set \(x=g(y)\). Then \(x\ne c\) and</p>
      \[\frac{g(y)-g(d)}{y-d}=\frac{1}{[f(x)-f(c)]/(x-c)}.\]
      <p>As \(y\to d\), the denominator tends to \(f'(c)\ne0\). Taking reciprocals proves existence and the formula together.</p>
    </div>
  </details>
</section>

<p>If \(f'(c)=0\), the inverse \(g\) cannot be differentiable at \(f(c)\). Otherwise, applying the chain rule to \(g(f(x))=x\) at \(c\) would give \(1=g'(f(c))f'(c)=0\). For example, the inverse of \(f(x)=x^3\) is not differentiable at zero.</p>

<section class="result" id="inverse-interval">
  <h3>Theorem 6.1.9. Differentiability on the whole image</h3>
  <p>If \(f\) is strictly monotone and differentiable on \(I\) with \(f'\) nowhere zero, its inverse \(g\) is differentiable on \(f(I)\) and \(g'=1/(f'\circ g)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.1.9</span></summary>
    <div class="proof">
      <p>Differentiability gives continuity on \(I\). For each \(y\in f(I)\), apply Theorem 6.1.8 at \(c=g(y)\).</p>
    </div>
  </details>
</section>

<section class="result" id="inverse-examples">
  <h3>Examples 6.1.10. Recovering derivatives without solving for the inverse</h3>
  <p><strong>(a)</strong> If \(f(x)=x^5+4x+3\) on \(\mathbb R\), then \((f^{-1})'(8)=1/9\).</p>
  <p><strong>(b)</strong> For even \(n\ge2\), the nonnegative \(n\)th root has derivative \(\frac1n y^{1/n-1}\) for \(y&gt;0\).</p>
  <p><strong>(c)</strong> For odd \(n\ge3\), the same formula holds for every real \(y\ne0\), using real odd roots. In (b) and (c) the root has no derivative at zero.</p>
  <p><strong>(d)</strong> For positive rational \(r\), \(D x^r=rx^{r-1}\) on \(x&gt;0\). If \(r&gt;1\), the right derivative at zero is zero.</p>
  <p><strong>(e)</strong> The inverse of sine on \([-\pi/2,\pi/2]\) satisfies \(D\arcsin y=1/\sqrt{1-y^2}\) for \(|y|&lt;1\). Neither endpoint admits a finite derivative.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.1.10</span></summary>
    <div class="proof">
      <p>In (a) the polynomial is strictly increasing, continuous and unbounded in both directions. It takes \(1\) to \(8\) and has slope \(5+4=9\) at \(1\).</p>
      <p>For (b) and (c), invert \(x^n\) on \([0,\infty)\) or \(\mathbb R\) respectively. At \(x=y^{1/n}\ne0\) the reciprocal slope is \(1/(nx^{n-1})\). At zero the power has derivative zero, ruling out a differentiable inverse.</p>
      <p>For (d) write \(r=m/n\) and differentiate \((x^{1/n})^m\). The product of the two derivatives is \((m/n)x^{(m-1)/n+1/n-1}\). At zero the quotient \(x^{r-1}\) tends to zero from the right for \(r&gt;1\).</p>
      <p>For (e), put \(x=\arcsin y\). On the interior, \(\cos x&gt;0\), so the reciprocal slope is \(1/\cos x=1/\sqrt{1-y^2}\). At the endpoints \(\cos x=0\).</p>
    </div>
  </details>
</section>
