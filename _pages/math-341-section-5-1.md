---
layout: lecture-note
permalink: /teaching/math-341/section-5-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "5.1"
title: Continuous Functions
reading: Bartle & Sherbert, §5.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=141
exercise_set: math341_section_5_1
exercise_source: Bartle & Sherbert, §5.1, pp. 129–130
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=145
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#point">Continuity at a point</a></li>
    <li><a href="#sequences">Testing continuity with sequences</a></li>
    <li><a href="#examples">Two functions defined using rational numbers</a></li>
    <li><a href="#extension">Filling a missing value</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>At \(x=2\) the formula \((x^2-4)/(x-2)\) has a hole. All its nearby values approach \(4\). Assigning a value at \(2\) changes nothing about that limit, but only one choice makes the resulting function continuous.</p>

## Continuity at a point {#point}

<section class="result" id="continuity">
  <h3>Definition 5.1.1. Continuity</h3>
  <p>Let \(f\colon A\to\mathbb R\) and \(c\in A\). We say \(f\) is <em>continuous at</em> \(c\) if for each \(\varepsilon&gt;0\) there exists \(\delta&gt;0\) such that</p>
  \[ x\in A,\quad |x-c|&lt;\delta\quad\Longrightarrow\quad |f(x)-f(c)|&lt;\varepsilon.\]
  <p>The choice of \(\delta\) can depend on \(c\) and \(\varepsilon\). It has to work for every such \(x\).</p>
</section>

