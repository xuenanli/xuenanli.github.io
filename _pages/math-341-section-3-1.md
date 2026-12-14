---
layout: lecture-note
permalink: /teaching/math-341/section-3-1/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "3.1"
title: Sequences and Their Limits
reading: Bartle & Sherbert, §3.1
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=71
exercise_set: math341_section_3_1
exercise_source: Bartle & Sherbert, §3.1, pp. 61–62
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=77
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#sequences">Sequences and their terms</a></li>
    <li><a href="#convergence">The definition of a limit</a></li>
    <li><a href="#limit-proofs">Proving a limit</a></li>
    <li><a href="#nonconvergence">Ruling out a proposed limit</a></li>
    <li><a href="#tails">Tails of sequences</a></li>
    <li><a href="#estimates">Estimating the error</a></li>
    <li><a href="#roots">Limits of roots</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

The terms of $$x_n=(-1)^n/n$$ alternate between negative and positive values. How far along the sequence must we go before **every remaining term** lies strictly between $$-1/4$$ and $$1/4$$?

<figure class="number-line">
  <svg viewBox="0 0 520 236" role="img" aria-labelledby="sequence-title sequence-desc">
    <title id="sequence-title">The first ten terms of the sequence (−1)ⁿ/n</title>
    <desc id="sequence-desc">The shaded band extends from negative one quarter to positive one quarter. The point at index four lies on its upper boundary. From index five onward the points lie inside the band.</desc>
    <rect x="56" y="54" width="428" height="56" fill="#3478c5" fill-opacity=".12"/>
    <path d="M56 54H484M56 110H484" stroke="#3478c5" stroke-width="1.5" stroke-dasharray="5 4"/>
    <g stroke="currentColor" fill="none" stroke-width="1.2">
      <path d="M56 206V8m-4 8 4-8 4 8M56 82H493m-8-4 8 4-8 4"/>
      <path d="M52 26h8M52 54h8M52 110h8M52 194h8"/>
      <path d="M96 78v8M136 78v8M176 78v8M216 78v8M256 78v8M296 78v8M336 78v8M376 78v8M416 78v8M456 78v8"/>
      <path d="M96 86V202M136 30V202M176 123V202M216 58V202M256 108V202M296 68V202M336 102V202M376 72V202M416 99V202M456 75V202" stroke-dasharray="2 5" opacity=".28"/>
    </g>
    <g class="interval">
      <circle cx="96" cy="194" r="5"/><circle cx="136" cy="26" r="5"/>
      <circle cx="176" cy="119.33" r="5"/><circle cx="216" cy="54" r="5"/>
      <circle cx="256" cy="104.4" r="5"/><circle cx="296" cy="63.33" r="5"/>
      <circle cx="336" cy="98" r="5"/><circle cx="376" cy="68" r="5"/>
      <circle cx="416" cy="94.44" r="5"/><circle cx="456" cy="70.8" r="5"/>
    </g>
    <text x="26" y="32">½</text><text x="26" y="60">¼</text><text x="26" y="88">0</text>
    <text x="26" y="116">−¼</text><text x="26" y="200">−1</text>
    <text x="507" y="87" font-style="italic">n</text>
    <text x="96" y="225">1</text><text x="136" y="225">2</text>
    <text x="176" y="225">3</text><text x="216" y="225">4</text>
    <text x="256" y="225">5</text><text x="296" y="225">6</text>
    <text x="336" y="225">7</text><text x="376" y="225">8</text>
    <text x="416" y="225">9</text><text x="456" y="225">10</text>
  </svg>
  <figcaption>The term \(x_4=1/4\) lies on the boundary. For every \(n\ge 5\), we have \(|x_n|=1/n&lt;1/4\).</figcaption>
</figure>

## Sequences and their terms {#sequences}

<section class="result lecture-covered" id="real-sequence">
  <h3>Definition 3.1.1. A sequence of real numbers</h3>
  <p>A <em>real sequence</em> is a function \(X\colon\mathbb N\to\mathbb R\), where \(\mathbb N=\{1,2,3,\ldots\}\). We call \(x_n=X(n)\) the \(n\)th <em>term</em> of the sequence and write</p>
  \[X=(x_n)_{n=1}^{\infty}=(x_1,x_2,x_3,\ldots).\]
  <p>The index records the position of each term. The range \(\{x_n\mid n\in\mathbb N\}\) records only the distinct values.</p>
</section>

