---
layout: lecture-note
permalink: /teaching/math-341/section-5-3/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "5.3"
title: Continuous Functions on Intervals
reading: Bartle & Sherbert, §5.3
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=150
exercise_set: math341_section_5_3
exercise_source: Bartle & Sherbert, §5.3, pp. 140–141
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=156
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#bounds">Boundedness on a closed interval</a></li>
    <li><a href="#extrema">Attaining the supremum and infimum</a></li>
    <li><a href="#roots">Sign changes and bisection</a></li>
    <li><a href="#intermediate">Intermediate values and images of intervals</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>On \((-1,2)\), the function \(x^2\) has a minimum of \(0\) and no maximum. Its values fill \([0,4)\). What does closing the input interval change? We will use convergent subsequences to locate extreme values and bisection to reach the values in between.</p>

## Boundedness on a closed interval {#bounds}

<section class="result" id="bounded">
  <h3>Definition 5.3.1. Bounded function</h3>
  <p>A function \(f\colon A\to\mathbb R\) is <em>bounded</em> on \(A\) if one constant \(M&gt;0\) satisfies \(|f(x)|\le M\) for every \(x\in A\). Unboundedness means that for each \(M&gt;0\) some \(x\in A\) gives \(|f(x)|&gt;M\).</p>
</section>

<section class="result" id="boundedness">
  <h3>Theorem 5.3.2. Boundedness Theorem</h3>
  <p>Every continuous real function on a closed bounded interval \([a,b]\) is bounded there.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.3.2</span></summary>
    <div class="proof">
      <p>Otherwise choose \(x_n\in[a,b]\) with \(|f(x_n)|&gt;n\). By Bolzano–Weierstrass there is a convergent subsequence \(x_{n_k}\to c\). The order law gives \(a\le c\le b\), so continuity applies at \(c\). Thus \(f(x_{n_k})\to f(c)\). This is impossible since \(|f(x_{n_k})|&gt;n_k\to\infty\).</p>
    </div>
  </details>
</section>

<p>The function \(f(x)=x\) is continuous and unbounded on the closed interval \([0,\infty)\). The function \(g(x)=1/x\) is continuous and unbounded on the bounded interval \((0,1]\), which is not closed.</p>

## Attaining the supremum and infimum {#extrema}

<section class="result" id="extreme">
  <h3>Definition 5.3.3. Absolute extrema</h3>
  <p>At an <em>absolute maximum point</em> \(u\in A\), we have \(f(x)\le f(u)\) for every \(x\in A\). At an <em>absolute minimum point</em> \(v\in A\), we have \(f(v)\le f(x)\) for every \(x\in A\). The corresponding values \(f(u)\) and \(f(v)\) are the absolute maximum and minimum.</p>
</section>

<section class="result" id="max-min">
  <h3>Theorem 5.3.4. Maximum-Minimum Theorem</h3>
  <p>If \(f\) is continuous on \(I=[a,b]\), then there are \(u,v\in I\) with</p>
  \[f(v)=\inf f(I),\qquad f(u)=\sup f(I).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.3.4</span></summary>
    <div class="proof">
      <p>The range is nonempty and bounded by Theorem 5.3.2. For \(M=\sup f(I)\) choose \(x_n\in I\) with \(M-1/n&lt;f(x_n)\le M\). The squeeze theorem gives \(f(x_n)\to M\). Choose a convergent subsequence \(x_{n_k}\to u\) by Bolzano–Weierstrass. Since \(u\in I\), continuity gives \(f(u)=\lim f(x_{n_k})=M\). Apply this same argument to \(-f\) to obtain the minimum.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="attainment" title="A strict inequality on an interval"
  problem="Suppose \(f\) is continuous on \([0,1]\) and \(f(x)<1\) everywhere. Must there be an \(\eta>0\) with \(f(x)\le1-\eta\) everywhere? What if the domain is \((0,1)\)?"
  hint="Find the largest value of \(f\) if it exists."
  solution="On \([0,1]\), choose a maximum point \(u\) and take \(\eta=1-f(u)>0\). On \((0,1)\) the function \(f(x)=x\) approaches \(1\) as closely as desired."
%}

## Sign changes and bisection {#roots}

