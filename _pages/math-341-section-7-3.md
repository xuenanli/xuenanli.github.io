---
layout: lecture-note
permalink: /teaching/math-341/section-7-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "7.3"
title: The Fundamental Theorem
reading: Bartle & Sherbert, §7.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=232
exercise_set: math341_section_7_3
exercise_source: Bartle & Sherbert, §7.3, pp. 223–225
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=239
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#first">Integrating a derivative</a></li>
    <li><a href="#second">Differentiating an integral</a></li>
    <li><a href="#substitution">Substitution and moving limits</a></li>
    <li><a href="#null">Null sets and integrability</a></li>
    <li><a href="#operations">Composition and products</a></li>
    <li><a href="#parts">Integration by parts and Taylor’s formula</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>If a car’s velocity is \(v(t)\), the integral \(\int_a^x v(t)\,dt\) measures displacement from time \(a\). Why does the slope of this accumulated quantity recover the velocity? What happens at a jump? The two forms of the Fundamental Theorem give precise answers.</p>

## Integrating a derivative {#first}

<section class="result" id="ftc-one">
  <h3>Theorem 7.3.1. Fundamental Theorem of Calculus, first form</h3>
  <p>Suppose \(F\) is continuous on \([a,b]\), \(f\in\mathcal R[a,b]\), and \(F'(x)=f(x)\) except possibly at points of a finite set \(E\subseteq[a,b]\). Then</p>
  \[\int_a^b f(x)\,dx=F(b)-F(a).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.1</span></summary>
    <div class="proof">
      <p>Fix \(\varepsilon&gt;0\). Choose a partition fine enough for error below \(\varepsilon\) in the integral of \(f\). Insert every point of \(E\), which can only reduce the mesh. On each closed cell \(F\) is continuous, and throughout its interior it is differentiable with derivative \(f\). The Mean Value Theorem gives an interior tag \(t_i\) with</p>
      \[f(t_i)(x_i-x_{i-1})=F(x_i)-F(x_{i-1}).\]
      <p>Summing cancels all interior values. The resulting sum is exactly \(F(b)-F(a)\), and lies within \(\varepsilon\) of the integral for every \(\varepsilon&gt;0\). Hence the two numbers agree.</p>
    </div>
  </details>
</section>

<section class="result" id="hypotheses">
  <h3>Examples 7.3.2. Where the hypotheses matter</h3>
  <p><strong>(a)</strong> \(\int_a^b x\,dx=(b^2-a^2)/2\).</p>
  <p><strong>(b)</strong> \(\int_a^b (1+x^2)^{-1}\,dx=\arctan b-\arctan a\).</p>
  <p><strong>(c)</strong> \(\int_{-10}^{10}\operatorname{sgn}x\,dx=0\).</p>
  <p><strong>(d)</strong> For \(b&gt;0\), the derivative of \(2\sqrt x\) on \((0,b]\) has no Riemann integrable extension to \([0,b]\).</p>
  <p><strong>(e)</strong> Let \(K(0)=0\) and \(K(x)=x^2\cos(1/x^2)\) on \((0,1]\). Then \(K\) is differentiable on \([0,1]\) but \(K'\) is unbounded.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.3.2</span></summary>
    <div class="proof">
      <p><strong>(a) and (b)</strong> Differentiate \(x^2/2\) and \(\arctan x\). The two derivatives are continuous, hence integrable. Apply the first form.</p>
      <p><strong>(c)</strong> The sign function is a step function. The continuous function \(|x|\) has the prescribed derivative off \(E=\{0\}\). Its endpoint difference is \(10-10=0\).</p>
      <p><strong>(d)</strong> The derivative \(1/\sqrt x\) is unbounded near zero regardless of the assigned endpoint value. Apply Theorem 7.1.6.</p>
      <p><strong>(e)</strong> At zero the difference quotient is bounded in absolute value by \(|x|\), so \(K'(0)=0\). For \(x&gt;0\),</p>
      \[K'(x)=2x\cos(1/x^2)+(2/x)\sin(1/x^2).\]
      <p>At \(x_n=(\pi/2+2\pi n)^{-1/2}\) this is \(2/x_n\to\infty\). Existence of a derivative everywhere does not ensure its Riemann integrability.</p>
    </div>
  </details>
</section>

## Differentiating an integral {#second}

<section class="result" id="accumulation">
  <h3>Definition 7.3.3. The indefinite integral</h3>
  <p>For \(f\in\mathcal R[a,b]\) define the <strong>indefinite integral with basepoint \(a\)</strong> by \(F(x)=\int_a^x f(t)\,dt\) for \(a\le x\le b\). The restriction theorem ensures existence, and \(F(a)=0\).</p>
</section>

<section class="result" id="lipschitz">
  <h3>Theorem 7.3.4. A bound on increments</h3>
  <p>If \(|f|\le M\), then \(|F(z)-F(w)|\le M|z-w|\). Thus \(F\) is Lipschitz continuous on \([a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.4</span></summary>
    <div class="proof">
      <p>For \(w\le z\), additivity gives \(F(z)-F(w)=\int_w^z f\). Integrating \(-M\le f\le M\) gives the bound. Swap \(w,z\) for the other order. An \(M\) exists for every integrable \(f\) by Theorem 7.1.6.</p>
    </div>
  </details>
</section>

<section class="result" id="ftc-two">
  <h3>Theorem 7.3.5. Fundamental Theorem of Calculus, second form</h3>
  <p>If \(f\in\mathcal R[a,b]\) is continuous at \(c\), then \(F'(c)=f(c)\), with a one-sided derivative at an endpoint.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.5</span></summary>
    <div class="proof">
      <p>Given \(\varepsilon&gt;0\), choose \(\delta&gt;0\) so \(|f(t)-f(c)|&lt;\varepsilon/2\) for \(|t-c|&lt;\delta\) in the domain. If \(0&lt;|h|&lt;\delta\) and \(c+h\in[a,b]\), then</p>
      \[\frac{F(c+h)-F(c)}h-f(c)=\frac1h\int_c^{c+h}(f(t)-f(c))\,dt.\]
      <p>The absolute integral is at most \((\varepsilon/2)|h|\), using reversal if \(h&lt;0\). After division the error is below \(\varepsilon\). Thus the derivative exists and has the asserted value.</p>
    </div>
  </details>
</section>

<section class="result" id="continuous">
  <h3>Theorem 7.3.6. Every continuous function has an antiderivative</h3>
  <p>If \(f\) is continuous on \([a,b]\), then \(F(x)=\int_a^x f\) satisfies \(F'=f\) throughout \([a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.6</span></summary>
    <div class="proof">
      <p>Theorem 7.2.7 gives integrability. Apply Theorem 7.3.5 separately at each point.</p>
    </div>
  </details>
</section>

<section class="result" id="corners">
  <h3>Examples 7.3.7. At discontinuities</h3>
  <p><strong>(a)</strong> For the sign function on \([-1,1]\), the integral from \(-1\) to \(x\) is \(|x|-1\) and has no derivative at zero.</p>
  <p><strong>(b)</strong> For Thomae’s function \(h\) on \([0,1]\), the integral from \(0\) to \(x\) has derivative zero everywhere, disagreeing with \(h\) at every rational.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.3.7</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> Up to zero the accumulated value is \(-(x+1)\). Beyond zero it is \(-1+x\). The two slopes at zero are \(-1,1\).</p>
      <p><strong>(b)</strong> By Example 7.1.7 the total integral is zero. Both parts obtained by cutting at \(x\) are nonnegative and sum to zero. Thus the indefinite integral is constant zero, whereas \(h\) is positive at every rational.</p>
    </div>
  </details>
</section>

<figure class="number-line" id="jump-graphs">
  <svg viewBox="0 0 520 259" role="img" aria-labelledby="jumps-title jumps-desc">
    <title id="jumps-title">How jumps affect the slope of accumulated area</title>
    <desc id="jumps-desc">At left f rises to one, stays constant until two, then jumps to two and rises. Its integral F develops a corner at two. At right g jumps from minus one to one at two. Its integral G is V shaped.</desc>
    <g stroke="currentColor" fill="none" stroke-width="1.2">
      <path d="M40 14V186H238 M295 14V100H495 M295 100V202"/>
      <path d="M105 182V190 M170 182V190 M235 182V190 M360 96V104 M425 96V104 M490 96V104"/>
      <path d="M170 14V186 M425 40V201" stroke-dasharray="3 4" opacity=".45"/>
    </g>
    <g fill="none" stroke="currentColor" stroke-width="2.5">
      <path d="M40 186L105 146H165 M170 106L235 66 M295 145H420 M425 55H490"/>
      <circle cx="170" cy="146" r="5"/><circle cx="425" cy="145" r="5"/>
    </g>
    <circle cx="170" cy="106" r="4"/><circle cx="425" cy="55" r="4"/>
    <g class="interval">
      <path d="M40 186Q72.5 186 105 166L170 126Q202.5 86 235 26 M295 100L425 190L490 145" stroke="currentColor" stroke-width="3" fill="none"/>
      <text x="219" y="29">F</text><text x="489" y="168">G</text>
    </g>
    <text x="110" y="133">f</text><text x="462" y="44">g</text>
    <text x="40" y="209">0</text><text x="105" y="209">1</text><text x="170" y="209">2</text><text x="235" y="209">3</text>
    <text x="280" y="106">0</text><text x="360" y="91">1</text><text x="425" y="91">2</text><text x="490" y="91">3</text>
    <text x="21" y="152">1</text><text x="21" y="112">2</text><text x="21" y="72">3</text>
    <text x="278" y="61">1</text><text x="273" y="151">−1</text><text x="273" y="196">−2</text>
    <text x="137" y="242">Exercise 12</text><text x="394" y="242">Exercise 13</text>
  </svg>
  <figcaption>At \(x=2\) each integrand jumps. Its integral stays continuous and changes slope. Open circles mark values omitted from the graphs.</figcaption>
</figure>

## Substitution and moving limits {#substitution}

<section class="result" id="substitution-rule">
  <h3>Theorem 7.3.8. Substitution theorem</h3>
  <p>Let \(\varphi\) have continuous derivative on \([\alpha,\beta]\) and let \(f\) be continuous on an interval containing its image. Then</p>
  \[\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,dt=\int_{\varphi(\alpha)}^{\varphi(\beta)} f(x)\,dx.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.8</span></summary>
    <div class="proof">
      <p>Set \(A(u)=\int_{\varphi(\alpha)}^u f\). The second form gives \(A'=f\). By the chain rule \((A\circ\varphi)'=(f\circ\varphi)\varphi'\), which is continuous. Apply the first form on \([\alpha,\beta]\). The endpoint term at \(\alpha\) is zero and the other is the integral on the right. Oriented limits handle all endpoint orders.</p>
    </div>
  </details>
</section>

<section class="result" id="root">
  <h3>Examples 7.3.9. A square root at the endpoint</h3>
  <p><strong>(a)</strong> \(\int_1^4(\sin\sqrt t)/\sqrt t\,dt=2(\cos1-\cos2)\).</p>
  <p><strong>(b)</strong> With lower limit zero and value \(1\) assigned at zero, the integral equals \(2(1-\cos2)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.3.9</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> Use \(\varphi(t)=\sqrt t\) and \(f(u)=2\sin u\). The derivative \(\varphi'(t)=1/(2\sqrt t)\) is continuous here, giving \(\int_1^2 2\sin u\,du\).</p>
      <p><strong>(b)</strong> This substitution fails the derivative hypothesis at zero. But \(\sin u/u\to1\) as \(u\to0\), so the extended integrand is continuous. The continuous function \(-2\cos\sqrt t\) has the required derivative off zero. Theorem 7.3.1 now gives \(-2\cos2+2\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="moving" title="Moving both endpoints"
  problem="For continuous \(f\) on \(\mathbb R\), differentiate \(\int_x^{x^2} f(t)\,dt\)."
  hint="Use a common basepoint for both endpoint terms."
  solution="Writing \(A(u)=\int_0^u f\), the expression is \(A(x^2)-A(x)\). Its derivative is \(2xf(x^2)-f(x)\), including where the limits meet."
%}

## Null sets and integrability {#null}

<section class="result" id="null-set">
  <h3>Definition 7.3.10. Null sets and almost everywhere</h3>
  <p><strong>(a)</strong> A set \(Z\subseteq\mathbb R\) is null if every \(\varepsilon&gt;0\) admits a finite or countable cover by open intervals \(J_k\) with \(\sum_k |J_k|&lt;\varepsilon\). Here \(|J_k|\) is length.</p>
  <p><strong>(b)</strong> A property holds almost everywhere on \(I\) if the points of \(I\) where it fails form a null set.</p>
</section>

<section class="result" id="rationals">
  <h3>Example 7.3.11. The rationals form a null set</h3>
  <p>The rationals in \([0,1]\) are null. In fact every countable subset of \(\mathbb R\) is null.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 7.3.11</span></summary>
    <div class="proof">
      <p>List the points as \(r_1,r_2,\ldots\). Center an open interval of length \(\varepsilon/2^{k+1}\) at \(r_k\). The total length is at most \(\varepsilon/2\). The construction also works for a finite list.</p>
    </div>
  </details>
</section>

<section class="result" id="lebesgue">
  <h3>Theorem 7.3.12. Lebesgue’s integrability criterion</h3>
  <p>A bounded real function on \([a,b]\) is Riemann integrable if and only if it is continuous almost everywhere.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.12</span></summary>
    <div class="proof">
      <p>We use the partition criterion proved independently in §7.4. For \(J\subseteq[a,b]\) write \(\operatorname{osc}_J f=\sup_J f-\inf_J f\). Integrability is equivalent to making \(\sum_i |I_i|\operatorname{osc}_{I_i} f\) arbitrarily small. Let \(D_m\) be the points where every relative neighborhood has oscillation at least \(1/m\). The discontinuity set is \(\bigcup_{m\ge1}D_m\), by the definition of continuity.</p>
      <p>Suppose \(f\) is integrable. For fixed \(m\) choose a partition with sum below \(\varepsilon/(2m)\). The cells of oscillation at least \(1/m\) have total length below \(\varepsilon/2\). They cover all points of \(D_m\) except possibly partition points. Enlarge these finitely many closed cells slightly and cover the partition points with short open intervals, spending less than \(\varepsilon/2\) in extra length. Thus \(D_m\) is null. Cover each \(D_m\) with total length below \(\varepsilon/2^{m+1}\) and combine the covers. The whole discontinuity set is null.</p>
      <p>Conversely let \(|f|\le M\). Cover the discontinuities by open intervals of total length below \(\varepsilon/[4(M+1)]\). Around each continuous point choose a relative open interval of oscillation below \(\varepsilon/[2(b-a)]\). Together these sets cover \([a,b]\). There is a mesh bound making each cell lie in at least one member. Otherwise there would be cells of lengths tending to zero that fit in none. A subsequence of their left endpoints would converge by compactness, and the open member containing the limit would eventually contain those entire cells.</p>
      <p>Take a partition this fine. Cells lying in low-oscillation neighborhoods contribute at most \(\varepsilon/2\) in total. Each remaining cell lies in one of the covering intervals for the discontinuities. Assign it to one such interval. The widths assigned to each sum to at most its length, since the cell interiors are disjoint. These cells therefore contribute at most \(2M\varepsilon/[4(M+1)]&lt;\varepsilon/2\). The partition criterion proves integrability.</p>
    </div>
  </details>
</section>

<section class="result" id="discontinuities">
  <h3>Examples 7.3.13. Counting discontinuities</h3>
  <p><strong>(a)</strong> Step functions are integrable.</p>
  <p><strong>(b)</strong> Monotone functions on \([a,b]\) are integrable.</p>
  <p><strong>(c)</strong> The function \(G(1/n)=1/n\) with \(G=0\) elsewhere on \([0,1]\) is integrable.</p>
  <p><strong>(d)</strong> Dirichlet’s rational indicator on \([0,1]\) fails to be integrable.</p>
  <p><strong>(e)</strong> Thomae’s function on \([0,1]\) is integrable.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.3.13</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> A step function can fail continuity only at finitely many division points.</p>
      <p><strong>(b)</strong> A monotone function is bounded by its endpoint values. Each interior jump contains a rational strictly between the one-sided limits. Distinct jumps have disjoint open gaps, so there are at most countably many. The two endpoints add at most two exceptions.</p>
      <p><strong>(c)</strong> Each spike is isolated away from zero and the heights approach zero at the only accumulation point. Thus the discontinuities are precisely \(1/n\).</p>
      <p><strong>(d)</strong> Both tag types are dense, so the indicator is discontinuous everywhere. Any open interval cover of \([0,1]\) has a finite subcover by compactness, and the lengths in that subcover sum to at least \(1\). Thus \([0,1]\) is not null.</p>
      <p><strong>(e)</strong> At each irrational one can avoid the finitely many spikes above any chosen positive threshold in a sufficiently small neighborhood. At each rational the positive value contrasts with nearby zeros. Thus the discontinuities form a countable set.</p>
    </div>
  </details>
</section>

## Composition and products {#operations}

<section class="result" id="composition">
  <h3>Theorem 7.3.14. Composition theorem</h3>
  <p>If \(f\in\mathcal R[a,b]\) takes values in \([c,d]\) and \(\psi\) is continuous on \([c,d]\), then \(\psi\circ f\in\mathcal R[a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.14</span></summary>
    <div class="proof">
      <p>The continuous outer function is bounded on its compact domain. The composition is continuous wherever \(f\) is, so its discontinuities form a subset of a null set by Theorem 7.3.12. The same covers work for the subset. Apply the criterion again.</p>
    </div>
  </details>
</section>

<section class="result" id="absolute">
  <h3>Corollary 7.3.15. Absolute values</h3>
  <p>For \(f\in\mathcal R[a,b]\) with \(|f|\le M\), the function \(|f|\) is integrable and</p>
  \[\left|\int_a^b f\right|\le\int_a^b |f|\le M(b-a).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 7.3.15</span></summary>
    <div class="proof">
      <p>Compose with \(t\mapsto|t|\) on \([-M,M]\). Integrate \(-|f|\le f\le |f|\) to get the first inequality and \(|f|\le M\) for the second.</p>
    </div>
  </details>
</section>

<section class="result" id="product">
  <h3>Theorem 7.3.16. Product theorem</h3>
  <p>If \(f,g\in\mathcal R[a,b]\), then \(fg\in\mathcal R[a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.16</span></summary>
    <div class="proof">
      <p>The functions \(f+g\) and \(f-g\) are integrable. Their squares are integrable by continuous composition on a bounded interval containing both ranges. Subtract and use \(4fg=(f+g)^2-(f-g)^2\).</p>
    </div>
  </details>
</section>

## Integration by parts and Taylor’s formula {#parts}

<section class="result" id="by-parts">
  <h3>Theorem 7.3.17. Integration by parts</h3>
  <p>For differentiable \(F,G\) on \([a,b]\) with \(f=F'\) and \(g=G'\) both Riemann integrable,</p>
  \[\int_a^b fG=F(b)G(b)-F(a)G(a)-\int_a^b Fg.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.17</span></summary>
    <div class="proof">
      <p>Both \(F\) and \(G\) are continuous and hence integrable. The product theorem gives integrability of \(fG\) and \(Fg\). Apply the first form to \((FG)'=fG+Fg\) and rearrange.</p>
    </div>
  </details>
</section>

<section class="result" id="taylor">
  <h3>Theorem 7.3.18. Taylor’s theorem with integral remainder</h3>
  <p>Suppose \(f\) has derivatives through order \(n+1\) on \([a,b]\) and \(f^{(n+1)}\) is integrable. Writing \(f^{(0)}=f\), we have</p>
  \[f(b)=\sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(b-a)^k+R_n,\qquad R_n=\frac1{n!}\int_a^b f^{(n+1)}(t)(b-t)^n\,dt.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.3.18</span></summary>
    <div class="proof">
      <p>Define \(R_k\) by the same formula for \(0\le k\le n\). All lower derivatives through order \(n\) are continuous. For \(k\ge1\), integrate by parts with \(F=f^{(k)}\) and \(G(t)=(b-t)^k/k!\). The term at \(b\) vanishes and \(G'(t)=-(b-t)^{k-1}/(k-1)!\), so</p>
      \[R_k=R_{k-1}-\frac{f^{(k)}(a)}{k!}(b-a)^k.\]
      <p>Finally \(R_0=\int_a^b f'=f(b)-f(a)\) by Theorem 7.3.1. Substitute successively to obtain the expansion.</p>
    </div>
  </details>
</section>
