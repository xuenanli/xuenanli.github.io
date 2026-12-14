---
layout: lecture-note
permalink: /teaching/math-341/section-3-7/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "3.7"
title: Introduction to Infinite Series
reading: Bartle & Sherbert, §3.7
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=110
exercise_set: math341_section_3_7
exercise_source: Bartle & Sherbert, §3.7, pp. 100–101
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=116
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#partial-sums">Series and partial sums</a></li>
    <li><a href="#first-examples">Geometric and telescoping series</a></li>
    <li><a href="#criteria">Convergence criteria</a></li>
    <li><a href="#benchmarks">Harmonic, power, and alternating sums</a></li>
    <li><a href="#comparison">Comparison tests</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

Imagine shading half of a unit interval, then half of what remains, and continuing in this way. After four steps the shaded length is $$15/16$$. Will the shaded length ever equal $$1$$ at a finite step? What is its limit?

<figure class="number-line">
  <svg viewBox="0 0 530 160" role="img" aria-labelledby="geom-title geom-desc">
    <title id="geom-title">The first four partial sums of a geometric series</title>
    <desc id="geom-desc">Four bars of length one show shaded portions of one half, three quarters, seven eighths, and fifteen sixteenths. At each step the unshaded portion is halved.</desc>
    <g class="interval" opacity=".22">
      <rect x="15" y="8" width="208" height="22"/>
      <rect x="15" y="46" width="312" height="22"/>
      <rect x="15" y="84" width="364" height="22"/>
      <rect x="15" y="122" width="390" height="22"/>
    </g>
    <g fill="none" stroke="currentColor" stroke-width="1.25">
      <path d="M15 8h416v22H15Z M15 46h416v22H15Z M15 84h416v22H15Z M15 122h416v22H15Z"/>
      <path d="M223 8v22M223 46v22M327 46v22M223 84v22M327 84v22M379 84v22M223 122v22M327 122v22M379 122v22M405 122v22"/>
    </g>
    <text x="477" y="26">1/2</text><text x="477" y="64">3/4</text>
    <text x="477" y="102">7/8</text><text x="477" y="140">15/16</text>
  </svg>
  <figcaption>The \(n\)th step adds \(2^{-n}\) to the total. The shaded length \(s_n=1-2^{-n}\) tends to \(1\) and stays below \(1\) for every finite \(n\).</figcaption>
</figure>

## Series and partial sums {#partial-sums}

<section class="result lecture-covered" id="series">
  <h3>Definition 3.7.1. An infinite series</h3>
  <p>Given real numbers \(x_1,x_2,\ldots\), define the <em>partial sums</em> by</p>
  \[s_0=0,\qquad s_n=\sum_{k=1}^n x_k=s_{n-1}+x_n.\]
  <p>The series \(\sum_{k=1}^\infty x_k\) is represented by the sequence \((s_n)\). It <em>converges</em> to \(s\) if \(s_n\to s\) in \(\mathbb R\). We then write \(\sum_{k=1}^\infty x_k=s\). If the partial sums have no finite limit, the series <em>diverges</em>.</p>
</section>

Keep track of which sequence is under discussion. In the figure the **terms** are $$1/2,1/4,1/8,\ldots$$ and the **partial sums** are $$1/2,3/4,7/8,\ldots$$. The difference $$s_n-s_{n-1}$$ recovers the term $$x_n$$.

## Geometric and telescoping series {#first-examples}

