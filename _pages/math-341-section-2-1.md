---
layout: lecture-note
permalink: /teaching/math-341/section-2-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "2.1"
title: The Algebraic and Order Properties of ℝ
reading: Bartle & Sherbert, §2.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=39
exercise_set: math341_section_2_1
exercise_source: Bartle & Sherbert, §2.1, pp. 30–31
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=46
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#algebraic-properties">Algebraic properties</a></li>
    <li><a href="#rational-and-irrational-numbers">Rational and irrational numbers</a></li>
    <li><a href="#order-properties">Order properties</a></li>
    <li><a href="#inequalities">Inequalities</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Why does multiplying both sides of an inequality by a negative number reverse its direction? Consider first what happens when the multiplier is $$-1$$.

<figure class="reflection">
  <svg viewBox="0 0 520 112" role="img" aria-labelledby="reflection-title reflection-desc">
    <title id="reflection-title">Reflection across zero</title>
    <desc id="reflection-desc">For zero less than a less than b, multiplication by negative one maps a to negative a and b to negative b. Negative b lies to the left of negative a.</desc>
    <defs>
      <marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0 0 7 3.5 0 7 1.5 3.5Z" fill="currentColor"/>
      </marker>
    </defs>
    <path d="M10 77H510" stroke="currentColor" stroke-width="1.2" marker-end="url(#arrow)"/>
    <path d="M260 69V85" stroke="currentColor" stroke-width="1.4"/>
    <g class="images">
      <path d="M440 69C420 -9 100 -9 80 69M336 69C323 22 197 22 184 69" stroke="currentColor" stroke-width="1.5" fill="none"/>
      <path d="M76 59 80 70 88 62M180 59 184 70 192 62" stroke="currentColor" stroke-width="1.7" fill="none"/>
      <circle cx="80" cy="77" r="4"/>
      <circle cx="184" cy="77" r="4"/>
      <text x="80" y="103">−b</text>
      <text x="184" y="103">−a</text>
    </g>
    <circle cx="336" cy="77" r="4"/>
    <circle cx="440" cy="77" r="4"/>
    <text x="260" y="103" font-style="normal">0</text>
    <text x="336" y="103">a</text>
    <text x="440" y="103">b</text>
  </svg>
  <figcaption>Reflection across zero sends \(0&lt;a&lt;b\) to \(-b&lt;-a&lt;0\).</figcaption>
</figure>

## Algebraic properties

<section class="result lecture-covered" id="field-axioms">
  <h3>2.1.1. Field axioms</h3>
  <p>Addition and multiplication on \(\mathbb{R}\) satisfy the following laws for all real \(a,b,c\). Together they make \(\mathbb{R}\) a <em>field</em>.</p>
  <ul>
    <li><strong>Commutativity.</strong> \(a+b=b+a\) and \(ab=ba\).</li>
    <li><strong>Associativity.</strong> \((a+b)+c=a+(b+c)\) and \((ab)c=a(bc)\).</li>
    <li><strong>Identities.</strong> There are distinct elements \(0\) and \(1\) with \(a+0=a\) and \(a\cdot1=a\).</li>
    <li><strong>Inverses.</strong> Every \(a\) has an additive inverse \(-a\) with \(a+(-a)=0\). For \(a\ne0\), there is a multiplicative inverse \(a^{-1}\) with \(aa^{-1}=1\).</li>
    <li><strong>Distributivity.</strong> \(a(b+c)=ab+ac\).</li>
  </ul>
  <p>Subtraction means adding an inverse, \(a-b=a+(-b)\). For \(b\ne0\), division means multiplying by an inverse, \(a/b=ab^{-1}\).</p>
</section>

