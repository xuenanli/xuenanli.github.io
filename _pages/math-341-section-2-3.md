---
layout: lecture-note
permalink: /teaching/math-341/section-2-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "2.3"
title: The Completeness Property of ℝ
reading: Bartle & Sherbert, §2.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=52
exercise_set: math341_section_2_3
exercise_source: Bartle & Sherbert, §2.3, pp. 39–40
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=55
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#bounds">Upper and lower bounds</a></li>
    <li><a href="#supremum-tests">Testing a candidate supremum</a></li>
    <li><a href="#examples">Examples and endpoints</a></li>
    <li><a href="#completeness">Completeness of ℝ</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Does removing the largest point of $$[0,1]$$ change its least upper bound? For every $$x\in[0,1)$$, the midpoint $$(x+1)/2$$ is larger than $$x$$ and still belongs to the interval. There is no largest element left. Yet $$1$$ is still the smallest number that bounds the entire interval from above.

<figure class="number-line">
  <svg viewBox="0 0 520 130" role="img" aria-labelledby="endpoints-title endpoints-desc">
    <title id="endpoints-title">Two intervals with the same supremum</title>
    <desc id="endpoints-desc">Both intervals start at zero and end at one. The upper interval includes one. The lower interval omits one. Both have least upper bound one.</desc>
    <g stroke="currentColor" fill="none" stroke-width="1.2">
      <path d="M84 30H490m-8-4 8 4-8 4M84 94H424M436 94H490m-8-4 8 4-8 4"/>
    </g>
    <g class="interval">
      <path d="M144 30H430M144 94H424" stroke="currentColor" stroke-width="4"/>
      <circle cx="144" cy="30" r="6"/><circle cx="430" cy="30" r="6"/>
      <circle cx="144" cy="94" r="6"/><circle cx="430" cy="94" r="6" stroke="currentColor" stroke-width="2.2" fill="none"/>
    </g>
    <text x="42" y="36">[0, 1]</text><text x="42" y="100">[0, 1)</text>
    <text x="144" y="59">0</text><text x="430" y="59">1</text>
    <text x="144" y="123">0</text><text x="430" y="123">1</text>
  </svg>
  <figcaption>Both intervals have supremum \(1\). Only the first has a maximum.</figcaption>
</figure>

## Upper and lower bounds {#bounds}

<div class="lecture-covered">
  <section class="result" id="bounded-sets">
    <h3>Definition 2.3.1. Bounds</h3>
    <p>Let \(S\) be a nonempty subset of \(\mathbb R\).</p>
    <ul>
      <li>An <em>upper bound</em> is a real number \(u\) with \(s\le u\) for every \(s\in S\). If such a \(u\) exists, \(S\) is <em>bounded above</em>.</li>
      <li>A <em>lower bound</em> is a real number \(w\) with \(w\le s\) for every \(s\in S\). If such a \(w\) exists, \(S\) is <em>bounded below</em>.</li>
      <li>A set is <em>bounded</em> if it has both kinds of bounds. Otherwise it is <em>unbounded</em>.</li>
    </ul>
  </section>
  <section class="result" id="supremum-infimum">
    <h3>Definition 2.3.2. Supremum and infimum</h3>
    <p>The <em>supremum</em> \(u=\sup S\) is an upper bound of \(S\) satisfying \(u\le v\) for every upper bound \(v\) of \(S\). It is the <em>least upper bound</em>.</p>
    <p>The <em>infimum</em> \(w=\inf S\) is a lower bound of \(S\) satisfying \(v\le w\) for every lower bound \(v\) of \(S\). It is the <em>greatest lower bound</em>.</p>
    <p>If \(\sup S\in S\), it is the <em>maximum</em> of \(S\). If \(\inf S\in S\), it is the <em>minimum</em> of \(S\).</p>
  </section>
</div>

{% include math341-figure.html
  number="2.3.1" pdf_page="53" width="1626" height="402"
  alt="Four separated portions of a set S on the real line. The ray of lower bounds ends at inf S, and the ray of upper bounds starts at sup S."
  caption="Every lower bound lies at or to the left of \(\inf S\). Every upper bound lies at or to the right of \(\sup S\)."
%}

<section class="result" id="uniqueness">
  <h3>Why are these bounds unique?</h3>
  <p>If \(u_1\) and \(u_2\) are both least upper bounds, then \(u_1\le u_2\) because \(u_2\) is an upper bound. Interchanging the roles gives \(u_2\le u_1\). Hence \(u_1=u_2\). The same argument with inequalities reversed proves uniqueness of the infimum.</p>
</section>