<section class="result" id="geometric">
  <h3>Examples 3.7.2. Computing partial sums</h3>
  <p><strong>(a) Geometric series.</strong> Beginning at \(k=0\) gives a first term of \(1\). For \(|r|&lt;1\),</p>
  \[\sum_{k=0}^{\infty}r^k=\frac1{1-r}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.2(a)</span></summary>
    <div class="proof">
      Let \(s_n=1+r+\cdots+r^n\). Subtracting \(rs_n\) cancels the intermediate powers and gives \((1-r)s_n=1-r^{n+1}\). Since \(|r|^{n+1}\to0\), it follows that \(s_n\to1/(1-r)\).
    </div>
  </details>
  <p><strong>(b) Alternating units.</strong> The series \(1-1+1-1+\cdots\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.2(b)</span></summary>
    <div class="proof">
      The sums through an odd number of terms equal \(1\), while the sums through an even number equal \(0\). The two subsequences have different limits, which rules out convergence.
    </div>
  </details>
  <p><strong>(c) Telescoping.</strong> The series \(\displaystyle\sum_{k=1}^{\infty}\frac{1}{k(k+1)}\) has sum \(1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.2(c)</span></summary>
    <div class="proof">
      Splitting each fraction gives
      \[s_n=\sum_{k=1}^n\left(\frac1k-\frac1{k+1}\right)=1-\frac1{n+1}.\]
      Cancellation takes place in each finite sum. Taking its limit gives \(1\).
    </div>
  </details>
</section>

{% include practice-problem.html
  id="from-sums" title="Recovering the terms"
  problem="A series has partial sums \(s_n=n/(n+1)\) for \(n\ge1\). Find the first term, a formula for \(x_n\), and the sum of the series."
  hint="Set \(s_0=0\) and subtract consecutive partial sums."
  solution="We have \(x_1=s_1=1/2\) and \(x_n=n/(n+1)-(n-1)/n=1/[n(n+1)]\) for every \(n\ge1\). The sum is \(\lim s_n=1\)."
%}

## Convergence criteria {#criteria}

<section class="result lecture-covered" id="term-test">
  <h3>Theorem 3.7.3. The \(n\)th term test</h3>
  <p class="claim">If \(\sum x_n\) converges, then \(x_n\to0\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.7.3</span></summary>
    <div class="proof">
      If \(s_n\to s\), then \(s_{n-1}\to s\) as well. Hence \(x_n=s_n-s_{n-1}\to s-s=0\).
    </div>
  </details>
</section>

The test rules out convergence when the terms fail to approach zero. If the terms do approach zero, the question remains open. For example, $$1/n$$ and $$1/n^2$$ both tend to zero, but their series have different behavior.

<section class="result lecture-covered" id="cauchy-series">
  <h3>Theorem 3.7.4. Cauchy criterion for series</h3>
  <p class="claim">The series \(\sum x_k\) converges if and only if, for each \(\varepsilon&gt;0\), there is an \(N\) such that for every \(m&gt;n\ge N\),</p>
  \[\left|\sum_{k=n+1}^m x_k\right|&lt;\varepsilon.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.7.4</span></summary>
    <div class="proof">
      The quantity inside the absolute value is \(s_m-s_n\). The stated condition says exactly that the partial sums are a Cauchy sequence. By the <a href="{{ '/teaching/math-341/section-3-5/' | relative_url }}#criterion">Cauchy criterion for real sequences</a> this is equivalent to convergence.
    </div>
  </details>
</section>

Taking $$m=n+1$$ tests a single term. The Cauchy criterion requires the same bound for a block of **any** finite length, however far the right endpoint lies beyond $$n$$.

<section class="result" id="nonnegative">
  <h3>Theorem 3.7.5. Nonnegative terms</h3>
  <p class="claim">If \(x_n\ge0\) for every \(n\), then \(\sum x_n\) converges exactly when the partial sums are bounded above. In that case</p>
  \[\sum_{n=1}^\infty x_n=\sup\{s_n\mid n\in\mathbb N\}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.7.5</span></summary>
    <div class="proof">
      Since \(s_{n+1}-s_n=x_{n+1}\ge0\), the partial sums increase. Apply the <a href="{{ '/teaching/math-341/section-3-3/' | relative_url }}#monotone-convergence">Monotone Convergence Theorem</a>.
    </div>
  </details>
</section>

## Harmonic, power, and alternating sums {#benchmarks}

<section class="result" id="standard-series">
  <h3>Examples 3.7.6. Six series to recognize</h3>
  <p><strong>(a)</strong> The geometric series \(\sum_{n=0}^\infty r^n\) diverges when \(|r|\ge1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.6(a)</span></summary>
    <div class="proof">
      Since \(|r^n|=|r|^n\ge1\), the terms fail the \(n\)th term test.
    </div>
  </details>
  <p><strong>(b)</strong> The harmonic series \(\sum_{n=1}^\infty 1/n\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.6(b)</span></summary>
    <div class="proof">
      No matter how far out \(n\) lies, the next \(n\) terms have sum at least \(n/(2n)=1/2\). With \(m=2n\) and \(\varepsilon=1/2\), the Cauchy condition fails. This is the same estimate used in <a href="{{ '/teaching/math-341/section-3-3/' | relative_url }}#harmonic">Example 3.3.3(b)</a>.
    </div>
  </details>
  <p><strong>(c)</strong> The series \(\sum_{n=1}^\infty 1/n^2\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.6(c)</span></summary>
    <div class="proof">
      Group the indices as \(\{1\},\{2,3\},\{4,5,6,7\},\ldots\). In the block starting at \(2^j\), there are \(2^j\) terms, each at most \(2^{-2j}\). The block contributes at most \(2^{-j}\). Every partial sum is therefore at most \(\sum_{j=0}^\infty 2^{-j}=2\), so Theorem 3.7.5 applies.
    </div>
  </details>
  <p><strong>(d)</strong> More generally, the \(p\)-series \(\sum_{n=1}^\infty 1/n^p\) converges for \(p&gt;1\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.6(d)</span></summary>
    <div class="proof">
      The same blocks give
      \[\sum_{n=2^j}^{2^{j+1}-1}\frac1{n^p}\le 2^j(2^j)^{-p}=(2^{1-p})^j.\]
      Since \(0&lt;2^{1-p}&lt;1\), the geometric sum of the bounds is finite. This bounds all partial sums.
    </div>
  </details>
  <p><strong>(e)</strong> For \(0&lt;p\le1\) the \(p\)-series diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.6(e)</span></summary>
    <div class="proof">
      Here \(n^p\le n\), so every partial sum dominates the corresponding harmonic sum. These are unbounded. For \(p\le0\), divergence follows immediately from \(n^{-p}\ge1\).
    </div>
  </details>
  <p><strong>(f)</strong> The alternating harmonic series \(\sum_{n=1}^\infty(-1)^{n+1}/n\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.6(f)</span></summary>
    <div class="proof">
      The even partial sums increase because \(s_{2n+2}-s_{2n}=1/(2n+1)-1/(2n+2)&gt;0\). The odd partial sums decrease because \(s_{2n+3}-s_{2n+1}=-1/(2n+2)+1/(2n+3)&lt;0\).
      <p>Since \(0&lt;s_{2n}&lt;s_{2n+1}\le1\), both subsequences converge. Their gap \(1/(2n+1)\) tends to zero, so the limits agree. All sufficiently late even and odd sums therefore lie within any prescribed distance of that common limit.</p>
    </div>
  </details>
</section>

## Comparison tests {#comparison}

<section class="result lecture-covered" id="direct-comparison">
  <h3>Theorem 3.7.7. Comparison test</h3>
  <p>Suppose \(0\le x_n\le y_n\) for all sufficiently large \(n\).</p>
  <ol type="a">
    <li>If \(\sum y_n\) converges, then \(\sum x_n\) converges.</li>
    <li>If \(\sum x_n\) diverges, then \(\sum y_n\) diverges.</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.7.7</span></summary>
    <div class="proof">
      Fix \(\varepsilon&gt;0\). Choose \(N\) large enough for both the termwise comparison and the Cauchy bound for \(\sum y_n\). For \(m&gt;n\ge N\),
      \[0\le\sum_{k=n+1}^m x_k\le\sum_{k=n+1}^m y_k&lt;\varepsilon.\]
      This proves (a) by Theorem 3.7.4. Statement (b) is its contrapositive.
    </div>
  </details>
</section>

<section class="result lecture-covered" id="limit-comparison">
  <h3>Theorem 3.7.8. Limit comparison test</h3>
  <p>Let \(x_n,y_n&gt;0\), and suppose \(x_n/y_n\to r\) for a finite real number \(r\).</p>
  <ol type="a">
    <li>When \(r&gt;0\), either both series converge or both diverge.</li>
    <li>When \(r=0\), convergence of \(\sum y_n\) implies convergence of \(\sum x_n\).</li>
  </ol>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 3.7.8</span></summary>
    <div class="proof">
      If \(r&gt;0\), then eventually \(|x_n/y_n-r|&lt;r/2\), so
      \[\tfrac r2 y_n\le x_n\le\tfrac{3r}2 y_n.\]
      Multiplying a series by a positive constant multiplies each partial sum by that constant and preserves convergence in both directions. Apply Theorem 3.7.7 to each inequality. If \(r=0\), eventually \(x_n/y_n&lt;1\), and a single comparison gives (b).
    </div>
  </details>
</section>

<section class="result" id="choosing-a-comparison">
  <h3>Examples 3.7.9. Choosing a comparison</h3>
  <p><strong>(a)</strong> The series \(\sum_{n=1}^\infty 1/(n^2+n)\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.9(a)</span></summary>
    <div class="proof">
      Each term is at most \(1/n^2\). Direct comparison proves convergence. The telescoping calculation in Example 3.7.2(c) also gives the exact sum.
    </div>
  </details>
  <p><strong>(b)</strong> The series \(\sum_{n=1}^\infty 1/(n^2-n+1)\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.9(b)</span></summary>
    <div class="proof">
      For \(n&gt;1\) these terms exceed \(1/n^2\), so the upper bound in (a) fails. Dividing by \(1/n^2\) gives \(1/(1-1/n+1/n^2)\to1\). Theorem 3.7.8(a) now gives convergence.
    </div>
  </details>
  <p><strong>(c)</strong> The series \(\sum_{n=1}^\infty 1/\sqrt{n+1}\) diverges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.9(c)</span></summary>
    <div class="proof">
      The ratio to \(1/\sqrt n\) is \(\sqrt{n/(n+1)}\to1\). The comparison series has \(p=1/2\) and diverges.
    </div>
  </details>
  <p><strong>(d)</strong> The series \(\sum_{n=1}^\infty 1/n!\) converges.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 3.7.9(d)</span></summary>
    <div class="proof">
      Compare with \(1/n^2\). For \(n\ge3\), the ratio satisfies
      \[0&lt;\frac{n^2}{n!}=\frac{n}{n-1}\frac1{(n-2)!}\le\frac2{n-2}.\]
      Thus the ratio tends to zero and Theorem 3.7.8(b) applies.
    </div>
  </details>
</section>

{% include practice-problem.html
  id="zero-ratio" title="When the ratio tends to zero"
  problem="Suppose \(x_n/y_n\to0\) and \(\sum y_n\) diverges, with both sequences positive. Must \(\sum x_n\) converge?"
  hint="Keep \(y_n=1/\sqrt n\) fixed and try two different powers of \(n\) in the denominator of \(x_n\)."
  solution="No. Both \(x_n=1/n\) and \(x_n=1/n^2\) give a ratio tending to zero. The first series diverges and the second converges."
%}
