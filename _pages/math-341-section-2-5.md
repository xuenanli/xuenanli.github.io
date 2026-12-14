---
layout: lecture-note
permalink: /teaching/math-341/section-2-5/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "2.5"
title: Intervals
reading: Bartle & Sherbert, §2.5
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=62
exercise_set: math341_section_2_5
exercise_source: Bartle & Sherbert, §2.5, pp. 52–53
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=68
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#notation">Endpoints and length</a></li>
    <li><a href="#characterization">Recognizing intervals</a></li>
    <li><a href="#nested">Nested intervals</a></li>
    <li><a href="#uncountability">The uncountability of ℝ</a></li>
    <li><a href="#expansions">Binary and decimal expansions</a></li>
    <li><a href="#periodic">Repeating decimals</a></li>
    <li><a href="#diagonal">Cantor’s diagonal argument</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

What difference can one bracket make? For each positive integer $$n$$, compare $$[0,1/n]$$ with $$(0,1/n]$$. Each pair has the same length. In each column, which points belong to **every** interval?

<figure class="number-line">
  <svg viewBox="0 0 520 184" role="img" aria-labelledby="shrinking-title shrinking-desc">
    <title id="shrinking-title">Shrinking intervals with and without zero</title>
    <desc id="shrinking-desc">For n equal to 1, 2, 4 and 8, the right endpoint is 1 divided by n in both columns. Every interval on the left includes zero. Every interval on the right excludes it.</desc>
    <text x="176" y="21">[0, 1/n]</text><text x="414" y="21">(0, 1/n]</text>
    <g fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.45">
      <path d="M88 45H264M88 77H264M88 109H264M88 141H264M331 45H502M331 77H502M331 109H502M331 141H502"/>
      <path d="M88 45V153M264 45V153M326 50V72M326 82V104M326 114V136M326 146V153M502 45V153" stroke-dasharray="3 4"/>
    </g>
    <g class="interval">
      <path d="M88 45H264M88 77H176M88 109H132M88 141H110M331 45H502M331 77H414M331 109H370M331 141H348" fill="none" stroke="currentColor" stroke-width="4"/>
      <circle cx="88" cy="45" r="5"/><circle cx="264" cy="45" r="5"/><circle cx="502" cy="45" r="5"/>
      <circle cx="88" cy="77" r="5"/><circle cx="176" cy="77" r="5"/><circle cx="414" cy="77" r="5"/>
      <circle cx="88" cy="109" r="5"/><circle cx="132" cy="109" r="5"/><circle cx="370" cy="109" r="5"/>
      <circle cx="88" cy="141" r="5"/><circle cx="110" cy="141" r="5"/><circle cx="348" cy="141" r="5"/>
      <g fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="326" cy="45" r="5"/><circle cx="326" cy="77" r="5"/>
        <circle cx="326" cy="109" r="5"/><circle cx="326" cy="141" r="5"/>
      </g>
    </g>
    <text x="34" y="51">n = 1</text><text x="34" y="83">n = 2</text>
    <text x="34" y="115">n = 4</text><text x="34" y="147">n = 8</text>
    <text x="88" y="174">0</text><text x="264" y="174">1</text>
    <text x="326" y="174">0</text><text x="502" y="174">1</text>
  </svg>
  <figcaption>A solid dot includes an endpoint. A hollow dot excludes it.</figcaption>
</figure>

## Endpoints and length {#notation}

<section class="result lecture-covered" id="bounded-intervals">
  <h3>Definition. Bounded intervals</h3>
  <p>For real numbers \(a&lt;b\), the <em>endpoints</em> are \(a\) and \(b\). The <em>length</em> is \(b-a\) in all four cases.</p>
  <ul>
    <li>The <em>open</em> interval \((a,b)\) consists of all \(x\) with \(a&lt;x&lt;b\).</li>
    <li>The <em>closed</em> interval \([a,b]\) consists of all \(x\) with \(a\le x\le b\).</li>
    <li>The <em>half-open</em> interval \([a,b)\) includes \(a\) and requires \(a\le x&lt;b\).</li>
    <li>The <em>half-open</em> interval \((a,b]\) includes \(b\) and requires \(a&lt;x\le b\).</li>
  </ul>
  <p>When the endpoints coincide, \([a,a]=\{a\}\) and \((a,a)=[a,a)=(a,a]=\varnothing\).</p>