For example, the sequence defined by $$x_n=(-1)^n$$ has infinitely many terms, yet its range is the two-element set $$\{-1,1\}$$. The sequence begins with $$-1$$ because the first index is $$1$$.

<section class="result" id="sequence-examples">
  <h3>Examples 3.1.2. Formulas and recursion</h3>
  <ol type="a">
    <li>For a fixed \(b\in\mathbb R\), the rule \(x_n=b\) gives the constant sequence \((b,b,b,\ldots)\).</li>
    <li>The rule \(x_n=b^n\) gives a geometric sequence. Taking \(b=1/2\) gives \((1/2,1/4,1/8,\ldots)\).</li>
    <li>Starting with \(x_1=2\) and setting \(x_{n+1}=x_n+2\) gives \((2,4,6,\ldots)\). The explicit formula is \(x_n=2n\).</li>
    <li>The Fibonacci sequence starts with \(f_1=f_2=1\). The recursion \(f_{n+2}=f_{n+1}+f_n\) gives \((1,1,2,3,5,8,\ldots)\).</li>
  </ol>
</section>

{% include practice-problem.html
  id="same-range" title="What does the range tell us?"
  problem="Give two sequences with range \(\{0,1\}\) such that one takes the value \(1\) just once and the other takes it infinitely often."
  hint="Begin both sequences with \(1,0\). How could you continue each one?"
  solution="Take \((1,0,0,0,\ldots)\) and \((1,0,1,0,\ldots)\). In the first sequence only the first term equals \(1\). In the second, every odd index gives \(1\)."
%}

## The definition of a limit {#convergence}

<section class="result lecture-covered" id="limit">
  <h3>Definition 3.1.3. Convergence</h3>
  <p>A sequence \((x_n)\) <em>converges</em> to \(x\in\mathbb R\) if for every \(\varepsilon&gt;0\) there exists a natural number \(K=K(\varepsilon)\) such that</p>
  \[n\ge K\quad\Longrightarrow\quad |x_n-x|&lt;\varepsilon.\]
  <p>We write \(x_n\to x\) or \(\lim_{n\to\infty}x_n=x\) and call \(x\) the <em>limit</em>. A sequence <em>diverges</em> if it has no real limit.</p>
</section>

The order of the choices matters. First fix the tolerance $$\varepsilon$$. Then choose a single index $$K$$ that works for every $$n\ge K$$. A smaller tolerance may require a larger index.

{% include practice-problem.html
  id="band" title="Narrowing the band"
  problem="For \(x_n=(-1)^n/n\), find the smallest \(K\) such that \(|x_n|<1/100\) for every \(n\ge K\). How would you choose \(K\) for an arbitrary \(\varepsilon>0\)?"
  hint="Check the term at \(n=100\). Is equality allowed?"
  solution="Since \(|x_{100}|=1/100\), we need \(K\ge101\). Taking \(K=101\) works because \(1/n\le1/101<1/100\) thereafter. In general choose any natural number \(K>1/\varepsilon\). Then \(1/n\le1/K<\varepsilon\) for every \(n\ge K\), proving \(x_n\to0\)."
%}

<section class="result" id="uniqueness">
  <h3>Theorem 3.1.4. Uniqueness of limits</h3>
  <p class="claim">A real sequence has at most one limit.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.1.4</span></summary>
    <div class="proof">
      Suppose \(x_n\to x\) and \(x_n\to y\) with \(x\ne y\). Let \(d=|x-y|&gt;0\). For the tolerance \(d/2\), the two limits give indices \(K_x\) and \(K_y\).
      <p>Choose \(n\ge\max\{K_x,K_y\}\). Both estimates hold at this same index, so the <a href="{{ '/teaching/math-341/section-2-2/' | relative_url }}#triangle-inequality">triangle inequality</a> gives</p>
      \[d\le |x-x_n|+|x_n-y|&lt;\frac d2+\frac d2=d.\]
      This contradiction proves \(x=y\).
    </div>
  </details>
</section>