<section class="result" id="neighborhoods">
  <h3>Theorem 5.1.2. Neighborhood criterion</h3>
  <p>Write \(V_r(t)=(t-r,t+r)\). Continuity at \(c\) is equivalent to being able to choose, for each \(\varepsilon&gt;0\), some \(\delta&gt;0\) with</p>
  \[f(A\cap V_\delta(c))\subseteq V_\varepsilon(f(c)).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.1.2</span></summary>
    <div class="proof">
      <p>Membership in the first neighborhood says \(|x-c|&lt;\delta\). Membership of the image in the second says \(|f(x)-f(c)|&lt;\varepsilon\). Requiring the second for every domain point in the first gives both implications.</p>
    </div>
  </details>
</section>

<p>If \(c\) is a cluster point of \(A\) belonging to \(A\), continuity means \(\lim_{x\to c}f(x)=f(c)\). Adding \(x=c\) to the punctured limit test costs nothing since the error there is zero. If \(c\) is isolated in \(A\), choose \(\delta\) small enough to include only \(c\) itself. Every function on \(A\) is continuous at such a point.</p>

## Testing continuity with sequences {#sequences}

<section class="result" id="sequential">
  <h3>Theorem 5.1.3. Sequential Criterion for Continuity</h3>
  <p>The function \(f\) is continuous at \(c\in A\) exactly when \(f(x_n)\to f(c)\) for every sequence \((x_n)\) in \(A\) with \(x_n\to c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.1.3</span></summary>
    <div class="proof">
      <p>Suppose \(f\) is continuous. Given \(\varepsilon&gt;0\), choose \(\delta\) from Definition 5.1.1. Convergence gives \(|x_n-c|&lt;\delta\) eventually, so \(|f(x_n)-f(c)|&lt;\varepsilon\) eventually.</p>
      <p>Conversely, if continuity fails, some fixed \(\varepsilon_0&gt;0\) defeats every radius. Taking the radius \(1/n\), choose \(x_n\in A\) with</p>
      \[\left|x_n-c\right|&lt;1/n,\qquad |f(x_n)-f(c)|\ge\varepsilon_0.\]
      <p>The inputs converge to \(c\) while the outputs fail the required test. This contradicts the sequence hypothesis.</p>
    </div>
  </details>
</section>

<section class="result" id="failure">
  <h3>Theorem 5.1.4. Discontinuity Criterion</h3>
  <p>Discontinuity at \(c\in A\) is equivalent to the existence of a sequence \(x_n\in A\) with \(x_n\to c\) and \(f(x_n)\not\to f(c)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.1.4</span></summary>
    <div class="proof">
      <p>Negate the universal statement in Theorem 5.1.3. One sequence suffices. Its image can diverge or converge to a different value.</p>
    </div>
  </details>
</section>

<section class="result" id="on-a-set">
  <h3>Definition 5.1.5. Continuity on a set</h3>
  <p>For \(B\subseteq A\), the function \(f\colon A\to\mathbb R\) is <em>continuous on</em> \(B\) when it is continuous at every point of \(B\). At each point the inputs in the test come from \(A\). Restricting the domain to \(B\) can change the answer.</p>
</section>

{% include practice-problem.html
  id="domain" title="Changing the domain"
  problem="Let \(f(x)=0\) for \(x<0\) and \(f(x)=1\) otherwise. Is \(f\) continuous at \(0\)? What if the domain is \([0,\infty)\)?"
  hint="Which sequences can approach \(0\) in the smaller domain?"
  solution="On \(\mathbb R\), take \(x_n=-1/n\) to get \(f(x_n)=0\) while \(f(0)=1\). The restriction is identically \(1\), so it is continuous at \(0\)."
%}

## Two functions defined using rational numbers {#examples}

<section class="result" id="models">
  <h3>Examples 5.1.6. From elementary functions to Thomae’s function</h3>
  <p><strong>(a)–(d)</strong> Constants, the identity and the square function are continuous on \(\mathbb R\). The reciprocal is continuous on \((0,\infty)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 5.1.6(a)–(d)</span></summary>
    <div class="proof">
      <p>For \(x_n\to c\), the first three image sequences converge respectively to the constant, \(c\), and \(c^2\) by the sequence laws. If \(c&gt;0\) and \(x_n&gt;0\), the quotient law gives \(1/x_n\to1/c\).</p>
    </div>
  </details>
  <p><strong>(e)–(f)</strong> The positive reciprocal has no continuous extension at \(0\). The sign function takes values \(-1,0,1\) according to the sign of \(x\) and is discontinuous only at \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 5.1.6(e)–(f)</span></summary>
    <div class="proof">
      <p>For \(x_n=1/n\) the reciprocals grow without bound, and the signs stay at \(1\) instead of approaching \(0\). At \(c\ne0\) the radius \(|c|/2\) keeps the sign constant.</p>
    </div>
  </details>
  <p><strong>(g)</strong> Dirichlet’s function \(D\) equals \(1\) on \(\mathbb Q\) and \(0\) elsewhere. It is discontinuous everywhere.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.1.6(g)</span></summary>
    <div class="proof">
      <p>At any \(c\), density gives rational and irrational sequences approaching \(c\). One image sequence has limit \(1\) and the other \(0\). They cannot both converge to \(D(c)\).</p>
    </div>
  </details>
  <p><strong>(h)</strong> On \([0,\infty)\), let \(T(0)=1\), put \(T(p/q)=1/q\) for a positive rational in lowest terms, and put \(T(x)=0\) for irrational \(x\). Thomae’s function is continuous precisely at the irrational points.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.1.6(h)</span></summary>
    <div class="proof">
      <p>At a rational point, irrational inputs approaching it give zero while the function value is positive. Now fix an irrational \(c&gt;0\). Choose \(N\) with \(1/N&lt;\varepsilon\). In \([c-1,c+1]\cap[0,\infty)\) there are only finitely many reduced fractions with denominator below \(N\), since each denominator allows only finitely many numerators. Include \(0\) among the points to avoid.</p>
      <p>Choose a radius at most \(1\) that excludes these finitely many points. Every remaining input has \(0\le T(x)\le1/N&lt;\varepsilon\). This is exactly the condition at \(c\).</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 254" role="img" aria-labelledby="thomae-title thomae-desc">
    <title id="thomae-title">Thomae’s function at rational inputs of small denominator</title>
    <desc id="thomae-desc">The two endpoints have height one. The midpoint has height one half. The only points at height one third are one third and two thirds. The smaller heights accumulate near zero.</desc>
    <path d="M47 14V212H498M43 38h8M43 125h8M43 154h8M262 209v7M477 209v7" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M47 125H262M47 154H333.67" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 5"/>
    <text x="23" y="46">1</text>
    <text x="23" y="132">½</text>
    <text x="23" y="161">⅓</text>
    <text x="47" y="239">0</text>
    <text x="262" y="239">½</text>
    <text x="477" y="239">1</text>
    <g class="interval">
      <circle cx="47" cy="38" r="4"/><circle cx="477" cy="38" r="4"/>
      <circle cx="262" cy="125" r="4"/>
      <circle cx="190.33" cy="154" r="4"/><circle cx="333.67" cy="154" r="4"/>
      <circle cx="154.5" cy="168.5" r="4"/><circle cx="369.5" cy="168.5" r="4"/>
      <circle cx="133" cy="177.2" r="2.8"/><circle cx="219" cy="177.2" r="2.8"/><circle cx="305" cy="177.2" r="2.8"/><circle cx="391" cy="177.2" r="2.8"/>
      <circle cx="118.67" cy="183" r="2.8"/><circle cx="405.33" cy="183" r="2.8"/>
      <circle cx="108.43" cy="187.14" r="2.8"/><circle cx="169.86" cy="187.14" r="2.8"/><circle cx="231.29" cy="187.14" r="2.8"/><circle cx="292.71" cy="187.14" r="2.8"/><circle cx="354.14" cy="187.14" r="2.8"/><circle cx="415.57" cy="187.14" r="2.8"/>
      <circle cx="100.75" cy="190.25" r="2.8"/><circle cx="208.25" cy="190.25" r="2.8"/><circle cx="315.75" cy="190.25" r="2.8"/><circle cx="423.25" cy="190.25" r="2.8"/>
      <circle cx="94.78" cy="192.67" r="2.8"/><circle cx="142.56" cy="192.67" r="2.8"/><circle cx="238.11" cy="192.67" r="2.8"/><circle cx="285.89" cy="192.67" r="2.8"/><circle cx="381.44" cy="192.67" r="2.8"/><circle cx="429.22" cy="192.67" r="2.8"/>
      <circle cx="90" cy="194.6" r="2.8"/><circle cx="176" cy="194.6" r="2.8"/><circle cx="348" cy="194.6" r="2.8"/><circle cx="434" cy="194.6" r="2.8"/>
      <circle cx="86.09" cy="196.18" r="2.8"/><circle cx="125.18" cy="196.18" r="2.8"/><circle cx="164.27" cy="196.18" r="2.8"/><circle cx="203.36" cy="196.18" r="2.8"/><circle cx="242.45" cy="196.18" r="2.8"/><circle cx="281.55" cy="196.18" r="2.8"/><circle cx="320.64" cy="196.18" r="2.8"/><circle cx="359.73" cy="196.18" r="2.8"/><circle cx="398.82" cy="196.18" r="2.8"/><circle cx="437.91" cy="196.18" r="2.8"/>
      <circle cx="82.83" cy="197.5" r="2.8"/><circle cx="226.17" cy="197.5" r="2.8"/><circle cx="297.83" cy="197.5" r="2.8"/><circle cx="441.17" cy="197.5" r="2.8"/>
    </g>
  </svg>
  <figcaption>Each dot shows \(T(p/q)\) for a reduced fraction in \([0,1]\) with \(q\le12\). All omitted values are below \(1/12\). For any positive tolerance, only finitely many dots on this interval can reach that height.</figcaption>
</figure>

## Filling a missing value {#extension}

<section class="result" id="extensions">
  <h3>Remarks 5.1.7. Continuous extension</h3>
  <p>Suppose \(c\notin A\) is a cluster point of \(A\). A continuous extension at \(c\) exists exactly when \(f\) has a finite limit there. The only possible new value is that limit.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Remarks 5.1.7</span></summary>
    <div class="proof">
      <p>An extension agrees with \(f\) throughout the punctured domain. If the limit is \(L\), setting \(F(c)=L\) makes the continuity inequality true even at \(c\). Conversely, continuity of \(F\) forces the punctured limit to be \(F(c)\).</p>
    </div>
  </details>
</section>

<section class="result" id="oscillation">
  <h3>Examples 5.1.8. Oscillations near zero</h3>
  <p><strong>(a)</strong> The function \(\sin(1/x)\) cannot be extended continuously at \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.1.8(a)</span></summary>
    <div class="proof">
      <p>The inputs \(1/(2n\pi+\pi/2)\) and \(1/(2n\pi+3\pi/2)\) both approach zero. Their images equal \(1\) and \(-1\), respectively.</p>
    </div>
  </details>
  <p><strong>(b)</strong> Setting \(F(0)=0\) extends \(x\sin(1/x)\) continuously at \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.1.8(b)</span></summary>
    <div class="proof">
      <p>The inequality \(|F(x)-F(0)|\le |x|\) works at all inputs. Take \(\delta=\varepsilon\).</p>
    </div>
  </details>
</section>