<section class="result" id="root">
  <h3>Theorem 5.3.5. Location of Roots Theorem</h3>
  <p>Suppose \(f\) is continuous on \([a,b]\) and \(f(a)\) and \(f(b)\) have opposite signs. Then \(f(c)=0\) for some \(a&lt;c&lt;b\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.3.5</span></summary>
    <div class="proof">
      <p>Replace \(f\) by \(-f\) if necessary to arrange \(f(a)&lt;0&lt;f(b)\). Start with \(I_1=[a,b]\). At step \(n\), let \(p_n\) be the midpoint of \(I_n=[a_n,b_n]\). If \(f(p_n)=0\), stop. Otherwise keep the half whose endpoints have opposite signs. The left value remains negative and the right value positive.</p>
      <p>If this continues forever, the intervals are nested and \(b_n-a_n=(b-a)/2^{n-1}\). The Nested Intervals Property gives a common point \(c\), and both endpoints converge to it. Continuity gives</p>
      \[f(c)=\lim f(a_n)\le0,\qquad f(c)=\lim f(b_n)\ge0.\]
      <p>Hence \(f(c)=0\). The original endpoint signs force \(c\) to lie in the interior.</p>
    </div>
  </details>
</section>

<p>At step \(n\), the midpoint is at most half an interval length from the root retained by bisection. The error bound is \(|p_n-c|\le(b-a)/2^n\), with \(p_1\) the midpoint of the original interval.</p>

<section class="result" id="bisection">
  <h3>Example 5.3.6. Solving \(xe^x=2\)</h3>
  <p>For \(f(x)=xe^x-2\) on \([0,1]\), bisection gives \(p_7=0.8515625\) with error less than \(0.01\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.3.6</span></summary>
    <div class="proof">
      <p>The function is continuous with \(f(0)=-2\) and \(f(1)=e-2&gt;0\). The first six midpoints and signs are</p>
      \[\begin{array}{r|ccc}n&amp;1&amp;2&amp;3\\p_n&amp;0.5&amp;0.75&amp;0.875\\\operatorname{sgn}f(p_n)&amp;-&amp;-&amp;+\\\hline n&amp;4&amp;5&amp;6\\p_n&amp;0.8125&amp;0.84375&amp;0.859375\\\operatorname{sgn}f(p_n)&amp;-&amp;-&amp;+\end{array}\]
      <p>This leaves \([0.84375,0.859375]\). Its midpoint is \(0.8515625\), and the half length is \(1/128&lt;0.01\).</p>
    </div>
  </details>
</section>

<figure class="number-line">
  <svg viewBox="0 0 510 188" role="img" aria-labelledby="bisect-title bisect-desc">
    <title id="bisect-title">The first four bisection intervals</title>
    <desc id="bisect-desc">The first two midpoint values are negative. Each time we keep the right half. The third value is positive, so we keep the left half from three quarters to seven eighths.</desc>
    <g stroke="currentColor" stroke-width="1" opacity=".4" stroke-dasharray="3 4">
      <path d="M54 18V150M262 18V150M366 55V150M418 92V150M470 18V150"/>
    </g>
    <g class="interval" fill="none" stroke="currentColor" stroke-width="4">
      <path d="M54 22H470M262 59H470M366 96H470M366 133H418"/>
    </g>
    <g fill="currentColor">
      <circle cx="262" cy="22" r="5"/><circle cx="366" cy="59" r="5"/>
      <circle cx="418" cy="96" r="5"/><circle cx="392" cy="133" r="5"/>
    </g>
    <text x="22" y="28">I₁</text><text x="22" y="65">I₂</text>
    <text x="22" y="102">I₃</text><text x="22" y="139">I₄</text>
    <text x="54" y="171">0</text><text x="262" y="171">½</text>
    <text x="366" y="171">¾</text><text x="418" y="171">⅞</text>
    <text x="470" y="171">1</text>
  </svg>
  <figcaption>Each dot marks a midpoint. The first two steps keep the right half. The third keeps the left half, trapping a root between \(3/4\) and \(7/8\).</figcaption>
</figure>

## Intermediate values and images of intervals {#intermediate}

<section class="result" id="ivt">
  <h3>Theorem 5.3.7. Bolzano’s Intermediate Value Theorem</h3>
  <p>Let \(f\) be continuous on an interval \(I\). If \(k\) lies strictly between \(f(a)\) and \(f(b)\) for \(a,b\in I\), then some \(c\) strictly between \(a\) and \(b\) satisfies \(f(c)=k\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.3.7</span></summary>
    <div class="proof">
      <p>The closed segment joining \(a\) to \(b\) lies in \(I\). On that segment \(g(x)=f(x)-k\) is continuous with opposite signs at the endpoints. Apply Theorem 5.3.5.</p>
    </div>
  </details>
</section>

<section class="result" id="range">
  <h3>Corollary 5.3.8. All values between the extrema</h3>
  <p>If \(f\) is continuous on \(I=[a,b]\), each \(k\) satisfying \(\inf f(I)\le k\le\sup f(I)\) is attained.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 5.3.8</span></summary>
    <div class="proof">
      <p>By Theorem 5.3.4 both extreme values are attained. For a strictly intermediate value use Theorem 5.3.7 between a minimum point and a maximum point.</p>
    </div>
  </details>
</section>

<section class="result" id="closed-image">
  <h3>Theorem 5.3.9. Image of a closed bounded interval</h3>
  <p>For a continuous \(f\) on \(I=[a,b]\), the image is the closed bounded interval \([m,M]\) with \(m=\min f(I)\) and \(M=\max f(I)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.3.9</span></summary>
    <div class="proof">
      <p>Every output belongs to \([m,M]\) by definition. Corollary 5.3.8 gives the reverse inclusion. The possibility \(m=M\) yields a singleton.</p>
    </div>
  </details>
</section>

<section class="result" id="interval-image">
  <h3>Theorem 5.3.10. Preservation of Intervals Theorem</h3>
  <p>The continuous image of any interval is an interval.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.3.10</span></summary>
    <div class="proof">
      <p>Given two distinct image values, choose inputs producing them. Every value between the two belongs to the image by Theorem 5.3.7. This is the defining interval property, also satisfied by a singleton.</p>
    </div>
  </details>
</section>

<p>For \(x^2\) on \([-1,2]\), the image is \([0,4]\). The smallest output comes from an interior input. Looking only at the two endpoints would miss every value below \(1\).</p>
