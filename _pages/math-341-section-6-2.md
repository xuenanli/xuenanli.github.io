---
layout: lecture-note
permalink: /teaching/math-341/section-6-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "6.2"
title: The Mean Value Theorem
reading: Bartle & Sherbert, §6.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=188
exercise_set: math341_section_6_2
exercise_source: Bartle & Sherbert, §6.2, pp. 179–180
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=195
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#extrema">Interior extrema and Rolle’s Theorem</a></li>
    <li><a href="#mean-value">The Mean Value Theorem</a></li>
    <li><a href="#signs">From derivative signs to function values</a></li>
    <li><a href="#applications">Zeros, estimates and inequalities</a></li>
    <li><a href="#darboux">Intermediate values of a derivative</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>The average slope of \(f(x)=x^2\) from \(0\) to \(4\) is \(4\). The derivative equals this average at \(x=2\). Does a tangent always realize the slope of a chord? First consider a horizontal chord.</p>

<figure class="number-line">
  <svg viewBox="0 0 520 255" role="img" aria-labelledby="chord-title chord-desc">
    <title id="chord-title">A tangent parallel to a chord of the parabola</title>
    <desc id="chord-desc">The chord from zero, zero to four, sixteen and the tangent at two, four both have slope four.</desc>
    <g fill="none" stroke="currentColor" stroke-width="1.25">
      <path d="M65 220V13m-4 8 4-8 4 8M49 212H492m-8-4 8 4-8 4"/>
      <path d="M65 36H449V212M65 168H257V212" stroke-dasharray="4 5" opacity=".5"/>
      <path d="M65 212Q257 212 449 36" stroke-width="3"/>
    </g>
    <g class="interval">
      <path d="M65 212L449 36M161 212L449 80" fill="none" stroke="currentColor" stroke-width="2.4"/>
      <circle cx="65" cy="212" r="5"/><circle cx="449" cy="36" r="5"/><circle cx="257" cy="168" r="5"/>
    </g>
    <text x="65" y="240">0</text><text x="257" y="240">2</text><text x="449" y="240">4</text>
    <text x="44" y="175">4</text><text x="40" y="43">16</text>
    <text x="200" y="129" class="interval">chord</text><text x="392" y="144" class="interval">tangent</text>
  </svg>
  <figcaption>The derivative \(2x\) equals the chord slope at \(x=2\). For other curves the point can lie far from the midpoint.</figcaption>
</figure>

## Interior extrema and Rolle’s Theorem {#extrema}

<p>A <em>relative maximum</em> of \(f\) at \(c\) means \(f(x)\le f(c)\) for all domain points sufficiently close to \(c\). Reverse the inequality for a <em>relative minimum</em>. Both are <em>relative extrema</em>. An endpoint can be a relative extremum with a nonzero one-sided derivative, as \(f(x)=x\) on \([0,1]\) shows.</p>

