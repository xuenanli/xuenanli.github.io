---
layout: lecture-note
permalink: /teaching/math-341/section-2-4/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "2.4"
title: Applications of the Supremum Property
reading: Bartle & Sherbert, §2.4
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=56
exercise_set: math341_section_2_4
exercise_source: Bartle & Sherbert, §2.4, pp. 44–46
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=60
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#sets">Translating and comparing sets</a></li>
    <li><a href="#functions">Bounds for functions</a></li>
    <li><a href="#archimedean">The Archimedean property</a></li>
    <li><a href="#square-root">The existence of √2</a></li>
    <li><a href="#density">Rational and irrational numbers</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Slide every point of $$S=[0,1)$$ two units to the right. The new set is $$[2,3)$$. Its supremum has moved from $$1$$ to $$3$$, even though neither right endpoint belongs to its interval. How can we prove that the supremum moves with the set when we have no picture of the set?

<figure class="number-line">
  <svg viewBox="0 0 520 134" role="img" aria-labelledby="shift-title shift-desc">
    <title id="shift-title">Translating a half-open interval by two units</title>
    <desc id="shift-desc">On a common scale the top interval starts at zero and stops just short of one. The lower one starts at two and stops just short of three. A dashed arrow connects the excluded right endpoints.</desc>
    <g stroke="currentColor" fill="none" stroke-width="1.2">
      <path d="M86 25H221M235 25H498m-8-4 8 4-8 4M86 98H453M467 98H498m-8-4 8 4-8 4"/>
      <path d="M112 20v10M344 20v10M460 20v10M112 93v10M228 93v10M344 93v10"/>
    </g>
    <g class="interval">
      <path d="M112 25H222M344 98H454" fill="none" stroke="currentColor" stroke-width="4"/>
      <circle cx="112" cy="25" r="6"/><circle cx="344" cy="98" r="6"/>
      <g fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="228" cy="25" r="6"/><circle cx="460" cy="98" r="6"/>
        <path d="M240 36L446 87" stroke-dasharray="5 5"/>
        <path d="M438 80L448 88L435 90"/>
      </g>
      <text x="348" y="53">+2</text>
    </g>
    <text x="43" y="31">S</text><text x="43" y="104">2 + S</text>
    <text x="112" y="52">0</text><text x="228" y="52">1</text>
    <text x="344" y="126">2</text><text x="460" y="126">3</text>
  </svg>
  <figcaption>Adding \(2\) to each element also adds \(2\) to the least upper bound.</figcaption>
</figure>

## Translating and comparing sets {#sets}