<section class="result" id="neighborhood-test">
  <h3>Theorem 3.1.5. Equivalent descriptions of convergence</h3>
  <p>For a real sequence \((x_n)\) and a real number \(x\), the following statements are equivalent.</p>
  <ol type="a">
    <li>\(x_n\to x\).</li>
    <li>For every \(\varepsilon&gt;0\), eventually \(|x_n-x|&lt;\varepsilon\).</li>
    <li>For every \(\varepsilon&gt;0\), eventually \(x-\varepsilon&lt;x_n&lt;x+\varepsilon\).</li>
    <li>Each <a href="{{ '/teaching/math-341/section-2-2/' | relative_url }}#neighborhoods">\(\varepsilon\)-neighborhood</a> of \(x\) contains all but finitely many terms.</li>
  </ol>
  <p>Here <em>eventually</em> means that the statement holds for every \(n\ge K\) for some \(K\in\mathbb N\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.1.5</span></summary>
    <div class="proof">
      Definition 3.1.3 gives (a) and (b) as equivalent. The absolute value inequality in (b) is exactly the double inequality in (c), which says \(x_n\in V_\varepsilon(x)\).
      <p>Only the first \(K-1\) terms can be exceptions. Conversely, if there are finitely many exceptional indices, take \(K\) larger than all of them. If there are none, take \(K=1\).</p>
    </div>
  </details>
</section>

## Proving a limit {#limit-proofs}

A few terms may suggest a limit $$x$$. To prove that $$x_n\to x$$, simplify the error $$\lvert x_n-x\rvert$$ and look for a condition on $$n$$ that makes this error smaller than $$\varepsilon$$. The [Archimedean property]({{ '/teaching/math-341/section-2-4/' | relative_url }}#archimedean) lets us choose a natural number above any real threshold.

<section class="result" id="direct-proofs">
  <h3>Examples 3.1.6. Choosing \(K\)</h3>
  <p><strong>(a) Reciprocals.</strong> We have \(1/n\to 0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.6(a)</span></summary>
    <div class="proof">
      Given \(\varepsilon&gt;0\), choose \(K&gt;1/\varepsilon\). For every \(n\ge K\),
      \[\left|\frac1n-0\right|=\frac1n\le\frac1K&lt;\varepsilon.\]
    </div>
  </details>
  <p><strong>(b) A larger denominator.</strong> We have \(1/(n^2+1)\to 0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.6(b)</span></summary>
    <div class="proof">
      For \(n\ge1\), we have \(n^2+1&gt;n\). Given \(\varepsilon&gt;0\), the same choice \(K&gt;1/\varepsilon\) works because
      \[0&lt;\frac1{n^2+1}&lt;\frac1n\le\frac1K&lt;\varepsilon\quad(n\ge K).\]
    </div>
  </details>
  <p><strong>(c) A quotient.</strong> We have \(\dfrac{3n+2}{n+1}\to 3\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.6(c)</span></summary>
    <div class="proof">
      Subtracting the proposed limit cancels the terms containing \(n\) in the numerator.
      \[\left|\frac{3n+2}{n+1}-3\right|=\frac{|3n+2-3(n+1)|}{n+1}=\frac1{n+1}.\]
      Given \(\varepsilon&gt;0\), choose \(K&gt;1/\varepsilon\). Then \(n\ge K\) gives \(1/(n+1)&lt;1/K&lt;\varepsilon\).
    </div>
  </details>
  <p><strong>(d) A difference of roots.</strong> We have \(\sqrt{n+1}-\sqrt n\to 0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.6(d)</span></summary>
    <div class="proof">
      Multiply by the conjugate to obtain
      \[0&lt;\sqrt{n+1}-\sqrt n=\frac1{\sqrt{n+1}+\sqrt n}\le\frac1{\sqrt n}.\]
      Given \(\varepsilon&gt;0\), take \(K&gt;1/\varepsilon^2\). For \(n\ge K\), the last expression is at most \(1/\sqrt K&lt;\varepsilon\).
    </div>
  </details>
  <p><strong>(e) Geometric decay.</strong> If \(0&lt;b&lt;1\), then \(b^n\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.6(e)</span></summary>
    <div class="proof">
      Given \(\varepsilon&gt;0\), taking logarithms turns \(b^n&lt;\varepsilon\) into \(n\log b&lt;\log\varepsilon\). Since \(\log b&lt;0\), division reverses the inequality. Choose
      \[K&gt;\frac{\log\varepsilon}{\log b}.\]
      Then \(0&lt;b^n&lt;\varepsilon\) for all \(n\ge K\). For \(b=0.8\) and \(\varepsilon=0.01\), we can take \(K=21\).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="least-index" title="How early does the estimate hold?"
  problem="In Example 3.1.6(c), find the smallest \(K\) that works for \(\varepsilon=0.01\)."
  hint="Use the exact error \(1/(n+1)\)."
  solution="The inequality \(1/(n+1)<1/100\) holds exactly when \(n>99\). Thus \(K=100\) works, and \(n=99\) gives equality. The proof also works with \(K=101\), since any sufficiently large index is acceptable."
%}

## Ruling out a proposed limit {#nonconvergence}

Think of the definition as a game. You propose a limit $$x$$. A classmate chooses $$\varepsilon>0$$, and you must give an index $$K$$ that works for every later term, including $$x_K$$. Your classmate can refute the claim by finding **one fixed tolerance** for which every choice of $$K$$ fails.

<section class="result" id="negation">
  <h3>Negating the definition</h3>
  <p>The sequence \((x_n)\) fails to converge to \(x\) precisely when</p>
  \[\exists\,\varepsilon_0&gt;0\quad\forall\, K\in\mathbb N\quad
    \exists\, n\ge K\quad |x_n-x|\ge\varepsilon_0.\]
  <p>The index \(n\) may depend on \(K\). The tolerance \(\varepsilon_0\) must work for every \(K\).</p>
</section>

<section class="result" id="alternating">
  <h3>Example 3.1.7. Returning to zero infinitely often</h3>
  <p>The sequence \((0,2,0,2,\ldots)\) does not converge to \(0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.7</span></summary>
    <div class="proof">
      Fix \(\varepsilon_0=1\). For each proposed \(K\), take \(n=2K\). Then \(n\ge K\) and \(|x_n-0|=2\ge1\). This rules out \(0\) as a limit.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="all-candidates" title="Could the sequence have a different limit?"
  problem="Show that the sequence in Example 3.1.7 diverges by ruling out every \(x\in\mathbb R\)."
  hint="Can both \(|x|\) and \(|2-x|\) be strictly less than \(1\)?"
  solution="Fix any \(x\). Since \(2\le |x|+|2-x|\), at least one distance is at least \(1\). For any \(K\), the pair \(x_K,x_{K+1}\) contains both \(0\) and \(2\). One of these terms is at least \(1\) away from \(x\), so \(\varepsilon_0=1\) rules out \(x\)."
%}

## Tails of sequences {#tails}

<section class="result lecture-covered" id="tail">
  <h3>Definition 3.1.8. The \(m\)-tail</h3>
  <p>For \(m\in\mathbb N\), remove the first \(m\) terms of \(X=(x_n)\) and start indexing again at \(1\). The resulting sequence is the <em>\(m\)-tail</em> of \(X\),</p>
  \[X_m=(x_{m+n})_{n=1}^{\infty}=(x_{m+1},x_{m+2},\ldots).\]
  <p>A property holds <em>ultimately</em> if every term of some tail has that property.</p>
</section>

For instance, the $$3$$-tail of $$(2,4,6,8,10,\ldots)$$ begins with $$8$$. Its $$n$$th term is $$2(n+3)$$.

<section class="result" id="tail-limit">
  <h3>Theorem 3.1.9. A sequence and its tails</h3>
  <p class="claim">For each fixed \(m\in\mathbb N\), \(X\) converges to \(x\) if and only if its \(m\)-tail converges to \(x\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.1.9</span></summary>
    <div class="proof">
      Write \(y_n=x_{m+n}\) and fix \(\varepsilon&gt;0\).
      <p>Suppose \(x_n\to x\). Choose \(K\) so that \(|x_j-x|&lt;\varepsilon\) for all \(j\ge K\). If \(n\ge K\), then \(m+n\ge K\), so \(|y_n-x|&lt;\varepsilon\).</p>
      <p>Conversely, suppose \(y_n\to x\). Choose \(L\) so that \(|y_j-x|&lt;\varepsilon\) for all \(j\ge L\). If \(n\ge m+L\), then \(n-m\ge L\), and \(|x_n-x|=|y_{n-m}-x|&lt;\varepsilon\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="finite-changes" title="Changing finitely many terms"
  problem="Suppose \(x_n\to x\). Replace any finite collection of terms by arbitrary real numbers. Prove that the new sequence still converges to \(x\)."
  hint="Choose \(m\) larger than every index that changed."
  solution="The two sequences have the same \(m\)-tail. By Theorem 3.1.9 this tail converges to \(x\). Applying the theorem again shows that the modified sequence converges to \(x\)."
%}

## Estimating the error {#estimates}

In Examples 3.1.6(a)–(c), the same bound $$1/n$$ controls three different errors. Once we know that a bound tends to zero, we can reuse it.

<section class="result" id="comparison">
  <h3>Theorem 3.1.10. Comparison with a sequence tending to zero</h3>
  <p class="claim">Suppose \(a_n&gt;0\) and \(a_n\to0\). If there are constants \(C&gt;0\) and \(m\in\mathbb N\) such that</p>
  \[|x_n-x|\le C a_n\quad\text{for all }n\ge m,\]
  <p class="claim">then \(x_n\to x\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.1.10</span></summary>
    <div class="proof">
      Given \(\varepsilon&gt;0\), apply \(a_n\to0\) with tolerance \(\varepsilon/C\). Choose \(L\) so that \(a_n&lt;\varepsilon/C\) whenever \(n\ge L\). For \(n\ge\max\{m,L\}\), both bounds apply, giving
      \[|x_n-x|\le C a_n&lt;C\frac{\varepsilon}{C}=\varepsilon.\]
    </div>
  </details>
</section>

<section class="result" id="powers">
  <h3>Examples 3.1.11(a)–(b). Comparing with \(1/n\)</h3>
  <p><strong>(a)</strong> If \(a&gt;0\), then \(\dfrac1{1+na}\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.11(a)</span></summary>
    <div class="proof">
      Since \(1+na&gt;na&gt;0\), we have
      \[0&lt;\frac1{1+na}&lt;\frac1a\cdot\frac1n.\]
      Apply Theorem 3.1.10 with \(C=1/a\) and \(a_n=1/n\).
    </div>
  </details>
  <p><strong>(b)</strong> If \(0&lt;b&lt;1\), then \(b^n\to0\). We can prove this directly from <a href="{{ '/teaching/math-341/section-2-1/' | relative_url }}#proving">Bernoulli’s inequality</a>.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.11(b)</span></summary>
    <div class="proof">
      Write \(a=1/b-1&gt;0\). Bernoulli’s inequality gives \((1+a)^n\ge1+na\), so
      \[0&lt;b^n=\frac1{(1+a)^n}\le\frac1{1+na}&lt;\frac1{na}.\]
      Theorem 3.1.10 now applies. For \(b=0.8\) the last bound is \(4/n\). With \(\varepsilon=0.01\), the strict inequality \(b^n&lt;4/n\) makes \(K=400\) sufficient. The logarithm calculation in Example 3.1.6(e) gave \(K=21\). Both choices prove the required estimate.
    </div>
  </details>
</section>

## Limits of roots {#roots}

<section class="result" id="root-examples">
  <h3>Examples 3.1.11(c)–(d). Taking \(n\)th roots</h3>
  <p><strong>(c) A fixed base.</strong> For every \(c&gt;0\), we have \(c^{1/n}\to1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.11(c)</span></summary>
    <div class="proof">
      If \(c=1\), every term equals \(1\).
      <p>If \(c&gt;1\), let \(d_n=c^{1/n}-1&gt;0\). By Bernoulli’s inequality, \(c=(1+d_n)^n\ge1+nd_n\). Thus</p>
      \[0&lt;c^{1/n}-1\le\frac{c-1}{n}.\]
      <p>If \(0&lt;c&lt;1\), apply the preceding estimate to \(1/c&gt;1\). Put \(h_n=(1/c)^{1/n}-1\). Then</p>
      \[0&lt;1-c^{1/n}=\frac{h_n}{1+h_n}\le h_n\le\frac{1/c-1}{n}.\]
      In both cases the error is bounded by a constant times \(1/n\), so Theorem 3.1.10 gives the limit.
    </div>
  </details>
  <p><strong>(d) A growing base.</strong> We also have \(n^{1/n}\to1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.1.11(d)</span></summary>
    <div class="proof">
      For \(n\ge2\), set \(k_n=n^{1/n}-1&gt;0\). The linear term in the binomial expansion gives only \(k_n\le(n-1)/n\). Keeping the quadratic term instead gives
      \[n=(1+k_n)^n\ge1+\frac{n(n-1)}2\,k_n^2.\]
      Subtract \(1\) and divide by \(n(n-1)/2\) to obtain \(k_n^2\le 2/n\).
      <p>Given \(\varepsilon&gt;0\), choose \(K\ge2\) with \(K&gt;2/\varepsilon^2\). For every \(n\ge K\),</p>
      \[|n^{1/n}-1|=k_n\le\sqrt{\frac2n}\le\sqrt{\frac2K}&lt;\varepsilon.\]
    </div>
  </details>
</section>