<section class="result" id="interior">
  <h3>Theorem 6.2.1. Interior Extremum Theorem</h3>
  <p>At an interior point \(c\) of an interval where \(f\) has a relative extremum, the existence of \(f'(c)\) implies \(f'(c)=0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.2.1</span></summary>
    <div class="proof">
      <p>At a relative maximum the numerator \(f(c+h)-f(c)\) is nonpositive for small \(|h|\). The quotient by \(h\) is therefore nonpositive on the right and nonnegative on the left. The common limit must be zero. A relative minimum of \(f\) is a relative maximum of \(-f\), giving the same conclusion.</p>
    </div>
  </details>
</section>

<section class="result" id="candidates">
  <h3>Corollary 6.2.2. Candidates for a relative extremum</h3>
  <p>If \(f\) is continuous on an interval and has a relative extremum at an interior point, the derivative there either vanishes or fails to exist.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 6.2.2</span></summary>
    <div class="proof">
      <p>If it exists, Theorem 6.2.1 forces it to vanish. Both possibilities occur at the minimum at zero, as seen from \(x^2\) and \(|x|\) respectively.</p>
    </div>
  </details>
</section>

<section class="result" id="rolle">
  <h3>Theorem 6.2.3. Rolle’s Theorem</h3>
  <p>Suppose \(a&lt;b\), \(f\) is continuous on \([a,b]\), differentiable on \((a,b)\), and \(f(a)=f(b)\). There is a \(c\in(a,b)\) with \(f'(c)=0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.2.3</span></summary>
    <div class="proof">
      <p>Subtract the common endpoint value. If the result is identically zero, any interior point works. Otherwise the new function takes a positive or negative value. In the first case its maximum is positive, in the second its minimum is negative. Continuity on the closed bounded interval ensures attainment. Neither endpoint can realize that extremum, so Theorem 6.2.1 applies. Subtracting a constant preserves the derivative.</p>
    </div>
  </details>
</section>

## The Mean Value Theorem {#mean-value}

<section class="result" id="mvt">
  <h3>Theorem 6.2.4. Mean Value Theorem</h3>
  <p>Let \(a&lt;b\). If \(f\) is continuous on \([a,b]\) and differentiable on \((a,b)\), some \(c\in(a,b)\) satisfies</p>
  \[f(b)-f(a)=f'(c)(b-a).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.2.4</span></summary>
    <div class="proof">
      <p>Set \(m=[f(b)-f(a)]/(b-a)\). Remove the line joining the two endpoint values by setting</p>
      \[w(x)=f(x)-f(a)-m(x-a).\]
      <p>Then \(w\) is continuous on \([a,b]\), differentiable inside and zero at both endpoints. Rolle’s Theorem gives \(0=w'(c)=f'(c)-m\) for some interior \(c\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="failed-mean-value" title="A horizontal chord without a horizontal tangent"
  problem="Why does \(f(x)=|x|\) on \([-1,1]\) escape the conclusion of Rolle’s Theorem?"
  hint="Check the condition on the entire open interval."
  solution="The endpoint values agree, but the only candidate where the slopes switch from \(-1\) to \(1\) is zero. Differentiability fails there. At every other interior point the slope is nonzero."
%}

## From derivative signs to function values {#signs}

<section class="result" id="constant">
  <h3>Theorem 6.2.5. Zero derivative on an interval</h3>
  <p>If \(f\) is continuous on \([a,b]\) and \(f'(x)=0\) throughout \((a,b)\), then \(f\) is constant on \([a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.2.5</span></summary>
    <div class="proof">
      <p>For \(a&lt;x\le b\), Theorem 6.2.4 on \([a,x]\) yields \(f(x)-f(a)=(x-a)f'(c)=0\) with \(a&lt;c&lt;x\).</p>
    </div>
  </details>
</section>

<section class="result" id="equal-derivatives">
  <h3>Corollary 6.2.6. Equal derivatives</h3>
  <p>Suppose \(f,g\) are continuous on \([a,b]\) and differentiable throughout \((a,b)\). If \(f'=g'\) there, then \(f=g+C\) for a constant \(C\) on \([a,b]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 6.2.6</span></summary>
    <div class="proof">
      <p>Apply Theorem 6.2.5 to \(f-g\), whose derivative vanishes on the interior. The constant is \(f(a)-g(a)\).</p>
    </div>
  </details>
</section>

<section class="result" id="monotonicity">
  <h3>Theorem 6.2.7. Characterizing monotonicity</h3>
  <p>Let \(f\) be differentiable on an interval \(I\). The function is increasing exactly when \(f'\ge0\) on \(I\) and decreasing exactly when \(f'\le0\) on \(I\). Here increasing and decreasing allow equality.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.2.7</span></summary>
    <div class="proof">
      <p>For \(u&lt;v\) in \(I\), the Mean Value Theorem gives \(f(v)-f(u)=(v-u)f'(c)\) for some \(u&lt;c&lt;v\). A nonnegative derivative therefore gives an increasing function. Conversely, for an increasing function the quotient \([f(x)-f(c)]/(x-c)\) is nonnegative on both sides of \(c\). Its limit is nonnegative too, including one-sided limits at endpoints. Apply this equivalence to \(-f\) for the decreasing case.</p>
    </div>
  </details>
</section>

<p>A strictly positive derivative on an interval forces strict increase. Strict increase allows isolated horizontal tangents, as \(x^3\) illustrates. A positive derivative at just one point still allows nearby changes of direction. Exercise 10 gives an example.</p>

<section class="result" id="first-derivative">
  <h3>Theorem 6.2.8. First Derivative Test for Extrema</h3>
  <p>Suppose \(f\) is continuous on \([a,b]\) and differentiable on \((a,c)\) and \((c,b)\) with \(a&lt;c&lt;b\).</p>
  <p><strong>(a)</strong> If \(f'\ge0\) just left of \(c\) and \(f'\le0\) just right of \(c\), then \(c\) is a relative maximum point.</p>
  <p><strong>(b)</strong> If \(f'\le0\) just left of \(c\) and \(f'\ge0\) just right of \(c\), then \(c\) is a relative minimum point.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.2.8</span></summary>
    <div class="proof">
      <p>Choose \(\delta&gt;0\) small enough for the stated signs to hold on the two open half-intervals. For \(c-\delta&lt;x&lt;c\), the Mean Value Theorem gives \(f(c)-f(x)=(c-x)f'(u)\) with \(u\in(x,c)\). For \(c&lt;x&lt;c+\delta\), it gives \(f(x)-f(c)=(x-c)f'(v)\) with \(v\in(c,x)\). In (a) both comparisons give \(f(x)\le f(c)\), while in (b) both give \(f(x)\ge f(c)\). Neither step requires \(f'(c)\).</p>
    </div>
  </details>
</section>

## Zeros, estimates and inequalities {#applications}

<section class="result" id="estimates">
  <h3>Examples 6.2.9. Interlacing zeros and estimating a square root</h3>
  <p><strong>(a)</strong> Between consecutive zeros of sine there is exactly one zero of cosine, and conversely. The same argument compares positive zeros of consecutive Bessel functions, using the identities below.</p>
  <p><strong>(b)</strong> We can certify \(10.2439&lt;\sqrt{105}&lt;10.25\) by bounding a derivative.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.2.9</span></summary>
    <div class="proof">
      <p>For (a), Rolle’s Theorem gives a zero of cosine between two zeros of sine. Two such cosine zeros in the same gap would force another sine zero because \(D\cos x=-\sin x\). Exchange the functions for the converse.</p>
      <p>For the Bessel example use the identities, for \(x&gt;0\) and integers \(n\ge0\),</p>
      \[D(x^{-n}J_n(x))=-x^{-n}J_{n+1}(x),\]
      \[D(x^{n+1}J_{n+1}(x))=x^{n+1}J_n(x).\]
      <p>Multiplication by any of these powers preserves the positive zeros. The first identity places a zero of \(J_{n+1}\) between two of \(J_n\), and the second reverses the roles. Again two zeros in a single gap would contradict consecutiveness.</p>
      <p>For (b), apply Theorem 6.2.4 to \(\sqrt x\) on \([100,105]\) to get \(\sqrt{105}-10=5/(2\sqrt c)\) for \(100&lt;c&lt;105\). Since \(\sqrt c&gt;10\), the difference is less than \(1/4\). Now use \(\sqrt c&lt;\sqrt{105}&lt;10.25\) in the denominator to get \(\sqrt{105}-10&gt;5/20.5&gt;0.2439\).</p>
    </div>
  </details>
</section>

<section class="result" id="inequalities">
  <h3>Examples 6.2.10. Inequalities from slopes</h3>
  <p><strong>(a)</strong> \(e^x\ge1+x\) for all real \(x\), with equality only at \(0\).</p>
  <p><strong>(b)</strong> \(-x\le\sin x\le x\) for \(x\ge0\).</p>
  <p><strong>(c)</strong> For \(\alpha&gt;1\) and \(x&gt;-1\), Bernoulli’s inequality gives \((1+x)^\alpha\ge1+\alpha x\), with equality only at \(0\).</p>
  <p><strong>(d)</strong> For \(0&lt;\alpha&lt;1\) and \(x\ge0\), \(x^\alpha\le\alpha x+1-\alpha\). Consequently, for \(a,b&gt;0\),</p>
  \[a^\alpha b^{1-\alpha}\le\alpha a+(1-\alpha)b,\]
  <p>with equality precisely when \(a=b\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 6.2.10</span></summary>
    <div class="proof">
      <p>Use the familiar derivatives of exponential, sine and real powers. For nonzero \(x\), Theorem 6.2.4 between \(0\) and \(x\) gives \(e^x-1=xe^c\). For \(x&gt;0\) we have \(e^c&gt;1\), and for \(x&lt;0\) we have \(e^c&lt;1\) and multiplication by \(x\) reverses the inequality. Both yield (a). Likewise \(\sin x=x\cos c\) for some intermediate \(c\), proving (b) by \(|\cos c|\le1\). At zero both claims follow by evaluation.</p>
      <p>For (c), the difference from \(1\) is \(\alpha x(1+c)^{\alpha-1}\) for some \(c\) strictly between \(0\) and \(x\) when \(x\ne0\). The last factor exceeds \(1\) for positive \(x\) and lies below \(1\) for negative \(x\). The comparison in (a) applies again.</p>
      <p>For (d), \(q(x)=\alpha x-x^\alpha\) has derivative \(\alpha(1-x^{\alpha-1})\), negative for \(0&lt;x&lt;1\) and positive for \(x&gt;1\). Continuity at zero and the Mean Value Theorem give a unique minimum at \(1\), so \(q(x)\ge q(1)=\alpha-1\). Set \(x=a/b\) and multiply by \(b\).</p>
    </div>
  </details>
</section>

## Intermediate values of a derivative {#darboux}

<section class="result" id="local-sign">
  <h3>Lemma 6.2.11. Comparing nearby values with one fixed value</h3>
  <p>If \(f'(c)&gt;0\), all sufficiently close points \(x&gt;c\) of the interval satisfy \(f(x)&gt;f(c)\). If \(f'(c)&lt;0\), the same conclusion holds for sufficiently close \(x&lt;c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 6.2.11</span></summary>
    <div class="proof">
      <p>For \(0&lt;|x-c|\) sufficiently small, the difference quotient is within \(|f'(c)|/2\) of the derivative, so its sign matches that derivative. In either stated case its product with \(x-c\) is positive. This product is \(f(x)-f(c)\).</p>
    </div>
  </details>
</section>

<section class="result" id="darboux-theorem">
  <h3>Theorem 6.2.12. Darboux’s Theorem</h3>
  <p>Suppose \(f\) is differentiable on \([a,b]\), including one-sided derivatives at the endpoints. If \(k\) lies strictly between \(f'(a)\) and \(f'(b)\), there is a \(c\in(a,b)\) with \(f'(c)=k\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 6.2.12</span></summary>
    <div class="proof">
      <p>First suppose \(f'(a)&lt;k&lt;f'(b)\). Define \(g(x)=kx-f(x)\). Differentiability implies continuity, so \(g\) has a maximum on \([a,b]\). Since \(g'(a)&gt;0\) and \(g'(b)&lt;0\), Lemma 6.2.11 gives larger values immediately inside both endpoints. The maximum is therefore at an interior \(c\), yielding \(0=g'(c)=k-f'(c)\). If \(f'(a)&gt;k&gt;f'(b)\), apply the first case to \(-f\) and \(-k\).</p>
    </div>
  </details>
</section>

<section class="result" id="signum">
  <h3>Example 6.2.13. A function that cannot be a derivative</h3>
  <p>The sign function, with values \(-1,0,1\) according as \(x&lt;0\), \(x=0\) or \(x&gt;0\), cannot equal a derivative on \([-1,1]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 6.2.13</span></summary>
    <div class="proof">
      <p>A derivative taking the endpoint values \(-1\) and \(1\) would take the value \(1/2\) somewhere inside the interval by Darboux’s Theorem. That value is missing. The argument also explains why assigning a single value at a jump cannot repair the intermediate value property.</p>
    </div>
  </details>
</section>
