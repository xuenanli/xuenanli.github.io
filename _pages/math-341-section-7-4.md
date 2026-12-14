---
layout: lecture-note
permalink: /teaching/math-341/section-7-4/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "7.4"
title: The Darboux Integral
reading: Bartle & Sherbert, §7.4
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=241
exercise_set: math341_section_7_4
exercise_source: Bartle & Sherbert, §7.4, p. 233
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=249
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#bounds">Bounds on a partition</a></li>
    <li><a href="#integrals">Lower and upper integrals</a></li>
    <li><a href="#examples">Examples on simple partitions</a></li>
    <li><a href="#criterion">Making the gap small</a></li>
    <li><a href="#equivalence">Agreement with the Riemann integral</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>For \(f(x)=x^2\) on \([0,1]\), four equal cells and left tags give \(7/32\). Right tags give \(15/32\). Since \(f\) increases, every other choice of tags produces a sum between them. Can we make this whole interval of possible answers as short as we like?</p>

<figure class="number-line">
  <svg viewBox="0 0 520 236" role="img" aria-labelledby="darboux-title darboux-desc">
    <title id="darboux-title">Lower and upper rectangles for the square function</title>
    <desc id="darboux-desc">The left panel shows four rectangles using left endpoint heights. The first has zero height. The right panel shows four taller rectangles using right endpoint heights.</desc>
    <g class="interval">
      <g stroke="currentColor" stroke-width="1.5" fill-opacity=".15">
        <path d="M86 180V170H136V180Z M136 180V140H186V180Z M186 180V90H236V180Z"/>
        <path d="M292 180V170H342V180Z M342 180V140H392V180Z M392 180V90H442V180Z M442 180V20H492V180Z"/>
      </g>
    </g>
    <g fill="none" stroke="currentColor">
      <path d="M36 10V180H245 M292 10V180H501 M86 180V185 M136 180V185 M186 180V185 M342 180V185 M392 180V185 M442 180V185"/>
      <path stroke-width="2.3" d="M36 180Q136 180 236 20 M292 180Q392 180 492 20"/>
    </g>
    <text x="36" y="201">0</text><text x="236" y="201">1</text><text x="292" y="201">0</text><text x="492" y="201">1</text>
    <text x="136" y="221">Lower sum</text><text x="392" y="221">Upper sum</text>
  </svg>
  <figcaption>Each width is \(1/4\). The gap between the two sums is \(1/4\), the total area gained when each rectangle reaches the higher endpoint.</figcaption>
</figure>

## Bounds on a partition {#bounds}

<p>Fix a bounded function \(f\) on \([a,b]\), \(a&lt;b\). For a partition \(P=(x_0,\ldots,x_n)\) put \(I_i=[x_{i-1},x_i]\), \(w_i=x_i-x_{i-1}\), \(m_i=\inf_{I_i}f\) and \(M_i=\sup_{I_i}f\). Use both endpoints in each cell. The <strong>lower and upper sums</strong> are</p>
<div>\[L(f,P)=\sum_i m_iw_i,\qquad U(f,P)=\sum_i M_iw_i.\]</div>
<p>The infimum or supremum may fail to be attained. A Darboux sum therefore need not be a tagged sum.</p>

<section class="result" id="ordered">
  <h3>Lemma 7.4.1. A single partition</h3>
  <p>For every \(P\) we have \(L(f,P)\le U(f,P)\). Any Riemann sum using these partition points lies between the two.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 7.4.1</span></summary>
    <div class="proof">
      <p>Every tag satisfies \(m_i\le f(t_i)\le M_i\). Multiply by the positive width \(w_i\) and sum over the cells to obtain both assertions.</p>
    </div>
  </details>
</section>

<p>A partition \(Q\) is a <strong>refinement</strong> of \(P\) if it contains every division point of \(P\). A smaller mesh alone does not imply refinement.</p>