<section class="result" id="identities">
  <h3>Theorem 2.1.2. Zero and one</h3>
  <ol type="a" class="claim">
    <li>If \(z+a=a\) for some real \(a\), then \(z=0\).</li>
    <li>If \(ub=b\) for some nonzero real \(b\), then \(u=1\).</li>
    <li>For every real \(a\), \(a\cdot0=0\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.1.2</span></summary>
    <div class="proof">
      (a) Add \(-a\) to both sides of \(z+a=a\). Associativity gives \(z+(a+(-a))=a+(-a)\), so \(z=0\).
      <p>(b) Since \(b\ne0\), multiply \(ub=b\) by \(b^{-1}\). Then \(u(bb^{-1})=bb^{-1}\), so \(u=1\).</p>
      <p>(c) Distributivity gives \[a\cdot0+a=a(0+1)=a.\] Part (a) applies with \(z=a\cdot0\).</p>
    </div>
  </details>
</section>

<section class="result" id="reciprocals">
  <h3>Theorem 2.1.3. Reciprocals and zero products</h3>
  <ol type="a" class="claim">
    <li>If \(a\ne0\) and \(ab=1\), then \(b=a^{-1}\).</li>
    <li>If \(ab=0\), then \(a=0\) or \(b=0\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.1.3</span></summary>
    <div class="proof">
      (a) Multiplying by \(a^{-1}\) isolates \(b\).
      \[b=(a^{-1}a)b=a^{-1}(ab)=a^{-1}.\]
      (b) If \(a=0\), the conclusion holds. Otherwise the same calculation with \(ab=0\) yields \(b=a^{-1}\cdot0=0\) by Theorem 2.1.2(c).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="review-1" title="Zero products by contradiction"
  problem="Suppose \(a,b\in\mathbb{R}\) and \(ab=0\). Prove by contradiction that \(a=0\) or \(b=0\)."
  hint="If both factors are nonzero, what happens when you multiply by \(a^{-1}b^{-1}\)?"
  solution="Suppose both factors are nonzero. Multiplying \(ab=0\) by \(a^{-1}b^{-1}\) and regrouping gives \((a^{-1}a)(b^{-1}b)=0\). Each factor on the left equals \(1\), so \(1=0\), a contradiction. Hence at least one factor is zero."
%}

<section class="result" id="negation">
  <h3>Lemma. Negation and multiplication</h3>
  <p class="claim">For all real \(a,b\), we have \(a\cdot0=0\), \(a(-b)=-(ab)\), and \((-a)(-b)=ab\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma. Negation and multiplication</span></summary>
    <div class="proof">
      The first identity is Theorem 2.1.2(c). By distributivity,
      \[ab+a(-b)=a(b+(-b))=0.\]
      The additive inverse of \(x\) is unique, since \(x+y=0\) implies \(y=(-x)+(x+y)=-x\). Thus \(a(-b)=-(ab)\). Applying this identity twice and using \(-(-x)=x\) gives \((-a)(-b)=ab\).
    </div>
  </details>
</section>

## Rational and irrational numbers

A real number is *rational* if it can be written as $$p/q$$ with $$p,q\in\mathbb{Z}$$ and $$q\ne0$$. The set of all such numbers is $$\mathbb{Q}$$. A real number outside $$\mathbb{Q}$$ is *irrational*.

<section class="result" id="irrationality">
  <h3>Theorem 2.1.4. No rational square equals two</h3>
  <p class="claim">There is no \(r\in\mathbb{Q}\) satisfying \(r^2=2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.1.4</span></summary>
    <div class="proof">
      Suppose \(r=p/q\) in lowest terms and \(r^2=2\). Then \(p^2=2q^2\), so \(p^2\) is even. The square of an odd integer is odd, since \((2k+1)^2=2(2k^2+2k)+1\). Hence \(p\) is even.
      <p>Write \(p=2m\). Substitution gives \(4m^2=2q^2\), so \(q^2=2m^2\). The same argument shows that \(q\) is even. Thus \(p\) and \(q\) share a factor of \(2\), contradicting the choice of lowest terms.</p>
    </div>
  </details>
</section>

Theorem 2.1.4 rules out a rational solution to $$x^2=2$$. The existence of a positive real solution, denoted by $$\sqrt{2}$$, will be established in §2.4.

<aside class="result philosophical-note" id="why-rationality-matters" aria-labelledby="rationality-question">
  <h3 id="rationality-question">Philosophical — Why should we care whether a number is rational?</h3>
  <p>A rational number’s decimal expansion eventually repeats. Storing the initial nonrepeating digits and the shortest repeating block lets us recover any digit. For example, \(1/6=0.1\overline{6}\), so we know immediately that the 101st digit after the decimal point is \(6\).</p>
  <p>An irrational number’s decimal expansion never becomes periodic. The symbol \(\sqrt{2}\) represents the number exactly. To store a decimal approximation, we choose a precision, say 101 decimal places, and compute and save the digits to that precision.</p>
</aside>

## Order properties

<div class="lecture-covered">
  <section class="result" id="order-axioms">
    <h3>2.1.5. Order axioms</h3>
    <p>The positive real numbers form a nonempty set \(P\). If \(x,y\in P\), then \(x+y\in P\) and \(xy\in P\). For every real \(x\), exactly one of the following holds.
    \[x\in P,\qquad x=0,\qquad -x\in P.\]
    This last property is called <em>trichotomy</em>.</p>
  </section>

  <section class="result" id="comparison">
    <h3>Definition 2.1.6. Comparing real numbers</h3>
    <p>For \(a,b\in\mathbb{R}\), define
    \[\begin{aligned}
      a &amp;&gt; b &amp;\iff&amp;\quad a-b\in P,\\
      a &amp;\ge b &amp;\iff&amp;\quad a-b\in P\cup\{0\}.
    \end{aligned}\]
    Equivalently, write \(b&lt;a\) and \(b\le a\), respectively. Applying trichotomy to \(a-b\) gives exactly one of \(a&lt;b\), \(a=b\), or \(a&gt;b\). In particular, \(a\le b\) and \(b\le a\) together imply \(a=b\).</p>
  </section>
</div>

<section class="result" id="order-rules">
  <h3>Theorem 2.1.7. Rules of inequalities</h3>
  <ol type="a" class="claim">
    <li>If \(a&gt;b\) and \(b&gt;c\), then \(a&gt;c\).</li>
    <li>If \(a&gt;b\), then \(a+c&gt;b+c\) for every real \(c\).</li>
    <li>Suppose \(a&gt;b\). If \(c&gt;0\), then \(ca&gt;cb\). If \(c&lt;0\), then \(ca&lt;cb\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.1.7</span></summary>
    <div class="proof">
      (a) Both \(a-b\) and \(b-c\) lie in \(P\). Their sum \(a-c\) lies in \(P\), which gives \(a&gt;c\).
      <p>(b) Adding \(c\) to both terms preserves their difference, since \((a+c)-(b+c)=a-b&gt;0\).</p>
      <p>(c) If \(c&gt;0\), then \(ca-cb=c(a-b)&gt;0\). If \(c&lt;0\), the positive factors are \(-c\) and \(a-b\). Multiplying them gives
      \[cb-ca=(-c)(a-b)&gt;0.\]
      Hence \(ca&lt;cb\). Taking \(c=-1\) explains the reflection in the opening diagram.</p>
    </div>
  </details>
</section>

<section class="result" id="positive-squares">
  <h3>Theorem 2.1.8. Squares and natural numbers</h3>
  <ol type="a" class="claim">
    <li>Every nonzero real \(a\) satisfies \(a^2&gt;0\).</li>
    <li>The multiplicative identity satisfies \(1&gt;0\).</li>
    <li>Every \(n\in\mathbb{N}=\{1,2,3,\ldots\}\) satisfies \(n&gt;0\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.1.8</span></summary>
    <div class="proof">
      (a) If \(a\ne0\), either \(a\) or \(-a\) is positive. Squaring that positive number gives \(a^2\) in either case, by the lemma on negation.
      <p>(b) Since \(1\ne0\), part (a) gives \(1=1^2&gt;0\).</p>
      <p>(c) Part (b) proves the base case. If \(n&gt;0\), then \(n+1&gt;0\) because the sum of two positive numbers is positive. Induction proves the claim.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="review-3" title="Positive squares"
  problem="Use Theorem 2.1.7(c) to prove that \(x^2>0\) for every nonzero real number \(x\)."
  hint="Multiply \(x>0\) or \(x<0\) by \(x\). In which case does the inequality reverse?"
  solution="If \(x>0\), multiplying \(x>0\) by \(x\) preserves the inequality and gives \(x^2>0\). If \(x<0\), multiplying \(x<0\) by \(x\) reverses the inequality and again gives \(x^2>0\). Trichotomy covers every \(x\ne 0\)."
%}

{% include practice-problem.html
  id="review-4" title="The minimum of a quadratic"
  problem="Find the smallest value of \(x^2+6x+10\) for \(x\in\mathbb{R}\). When is it attained?"
  hint="Complete the square and use the fact that every real square is nonnegative."
  solution="Since \(x^2+6x+10=(x+3)^2+1\ge 1\), the minimum is \(1\). It is attained exactly when \(x+3=0\), that is, at \(x=-3\)."
%}

<section class="result" id="halving">
  <h3>Lemma. No least positive real number</h3>
  <p class="claim">For every \(a&gt;0\), there is a smaller positive real number. In fact, \(0&lt;a/2&lt;a\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma. No least positive real number</span></summary>
    <div class="proof">
      Let \(h=a/2\). Then \(h+h=a\). If \(h=0\), the sum is zero. If \(h&lt;0\), adding \(h\) gives \(h+h&lt;h&lt;0\). Both cases contradict \(a&gt;0\). Thus \(h&gt;0\), and adding \(h\) gives \(h&lt;h+h=a\).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="review-2" number="11(b)" title="The midpoint of an interval"
  problem="Suppose \(a<b\). Prove that \(a<\frac{a+b}{2}<b\)."
  hint="Apply the preceding lemma to \(b-a\). What happens when you add \(a\) to all three terms?"
  solution="Since \(b-a>0\), the lemma gives \(0<\frac{b-a}{2}<b-a\). Adding \(a\) gives \(a<a+\frac{b-a}{2}<b\). The middle term equals \(\frac{a+b}{2}\)."
%}

<section class="result" id="epsilon">
  <h3>Theorem 2.1.9. An epsilon test for zero</h3>
  <p class="claim">If a fixed real number \(a\) satisfies \(0\le a&lt;\varepsilon\) for every \(\varepsilon&gt;0\), then \(a=0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.1.9</span></summary>
    <div class="proof">
      Suppose \(a&gt;0\). The lemma gives \(0&lt;a/2&lt;a\). The hypothesis applies in particular to \(\varepsilon=a/2\), so \(a&lt;a/2\), a contradiction. Since \(a\ge0\), only \(a=0\) remains.
    </div>
  </details>
</section>

<section class="result" id="positive-product">
  <h3>Theorem 2.1.10. Positive products</h3>
  <p class="claim">If \(ab&gt;0\), then either \(a&gt;0\) and \(b&gt;0\), or \(a&lt;0\) and \(b&lt;0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.1.10</span></summary>
    <div class="proof">
      Neither factor can be zero. If the factors had opposite signs, multiplying the positive factor by the negative one would give a negative product by Theorem 2.1.7(c). Trichotomy leaves only the two cases in which the signs agree.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="review-5" number="15(b)" title="Comparing reciprocals"
  problem="Assume \(0<a<b\). Prove that \(\frac1b<\frac1a\)."
  hint="Write \(\frac1a-\frac1b\) as a single fraction. Use Theorem 2.1.10 to determine its sign."
  solution="Let \(d=\frac1a-\frac1b\). Then \((ab)d=b-a>0\). By Theorem 2.1.10, \(ab\) and \(d\) have the same sign. Since \(ab>0\), we have \(d>0\), so \(\frac1b<\frac1a\)."
%}

<section class="result" id="negative-product">
  <h3>Corollary 2.1.11. Negative products</h3>
  <p class="claim">If \(ab&lt;0\), then either \(a&lt;0\) and \(b&gt;0\), or \(a&gt;0\) and \(b&lt;0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 2.1.11</span></summary>
    <div class="proof">
      Since \(a(-b)=-(ab)&gt;0\), Theorem 2.1.10 gives the same sign for \(a\) and \(-b\). Thus \(a\) and \(b\) have opposite signs.
    </div>
  </details>
</section>

## Inequalities

<section class="result" id="solving">
  <h3>Examples 2.1.12. Solving inequalities</h3>
  <p>These three examples illustrate the methods in §2.1.12.</p>
  <ol type="a">
    <li><strong>Linear.</strong> Solve \(3-2x&lt;7\).</li>
    <li><strong>Quadratic.</strong> Solve \(x^2-x-6&gt;0\).</li>
    <li><strong>Rational.</strong> Solve \(\dfrac{x-3}{x+2}\le0\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> solutions<span class="proof-label"> for Examples 2.1.12</span></summary>
    <div class="solutions">
      <p>(a) Subtracting \(3\) gives \(-2x&lt;4\). Multiplication by \(-\tfrac12\) reverses the inequality, giving \(x&gt;-2\). At \(x=-2\), the original expression equals \(7\), so the endpoint is excluded.</p>
      <p>(b) Factor the left side as \((x-3)(x+2)\). Both factors are positive for \(x&gt;3\) and both are negative for \(x&lt;-2\). The solution is \(x&lt;-2\) or \(x&gt;3\).</p>
      <p>(c) Exclude \(x=-2\). Multiplication by the positive square \((x+2)^2\) gives \((x-3)(x+2)\le0\). The factors have opposite signs for \(-2&lt;x&lt;3\). Only \(x=3\) gives an admissible zero. Thus \(-2&lt;x\le3\).</p>
    </div>
  </details>
</section>

<section class="result" id="proving">
  <h3>Examples 2.1.13. Proving inequalities</h3>
  <p>The first two examples assume that nonnegative real numbers have nonnegative square roots. Section 2.4 establishes their existence.</p>
  <p><strong>(a) Squares and square roots.</strong> For \(a,b\ge0\),</p>
  \[a&lt;b\iff a^2&lt;b^2\iff\sqrt a&lt;\sqrt b.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> for squares and square roots</span></summary>
    <div class="proof">
      If \(a=b=0\), all three strict inequalities are false. Otherwise \(a+b&gt;0\), so
      \[b^2-a^2=(b-a)(b+a)\]
      has the same sign as \(b-a\). This proves the first equivalence. Applying it to \(\sqrt a\) and \(\sqrt b\) gives \(\sqrt a&lt;\sqrt b\) exactly when \(a&lt;b\).
    </div>
  </details>
  <p><strong>(b) Arithmetic–geometric mean inequality.</strong> For \(a,b&gt;0\),</p>
  \[\sqrt{ab}\le\frac{a+b}{2},\]
  <p>with equality exactly when \(a=b\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of the arithmetic–geometric mean inequality</span></summary>
    <div class="proof">
      The difference between the two means is a nonnegative square divided by two.
      \[\frac{a+b}{2}-\sqrt{ab}=\frac{(\sqrt a-\sqrt b)^2}{2}\ge0.\]
      This difference vanishes precisely when \(\sqrt a=\sqrt b\), or equivalently \(a=b\).
    </div>
  </details>
  <p><strong>(c) Bernoulli’s inequality.</strong> If \(x&gt;-1\) and \(n\in\mathbb{N}\), then</p>
  \[(1+x)^n\ge1+nx.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Bernoulli’s inequality</span></summary>
    <div class="proof">
      Equality holds for \(n=1\). Suppose the inequality holds for \(n=k\). Since \(1+x&gt;0\), multiplying by \(1+x\) preserves the inequality.
      \[\begin{aligned}
      (1+x)^{k+1} &amp;\ge (1+kx)(1+x)\\
                    &amp;= 1+(k+1)x+kx^2\\
                    &amp;\ge 1+(k+1)x.
      \end{aligned}\]
      The final step uses \(kx^2\ge0\). This completes the induction.
    </div>
  </details>
</section>
