---
layout: lecture-note
permalink: /teaching/math-341/section-6-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "6.3"
title: L’Hospital’s Rules
reading: Bartle & Sherbert, §6.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=196
exercise_set: math341_section_6_3
exercise_source: Bartle & Sherbert, §6.3, pp. 187–188
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=203
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#endpoint">Comparing changes at an endpoint</a></li>
    <li><a href="#cauchy">One point for two changes</a></li>
    <li><a href="#zero">When both functions tend to zero</a></li>
    <li><a href="#infinite">When the denominator grows without bound</a></li>
    <li><a href="#rewriting">Differences, products and powers</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>As \(x\to0\), each of \(3x/x\), \(x^2/x\) and \(x\sin(1/x)/x\) has a numerator and denominator tending to zero. Their quotients tend to \(3\), tend to \(0\) and oscillate, respectively. The symbol \(0/0\) records the information we have so far. What additional information would determine the limit?</p>

## Comparing changes at an endpoint {#endpoint}

<section class="result" id="endpoint-derivatives">
  <h3>Theorem 6.3.1. A quotient of endpoint derivatives</h3>
  <p>Suppose \(f,g\) are defined on \([a,b]\) with \(f(a)=g(a)=0\) and \(g(x)\ne0\) for \(a&lt;x&lt;b\). If both right derivatives exist at \(a\) and \(g'(a)\ne0\), then</p>
  \[\lim_{x\downarrow a}\frac{f(x)}{g(x)}=\frac{f'(a)}{g'(a)}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.3.1</span></summary>
    <div class="proof">
      <p>For \(a&lt;x&lt;b\) both changes start at zero. Thus</p>
      \[\frac{f(x)}{g(x)}=\frac{[f(x)-f(a)]/(x-a)}{[g(x)-g(a)]/(x-a)}.\]
      <p>The two difference quotients tend to the stated derivatives. The denominator tends to a nonzero value, so the quotient law applies.</p>
    </div>
  </details>
</section>

<p>For example, \((x^2+x)/\sin(2x)\to1/2\) as \(x\to0\), using the appropriate one-sided statement on each side. The quotient \((x+17)/(2x+3)\) tends to \(17/3\) by substitution. The derivative ratio \(1/2\) would give a wrong answer because the changes do not start at zero.</p>

## One point for two changes {#cauchy}

<p>Applying the ordinary Mean Value Theorem to \(f\) and \(g\) separately can give two different intermediate points. To compare \(f'(c)\) and \(g'(c)\) we need a single point \(c\). Rolle’s Theorem provides one.</p>

<section class="result" id="cmvt">
  <h3>Theorem 6.3.2. Cauchy Mean Value Theorem</h3>
  <p>If \(f,g\) are continuous on \([a,b]\) with \(a&lt;b\), differentiable on \((a,b)\), and \(g'\) never vanishes there, then \(g(b)\ne g(a)\) and for some \(c\in(a,b)\),</p>
  \[\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(c)}{g'(c)}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.3.2</span></summary>
    <div class="proof">
      <p>Equal endpoint values for \(g\) would give a zero of \(g'\) by Rolle’s Theorem. Let \(m\) denote the left side of the displayed formula. The function</p>
      \[w(x)=f(x)-f(a)-m[g(x)-g(a)]\]
      <p>is continuous on the closed interval, differentiable inside, and zero at both endpoints. Rolle’s Theorem gives \(0=w'(c)=f'(c)-mg'(c)\). Divide by \(g'(c)\ne0\).</p>
    </div>
  </details>
</section>

<p>Choosing \(g(x)=x\) recovers the Mean Value Theorem. For the plane curve \((g(t),f(t))\) the formula says that some tangent has the same slope as the chord joining the endpoints.</p>

<figure class="number-line">
  <svg viewBox="0 0 520 304" role="img" aria-labelledby="cauchy-parametric-title cauchy-parametric-desc">
    <title id="cauchy-parametric-title">A chord and a parallel tangent on a parametric curve</title>
    <desc id="cauchy-parametric-desc">The curve has horizontal coordinate t squared and vertical coordinate t cubed for t from one to two. The chord through the endpoints has the same slope as the tangent at t equal to fourteen ninths.</desc>
    <path d="M55 20V250H455M147 246v9M423 246v9M50 224h10M50 42h10" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M147 224L423 42" fill="none" stroke="currentColor" stroke-width="1.9" stroke-dasharray="6 4"/>
    <path d="M167.61728395061732 224.6706626110813l220 -145.07246376811594" fill="none" stroke="currentColor" stroke-width="1.9"/>
    <g class="interval">
      <path d="M147 224L150.09 222.68L153.24 221.31L156.43 219.9L159.68 218.45L162.97 216.94L166.32 215.39L169.72 213.8L173.17 212.15L176.67 210.46L180.22 208.71L183.83 206.92L187.48 205.07L191.19 203.17L194.94 201.22L198.75 199.22L202.61 197.16L206.52 195.05L210.48 192.88L214.49 190.65L218.56 188.37L222.67 186.03L226.84 183.63L231.05 181.17L235.32 178.66L239.64 176.08L244.01 173.44L248.43 170.74L252.9 167.97L257.43 165.14L262 162.25L266.63 159.29L271.3 156.27L276.03 153.18L280.81 150.02L285.64 146.8L290.52 143.5L295.45 140.14L300.44 136.71L305.47 133.2L310.56 129.63L315.69 125.98L320.88 122.26L326.12 118.47L331.41 114.6L336.75 110.66L342.14 106.64L347.59 102.54L353.08 98.37L358.63 94.12L364.22 89.79L369.87 85.38L375.57 80.89L381.32 76.32L387.12 71.67L392.97 66.93L398.88 62.11L404.83 57.21L410.84 52.23L416.89 47.16L423 42" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="147" cy="224" r="4.7"/>
      <circle cx="277.62" cy="152.13" r="4.7"/>
      <circle cx="423" cy="42" r="4.7"/>
    </g>
    <text x="28" y="48">8</text>
    <text x="28" y="230">1</text>
    <text x="147" y="276">1</text>
    <text x="423" y="276">4</text>
    <text x="87" y="30">f(t)</text>
    <text x="484" y="256">g(t)</text>
    <text x="383" y="177">t = 14/9</text>
    <path d="M285.6172839506173 155.13443072702333L330 170" fill="none" stroke="currentColor" stroke-width="1.1"/>
  </svg>
  <figcaption>For \(g(t)=t^2\) and \(f(t)=t^3\) on \([1,2]\), the chord has slope \(7/3\). The tangent has slope \(f'(t)/g'(t)=3t/2\). The two slopes agree at \(t=14/9\).</figcaption>
</figure>

## When both functions tend to zero {#zero}

<p>In the next two rules let \(-\infty\le a&lt;b\le+\infty\). We approach \(a\) through \((a,b)\), writing \(x\to a^+\) also for \(x\to-\infty\) when \(a=-\infty\). Reflection \(x\mapsto-x\) gives the versions at the other endpoint, including \(+\infty\). For a two-sided limit check both sides.</p>

<section class="result" id="rule-one">
  <h3>Theorem 6.3.3. L’Hospital’s Rule I</h3>
  <p>Let \(f,g\) be differentiable on \((a,b)\) with \(g'(x)\ne0\) throughout. Suppose \(f(x)\to0\) and \(g(x)\to0\) as \(x\to a^+\). If</p>
  \[\lim_{x\to a^+}\frac{f'(x)}{g'(x)}=L,\qquad \text{then}\qquad \lim_{x\to a^+}\frac{f(x)}{g(x)}=L.\]
  <p>This holds for (a) \(L\in\mathbb R\) and (b) \(L=+\infty\) or \(L=-\infty\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.3.3</span></summary>
    <div class="proof">
      <p>Rolle’s Theorem makes \(g\) injective on \((a,b)\), so it has at most one zero. Restrict to an interval near \(a\) that excludes any such zero. For \(a&lt;t&lt;x\) there, Theorem 6.3.2 gives some \(u\) with \(t&lt;u&lt;x\) and</p>
      \[\frac{f(x)-f(t)}{g(x)-g(t)}=\frac{f'(u)}{g'(u)}.\]
      <p>For finite \(L\), choose \(s\) near \(a\) so that the derivative ratio differs from \(L\) by less than \(\varepsilon/2\) on \((a,s)\). Fix \(a&lt;x&lt;s\). Every \(a&lt;t&lt;x\) then gives the same error bound for the left side. Let \(t\to a^+\) with \(x\) fixed. The left side tends to \(f(x)/g(x)\), giving error at most \(\varepsilon/2&lt;\varepsilon\).</p>
      <p>For \(L=+\infty\), require the derivative ratio to exceed \(M+1\) on \((a,s)\). The same limit gives \(f(x)/g(x)\ge M+1&gt;M\). Replacing \(f\) by \(-f\) handles \(-\infty\).</p>
    </div>
  </details>
</section>

<section class="result" id="zero-examples">
  <h3>Examples 6.3.4. Vanishing numerators and denominators</h3>
  <p><strong>(a)</strong> \(\displaystyle\lim_{x\downarrow0}\frac{\sin x}{\sqrt x}=0\).</p>
  <p><strong>(b)</strong> \(\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12\).</p>
  <p><strong>(c)</strong> \(\displaystyle\lim_{x\to0}\frac{e^x-1}{x}=1\) and \(\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}=\frac12\).</p>
  <p><strong>(d)</strong> \(\displaystyle\lim_{x\to1}\frac{\ln x}{x-1}=1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.3.4</span></summary>
    <div class="proof">
      <p>In (a), the derivative ratio is \(2\sqrt x\cos x\to0\). The square root needs a derivative only at positive points here.</p>
      <p>For (b), the ratio of derivatives is \(\sin x/(2x)\), again of form \(0/0\). Its derivative ratio is \(\cos x/2\to1/2\). Applying the rule first to the intermediate quotient and then to the original one proves the result.</p>
      <p>In (c) the first derivative ratio is \(e^x\to1\). For the second limit we get \((e^x-1)/(2x)\), which tends to \(1/2\) by the first limit. In (d) we obtain \(1/x\to1\). Each denominator derivative used here stays nonzero on the relevant punctured interval.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="quotient-rule" title="Two ways of differentiating"
  problem="At zero, compare the ratio of derivatives for \(f(x)=x^2\) and \(g(x)=x\) with the derivative of \(f/g\) on \(x\ne0\). Which one predicts the limit of \(f/g\)?"
  hint="Simplify the quotient before differentiating it."
  solution="The ratio \(f'/g'=2x\) tends to zero. The quotient equals \(x\) on its domain, so it also tends to zero, while its derivative is \(1\). L’Hospital’s Rule uses the ratio of derivatives."
%}

## When the denominator grows without bound {#infinite}

<section class="result" id="rule-two">
  <h3>Theorem 6.3.5. L’Hospital’s Rule II</h3>
  <p>Suppose \(f,g\) are differentiable on \((a,b)\), \(g'\) never vanishes there and \(g(x)\to+\infty\) or \(g(x)\to-\infty\) as \(x\to a^+\). Then</p>
  \[\lim_{x\to a^+}\frac{f'(x)}{g'(x)}=L\quad\Longrightarrow\quad \lim_{x\to a^+}\frac{f(x)}{g(x)}=L\]
  <p>for (a) a finite \(L\) and (b) either infinite \(L\). No separate limit assumption on \(f\) is needed.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.3.5</span></summary>
    <div class="proof">
      <p>Fix \(s\in(a,b)\) and take \(a&lt;x&lt;s\) close enough to \(a\) that \(g(x)\ne0\). Write</p>
      \[Q_s(x)=\frac{f(x)-f(s)}{g(x)-g(s)},\qquad B_s(x)=1-\frac{g(s)}{g(x)}.\]
      <p>By Theorem 6.3.2, \(Q_s(x)=f'(u)/g'(u)\) at some \(x&lt;u&lt;s\). Rearranging gives</p>
      \[\frac{f(x)}{g(x)}=Q_s(x)B_s(x)+\frac{f(s)}{g(x)}.\]
      <p>For finite \(L\), choose \(s\) so \(|f'/g'-L|&lt;\varepsilon/4\) on \((a,s)\). With \(s\) fixed, \(B_s(x)\to1\) and \([f(s)-Lg(s)]/g(x)\to0\). Thus for all \(x\) sufficiently near \(a\),</p>
      \[\left|\frac{f(x)}{g(x)}-L\right|\le |Q_s(x)-L|\,|B_s(x)|+\left|\frac{f(s)-Lg(s)}{g(x)}\right|\]
      <p>which is less than \((\varepsilon/4)2+\varepsilon/2=\varepsilon\).</p>
      <p>For \(L=+\infty\) and \(M&gt;0\), choose \(s\) so that \(f'/g'&gt;2(M+1)\) on \((a,s)\). Eventually \(B_s(x)&gt;1/2\) and \(|f(s)/g(x)|&lt;1\), so \(f(x)/g(x)&gt;M\). Apply this argument to \(-f\) for \(L=-\infty\).</p>
    </div>
  </details>
</section>

<section class="result" id="infinite-examples">
  <h3>Examples 6.3.6. Growth rates and a failed hypothesis</h3>
  <p><strong>(a)</strong> \(\displaystyle\lim_{x\to\infty}\frac{\ln x}{x}=0\).</p>
  <p><strong>(b)</strong> \(\displaystyle\lim_{x\to\infty}x^2e^{-x}=0\).</p>
  <p><strong>(c)</strong> \(\displaystyle\lim_{x\downarrow0}\frac{\ln(\sin x)}{\ln x}=1\).</p>
  <p><strong>(d)</strong> \(\displaystyle\lim_{x\to\infty}\frac{x-\sin x}{x+\sin x}=1\), even though the rule does not apply.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.3.6</span></summary>
    <div class="proof">
      <p>In (a) the derivative ratio is \(1/x\to0\). In (b) write \(x^2/e^x\). Two applications reduce the limit to that of \(2/e^x\), which is zero.</p>
      <p>In (c) restrict to \(0&lt;x&lt;\pi/2\). The denominator tends to \(-\infty\) and the derivative ratio is \((x/\sin x)\cos x\to1\).</p>
      <p>In (d) the derivative of the denominator vanishes at every odd multiple of \(\pi\). Even where defined, \((1-\cos x)/(1+\cos x)\) equals \(0\) at \(2n\pi\) and \(1\) at \(2n\pi+\pi/2\). Instead divide the original numerator and denominator by \(x\). Since \(|\sin x/x|\le1/x\) for \(x&gt;0\), the new numerator and denominator both tend to \(1\).</p>
    </div>
  </details>
</section>

## Differences, products and powers {#rewriting}

<p>For a difference of diverging quantities, try a common denominator. For a product tending formally to \(0\cdot\infty\), move one factor downstairs as its reciprocal. When \(u(x)&gt;0\), the identity \(u(x)^{v(x)}=\exp(v(x)\ln u(x))\) turns a variable power into a product inside an exponential.</p>

<section class="result" id="other-forms">
  <h3>Examples 6.3.7. Five changes of form</h3>
  <p><strong>(a)</strong> \(\displaystyle\lim_{x\downarrow0}\left(\frac1x-\frac1{\sin x}\right)=0\).</p>
  <p><strong>(b)</strong> \(\displaystyle\lim_{x\downarrow0}x\ln x=0\).</p>
  <p><strong>(c)</strong> \(\displaystyle\lim_{x\downarrow0}x^x=1\).</p>
  <p><strong>(d)</strong> \(\displaystyle\lim_{x\to\infty}(1+1/x)^x=e\).</p>
  <p><strong>(e)</strong> \(\displaystyle\lim_{x\downarrow0}(1+1/x)^x=1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.3.7</span></summary>
    <div class="proof">
      <p>In (a) combine the terms as \((\sin x-x)/(x\sin x)\). The first derivative ratio is \((\cos x-1)/(\sin x+x\cos x)\), another \(0/0\) form. The second ratio is \(-\sin x/(2\cos x-x\sin x)\to0\). The two denominator derivatives are positive for sufficiently small positive \(x\).</p>
      <p>In (b), \(\ln x/(1/x)\) has derivative ratio \(-x\to0\). For (c), exponentiate the limit in (b), using continuity of the exponential.</p>
      <p>For (d) and (e) the logarithm is \(\ln(1+1/x)/(1/x)\). At infinity both terms tend to zero, while at zero from the right the denominator grows without bound. The same derivative ratio \(1/(1+1/x)\) tends to \(1\) in (d) and \(0\) in (e). Exponentiation gives the claimed limits.</p>
    </div>
  </details>
</section>