</section>

<section class="result lecture-covered" id="unbounded-intervals">
  <h3>Definition. Unbounded intervals</h3>
  <ul>
    <li>The rays \((a,\infty)\) and \([a,\infty)\) are given by \(x&gt;a\) and \(x\ge a\), respectively.</li>
    <li>The rays \((-\infty,b)\) and \((-\infty,b]\) are given by \(x&lt;b\) and \(x\le b\), respectively.</li>
    <li>The entire real line is \((-\infty,\infty)=\mathbb R\).</li>
  </ul>
  <p>The symbols \(-\infty\) and \(\infty\) indicate an unbounded direction. Neither is a real number, so we always use a parenthesis there.</p>
</section>

## Recognizing intervals {#characterization}

An interval contains every point between any two of its points. Is that single test enough to recognize all nine forms above?

<section class="result" id="characterization-theorem">
  <h3>Theorem 2.5.1. Characterization of intervals</h3>
  <p class="claim">A set \(S\subseteq\mathbb R\) with at least two points is an interval if and only if every pair \(x,y\in S\) with \(x&lt;y\) satisfies</p>
  \[[x,y]\subseteq S.\tag{1}\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.5.1</span></summary>
    <div class="proof">
      Every number between \(x\) and \(y\) satisfies the same endpoint restrictions as \(x\) and \(y\) in an interval. This gives (1).
      <p>Conversely, suppose (1) holds. We will place a point of \(S\) on either side of an arbitrary interior point \(z\). Then (1) puts \(z\) in \(S\).</p>
      <p><strong>(i) Bounded on both sides.</strong> By <a href="{{ '/teaching/math-341/section-2-3/' | relative_url }}#completeness">completeness</a>, \(a=\inf S\) and \(b=\sup S\) exist. Two distinct points give \(a&lt;b\). If \(a&lt;z&lt;b\), then \(z\) fails to be a lower bound and also fails to be an upper bound. Thus some \(x,y\in S\) satisfy \(x&lt;z&lt;y\). We obtain \((a,b)\subseteq S\subseteq[a,b]\). Membership of \(a\) and \(b\) determines the two brackets.</p>
      <p><strong>(ii) Bounded only above.</strong> Put \(b=\sup S\). For \(z&lt;b\), some \(y\in S\) exceeds \(z\). Since \(S\) is unbounded below, some \(x\in S\) lies below \(z\). Hence \(z\in S\). We get \((-\infty,b]\) if \(b\in S\) and \((-\infty,b)\) otherwise.</p>
      <p><strong>(iii) Bounded only below.</strong> Put \(a=\inf S\). For \(z&gt;a\), choose \(x\in S\) below \(z\) by the infimum property and \(y\in S\) above \(z\) by unboundedness. Thus \(z\in S\). We get \([a,\infty)\) if \(a\in S\) and \((a,\infty)\) otherwise.</p>
      <p><strong>(iv) Unbounded on both sides.</strong> For every real \(z\) we can find \(x,y\in S\) with \(x&lt;z&lt;y\). By (1), \(z\in S\), so \(S=\mathbb R\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="joining-intervals" title="Joining two intervals"
  problem="Suppose two intervals \(I\) and \(J\) share a point \(c\). Prove that \(I\cup J\) is an interval. What can go wrong when they are disjoint?"
  hint="For \(x\in I\) and \(y\in J\) with \(x<y\), consider where \(c\) lies relative to \(x\) and \(y\)."
  solution="If both endpoints belong to one interval, so does the segment between them. Otherwise exchange names if needed so \(x\in I\) and \(y\in J\). If \(c\le x\), then \([x,y]\subseteq[c,y]\subseteq J\). If \(c\ge y\), use \([x,c]\subseteq I\). If \(x<c<y\), join \([x,c]\subseteq I\) and \([c,y]\subseteq J\). Theorem 2.5.1 applies whenever the union has two distinct points, and a singleton is already an interval. For disjoint intervals, \((0,1)\cup(1,2)\) misses the point \(1\) between \(1/2\) and \(3/2\)."
%}

## Nested intervals {#nested}

<section class="result lecture-covered" id="nested-definition">
  <h3>Definition. Nested intervals</h3>
  <p>A sequence of intervals is <em>nested</em> if \(I_{n+1}\subseteq I_n\) for every \(n\in\mathbb N\). In symbols,</p>
  \[I_1\supseteq I_2\supseteq I_3\supseteq\cdots.\]
  <p>A point \(x\) belongs to \(\bigcap_{n=1}^{\infty}I_n\) exactly when \(x\in I_n\) for every \(n\).</p>
</section>

{% include math341-figure.html
  number="2.5.1" pdf_page="64" width="1728" height="639"
  alt="Five closed intervals on a common number line. The brackets move inward from both sides as the index increases from one to five."
  caption="Each interval lies inside every earlier interval. For example, both endpoints of \(I_5\) lie in \(I_3\)."
%}

<section class="result" id="shrinking-examples">
  <h3>Example. Returning to the opening diagram</h3>
  <p>Fix any \(x&gt;0\). By the <a href="{{ '/teaching/math-341/section-2-4/' | relative_url }}#archimedean">Archimedean property</a>, there is an integer \(n&gt;1/x\). Then \(1/n&lt;x\), so \(x\) has disappeared from both columns by step \(n\). Negative numbers never enter either column. Only the left column keeps \(0\).</p>
  \[\begin{aligned}
    \bigcap_{n=1}^{\infty}[0,1/n]&amp;=\{0\},\\
    \bigcap_{n=1}^{\infty}(0,1/n]&amp;=\varnothing.
  \end{aligned}\]
  <p>Opening both ends, as in \((0,1/n)\), also leaves no common point. What if we insist on closed intervals? The rays \([n,\infty)\) are nested and closed, but every real \(x\) drops out once \(n&gt;x\). The same is true of \((n,\infty)\).</p>
</section>

<section class="result" id="nested-intervals-property">
  <h3>2.5.2. Nested Intervals Property</h3>
  <p class="claim">For a nested sequence of nonempty closed bounded intervals \(I_n=[a_n,b_n]\), at least one real number belongs to every \(I_n\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of the Nested Intervals Property</span></summary>
    <div class="proof">
      Collect the left endpoints in \(A=\{a_k\mid k\in\mathbb N\}\). The set contains \(a_1\) and is bounded above by \(b_1\), since every interval lies inside \(I_1\). By completeness, \(\xi=\sup A\) exists.
      <p>Fix \(n\). We already know \(a_n\le\xi\). To get \(\xi\le b_n\), we must check that \(b_n\) bounds <em>every</em> left endpoint above.</p>
      <ul>
        <li>If \(k&lt;n\), then \(I_n\subseteq I_k\), so \(a_k\le a_n\le b_n\).</li>
        <li>If \(k\ge n\), then \(I_k\subseteq I_n\), so \(a_k\le b_k\le b_n\).</li>
      </ul>
      <p>Thus \(\xi\le b_n\). Since \(a_n\le\xi\le b_n\) and both endpoints are included, \(\xi\in I_n\). This holds for every \(n\).</p>
    </div>
  </details>
</section>

{% include math341-figure.html
  number="2.5.2" pdf_page="64" width="1728" height="369"
  alt="The interval I sub n lies inside I sub k. From left to right the endpoints shown are a sub k, a sub n, b sub n and b sub k."
  caption="When \(k<n\), the inclusion \(I_n\subseteq I_k\) gives \(a_k\le a_n\le b_n\le b_k\). The proof needs the comparison \(a_k\le b_n\)."
%}

<section class="result" id="unique-point">
  <h3>Theorem 2.5.3. A unique common point</h3>
  <p class="claim">Under the hypotheses of 2.5.2, the intersection contains exactly one point if</p>
  \[\inf\{b_n-a_n\mid n\in\mathbb N\}=0.\]
  <p>In other words, we can find an interval shorter than any prescribed positive length.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.5.3</span></summary>
    <div class="proof">
      Set \(\xi=\sup\{a_n\mid n\in\mathbb N\}\) and \(\eta=\inf\{b_n\mid n\in\mathbb N\}\). The proof of 2.5.2 gives \(\xi\le b_n\) for every \(n\), so \(\xi\le\eta\). For each \(n\),
      \[a_n\le\xi\le\eta\le b_n.\]
      <p>Every point of \([\xi,\eta]\) therefore belongs to all the \(I_n\). Conversely, a common point bounds all left endpoints above and all right endpoints below, so it lies in \([\xi,\eta]\). This identifies the full intersection even before we use the length assumption.</p>
      <p>Now \(0\le\eta-\xi\le b_n-a_n\) for every \(n\). Thus \(\eta-\xi\) is a lower bound for the lengths and cannot exceed their infimum, \(0\). Hence \(\eta=\xi\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="positive-length" title="How many points remain?"
  problem="Let \(I_n=[-1/n,1+1/n]\). The intervals get strictly shorter at every step. Find their intersection and explain why Theorem 2.5.3 does not force a single point."
  hint="Which fixed interval fits inside all the \(I_n\)? Check a point to the left or right of it using the Archimedean property."
  solution="Every \(I_n\) contains \([0,1]\). If \(x<0\), choose \(n\) with \(1/n<-x\). If \(x>1\), choose \(n\) with \(1/n<x-1\). In either case \(x\notin I_n\). The intersection is \([0,1]\). The lengths \(1+2/n\) have infimum \(1\) because for each \(\varepsilon>0\) we can take \(n>2/\varepsilon\)."
%}

## The uncountability of ℝ {#uncountability}

Imagine someone hands you an infinite list of real numbers and promises it contains every point of $$[0,1]$$. How could you construct a number that the list missed?

<section class="result" id="cantor-intervals">
  <h3>Theorem 2.5.4. The real numbers are uncountable</h3>
  <p class="claim">No sequence \(x_1,x_2,\ldots\) can contain every real number.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.5.4</span></summary>
    <div class="proof">
      Given any proposed list, start with \(I_0=[0,1]\). At step \(n\), split \(I_{n-1}\) into thirds. The left and right closed thirds are disjoint and have positive length. At most one of them can contain \(x_n\).
      <p>Take the left third if it avoids \(x_n\). Otherwise take the right third. Call the chosen interval \(I_n\). For instance, if \(x_1=1/3\), keep \([2/3,1]\) because the left third includes \(1/3\).</p>
      <p>By 2.5.2 some \(\xi\) lies in every \(I_n\). For each \(n\), we have \(\xi\in I_n\) and \(x_n\notin I_n\), so \(\xi\ne x_n\). We have found a point of \([0,1]\) missing from the entire list. Thus even \([0,1]\) is uncountable, and so is \(\mathbb R\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="thirds" title="Why use thirds?"
  problem="Suppose the first number on the list is \(1/2\). Can either closed half of \([0,1]\) exclude it? Give two disjoint closed subintervals that would work."
  hint="Check which endpoints are shared by the two halves."
  solution="Both \([0,1/2]\) and \([1/2,1]\) contain \(1/2\). The outer thirds \([0,1/3]\) and \([2/3,1]\) both exclude it. Their separation guarantees a choice even when a listed point is a subdivision point."
%}

Since $$\mathbb Q$$ is countable, the irrational numbers must be uncountable. Otherwise we could interleave lists of the rationals and irrationals to list all of $$\mathbb R$$.

<section class="result lecture-covered" id="algebraic">
  <h3>Definition. Algebraic and transcendental numbers</h3>
  <p>A real number is <em>algebraic</em> if it is a root of a nonzero polynomial with integer coefficients. Every other real number is <em>transcendental</em>.</p>
</section>

<section class="result" id="counting-roots">
  <h3>Consequence. There are uncountably many transcendental numbers</h3>
  <p>For example, \(\sqrt{2}\) is irrational and algebraic since it solves \(x^2-2=0\). The numbers \(\pi\) and \(e\) are transcendental. Proving that either particular number is transcendental takes more work than proving that uncountably many exist.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> by counting polynomials</span></summary>
    <div class="proof">
      For each \(m\in\mathbb N\), there are only finitely many nonzero integer polynomials of degree at most \(m\) with every coefficient between \(-m\) and \(m\). Each such polynomial has finitely many real roots.
      <p>Every algebraic number occurs among these roots for some \(m\). A countable union of finite sets is countable. If the transcendental numbers were countable as well, their union with the algebraic numbers would make \(\mathbb R\) countable.</p>
    </div>
  </details>
</section>

## Binary and decimal expansions {#expansions}

*Optional reading.* The rest of §2.5 uses nested intervals to explain how an infinite string of digits can specify one real number.

<section class="result lecture-covered" id="binary">
  <h3>Definition. Binary representation</h3>
  <p>Start with \(I_0=[0,1]\). At each bisection, record \(a_n=0\) for the closed left half or \(a_n=1\) for the closed right half. Choose a half containing \(x\). Either choice works at a midpoint.</p>
  <p>Write \(t_n=\sum_{j=1}^{n}a_j/2^j\). The digits give a <em>binary representation</em> of \(x\) when, for every \(n\),</p>
  \[t_n\le x\le t_n+2^{-n}.\tag{2}\]
  <p>Thus \(I_n=[t_n,t_n+2^{-n}]\). We write</p>
  \[x=(0.a_1a_2\ldots)_2.\tag{3}\]
</section>

<section class="result" id="binary-uniqueness">
  <h3>Does every string of bits determine a number?</h3>
  <p>For instance, \(101\) selects the right half, then the left half, then the right half. The selected intervals are \([1/2,1]\), \([1/2,3/4]\) and \([5/8,3/4]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> that each binary string specifies one real number</span></summary>
    <div class="proof">
      Take any infinite string of bits, and put \(t_0=0\). At step \(n\) the left endpoint moves by \(a_n/2^n\), either zero or half the previous length. Thus \(I_n\) is precisely one closed half of \(I_{n-1}\).
      <p>For every \(\varepsilon&gt;0\), choose \(n&gt;1/\varepsilon\). Since \(2^n\ge n+1\), the length \(2^{-n}\) is smaller than \(\varepsilon\). Theorem 2.5.3 gives exactly one point satisfying (2) at every step.</p>
    </div>
  </details>
  <p>Reading in the other direction, a number can have two strings. At the first digit where the strings differ, \(x\) must lie in both closed halves. Their only common point is the midpoint. After choosing the left half, every later choice must be right to keep that endpoint. Choosing the right half forces all later choices left. For example,</p>
  \[\tfrac34=(0.11000\ldots)_2=(0.10111\ldots)_2.\]
  <p>These midpoints are precisely the numbers \(m/2^n\) in \((0,1)\) with \(m\) odd and \(n\ge1\).</p>
</section>

{% include practice-problem.html
  id="binary-error" title="How many bits are enough?"
  problem="If we replace \(x\in[0,1]\) by its first \(n\) binary digits, how many fractional bits guarantee an absolute error below \(0.00005\)?"
  hint="In (2), \(t_n\) is the truncated value. Compare powers of two with \(20{,}000\)."
  solution="We have \(0\le x-t_n\le 2^{-n}\). Since \(2^{14}=16{,}384\) and \(2^{15}=32{,}768\), fifteen bits suffice. Fourteen can fail. For \(x=(0.111\ldots)_2=1\), the error after fourteen bits is exactly \(2^{-14}\)."
%}

<section class="result lecture-covered" id="decimal">
  <h3>Definition. Decimal representation</h3>
  <p>Divide each interval into ten equal closed pieces, numbered \(0\) through \(9\) from left to right. Let \(b_n\) record the chosen piece at step \(n\) and set \(s_n=\sum_{j=1}^n b_j/10^j\). We write \(x=0.b_1b_2\ldots\) when, for every \(n\),</p>
  \[s_n\le x\le s_n+10^{-n}.\tag{4}\]
</section>

The intervals in (4) are nested, and their lengths $$10^{-n}$$ have infimum zero. As before, each string determines one point. At a shared endpoint the piece on the left forces all later digits to be nines, while the piece on the right forces zeros. This explains both $$0.37999\ldots=0.38000\ldots$$ and the convention $$0.999\ldots=1$$. For a general real number, expand the fractional part of its absolute value and restore the integer part and the sign.

## Repeating decimals {#periodic}

<section class="result lecture-covered" id="period">
  <h3>Definition. Period and termination</h3>
  <p>A decimal is <em>eventually periodic</em> if there are positive integers \(k,m\) such that \(b_{n+m}=b_n\) whenever \(n\ge k\). The smallest possible \(m\) is the <em>period</em>. A <em>terminating decimal</em> has a representation ending in zeros.</p>
</section>

<section class="result" id="rational-decimals">
  <h3>Rational numbers and repetition</h3>
  <p class="claim">A real number is rational if and only if its decimal expansion is eventually periodic.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of the periodic decimal criterion</span></summary>
    <div class="proof">
      It suffices to consider nonnegative numbers since a change of sign preserves rationality. In long division of \(p\) by \(q&gt;0\), each remainder is one of \(0,1,\ldots,q-1\). A zero remainder gives a tail of zeros. Otherwise a remainder must recur, and the same remainder produces the same next digit and next remainder. The block repeats. An alternative expansion ending in nines is also periodic.
      <p>Conversely, suppose the first \(r\) fractional digits of \(x\) are followed by a repeating block of length \(m\). Then \(10^rx\) and \(10^{r+m}x\) have identical repeating tails. Subtracting shows that \(10^r(10^m-1)x\) is an integer, so \(x\) is rational.</p>
    </div>
  </details>
  <p>For example, let \(x=2.1\overline{47}\). Moving one place gives \(10x=21.\overline{47}\). Moving two more gives \(1000x=2147.\overline{47}\). Subtract to get \(990x=2126\), so \(x=1063/495\).</p>
</section>

{% include practice-problem.html
  id="nonperiodic" title="Growing gaps"
  problem="Consider \(0.101001000100001\ldots\), with one more zero between each successive pair of ones. Is this number rational?"
  hint="How many consecutive zeros can occur in a repeating tail that still contains infinitely many ones?"
  solution="If a block of length \(m\) repeated forever after some point, it would contain a one because there are infinitely many ones. Every run of \(m\) consecutive digits in that tail would then contain a one. The growing gaps give longer runs of zeros arbitrarily far out, a contradiction. The number is irrational."
%}

## Cantor’s diagonal argument {#diagonal}

<section class="result" id="cantor-decimals">
  <h3>Theorem 2.5.5. The unit interval is uncountable</h3>
  <p class="claim">For every sequence of points of \([0,1]\), there is a point of \([0,1]\) missing from the sequence.</p>
  <p>In the interval proof we excluded the \(n\)th number by choosing an interval. Now we will exclude it by choosing just the \(n\)th digit.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 2.5.5</span></summary>
    <div class="proof">
      Suppose a list \(x_1,x_2,\ldots\) covers \([0,1]\). Choose one decimal expansion for each entry, using \(0.999\ldots\) for \(1\). Mark the digit in column \(n\) of row \(n\).
      \[
        \begin{aligned}
          x_1&amp;=0.\boxed{b_{11}}\,b_{12}\,b_{13}\ldots\\
          x_2&amp;=0.b_{21}\,\boxed{b_{22}}\,b_{23}\ldots\\
          x_3&amp;=0.b_{31}\,b_{32}\,\boxed{b_{33}}\ldots
        \end{aligned}
      \]
      <p>Define \(y=0.y_1y_2\ldots\) by the rule</p>
      \[y_n=\begin{cases}
        2 &amp;\text{if } b_{nn}\ge5,\\
        7 &amp;\text{if } b_{nn}\le4.
      \end{cases}\]
      <p>By (4), this string specifies a real number in \([0,1]\). Its digits are all twos and sevens, so it has no second expansion ending in zeros or nines. For every \(n\), the digit \(y_n\) differs from \(b_{nn}\). Thus \(y\ne x_n\) for all \(n\), contradicting the proposed listing.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="diagonal-digits" title="Reading the diagonal"
  problem="A proposed list starts with \(x_1=0.613\ldots\), \(x_2=0.824\ldots\), and \(x_3=0.398\ldots\). What are the first three digits of Cantor’s missing number if each diagonal digit at least \(5\) becomes \(2\) and each smaller digit becomes \(7\)?"
  hint="Use the first digit of the first row, the second digit of the second row, and the third digit of the third row."
  solution="The diagonal begins \(6,2,8\), giving \(y=0.272\ldots\). The first digit excludes \(x_1\), the second excludes \(x_2\), and the third excludes \(x_3\). Each further digit rules out one more row."
%}