{% include practice-problem.html
  id="one-sided" title="Bounds on one side"
  problem="List all upper bounds of \(S=\{x\in\mathbb R:x<3\}\). Does \(S\) have a lower bound?"
  hint="Test a candidate \(v<3\) against the midpoint of \(v\) and \(3\)."
  solution="Every \(v\ge3\) works. If \(v<3\), then \(v<(v+3)/2<3\), so \(v\) fails. The upper bounds form \([3,\infty)\). For any proposed lower bound \(w\), the number \(\min\{w,3\}-1\) belongs to \(S\) and is smaller than \(w\)."
%}

## Testing a candidate supremum {#supremum-tests}

A proof that $$u=\sup S$$ has two tasks. First show that $$u$$ bounds every element from above. Then show why lowering $$u$$ by any positive amount makes that bound fail.

<section class="result" id="smaller-bounds">
  <h3>Lemma 2.3.3. Ruling out a smaller upper bound</h3>
  <p class="claim">For nonempty \(S\subseteq\mathbb R\), a number \(u\) equals \(\sup S\) if and only if both conditions hold.</p>
  <ol>
    <li>Every \(s\in S\) satisfies \(s\le u\).</li>
    <li>For every \(v&lt;u\), some \(s\in S\) satisfies \(v&lt;s\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 2.3.3</span></summary>
    <div class="proof">
      Suppose \(u=\sup S\). The first condition holds by definition. If every \(s\in S\) satisfied \(s\le v\) for some \(v&lt;u\), then \(v\) would be a smaller upper bound, a contradiction.
      <p>Conversely, the first condition makes \(u\) an upper bound. The second excludes every real number below \(u\) from the set of upper bounds. Hence \(u\) is its least member.</p>
    </div>
  </details>
</section>

<section class="result" id="epsilon-test">
  <h3>Lemma 2.3.4. Approximating the supremum</h3>
  <p class="claim">Let \(u\) be an upper bound of a nonempty set \(S\). Then \(u=\sup S\) exactly when for each \(\varepsilon&gt;0\) we can find an \(s_\varepsilon\in S\) such that</p>
  \[u-\varepsilon&lt;s_\varepsilon\le u.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 2.3.4</span></summary>
    <div class="proof">
      If \(u=\sup S\), apply Lemma 2.3.3 to \(v=u-\varepsilon\). It gives an element \(s_\varepsilon&gt;v\), and the upper bound gives \(s_\varepsilon\le u\).
      <p>Conversely, take any \(v&lt;u\) and choose \(\varepsilon=u-v&gt;0\). The assumed condition produces \(s_\varepsilon&gt;u-\varepsilon=v\). Lemma 2.3.3 now applies.</p>
    </div>
  </details>
</section>

{% include math341-figure.html
  number="2.3.2" pdf_page="55" width="1311" height="306"
  alt="The set S has supremum u. A point of S marked s sub epsilon lies to the right of u minus epsilon, between that mark and u."
  caption="For \(u=\sup S\), even a small decrease to \(u-\varepsilon\) leaves some point \(s_\varepsilon\in S\) above the proposed bound."
%}

In the language of [§2.2]({{ '/teaching/math-341/section-2-2/' | relative_url }}#neighborhoods), every neighborhood of the supremum meets $$S$$. The point you choose may depend on the radius.

{% include practice-problem.html
  id="quantifiers" title="Does the order of the quantifiers matter?"
  problem="Suppose a single \(s\in S\) satisfies \(u-\varepsilon<s\le u\) for every \(\varepsilon>0\), where \(u\) is an upper bound. What stronger conclusion follows?"
  hint="If \(s<u\), try \(\varepsilon=u-s\)."
  solution="If \(s<u\), the given inequality with \(\varepsilon=u-s\) would say \(s<s\). Thus \(s=u\). Since \(s\in S\), the upper bound is attained and \(u=\max S\)."
%}

## Examples and endpoints {#examples}

<section class="result" id="attainment">
  <h3>Examples 2.3.5. When are the bounds attained?</h3>
  <ol type="a">
    <li><strong>A finite set.</strong> For \(F=\{-3,1,4\}\), we have \(\inf F=-3\) and \(\sup F=4\). Both are elements of \(F\).</li>
    <li><strong>A closed interval.</strong> In \([0,1]\), the endpoints are its minimum and maximum. They are also its infimum and supremum.</li>
    <li><strong>An open interval.</strong> In \((0,1)\), the infimum is \(0\) and the supremum is \(1\). Neither belongs to the interval.</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> for the open interval</span></summary>
    <div class="proof">
      By definition, \(0\) and \(1\) bound the interval from below and above. Given \(\varepsilon&gt;0\), put
      \[h=\min\{\varepsilon/2,1/2\}.\]
      Then \(0&lt;h&lt;\varepsilon\) and \(h\le 1/2\). Thus \(1-h\in(0,1)\) and \(1-\varepsilon&lt;1-h\). Lemma 2.3.4 gives \(\sup(0,1)=1\).
      <p>For any proposed lower bound \(w&gt;0\), use the same construction with \(\varepsilon=w\). The point \(h\in(0,1)\) lies below \(w\). This gives \(\inf(0,1)=0\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="missing-endpoint" title="A half-open interval"
  problem="For \(S=(-2,5]\), find the infimum, supremum, minimum and maximum whenever they exist. Justify the missing endpoint using Lemma 2.3.3 with inequalities reversed."
  hint="For \(v>-2\), first choose the smaller of \(v\) and \(5\). Then take its midpoint with \(-2\)."
  solution="The maximum and supremum are both \(5\). Every element exceeds \(-2\). For any \(v>-2\), let \(m=\min\{v,5\}\). The midpoint \((-2+m)/2\) belongs to \(S\) and lies below \(v\). Thus \(\inf S=-2\). Since \(-2\) is excluded, there is no minimum."
%}

## Completeness of ℝ {#completeness}

So far we have tested candidates for the least upper bound. How do we know that a candidate exists for an arbitrary nonempty set that is bounded above?

<section class="result lecture-covered" id="supremum-property">
  <h3>2.3.6. The completeness property of ℝ</h3>
  <p>If \(\varnothing\ne S\subseteq\mathbb R\) is bounded above, then there is a real number \(u=\sup S\).</p>
  <p>This is the <em>least upper bound property</em>. We take it as an axiom. Together with the field and order axioms from §2.1, it makes \(\mathbb R\) a <em>complete ordered field</em>.</p>
</section>

Both hypotheses matter. Every number bounds the empty set above, so there is no least upper bound. The set $$\mathbb R$$ itself has no upper bound, since any proposed bound $$u$$ is exceeded by $$u+1$$.

<section class="result" id="infimum-property">
  <h3>Consequence. Existence of the infimum</h3>
  <p class="claim">If \(S\subseteq\mathbb R\) is nonempty and bounded below, then \(\inf S\) exists. With \(-S=\{-s:s\in S\}\), we have</p>
  \[\inf S=-\sup(-S).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of the infimum property</span></summary>
    <div class="proof">
      A lower bound \(w\) of \(S\) gives an upper bound \(-w\) of \(-S\). Since \(-S\) is nonempty, completeness supplies \(u=\sup(-S)\).
      <p>For every \(s\in S\), we have \(-s\le u\), so \(-u\le s\). Thus \(-u\) is a lower bound. For any lower bound \(w\), the inequality \(u\le-w\) gives \(w\le-u\). Hence \(-u\) is the greatest lower bound.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="infimum-test" number="14" title="Approximating from above"
  problem="Let \(w\) be a lower bound of a nonempty set \(S\). Show that \(w=\inf S\) exactly when for every \(\varepsilon>0\) there is \(t\in S\) with \(w\le t<w+\varepsilon\)."
  hint="Write the supremum test for \(-S\) and the upper bound \(-w\)."
  solution="By the infimum property, \(w=\inf S\) exactly when \(-w=\sup(-S)\). Lemma 2.3.4 asks that for each \(\varepsilon>0\) there be some \(-t\in -S\) with \(-w-\varepsilon<-t\le -w\). Multiplying by \(-1\) gives precisely \(w\le t<w+\varepsilon\)."
%}

<section class="result" id="rational-gap">
  <h3>Example. A gap in the rational numbers</h3>
  <p>The rational numbers obey the field and order axioms. Consider the set</p>
  \[A=\{q\in\mathbb Q:q\ge0,\ q^2&lt;2\}.\]
  <p>It contains \(1\) and has upper bound \(2\). Completeness guarantees a real supremum. Can a rational number be the least <em>rational</em> upper bound?</p>
  <details>
    <summary><span>Show</span><span>Hide</span> argument<span class="proof-label"> for the gap in the rationals</span></summary>
    <div class="proof">
      Suppose \(r\in\mathbb Q\) is the least rational upper bound. Then \(r\ge1\). By <a href="{{ '/teaching/math-341/section-2-1/' | relative_url }}#irrationality">Theorem 2.1.4</a>, \(r^2\ne2\). To test the two remaining cases, take the positive rational number
      \[t=r+\frac{2-r^2}{r+2}=\frac{2r+2}{r+2}.\]
      Expanding the square gives
      \[t^2-2=\frac{2(r^2-2)}{(r+2)^2}.\]
      <p>If \(r^2&lt;2\), then \(t&gt;r\) and \(t^2&lt;2\). Thus \(t\in A\) exceeds the proposed upper bound.</p>
      <p>If \(r^2&gt;2\), then \(t&lt;r\) and \(t^2&gt;2\). Every \(q\in A\) satisfies \(0\le q&lt;t\) by comparison of squares. Thus \(t\) is a smaller rational upper bound.</p>
      <p>Both cases give a contradiction. The set \(A\) therefore has no supremum in \(\mathbb Q\).</p>
    </div>
  </details>
</section>