Recall the [two tests for a supremum]({{ '/teaching/math-341/section-2-3/' | relative_url }}#supremum-tests). A candidate must bound the set above, and it must be no larger than any other upper bound.

<section class="result" id="translation">
  <h3>Example 2.4.1(a). Translating a set</h3>
  <p>Let \(S\subseteq\mathbb R\) be nonempty and bounded above. For \(a\in\mathbb R\), write \(a+S=\{a+s\mid s\in S\}\). Then</p>
  \[\sup(a+S)=a+\sup S.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 2.4.1(a)</span></summary>
    <div class="proof">
      Put \(u=\sup S\). Since \(s\le u\) for every \(s\in S\), each translated point satisfies \(a+s\le a+u\). Thus \(a+u\) is an upper bound.
      <p>Now start with any upper bound \(v\) of \(a+S\). Subtracting \(a\) from \(a+s\le v\) gives \(s\le v-a\) for every \(s\in S\). Hence \(u\le v-a\), so \(a+u\le v\). This proves leastness.</p>
    </div>
  </details>
</section>

<section class="result" id="separation">
  <h3>Example 2.4.1(b). Comparing two sets</h3>
  <p>Suppose \(A,B\subseteq\mathbb R\) are nonempty. If \(a\le b\) for every \(a\in A\) and every \(b\in B\), then</p>
  \[\sup A\le\inf B.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 2.4.1(b)</span></summary>
    <div class="proof">
      Fix \(b\in B\). It bounds all of \(A\) above, so completeness gives \(\sup A\) and \(\sup A\le b\).
      <p>Now let \(b\) vary. The same inequality holds for every \(b\in B\), so \(\sup A\) is a lower bound of \(B\). The greatest lower bound exists and is at least \(\sup A\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="strict-separation" title="Can a strict inequality disappear?"
  problem="Let \(A,B\subseteq\mathbb R\) be nonempty. Assume \(a<b\) for every \(a\in A\) and \(b\in B\). Must \(\sup A<\inf B\)?"
  hint="Choose two open intervals that share an endpoint."
  solution="Take \(A=(0,1)\) and \(B=(1,2)\). Every \(a\) lies strictly below every \(b\), yet \(\sup A=1=\inf B\). Neither set contains the shared endpoint."
%}

## Bounds for functions {#functions}

<section class="result lecture-covered" id="bounded-function">
  <h3>Definition. Bounded functions</h3>
  <p>For a function \(f\colon D\to\mathbb R\) on a nonempty domain, the range is \(f(D)=\{f(x)\mid x\in D\}\).</p>
  <ul>
    <li>\(f\) is <em>bounded above</em> if some \(M\in\mathbb R\) satisfies \(f(x)\le M\) for every \(x\in D\).</li>
    <li>\(f\) is <em>bounded below</em> if some \(m\in\mathbb R\) satisfies \(m\le f(x)\) for every \(x\in D\).</li>
    <li>\(f\) is <em>bounded</em> if both bounds exist. Equivalently, one constant \(C\ge0\) satisfies \(|f(x)|\le C\) throughout \(D\).</li>
  </ul>
  <p>We write \(\sup_{x\in D}f(x)\) for \(\sup f(D)\), and similarly for the infimum.</p>
</section>

<section class="result" id="function-comparisons">
  <h3>Examples 2.4.2. Which inputs may vary?</h3>
  <p>Let \(f,g\) be bounded real-valued functions on the same nonempty domain \(D\).</p>
  <ol type="a">
    <li><strong>Same input.</strong> If \(f(x)\le g(x)\) for every \(x\in D\), then \(\sup f(D)\le\sup g(D)\).</li>
    <li><strong>A counterexample.</strong> On \([0,1]\), take \(f(x)=x^2\) and \(g(x)=x\). We have \(x^2\le x\) throughout the interval. But \(f(1)=1>0=g(0)\), so \(\sup f(D)>\inf g(D)\).</li>
    <li><strong>Independent inputs.</strong> If \(f(x)\le g(y)\) for every \(x,y\in D\), then \(\sup f(D)\le\inf g(D)\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 2.4.2(a) and (c)</span></summary>
    <div class="proof">
      In (a), the chain \(f(x)\le g(x)\le\sup g(D)\) puts a single upper bound on every value of \(f\). The least upper bound of \(f(D)\) is therefore at most \(\sup g(D)\).
      <p>In (c), fix \(y\). The number \(g(y)\) bounds the entire range of \(f\) above. Hence \(\sup f(D)\le g(y)\) for every \(y\), and we can take the infimum on the right.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="sharp-bound" title="Finding the best upper bound"
  problem="Find the smallest constant \(C\) for which \(x(1-x)\le C\) for every \(x\in[0,1]\). Is the bound attained?"
  hint="Complete the square about \(x=1/2\)."
  solution="Since \(x(1-x)=1/4-(x-1/2)^2\), the number \(1/4\) is an upper bound. At \(x=1/2\) equality holds, so no smaller bound can work. The supremum is also the maximum."
%}

## The Archimedean property {#archimedean}

Why must the natural numbers eventually exceed any real number we choose? The key is that if $$\mathbb N=\{1,2,3,\ldots\}$$ had an upper bound, [completeness]({{ '/teaching/math-341/section-2-3/' | relative_url }}#supremum-property) would give it a **least** one.

<section class="result" id="unbounded-naturals">
  <h3>2.4.3. Archimedean property</h3>
  <p class="claim">For each \(x\in\mathbb R\), there is an \(n\in\mathbb N\) such that \(n>x\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of the Archimedean property</span></summary>
    <div class="proof">
      Suppose some real number bounds \(\mathbb N\) above. Let \(u=\sup\mathbb N\). Because \(u-1&lt;u\), the number \(u-1\) fails to be an upper bound. Choose \(m\in\mathbb N\) with \(u-1&lt;m\).
      <p>Adding one gives \(u&lt;m+1\). But \(m+1\) is another natural number, contradicting the choice of \(u\).</p>
    </div>
  </details>
</section>

<section class="result" id="reciprocal-infimum">
  <h3>Corollary 2.4.4. The infimum of the reciprocals</h3>
  <p class="claim">The set \(S=\{1/n\mid n\in\mathbb N\}\) has infimum \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 2.4.4</span></summary>
    <div class="proof">
      Every reciprocal is positive, so \(0\) is a lower bound. Given any \(w&gt;0\), choose \(n&gt;1/w\) by 2.4.3. Then \(1/n&lt;w\), which rules out \(w\) as a lower bound. Thus \(0\) is the greatest lower bound, even though \(0\notin S\).
    </div>
  </details>
</section>

<section class="result" id="small-reciprocals">
  <h3>Corollary 2.4.5. Choosing a small step</h3>
  <p class="claim">Given \(t&gt;0\), there is an \(n\in\mathbb N\) with \(0&lt;1/n&lt;t\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 2.4.5</span></summary>
    <div class="proof">
      If every reciprocal were at least \(t\), then \(t\) would be a positive lower bound of the set in Corollary 2.4.4. This contradicts its infimum being zero.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="strict-step" title="How small is small enough?"
  problem="Find the least \(n\in\mathbb N\) for which \(3/n<0.01\). What changes if we allow equality?"
  hint="Multiply both sides by \(100n>0\)."
  solution="The strict inequality requires \(300<n\), so the first choice is \(301\). Allowing equality gives \(300\le n\), and \(300\) now works."
%}

<section class="result" id="next-integer">
  <h3>Corollary 2.4.6. The first integer above a number</h3>
  <p class="claim">If \(y&gt;0\), there is an \(m\in\mathbb N\) such that \(m-1\le y&lt;m\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 2.4.6</span></summary>
    <div class="proof">
      By 2.4.3 the set of natural numbers strictly above \(y\) is nonempty. By well-ordering it has a smallest member \(m\). If \(m=1\), then \(m-1=0&lt;y\). If \(m&gt;1\), its predecessor is a natural number and cannot exceed \(y\), by minimality of \(m\).
    </div>
  </details>
</section>

For instance, both $$y=3$$ and $$y=3.8$$ give $$m=4$$. The strict inequality on the right will let us place a rational number strictly inside an interval.

## The existence of √2 {#square-root}

[Theorem 2.1.4]({{ '/teaching/math-341/section-2-1/' | relative_url }}#irrationality) rules out a rational solution of $$x^2=2$$. We still need to show that a real solution exists. Start with the nonnegative numbers whose squares fall short of $$2$$.

<section class="result" id="root-existence">
  <h3>Theorem 2.4.7. A positive square root of 2</h3>
  <p class="claim">There is a positive real number \(u\) with \(u^2=2\).</p>
  <p>Let \(S=\{s\in\mathbb R\mid s\ge0,\ s^2&lt;2\}\). It contains \(1\), and \(2\) is an upper bound. Completeness gives \(u=\sup S\), with \(1\le u\le2\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.4.7</span></summary>
    <div class="proof">
      <p><strong>Could \(u^2&lt;2\)?</strong> We would like to move slightly to the right while keeping the square below \(2\). For \(0&lt;h&lt;1\),</p>
      \[(u+h)^2=u^2+2uh+h^2\le u^2+(2u+1)h.\]
      <p>By Corollary 2.4.5 choose \(h=1/n\) with</p>
      \[0&lt;h&lt;\min\left\{1,\frac{2-u^2}{2u+1}\right\}.\]
      <p>Then \((u+h)^2&lt;2\). The point \(u+h\in S\) exceeds \(u\), contradicting the upper bound.</p>
      <p><strong>Could \(u^2&gt;2\)?</strong> This time move to the left. Choose \(h=1/n\) with</p>
      \[0&lt;h&lt;\min\left\{1,\frac{u^2-2}{2u}\right\}.\]
      <p>Then \(u-h&gt;0\) and</p>
      \[(u-h)^2\ge u^2-2uh&gt;2.\]
      <p>For every \(s\in S\), we have \(s^2&lt;2&lt;(u-h)^2\). Both \(s\) and \(u-h\) are nonnegative, so \(s&lt;u-h\). This makes \(u-h\) a smaller upper bound, contradicting leastness.</p>
      <p>The only remaining possibility is \(u^2=2\). Two positive numbers with the same square are equal, so the root is unique.</p>
    </div>
  </details>
</section>

This also explains the [gap in the rationals]({{ '/teaching/math-341/section-2-3/' | relative_url }}#rational-gap). If the rational members of $$S$$ had a rational least upper bound $$u$$, both test points $$u\pm 1/n$$ would be rational. The same argument would force $$u^2=2$$, which is impossible in $$\mathbb Q$$.

{% include practice-problem.html
  id="root-estimate" title="Locating the supremum"
  problem="Prove that \(1.41<\sqrt2<1.42\) without using a decimal expansion of \(\sqrt2\). Which of these decimals belongs to \(S\)?"
  hint="Compare the squares of \(141\) and \(142\) with \(20{,}000\)."
  solution="We have \(141^2=19{,}881\) and \(142^2=20{,}164\). Dividing by \(10{,}000\) gives \(1.41^2<2<1.42^2\). Squaring preserves strict order on the nonnegative reals. Thus \(1.41\in S\), while \(1.42\) is an upper bound outside \(S\)."
%}

<section class="result lecture-covered" id="root-notation">
  <h3>Definition. Positive roots</h3>
  <p>For \(a&gt;0\) and \(k\in\mathbb N\), the <em>positive \(k\)th root</em> of \(a\) is the unique \(b&gt;0\) satisfying \(b^k=a\). We write \(b=\sqrt[k]{a}=a^{1/k}\). In particular, \(\sqrt a\) denotes the positive square root.</p>
</section>

<section class="result" id="general-roots">
  <h3>Extension. Why the construction works for every positive root</h3>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of existence and uniqueness of positive roots</span></summary>
    <div class="proof">
      Put \(T=\{s\ge0\mid s^k&lt;a\}\). The number \(c=\min\{1,a\}/2\) satisfies \(0&lt;c^k\le c&lt;a\), and \(a+1\) bounds \(T\) above. Let \(u=\sup T\), so \(u\ge c&gt;0\).
      <p>For \(0\le x&lt;y\le u+1\), factor the difference of powers. Each of the \(k\) terms in the sum is at most \((u+1)^{k-1}\), so</p>
      \[\begin{aligned}
        y^k-x^k &amp;= (y-x)\sum_{j=0}^{k-1}y^{k-1-j}x^j\\
        &amp;\le (y-x)\,k(u+1)^{k-1}.
      \end{aligned}\]
      <p>If \(u^k\ne a\), choose \(0&lt;h&lt;\min\{1,u\}\) so small that \(h\,k(u+1)^{k-1}&lt;|a-u^k|\). If \(u^k&lt;a\), the estimate gives \((u+h)^k&lt;a\), contradicting the upper bound. If \(u^k&gt;a\), it gives \((u-h)^k&gt;a\), making \(u-h\) a smaller upper bound. Hence \(u^k=a\).</p>
      <p>The factorization also shows \(y^k&gt;x^k\) whenever \(y&gt;x\ge0\). Thus only one positive number can have \(k\)th power \(a\).</p>
    </div>
  </details>
</section>

## Rational and irrational numbers {#density}

<section class="result lecture-covered" id="dense-set">
  <h3>Definition. Density in ℝ</h3>
  <p>A set \(D\subseteq\mathbb R\) is <em>dense in \(\mathbb R\)</em> if for every \(x&lt;y\) there is a \(d\in D\) with \(x&lt;d&lt;y\).</p>
</section>

How can we put a fraction between two numbers that are very close? First make the spacing $$1/n$$ between consecutive fractions smaller than the length of the interval. Then take the first fraction strictly to the right of its left endpoint.

<figure class="number-line">
  <svg viewBox="0 0 520 118" role="img" aria-labelledby="grid-title grid-desc">
    <title id="grid-title">A rational number inside an open interval</title>
    <desc id="grid-desc">A grid spaced by one tenth has a point at 0.4 strictly between 0.36 and 0.48. The adjacent grid points 0.3 and 0.5 lie outside the interval.</desc>
    <g stroke="currentColor" stroke-width="1.4" fill="none">
      <path d="M20 56H182M196 56H380M394 56H501m-8-4 8 4-8 4"/>
      <path d="M90 46V66M255 46V66M420 46V66"/>
    </g>
    <g class="interval">
      <path d="M195 56H381" stroke="currentColor" stroke-width="4"/>
      <circle cx="189" cy="56" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="387" cy="56" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="255" cy="56" r="6"/>
      <text x="189" y="31">0.36</text><text x="387" y="31">0.48</text>
    </g>
    <text x="90" y="94">3/10</text><text x="255" y="94">4/10</text><text x="420" y="94">5/10</text>
  </svg>
  <figcaption>Here \(1/10&lt;0.48-0.36\), so a grid point must fall inside the interval.</figcaption>
</figure>

<section class="result lecture-covered" id="rational-density">
  <h3>Theorem 2.4.8. Density of the rational numbers</h3>
  <p class="claim">For any real \(x&lt;y\), there is a rational number \(r\) with \(x&lt;r&lt;y\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.4.8</span></summary>
    <div class="proof">
      <p>Choose \(n\in\mathbb N\) so that \(1/n&lt;y-x\). Multiplying by \(n\) gives \(nx+1&lt;ny\).</p>
      <p>We need an integer \(m\) just above \(nx\). Even if \(nx\le0\), we can choose a natural number \(k\) large enough that \(nx+k&gt;0\). Apply Corollary 2.4.6 to get \(p\in\mathbb N\) with</p>
      \[p-1\le nx+k&lt;p.\]
      <p>Subtract \(k\) and put \(m=p-k\). We obtain</p>
      \[nx&lt;m\le nx+1&lt;ny.\]
      <p>Dividing by \(n&gt;0\) gives \(x&lt;m/n&lt;y\), as required.</p>
    </div>
  </details>
</section>

<section class="result lecture-covered" id="irrational-density">
  <h3>Corollary 2.4.9. Density of the irrational numbers</h3>
  <p class="claim">For any real \(x&lt;y\), there is an irrational number \(z\) with \(x&lt;z&lt;y\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 2.4.9</span></summary>
    <div class="proof">
      Translate the interval to the left by \(\sqrt2\). Theorem 2.4.8 provides a rational \(r\) with
      \[x-\sqrt2&lt;r&lt;y-\sqrt2.\]
      <p>Set \(z=r+\sqrt2\). Then \(x&lt;z&lt;y\). If \(z\) were rational, \(z-r=\sqrt2\) would be rational as well, a contradiction.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="two-witnesses" title="Two numbers in a short interval"
  problem="Give a rational and an irrational number strictly between \(1.41\) and \(1.42\). How do you know that there are infinitely many of each kind?"
  hint="Use the midpoint, the earlier estimate for \(\sqrt2\), and a smaller interval each time."
  solution="The midpoint \(1.415=283/200\) is rational. The estimate above puts the irrational number \(\sqrt2\) in the same interval. After finding a point \(t\) of either kind, apply the corresponding density result again to \((1.41,t)\). Each new point is strictly smaller than its predecessor, so this produces infinitely many distinct points of that kind."
%}
