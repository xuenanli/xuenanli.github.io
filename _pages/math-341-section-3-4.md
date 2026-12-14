---
layout: lecture-note
permalink: /teaching/math-341/section-3-4/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "3.4"
title: Subsequences and the Bolzano–Weierstrass Theorem
reading: Bartle & Sherbert, §3.4
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=94
exercise_set: math341_section_3_4
exercise_source: Bartle & Sherbert, §3.4, pp. 84–85
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=100
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#subsequences">Choosing a subsequence</a></li>
    <li><a href="#divergence">Tests for divergence</a></li>
    <li><a href="#monotone">Monotone subsequences</a></li>
    <li><a href="#bolzano-weierstrass">The Bolzano–Weierstrass theorem</a></li>
    <li><a href="#extreme-limits">Limit superior and limit inferior</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Consider $$x_n=(-1)^n+2/n$$. Cover the points at odd indices in the graph. What limit do the remaining points suggest? Now cover the points at even indices. Can the full sequence have a limit?

<figure class="number-line">
  <svg viewBox="0 0 530 260" role="img" aria-labelledby="parity-title parity-desc">
    <title id="parity-title">Two subsequences of the sequence with terms (−1)ⁿ + 2/n</title>
    <desc id="parity-desc">The first twelve terms are plotted. The squares at even indices decrease toward one. The circles at odd indices decrease toward negative one. Dashed lines mark both limits.</desc>
    <path d="M38 88H498M38 216H498" stroke="currentColor" opacity=".5" stroke-width="1.5" stroke-dasharray="6 5"/>
    <g stroke="currentColor" stroke-width="1.3" fill="none">
      <path d="M38 229V7m-4 8 4-8 4 8M38 152H501m-8-4 8 4-8 4"/>
      <path d="M34 24h8M34 88h8M34 216h8"/>
      <path d="M74 148v8M110 148v8M146 148v8M182 148v8M218 148v8M254 148v8M290 148v8M326 148v8M362 148v8M398 148v8M434 148v8M470 148v8"/>
    </g>
    <g class="interval">
      <rect x="105" y="19" width="10" height="10"/>
      <rect x="177" y="51" width="10" height="10"/>
      <rect x="249" y="61.67" width="10" height="10"/>
      <rect x="321" y="67" width="10" height="10"/>
      <rect x="393" y="70.2" width="10" height="10"/>
      <rect x="465" y="72.33" width="10" height="10"/>
    </g>
    <circle cx="74" cy="88" r="5"/>
    <circle cx="146" cy="173.33" r="5"/>
    <circle cx="218" cy="190.4" r="5"/>
    <circle cx="290" cy="197.71" r="5"/>
    <circle cx="362" cy="201.78" r="5"/>
    <circle cx="434" cy="204.36" r="5"/>
    <text x="17" y="30">2</text><text x="17" y="94">1</text>
    <text x="17" y="158">0</text><text x="17" y="222">−1</text>
    <text x="518" y="158" font-style="italic">n</text>
    <text x="74" y="246">1</text><text x="110" y="246">2</text>
    <text x="146" y="246">3</text><text x="182" y="246">4</text>
    <text x="218" y="246">5</text><text x="254" y="246">6</text>
    <text x="290" y="246">7</text><text x="326" y="246">8</text>
    <text x="362" y="246">9</text><text x="398" y="246">10</text>
    <text x="434" y="246">11</text><text x="470" y="246">12</text>
  </svg>
  <figcaption>The squares give \(x_{2k}=1+1/k\). The circles give \(x_{2k-1}=-1+2/(2k-1)\).</figcaption>
</figure>

## Choosing a subsequence {#subsequences}