<section class="result" id="refinement">
  <h3>Lemma 7.4.2. What happens when points are inserted</h3>
  <p>For \(Q\) refining \(P\) we have</p>
  \[L(f,P)\le L(f,Q)\le U(f,Q)\le U(f,P).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 7.4.2</span></summary>
    <div class="proof">
      <p>Consider each old cell separately. On a smaller cell inside it the infimum can only rise and the supremum can only fall. Since the new widths sum to the old width, the total lower contribution from these cells is at least the old contribution, and the total upper contribution is at most the old one. Sum over the old cells and apply Lemma 7.4.1 to \(Q\).</p>
    </div>
  </details>
</section>

<section class="result" id="common">
  <h3>Lemma 7.4.3. A lower sum versus any upper sum</h3>
  <p>For arbitrary partitions \(P,Q\) one has \(L(f,P)\le U(f,Q)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 7.4.3</span></summary>
    <div class="proof">
      <p>Sort the distinct points of \(P\cup Q\) to form \(R\). It refines both partitions, so</p>
      \[L(f,P)\le L(f,R)\le U(f,R)\le U(f,Q).\]
    </div>
  </details>
</section>

{% include practice-problem.html
  id="refining" title="Mesh and refinement"
  problem="On \([0,1]\), do three equal cells refine two equal cells? Find a common refinement with as few points as possible."
  hint="Check whether the midpoint survives."
  solution="The mesh drops from \(1/2\) to \(1/3\), but the midpoint is missing. The smallest common refinement has points \(0,1/3,1/2,2/3,1\)."
%}

## Lower and upper integrals {#integrals}

<section class="result" id="lower-upper">
  <h3>Definition 7.4.4. Optimizing the bounds</h3>
  <p>The <strong>lower integral</strong> is the supremum of all lower sums. The <strong>upper integral</strong> is the infimum of all upper sums. Both range over all partitions of \([a,b]\).</p>
  \[L(f)=\sup_P L(f,P),\qquad U(f)=\inf_P U(f,P).\]
</section>

<section class="result" id="existence">
  <h3>Theorem 7.4.5. Existence and order</h3>
  <p>For bounded \(f\) these two numbers exist in \(\mathbb R\) and satisfy \(L(f)\le U(f)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.4.5</span></summary>
    <div class="proof">
      <p>If \(|f|\le B\) then all sums lie in \([-B(b-a),B(b-a)]\). The collections are nonempty since \((a,b)\) is a partition. Completeness gives a real supremum for the lower sums and a real infimum for the upper sums. Fix any \(Q\). Lemma 7.4.3 says \(U(f,Q)\) bounds every lower sum from above. Hence \(L(f)\le U(f,Q)\). Take the infimum over \(Q\).</p>
    </div>
  </details>
</section>

<section class="result" id="darboux">
  <h3>Definition 7.4.6. Darboux integrability</h3>
  <p>A bounded \(f\) is Darboux integrable if \(L(f)=U(f)\). Their common value, denoted by \(\int_a^b f\), is the Darboux integral. It is then the only number lying between the lower and upper sums for every partition.</p>
</section>

## Examples on simple partitions {#examples}

<section class="result" id="elementary">
  <h3>Examples 7.4.7. Four patterns of behavior</h3>
  <p><strong>(a)</strong> A constant \(c\) on \([a,b]\) has Darboux integral \(c(b-a)\).</p>
  <p><strong>(b)</strong> On \([0,3]\), put \(g=2\) on \([0,1]\) and \(g=3\) on \((1,3]\). Its integral is \(8\).</p>
  <p><strong>(c)</strong> The identity on \([0,1]\) has integral \(1/2\).</p>
  <p><strong>(d)</strong> The rational indicator on \([0,1]\) has lower integral zero and upper integral one.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 7.4.7</span></summary>
    <div class="proof">
      <p><strong>(a)</strong> Both sums use the same height \(c\) on every cell, giving \(c\sum_i w_i=c(b-a)\).</p>
      <p><strong>(b)</strong> For \(0&lt;r&lt;2\) take \(P=(0,1,1+r,3)\). Only \([1,1+r]\) sees both values. Its two heights give</p>
      \[8-r=L(g,P)\le L(g)\le U(g)\le U(g,P)=8.\]
      <p>Let \(r\downarrow0\).</p>
      <p><strong>(c)</strong> For \(n\) equal cells of width \(1/n\), the lower and upper sums respectively equal</p>
      \[\frac{0+1+\cdots+(n-1)}{n^2}=\frac{n-1}{2n},\qquad \frac{1+\cdots+n}{n^2}=\frac{n+1}{2n}.\]
      <p>Both integrals are between these bounds for every \(n\), so they equal \(1/2\).</p>
      <p><strong>(d)</strong> Every cell contains rational and irrational points, giving infimum zero and supremum one. Every partition has the same gap \(1\).</p>
    </div>
  </details>
</section>

## Making the gap small {#criterion}

<p>The <strong>oscillation</strong> on a cell is \(M_i-m_i\). The gap between the sums weights each oscillation by the length of the cell.</p>
<div>\[U(f,P)-L(f,P)=\sum_i(M_i-m_i)w_i.\]</div>

<section class="result" id="gap">
  <h3>Theorem 7.4.8. Integrability criterion</h3>
  <p>A bounded function is Darboux integrable exactly when for each \(\varepsilon&gt;0\) some partition \(P\) has \(U(f,P)-L(f,P)&lt;\varepsilon\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.4.8</span></summary>
    <div class="proof">
      <p>If the common integral is \(A\), choose \(P_1\) with \(L(f,P_1)&gt;A-\varepsilon/2\) and \(P_2\) with \(U(f,P_2)&lt;A+\varepsilon/2\). The common refinement keeps both estimates by Lemma 7.4.2. Its gap is below \(\varepsilon\).</p>
      <p>Conversely every partition satisfies \(0\le U(f)-L(f)\le U(f,P)-L(f,P)\). If the right side can be made arbitrarily small, the left difference must vanish.</p>
    </div>
  </details>
</section>

<section class="result" id="sequences">
  <h3>Corollary 7.4.9. A sequence of successful partitions</h3>
  <p>For bounded \(f\), suppose \(U(f,P_n)-L(f,P_n)\to0\). Then \(f\) is Darboux integrable and</p>
  \[\lim_n L(f,P_n)=\int_a^b f=\lim_n U(f,P_n).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 7.4.9</span></summary>
    <div class="proof">
      <p>For each tolerance the sequence supplies a partition meeting the criterion. The resulting integral is between each pair of sums, so its distance from either sum is at most the gap. Both distances tend to zero.</p>
    </div>
  </details>
</section>

<section class="result" id="classes">
  <h3>Theorem 7.4.10. Continuous or monotone functions</h3>
  <p>Every continuous function and every monotone function on \([a,b]\) is Darboux integrable.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.4.10</span></summary>
    <div class="proof">
      <p>A continuous function is bounded and uniformly continuous. For a sufficiently small mesh, its maximum and minimum on each cell differ by less than \(\varepsilon/(b-a)\). The gap is therefore below \(\varepsilon\).</p>
      <p>A monotone function is bounded by its endpoint values. Each cell oscillation equals \(|f(x_i)-f(x_{i-1})|\). These differences all have the same direction before taking absolute values. Thus the sum of oscillations is \(|f(b)-f(a)|\) and the gap is at most \(\|P\||f(b)-f(a)|\). Both cases satisfy Theorem 7.4.8.</p>
    </div>
  </details>
</section>

## Agreement with the Riemann integral {#equivalence}

<section class="result" id="equivalence-theorem">
  <h3>Theorem 7.4.11. Equivalence theorem</h3>
  <p>A real function on \([a,b]\) is Darboux integrable exactly when it is Riemann integrable. The values agree.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.4.11</span></summary>
    <div class="proof">
      <p>Suppose first that the Darboux integral exists. For a partition with gap below \(\varepsilon\), define lower and upper step functions taking heights \(m_i,M_i\) on each open cell and both taking the actual value of \(f\) at partition points. They bound \(f\) and their Riemann integrals are \(L(f,P)\) and \(U(f,P)\) by Theorem 7.2.5. The squeeze theorem gives Riemann integrability. The same step bounds on any partition show that the Riemann integral lies between every pair of sums, hence equals the Darboux integral.</p>
      <p>Conversely let the Riemann integral be \(A\). Theorem 7.1.6 gives boundedness. Choose a partition fine enough that every tagging has error below \(\varepsilon/4\). Put \(\eta=\varepsilon/[4(b-a)]\). On each cell choose one tag with \(f\)-value greater than \(M_i-\eta\) and another with value below \(m_i+\eta\). Such tags exist by the definitions of supremum and infimum. Their two sums satisfy</p>
      \[U(f,P)-\varepsilon/4&lt;S_+&lt;A+\varepsilon/4,\qquad A-\varepsilon/4&lt;S_-&lt;L(f,P)+\varepsilon/4.\]
      <p>It follows that \(U(f,P)-L(f,P)&lt;\varepsilon\). Theorem 7.4.8 proves Darboux integrability and the first direction identifies the value.</p>
    </div>
  </details>
</section>
