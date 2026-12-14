---
layout: lecture-note
permalink: /teaching/math-341/section-7-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "7.2"
title: Riemann Integrable Functions
reading: Bartle & Sherbert, §7.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=224
exercise_set: math341_section_7_2
exercise_source: Bartle & Sherbert, §7.2, pp. 215–216
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=231
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#criteria">Tests for integrability</a></li>
    <li><a href="#steps">Step functions</a></li>
    <li><a href="#classes">Continuous and monotone functions</a></li>
    <li><a href="#additivity">Cutting and rejoining intervals</a></li>
    <li><a href="#orientation">Reversing the limits</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>How can we prove an integral exists before we know its value? One approach compares the sums from any two sufficiently fine tagged partitions. Another places the graph between two step functions and estimates the area between them.</p>

## Tests for integrability {#criteria}

<section class="result" id="cauchy">
  <h3>Theorem 7.2.1. Cauchy criterion</h3>
  <p>A real function \(f\) on \([a,b]\), with \(a&lt;b\), is Riemann integrable exactly when for each \(\varepsilon&gt;0\) there exists \(\eta&gt;0\) such that</p>
  \[\|P\|,\|Q\|&lt;\eta\quad\Longrightarrow\quad |S(f,P)-S(f,Q)|&lt;\varepsilon\]
  <p>for all tagged partitions \(P,Q\). Their partition points may differ.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.2.1</span></summary>
    <div class="proof">
      <p>If the integral exists, require each sum to lie within \(\varepsilon/2\) of it. The triangle inequality gives the claim.</p>
      <p>Conversely take tagged partitions \(P_n\) with \(\|P_n\|\to0\), for instance equal divisions with left tags. The criterion makes \((S(f,P_n))\) a Cauchy sequence, so it converges to a real number \(L\). For the desired error \(\varepsilon\), take the criterion’s bound \(\eta\) for \(\varepsilon/2\). Fix \(n\) with \(\|P_n\|&lt;\eta\) and \(|S(f,P_n)-L|&lt;\varepsilon/2\). For every \(\|P\|&lt;\eta\),</p>
      \[|S(f,P)-L|\le |S(f,P)-S(f,P_n)|+|S(f,P_n)-L|&lt;\varepsilon.\]
      <p>This proves the full definition with integral \(L\).</p>
    </div>
  </details>
</section>

<section class="result" id="two-tests">
  <h3>Examples 7.2.2. A single jump and dense jumps</h3>
  <p><strong>(a)</strong> The function \(g=2\) on \([0,1]\) and \(g=3\) on \((1,3]\) satisfies the criterion.</p>
  <p><strong>(b)</strong> The function \(D\) equal to \(1\) at rationals and \(0\) at irrationals in \([0,1]\) fails it.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.2.2</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> Example 7.1.4 gives \(|S(g,P)-8|\le\|P\|\). Hence the two sums differ by at most \(\|P\|+\|Q\|\). Use \(\eta=\varepsilon/2\).</p>
      <p><strong>(b)</strong> In every positive-length cell choose a rational tag for \(P\) and an irrational one for \(Q\). The sums differ by \(1\) even when both meshes are arbitrarily small.</p>
    </div>
  </details>
</section>