<section class="result lecture-covered" id="subsequence">
  <h3>Definition 3.4.1. Subsequence</h3>
  <p>Choose an infinite list of natural numbers \(n_1&lt;n_2&lt;\cdots\). From \(X=(x_n)\) we obtain the <em>subsequence</em></p>
  \[(x_{n_k})_{k=1}^{\infty}=(x_{n_1},x_{n_2},x_{n_3},\ldots).\]
  <p>The new index \(k\) counts the selected terms. The old index \(n_k\) records the position of the \(k\)th selection in \(X\).</p>
</section>

For $$x_n=1/n$$, choosing $$n_k=2k$$ gives $$(1/2,1/4,1/6,\ldots)$$. Choosing $$n_k=k^2$$ gives $$(1,1/4,1/9,\ldots)$$. A [tail]({{ '/teaching/math-341/section-3-1/' | relative_url }}#tail) corresponds to $$n_k=m+k$$. In each case the selected indices increase strictly, even though the selected values decrease.

{% include practice-problem.html
  id="ordered-indices" title="Which selections are possible?"
  problem="Could a subsequence of \((1/n)\) begin with (a) \(1/3,1/2\), (b) \(1/3,0\), or (c) \(1/3,1/7\)? Could a subsequence of \(((-1)^n)\) begin with \(1,1\)?"
  hint="Find an increasing pair of indices for each proposed pair of values."
  solution="In (a) the required indices are \(3,2\), in reverse order. In (b) zero never occurs. In (c) the indices \(3,7,11,15,\ldots\) work. For \((-1)^n\), all the even indices give \(1\). Values can repeat whenever distinct positions supply them."
%}

<section class="result" id="inheritance">
  <h3>Theorem 3.4.2. Subsequences preserve limits</h3>
  <p class="claim">If \(x_n\to x\), then \(x_{n_k}\to x\) for every subsequence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.4.2</span></summary>
    <div class="proof">
      The first selected index satisfies \(n_1\ge1\), and each step increases the index by at least one. Induction gives \(n_k\ge k\).
      <p>Given \(\varepsilon&gt;0\), choose \(K\) with \(|x_n-x|&lt;\varepsilon\) for \(n\ge K\). For \(k\ge K\), we have \(n_k\ge k\ge K\), so \(|x_{n_k}-x|&lt;\varepsilon\).</p>
    </div>
  </details>
</section>

If the existence of a limit is already known, a well-chosen subsequence can yield an equation for its value. In the next examples, [monotone convergence]({{ '/teaching/math-341/section-3-3/' | relative_url }}) supplies the existence step.

<section class="result" id="even-indices">
  <h3>Examples 3.4.3. Comparing a sequence with its even terms</h3>
  <p><strong>(a) Powers.</strong> For \(0&lt;b&lt;1\), we have \(b^n\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.4.3(a)</span></summary>
    <div class="proof">
      The sequence \(x_n=b^n\) decreases and is bounded below by zero. Its limit \(L\) satisfies \(0\le L\le b&lt;1\). Since \(x_{2n}=x_n^2\), Theorem 3.4.2 and the product rule give
      \[L=\lim_{n\to\infty}x_{2n}=L^2.\]
      The only root of this equation in \([0,b]\) is \(0\).
    </div>
  </details>
  <p><strong>(b) Roots.</strong> For \(c&gt;1\), we have \(c^{1/n}\to1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.4.3(b)</span></summary>
    <div class="proof">
      Write \(z_n=c^{1/n}\). Since \(z_n&gt;1\), we have \(z_n^{n+1}=cz_n&gt;c=z_{n+1}^{n+1}\), so \(z_n&gt;z_{n+1}\). Thus \(z_n\to L\) for some \(L\ge1\).
      <p>Now \(z_{2n}^2=z_n\). Taking limits gives \(L^2=L\), and \(L\ge1\) forces \(L=1\).</p>
    </div>
  </details>
</section>

## Tests for divergence {#divergence}

<section class="result" id="failed-limit">
  <h3>Theorem 3.4.4. A subsequence that stays away from a proposed limit</h3>
  <p>For a fixed \(x\in\mathbb R\), the following statements are equivalent.</p>
  <ol type="a">
    <li>The sequence \((x_n)\) fails to converge to \(x\).</li>
    <li>For some \(\varepsilon_0&gt;0\), every \(K\in\mathbb N\) admits an \(n\ge K\) with \(|x_n-x|\ge\varepsilon_0\).</li>
    <li>For some \(\varepsilon_0&gt;0\), a subsequence satisfies \(|x_{n_k}-x|\ge\varepsilon_0\) for every \(k\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.4.4</span></summary>
    <div class="proof">
      <strong>(a) implies (b).</strong> This is the <a href="{{ '/teaching/math-341/section-3-1/' | relative_url }}#negation">negation of convergence to \(x\)</a>.
      <p><strong>(b) implies (c).</strong> Use \(K=1\) to choose \(n_1\). After choosing \(n_k\), apply (b) with \(K=n_k+1\). This produces a strictly larger index \(n_{k+1}\) with the same lower bound on the error.</p>
      <p><strong>(c) implies (a).</strong> The selected terms all lie outside the open \(\varepsilon_0\)-neighborhood of \(x\). If the original sequence converged to \(x\), Theorem 3.4.2 would force the selected terms eventually to lie inside it.</p>
    </div>
  </details>
</section>

<section class="result" id="divergence-criteria">
  <h3>Divergence criteria 3.4.5</h3>
  <p class="claim">A real sequence diverges if two of its subsequences have distinct limits, or if the sequence is unbounded.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of the divergence criteria 3.4.5</span></summary>
    <div class="proof">
      Convergence would force both subsequences to have the same limit by Theorem 3.4.2. It would also imply boundedness by <a href="{{ '/teaching/math-341/section-3-2/' | relative_url }}">Theorem 3.2.2</a>. Each condition contradicts one of these consequences.
    </div>
  </details>
</section>

<section class="result" id="divergent-examples">
  <h3>Examples 3.4.6. Detecting divergence</h3>
  <p><strong>(a) Alternating signs.</strong> The sequence \(((-1)^n)\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.4.6(a)</span></summary>
    <div class="proof">
      All even terms equal \(1\) and all odd terms equal \(-1\). These constant subsequences have distinct limits. The same test resolves the opening question, since there the even terms approach \(1\) and the odd terms approach \(-1\).
    </div>
  </details>
  <p><strong>(b) Alternating sizes.</strong> The sequence \((1,1/2,3,1/4,5,1/6,\ldots)\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.4.6(b)</span></summary>
    <div class="proof">
      The odd terms \(2k-1\) exceed any fixed upper bound for large \(k\). The even terms tend to zero, so this example also shows how a divergent sequence can contain a convergent subsequence.
    </div>
  </details>
  <p><strong>(c) Sines of integers.</strong> The sequence \((\sin n)\), with angles measured in radians, diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.4.6(c)</span></summary>
    <div class="proof">
      The inequality \(\sin t&gt;1/2\) holds on \((\pi/6,5\pi/6)\), while \(\sin t&lt;-1/2\) holds on \((7\pi/6,11\pi/6)\). Each interval has length \(2\pi/3&gt;1\), so each contains an integer.
      <p>Translate both intervals by \(2k\pi\) for \(k=0,1,2,\ldots\). By periodicity there are arbitrarily large integers of each kind. For any candidate \(x\ge0\), the negative values stay more than \(1/2\) away from \(x\). For \(x&lt;0\), the positive values do the same. Theorem 3.4.4 rules out every \(x\).</p>
    </div>
  </details>
</section>

## Monotone subsequences {#monotone}

A term $$x_m$$ is a **peak** if $$x_m\ge x_n$$ for every $$n>m$$. A peak can equal a later term. For a constant sequence every term is a peak.

{% include practice-problem.html
  id="identify-peaks" title="Finding the peaks"
  problem="Which terms of the sequence \(x_n=(-1)^n+2/n\) in the opening graph are peaks?"
  hint="Compare each term with all later terms of the same parity, then with the other parity."
  solution="Every even term exceeds \(1\) and all later even terms are smaller. All odd terms are at most \(1\). Thus every even term is a peak, and each odd term is exceeded by the next even term."
%}

<section class="result lecture-covered" id="monotone-subsequence">
  <h3>Theorem 3.4.7. Monotone subsequence theorem</h3>
  <p class="claim">Every sequence of real numbers has a monotone subsequence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.4.7</span></summary>
    <div class="proof">
      <strong>Infinitely many peaks.</strong> List their indices in increasing order \(m_1&lt;m_2&lt;\cdots\). Each peak dominates every later term, so \(x_{m_k}\ge x_{m_{k+1}}\). The selected terms form a nonincreasing sequence.
      <p><strong>Finitely many peaks.</strong> Start with any index \(n_1\) beyond all peaks, taking \(n_1=1\) if there are none. Each chosen term fails the peak condition, so some later term is strictly larger. Choosing such an \(n_{k+1}&gt;n_k\) at every step gives a strictly increasing subsequence.</p>
    </div>
  </details>
</section>

## The Bolzano–Weierstrass theorem {#bolzano-weierstrass}

<section class="result lecture-covered" id="bounded-subsequence">
  <h3>Theorem 3.4.8. Bolzano–Weierstrass</h3>
  <p class="claim">Every bounded sequence of real numbers has a convergent subsequence.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof by monotone convergence<span class="proof-label"> of Theorem 3.4.8</span></summary>
    <div class="proof">
      Theorem 3.4.7 supplies a monotone subsequence. The bounds on the original sequence hold for every selected term. The Monotone Convergence Theorem 3.3.2 now gives convergence of this subsequence.
    </div>
  </details>
  <details>
    <summary><span>Show</span><span>Hide</span> proof by nested intervals<span class="proof-label"> of Theorem 3.4.8</span></summary>
    <div class="proof">
      Choose a closed interval \(I_1=[a,b]\) containing all \(x_n\), and put \(n_1=1\). We keep track of the <em>indices</em> for which \(x_n\) lies in the chosen interval. Even one value can occur at infinitely many indices.
      <p>Suppose \(I_k\) contains terms at infinitely many indices, with \(x_{n_k}\in I_k\). Bisect \(I_k\) into closed halves. Keep the left half if it contains terms at infinitely many indices, and otherwise keep the right half. At least one half qualifies since their union is \(I_k\).</p>
      <p>Call the chosen half \(I_{k+1}\). Let \(n_{k+1}\) be the least index greater than \(n_k\) with \(x_{n_{k+1}}\in I_{k+1}\). Discarding the first \(n_k\) indices leaves infinitely many choices.</p>
      <p>The nested intervals have lengths \((b-a)/2^{k-1}\to0\). By <a href="{{ '/teaching/math-341/section-2-5/' | relative_url }}#unique-point">Theorem 2.5.3</a>, a unique point \(\xi\) belongs to every \(I_k\). Both \(\xi\) and \(x_{n_k}\) lie in \(I_k\), so</p>
      \[|x_{n_k}-\xi|\le\frac{b-a}{2^{k-1}}\longrightarrow0.\]
    </div>
  </details>
</section>

A subsequence of a subsequence is again a subsequence of the original sequence. Indeed, if both $$k\mapsto n_k$$ and $$j\mapsto k_j$$ are strictly increasing, so is their composition $$j\mapsto n_{k_j}$$.

<section class="result" id="unique-subsequential-limit">
  <h3>Theorem 3.4.9. A unique possible subsequential limit</h3>
  <p class="claim">Suppose \((x_n)\) is bounded and every convergent subsequence has limit \(x\). Then \(x_n\to x\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.4.9</span></summary>
    <div class="proof">
      If convergence to \(x\) fails, Theorem 3.4.4 yields a subsequence whose terms all stay at least \(\varepsilon_0&gt;0\) from \(x\). This subsequence is bounded, so Theorem 3.4.8 gives a further subsequence that converges.
      <p>The hypothesis forces its limit to be \(x\). This contradicts the lower bound \(\varepsilon_0\) on the distance of every one of its terms from \(x\).</p>
    </div>
  </details>
</section>

## Limit superior and limit inferior {#extreme-limits}

A **subsequential limit** is the limit of some subsequence. Write $$S$$ for the set of all subsequential limits of a bounded sequence $$(x_n)$$. Theorem 3.4.8 gives at least one element of $$S$$. Any bounds for the terms also bound every subsequential limit.

<section class="result" id="limit-sets">
  <h3>Two possible sets of subsequential limits</h3>
  <p><strong>Two points.</strong> For the sequence \(x_n=(-1)^n+2/n\) in the graph, \(S=\{-1,1\}\). Both values occur as limits. Every convergent subsequence has infinitely many even indices or infinitely many odd indices. Restricting again to one such parity preserves its limit and identifies it as \(1\) or \(-1\).</p>
  <p><strong>An interval.</strong> List the rational numbers in \([0,1]\) once each as \(r_1,r_2,\ldots\). Here \(S=[0,1]\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> for the enumeration of the rationals in the unit interval</span></summary>
    <div class="proof">
      Fix \(x\in[0,1]\). For each \(k\), the interval \((x-1/k,x+1/k)\) meets \([0,1]\) in an interval of positive length, even at an endpoint. By <a href="{{ '/teaching/math-341/section-2-4/' | relative_url }}#rational-density">density</a>, this intersection contains infinitely many rationals.
      <p>Choose \(n_k\) larger than all previously selected indices with \(|r_{n_k}-x|&lt;1/k\). Thus \(r_{n_k}\to x\). Conversely, every subsequential limit lies between the common bounds \(0\) and \(1\).</p>
    </div>
  </details>
</section>

The largest term in the opening graph is $$x_2=2$$, yet the largest subsequential limit is $$1$$. To describe the long-term behavior, allow finitely many exceptions to a bound.

<section class="result lecture-covered" id="limsup-liminf">
  <h3>Definition 3.4.10. Limit superior and limit inferior</h3>
  <p>For a bounded sequence \((x_n)\), let \(V\) consist of all <em>eventual upper bounds</em> and \(W\) of all <em>eventual lower bounds</em>.</p>
  \[\begin{aligned}
    V&amp;=\{v\in\mathbb R\mid x_n\le v\text{ eventually}\},\\
    W&amp;=\{w\in\mathbb R\mid x_n\ge w\text{ eventually}\}.
  \end{aligned}\]
  <p>The <em>limit superior</em> and <em>limit inferior</em> are respectively</p>
  \[\limsup_{n\to\infty}x_n=\inf V,\qquad
    \liminf_{n\to\infty}x_n=\sup W.\]
  <p>Any common upper bound belongs to \(V\), and any common lower bound belongs to \(W\). Every \(w\in W\) satisfies \(w\le v\) for every \(v\in V\), since the two estimates eventually hold together. Thus both limits are finite and \(\liminf x_n\le\limsup x_n\).</p>
</section>

{% include practice-problem.html
  id="eventual-bound" title="Is the limit superior an eventual upper bound?"
  problem="Find the set \(V\) for \(x_n=1+1/n\). Does \(\inf V\) belong to \(V\)?"
  hint="Test \(v=1\) separately from \(v>1\)."
  solution="Every term exceeds \(1\), while \(1+1/n<v\) once \(n>1/(v-1)\) for any \(v>1\). Hence \(V=(1,\infty)\). Its infimum \(1\) is the limit superior but does not belong to \(V\)."
%}

<section class="result" id="limsup-descriptions">
  <h3>Theorem 3.4.11. Characterizations of the limit superior</h3>
  <p>Let \((x_n)\) be bounded, let \(u_m=\sup\{x_n\mid n\ge m\}\), and let \(S\) be its set of subsequential limits. For \(L\in\mathbb R\) the following are equivalent.</p>
  <ol type="a">
    <li>\(L=\limsup x_n\).</li>
    <li>For each \(\varepsilon&gt;0\), only finitely many terms exceed \(L+\varepsilon\), and infinitely many exceed \(L-\varepsilon\).</li>
    <li>\(L=\inf_m u_m=\lim_{m\to\infty}u_m\).</li>
    <li>\(L=\sup S\). In fact, \(L\in S\), so \(L=\max S\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.4.11</span></summary>
    <div class="proof">
      <strong>(a) implies (b).</strong> Since \(L=\inf V\), some \(v\in V\) satisfies \(v&lt;L+\varepsilon\). Thus \(x_n\le v&lt;L+\varepsilon\) eventually. On the other side, \(L-\varepsilon\notin V\), so \(x_n&gt;L-\varepsilon\) for infinitely many \(n\).
      <p><strong>(b) implies (c).</strong> Every tail contains a term greater than \(L-\varepsilon\), while for all sufficiently large \(m\) every term with \(n\ge m\) is at most \(L+\varepsilon\). Hence</p>
      \[L-\varepsilon\le\inf_m u_m\le L+\varepsilon.\]
      Since \(\varepsilon\) is arbitrary, \(\inf_m u_m=L\). Each tail is contained in the preceding one, so \(u_m\) decreases to its infimum.
      <p><strong>(c) implies (d).</strong> For any convergent subsequence, \(x_{n_k}\le u_k\) because \(n_k\ge k\). Thus its limit is at most \(L\). To attain \(L\), start with \(m_1=1\). At step \(k\), use the definition of supremum to choose \(n_k\ge m_k\) with</p>
      \[u_{m_k}-1/k&lt;x_{n_k}\le u_{m_k}.\]
      Set \(m_{k+1}=n_k+1\). This ensures strictly increasing indices. Both bounds tend to \(L\), so \(x_{n_k}\to L\).
      <p><strong>(d) implies (a).</strong> Every \(v\in V\) bounds each subsequential limit from above, so \(L=\sup S\le\inf V\). If infinitely many terms exceeded \(L+\varepsilon\), they would form a bounded subsequence. By Bolzano–Weierstrass a further subsequence would converge to a member of \(S\) at least \(L+\varepsilon\), a contradiction. Thus \(L+\varepsilon\in V\) for every \(\varepsilon&gt;0\), proving \(\inf V=L\).</p>
    </div>
  </details>
</section>

<section class="result" id="liminf-descriptions">
  <h3>The corresponding statements for the limit inferior</h3>
  <p>Set \(t_m=\inf\{x_n\mid n\ge m\}\). Applying Theorem 3.4.11 to \((-x_n)\) reverses the inequalities because the supremum of a negated set is the negative of its infimum. Thus</p>
  \[\liminf x_n=-\limsup(-x_n)=\sup_m t_m
     =\lim_{m\to\infty}t_m=\min S.\]
  <p>Equivalently, for \(l=\liminf x_n\) and every \(\varepsilon&gt;0\), only finitely many terms lie below \(l-\varepsilon\), and infinitely many lie below \(l+\varepsilon\).</p>
</section>

<section class="result" id="convergence-criterion">
  <h3>Theorem 3.4.12. When the two limits agree</h3>
  <p class="claim">A bounded real sequence converges if and only if \(\liminf x_n=\limsup x_n\). Their common value is the limit.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.4.12</span></summary>
    <div class="proof">
      If \(x_n\to L\), Theorem 3.4.2 gives \(S=\{L\}\), so \(\min S=\max S=L\).
      <p>Conversely, if the two limits equal \(L\), the tail bounds satisfy \(t_n\le x_n\le u_n\), with both \(t_n\to L\) and \(u_n\to L\). The squeeze theorem yields \(x_n\to L\).</p>
    </div>
  </details>
</section>