<section class="result" id="squeeze">
  <h3>Theorem 7.2.3. Squeeze theorem</h3>
  <p>We have \(f\in\mathcal R[a,b]\) if and only if for every \(\varepsilon&gt;0\) there exist integrable \(\alpha,\omega\) on \([a,b]\) satisfying</p>
  \[\alpha\le f\le\omega,\qquad \int_a^b(\omega-\alpha)&lt;\varepsilon.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.2.3</span></summary>
    <div class="proof">
      <p>If \(f\) is integrable use \(\alpha=\omega=f\). In the reverse direction choose bounds with integral gap below \(\varepsilon/3\). Choose a common mesh bound giving errors below \(\varepsilon/3\) for the two known integrals. For every partition satisfying the bound,</p>
      \[\int_a^b\alpha-\varepsilon/3&lt;S(\alpha,P)\le S(f,P)\le S(\omega,P)&lt;\int_a^b\omega+\varepsilon/3.\]
      <p>The outer interval has length less than \(\varepsilon\). Any two such sums satisfy the Cauchy criterion.</p>
    </div>
  </details>
</section>

## Step functions {#steps}

<p>A <strong>step function</strong> is constant on each open cell of some finite partition. The values at the division points may be chosen separately. We use \(\mathbf1_J\) for the function equal to \(1\) on \(J\) and zero off \(J\).</p>

<section class="result" id="indicator">
  <h3>Lemma 7.2.4. Length as an integral</h3>
  <p>If \(J\subseteq[a,b]\) is an interval with endpoints \(c\le d\), then \(\mathbf1_J\) is integrable and \(\int_a^b\mathbf1_J=d-c\), regardless of endpoint inclusion.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 7.2.4</span></summary>
    <div class="proof">
      <p>For \([c,d]\) the sum is the width of the cells tagged there. This differs from \(d-c\) by at most \(2\|P\|\), since only points within a mesh width of an endpoint can be assigned to the wrong side. Equivalently, the width lies between \(d-c-2\|P\|\) and \(d-c+2\|P\|\) by Exercise 7.1.13. Changing endpoint values preserves the integral by Theorem 7.1.3.</p>
    </div>
  </details>
</section>

<section class="result" id="step-integrals">
  <h3>Theorem 7.2.5. Integrating a step function</h3>
  <p>If \(\varphi\) takes the value \(k_i\) on each \((x_{i-1},x_i)\), then it is integrable and</p>
  \[\int_a^b\varphi=\sum_i k_i(x_i-x_{i-1}).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.2.5</span></summary>
    <div class="proof">
      <p>Write \(\varphi\) as the sum of \(k_i\mathbf1_{(x_{i-1},x_i)}\) and the endpoint terms \(\varphi(x_j)\mathbf1_{\{x_j\}}\). Apply linearity and Lemma 7.2.4. The singleton terms have integral zero.</p>
    </div>
  </details>
</section>

<section class="result" id="stairs">
  <h3>Examples 7.2.6. Computing with steps</h3>
  <p><strong>(a)</strong> For the jump function \(g\) above, \(\int_0^3 g=8\).</p>
  <p><strong>(b)</strong> Lower and upper steps on an equal partition of \([0,1]\) give \(\int_0^1 x\,dx=1/2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.2.6</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> The widths are \(1,2\) and the heights are \(2,3\), giving \(2\cdot1+3\cdot2=8\).</p>
      <p><strong>(b)</strong> On the \(i\)th cell take the left and right endpoint values \((i-1)/n\) and \(i/n\) as bounds. At shared endpoints assign either adjacent pair. Their integrals are</p>
      \[\frac1{n^2}\sum_{i=1}^n(i-1)=\frac{n-1}{2n},\qquad \frac1{n^2}\sum_{i=1}^n i=\frac{n+1}{2n}.\]
      <p>The gap \(1/n\) tends to zero, proving integrability by squeezing. The two values approach \(1/2\), so order preservation identifies the integral.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="stairs-gap" title="Counting the gaps"
  problem="For the identity on \([0,1]\) use an arbitrary partition with widths \(w_i\). What is the integrated difference of the right and left steps?"
  hint="The height difference on the \(i\)th interval equals its width."
  solution="The gap is \(\sum_i w_i^2\le(\max_i w_i)\sum_i w_i=\|P\|\). Unequal cells also work."
%}

## Continuous and monotone functions {#classes}

<section class="result" id="continuous">
  <h3>Theorem 7.2.7. Continuous functions</h3>
  <p>A continuous \(f\) on \([a,b]\) is Riemann integrable.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.2.7</span></summary>
    <div class="proof">
      <p>Uniform continuity supplies \(\delta&gt;0\) such that two values of \(f\) differ by less than \(\varepsilon/(b-a)\) when their arguments are less than \(\delta\) apart. Partition with mesh below \(\delta\). On each closed cell \(f\) attains its minimum and maximum. Use them for the lower and upper steps, taking either adjacent pair at shared points. Each gap is below \(\varepsilon/(b-a)\). Multiplication by the widths and summation give integral gap below \(\varepsilon\). Apply Theorem 7.2.3.</p>
    </div>
  </details>
</section>

<section class="result" id="monotone">
  <h3>Theorem 7.2.8. Monotone functions</h3>
  <p>Every monotone \(f\) on \([a,b]\) is Riemann integrable, even if it has jumps.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.2.8</span></summary>
    <div class="proof">
      <p>For increasing \(f\) use left and right endpoint values for the two steps. Their integral gap is</p>
      \[\sum_i(f(x_i)-f(x_{i-1}))\Delta x_i\le\|P\|(f(b)-f(a)).\]
      <p>The differences telescope after bounding the widths. Make the mesh smaller than \(\varepsilon/(1+f(b)-f(a))\) and squeeze. For decreasing \(f\), apply the increasing case to \(-f\) and multiply by \(-1\).</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 520 276" role="img" aria-labelledby="step-gap-title step-gap-desc">
    <title id="step-gap-title">Bounding the square function by step functions</title>
    <desc id="step-gap-desc">Four equal subintervals cover the unit interval. On each one a rectangle shows the vertical gap between the left endpoint height and the right endpoint height for x squared. The heights total one.</desc>
    <path d="M56 16V230H485M50 38H61" fill="none" stroke="currentColor" stroke-width="1.3"/>
    <path d="M56 38H456M156 218V230M256 182V230M356 122V230M456 38V230" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4"/>
    <g class="interval">
      <rect x="56" y="218" width="100" height="12" opacity=".16"/><path d="M56 230v-12h100v12Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <rect x="156" y="182" width="100" height="36" opacity=".16"/><path d="M156 218v-36h100v36Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <rect x="256" y="122" width="100" height="60" opacity=".16"/><path d="M256 182v-60h100v60Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
      <rect x="356" y="38" width="100" height="84" opacity=".16"/><path d="M356 122v-84h100v84Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
    </g>
    <path d="M56 230L62.67 229.95L69.33 229.79L76 229.52L82.67 229.15L89.33 228.67L96 228.08L102.67 227.39L109.33 226.59L116 225.68L122.67 224.67L129.33 223.55L136 222.32L142.67 220.99L149.33 219.55L156 218L162.67 216.35L169.33 214.59L176 212.72L182.67 210.75L189.33 208.67L196 206.48L202.67 204.19L209.33 201.79L216 199.28L222.67 196.67L229.33 193.95L236 191.12L242.67 188.19L249.33 185.15L256 182L262.67 178.75L269.33 175.39L276 171.92L282.67 168.35L289.33 164.67L296 160.88L302.67 156.99L309.33 152.99L316 148.88L322.67 144.67L329.33 140.35L336 135.92L342.67 131.39L349.33 126.75L356 122L362.67 117.15L369.33 112.19L376 107.12L382.67 101.95L389.33 96.67L396 91.28L402.67 85.79L409.33 80.19L416 74.48L422.67 68.67L429.33 62.75L436 56.72L442.67 50.59L449.33 44.35L456 38" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <text x="31" y="44">1</text>
    <text x="56" y="256">0</text>
    <text x="156" y="256">¼</text>
    <text x="256" y="256">½</text>
    <text x="356" y="256">¾</text>
    <text x="456" y="256">1</text>
    <text x="206" y="92">y = x²</text>
  </svg>
  <figcaption>For \(x^2\) on \([0,1]\), the four shaded rectangles between the bounding steps have equal width \(1/4\). Their heights add to \(1^2-0^2=1\), so the area between the steps is \(1/4\).</figcaption>
</figure>

## Cutting and rejoining intervals {#additivity}

<section class="result" id="split">
  <h3>Theorem 7.2.9. Additivity theorem</h3>
  <p>For \(a&lt;c&lt;b\), a function is integrable on \([a,b]\) exactly when it is integrable on both \([a,c]\) and \([c,b]\). In that case</p>
  \[\int_a^b f=\int_a^c f+\int_c^b f.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.2.9</span></summary>
    <div class="proof">
      <p>Assume integrability on the whole interval. For two sufficiently fine partitions on the left, append the same sufficiently fine partition on the right. The right sums cancel on subtraction. The Cauchy criterion on the whole therefore gives the criterion on the left. Interchanging sides gives the right integral.</p>
      <p>Conversely, suppose the two integrals exist. Their restrictions have a common absolute bound \(M\). Given \(\varepsilon&gt;0\) choose a mesh threshold sufficient for errors below \(\varepsilon/3\) on both sides, and smaller than \(\varepsilon/[6(M+1)]\). If an arbitrary partition this fine skips \(c\), split the cell containing \(c\) and choose fresh tags for its two pieces. Only that cell’s contribution changes, by at most \(2M\|P\|&lt;\varepsilon/3\). A partition already containing \(c\) needs no change.</p>
      <p>The new sum differs from the proposed sum of integrals by less than \(2\varepsilon/3\). Thus the original sum has error below \(\varepsilon\), proving existence and the formula.</p>
    </div>
  </details>
</section>

<section class="result" id="restrictions">
  <h3>Corollary 7.2.10. Restriction to a subinterval</h3>
  <p>If \(f\in\mathcal R[a,b]\) and \(a\le c&lt;d\le b\), then \(f\in\mathcal R[c,d]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 7.2.10</span></summary>
    <div class="proof">
      <p>Cut at \(c\) when \(c&gt;a\) and keep the right portion. Cut that interval at \(d\) when \(d&lt;b\) and keep the left portion. Each cut preserves integrability by Theorem 7.2.9.</p>
    </div>
  </details>
</section>

<section class="result" id="finite-splitting">
  <h3>Corollary 7.2.11. A finite decomposition</h3>
  <p>For \(f\in\mathcal R[a,b]\) and \(a=c_0&lt;c_1&lt;\cdots&lt;c_m=b\), every restriction to a cell is integrable and</p>
  \[\int_a^b f=\sum_{i=1}^m\int_{c_{i-1}}^{c_i} f.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 7.2.11</span></summary>
    <div class="proof">
      <p>The restriction assertion follows from Corollary 7.2.10. For one cell the formula is immediate. Splitting at \(c_{m-1}\) reduces the first portion to the formula for \(m-1\) cells and adds the final integral. Induction finishes the proof.</p>
    </div>
  </details>
</section>

## Reversing the limits {#orientation}

<section class="result" id="orientation-rule">
  <h3>Definition 7.2.12. Oriented integrals</h3>
  <p>For \(u&lt;v\) with \(f\) integrable on \([u,v]\) define \(\int_v^u f=-\int_u^v f\). At any point set \(\int_u^u f=0\).</p>
</section>

<section class="result" id="any-order">
  <h3>Theorem 7.2.13. Additivity in any order</h3>
  <p>For \(\alpha,\beta,\gamma\in[a,b]\) and \(f\in\mathcal R[a,b]\) we have</p>
  \[\int_\alpha^\beta f=\int_\alpha^\gamma f+\int_\gamma^\beta f.\]
  <p>More generally, existence of any two of these integrals implies existence of the third and the identity.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.2.13</span></summary>
    <div class="proof">
      <p>With coincident points this follows from the conventions above. Otherwise write the three points in order \(u&lt;v&lt;w\). If the integral on \([u,w]\) exists, both shorter ones exist by restriction. If the two shorter integrals exist, the longer exists by additivity. Thus in all cases the integral on \([u,w]\) exists. Set \(A(x)=\int_u^x f\). Additivity in increasing order and reversal give \(\int_s^t f=A(t)-A(s)\) for every pair of the three points. Cancel \(A(\gamma)\) in the sum.</p>
    </div>
  </details>
</section>
