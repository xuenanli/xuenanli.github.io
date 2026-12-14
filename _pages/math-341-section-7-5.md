---
layout: lecture-note
permalink: /teaching/math-341/section-7-5/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "7.5"
title: Approximate Integration
reading: Bartle & Sherbert, §7.5
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=249
exercise_set: math341_section_7_5
exercise_source: Bartle & Sherbert, §7.5, pp. 239–240
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=255
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#bounds">First estimates and equal cells</a></li>
    <li><a href="#trapezoids">The trapezoidal error</a></li>
    <li><a href="#midpoints">The midpoint rule</a></li>
    <li><a href="#simpson">Simpson’s rule</a></li>
    <li><a href="#reuse">Reusing samples</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>How many function values do we need to estimate \(\int_0^1 e^{-x^2}\,dx\) within \(0.001\)? A numerical answer becomes more informative when we know how far it could lie from the exact integral.</p>

## First estimates and equal cells {#bounds}

<p>On \([0,1]\), \(e^{-x}\le e^{-x^2}\le1\). Integrating gives the bounds \(1-e^{-1}\) and \(1\). A Taylor polynomial tightens them. Apply the cubic expansion of \(e^{-y}\) at zero with \(y=x^2\). The remainder lies between zero and \(x^8/24\), so</p>
<div>\[\frac{26}{35}=\int_0^1\left(1-x^2+\frac{x^4}{2}-\frac{x^6}{6}\right)\,dx\le\int_0^1 e^{-x^2}\,dx\le\frac{26}{35}+\frac1{216}.\]</div>
<p>We can improve the estimate by sampling the function on shorter intervals.</p>

<p>For \(a&lt;b\) set \(I=\int_a^b f\), \(h=(b-a)/n\), \(x_j=a+jh\) and \(y_j=f(x_j)\). The left and right sums are \(L_n=h\sum_{j=0}^{n-1}y_j\) and \(R_n=h\sum_{j=1}^n y_j\). Their mean is the <strong>trapezoidal approximation</strong>.</p>
<div>\[T_n=\frac{L_n+R_n}{2}=h\left(\frac{y_0}2+\sum_{j=1}^{n-1}y_j+\frac{y_n}2\right).\]</div>
<p>Each cell contributes the integral of the straight line joining its endpoint heights.</p>

<section class="result" id="monotone">
  <h3>Theorem 7.5.1. Monotone integrands</h3>
  <p>If \(f\) is monotone on \([a,b]\), then</p>
  \[|I-T_n|\le\frac{b-a}{2n}|f(b)-f(a)|.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.5.1</span></summary>
    <div class="proof">
      <p>The two endpoint sums bound the integral from opposite sides by monotonicity on each cell. Their mean is at distance at most half their separation from \(I\). Interior terms cancel in \(R_n-L_n=h(f(b)-f(a))\). Take absolute values and divide by two.</p>
    </div>
  </details>
</section>

<section class="result" id="gaussian-first">
  <h3>Example 7.5.2. Using only the endpoint heights</h3>
  <p>For \(f(x)=e^{-x^2}\) on \([0,1]\), the errors for \(T_8\) and \(T_{16}\) are below \(0.04\) and \(0.02\), respectively.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 7.5.2</span></summary>
    <div class="proof">
      <p>The derivative \(-2xe^{-x^2}\) is nonpositive. Theorem 7.5.1 gives \((1-e^{-1})/(2n)\) as a bound. Substituting \(8\) and \(16\) gives approximately \(0.03951\) and \(0.01975\).</p>
    </div>
  </details>
</section>

## The trapezoidal error {#trapezoids}

<p>Write \(f\in C^k[a,b]\) when \(f\) and its derivatives through order \(k\) are continuous on \([a,b]\). The next formulas express an error as a weighted average of derivative values. For a continuous \(q\) and nonnegative weights of positive total mass, the weighted average lies between \(\min q\) and \(\max q\). The intermediate value theorem therefore gives a point where \(q\) equals the average.</p>

<section class="result" id="trapezoidal">
  <h3>Theorem 7.5.3. Signed error of the trapezoidal rule</h3>
  <p>If \(f\in C^2[a,b]\), some \(c\in[a,b]\) satisfies</p>
  \[T_n-I=\frac{(b-a)h^2}{12}f''(c).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.5.3</span></summary>
    <div class="proof">
      <p>On one cell \([u,v]\) of width \(h\), define \(K(t)=(t-u)(v-t)/2\). Then \(K\) vanishes at the endpoints, \(K'(u)=h/2\), \(K'(v)=-h/2\) and \(K''=-1\). Integrating by parts twice gives</p>
      \[\int_u^v K(t)f''(t)\,dt=\frac h2(f(u)+f(v))-\int_u^v f.\]
      <p>The kernel \(K\) is nonnegative with integral \(h^3/12\). Sum over \(n\) cells. The left side is a weighted sum of integrals of \(f''\), with total weight \(nh^3/12=(b-a)h^2/12\). Dividing by the weight gives a value attained by \(f''\).</p>
    </div>
  </details>
</section>

<section class="result" id="trapezoid-bound">
  <h3>Corollary 7.5.4. A usable trapezoidal bound</h3>
  <p>If \(f\in C^2[a,b]\) and \(|f''|\le B_2\), then</p>
  \[|T_n-I|\le\frac{(b-a)^3B_2}{12n^2}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 7.5.4</span></summary>
    <div class="proof">
      <p>Bound \(|f''(c)|\) by \(B_2\) in Theorem 7.5.3 and substitute \(h=(b-a)/n\).</p>
    </div>
  </details>
</section>

<section class="result" id="gaussian-second">
  <h3>Example 7.5.5. Using the second derivative</h3>
  <p>For \(f(x)=e^{-x^2}\) on \([0,1]\), \(|T_8-I|\le1/384\) and \(|T_{16}-I|\le1/1536\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 7.5.5</span></summary>
    <div class="proof">
      <p>We have \(f''(x)=2(2x^2-1)e^{-x^2}\). Both \(|2x^2-1|\) and \(e^{-x^2}\) are at most one here. Thus \(B_2=2\) gives \(1/(6n^2)\) as the bound. Substituting the two values of \(n\) yields the claims. For example \(T_{16}\approx0.74658460\) has error below \(0.00066\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="budget" title="Choosing the number of cells"
  problem="Using the second derivative bound in Example 7.5.5, find the smallest \(n\) that guarantees a trapezoidal error strictly below \(0.001\). How many distinct samples does that require?"
  hint="Solve \(1/(6n^2)<0.001\) before rounding."
  solution="We need \(n^2>1000/6\), so \(n=13\) works and \(12\) misses this guarantee. The endpoints of \(13\) consecutive cells give \(14\) distinct sample locations."
%}

## The midpoint rule {#midpoints}

<p>Take the tag at the center \(m_j=(x_{j-1}+x_j)/2\) of each cell. The <strong>midpoint approximation</strong> is</p>
<div>\[M_n=h\sum_{j=1}^n f(m_j).\]</div>
<p>For differentiable \(f\), the integral of the tangent line on a cell equals the same midpoint contribution. The term \(f'(m_j)(x-m_j)\) integrates to zero by symmetry.</p>

<figure class="number-line">
  <svg viewBox="0 0 520 218" role="img" aria-labelledby="rules-title rules-desc">
    <title id="rules-title">Approximating a convex graph on one interval</title>
    <desc id="rules-desc">The secant through the two endpoints lies above the graph. The tangent at the midpoint lies below it. The dashed horizontal line at the midpoint height has the same average height as the tangent.</desc>
    <g fill="none" stroke="currentColor" stroke-width="1.4">
      <path d="M55 125V184H465V25 M260 104V184" stroke-dasharray="4 4"/>
      <path d="M55 184H465 M55 125Q260 133 465 25" stroke-width="2.6"/>
      <path d="M55 104H465" stroke-dasharray="6 5"/>
    </g>
    <g class="interval">
      <path d="M55 125L465 25 M55 154L465 54" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="55" cy="125" r="4"/><circle cx="260" cy="104" r="4"/><circle cx="465" cy="25" r="4"/>
      <text x="217" y="59">Secant</text><text x="357" y="138">Tangent</text>
      <path d="M346 119L358 81" fill="none" stroke="currentColor"/>
    </g>
    <text x="55" y="207">u</text><text x="260" y="207">m</text><text x="465" y="207">v</text>
  </svg>
  <figcaption>For a convex graph the secant gives an upper estimate. The midpoint tangent gives a lower one, with the same integral as the horizontal line through the contact point.</figcaption>
</figure>

<section class="result" id="midpoint">
  <h3>Theorem 7.5.6. Signed error of the midpoint rule</h3>
  <p>If \(f\in C^2[a,b]\), some \(\gamma\in[a,b]\) satisfies</p>
  \[I-M_n=\frac{(b-a)h^2}{24}f''(\gamma).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.5.6</span></summary>
    <div class="proof">
      <p>On \([u,v]\) with midpoint \(m\), let \(K(t)=(t-u)^2/2\) on \([u,m]\) and \(K(t)=(v-t)^2/2\) on \([m,v]\). Integrate \(Kf''\) by parts twice on each half. At the outer endpoints \(K=K'=0\). At \(m\) the \(Kf'\) terms cancel since \(K\) is continuous. The terms involving \(K'\) contribute \(-hf(m)\) because the left and right derivatives of \(K\) are \(h/2\) and \(-h/2\). Since \(K''=1\) on each open half,</p>
      \[\int_u^v K(t)f''(t)\,dt=\int_u^v f-hf(m).\]
      <p>The weight is nonnegative and integrates to \(2(h/2)^3/6=h^3/24\). Sum over all cells and apply the weighted average argument to \(f''\).</p>
    </div>
  </details>
</section>

<section class="result" id="midpoint-bound">
  <h3>Corollary 7.5.7. A midpoint bound</h3>
  <p>For \(f\in C^2[a,b]\) with \(|f''|\le B_2\),</p>
  \[|M_n-I|\le\frac{(b-a)^3B_2}{24n^2}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 7.5.7</span></summary>
    <div class="proof">
      <p>In Theorem 7.5.6 replace \(|f''(\gamma)|\) by its bound and substitute the cell width. The result is half the trapezoidal error bound with the same \(n\) and \(B_2\).</p>
    </div>
  </details>
</section>

## Simpson’s rule {#simpson}

<p>Use <strong>an even number of cells</strong>. Over each pair, integrate the quadratic interpolating the three sampled values. In local coordinates \(-h,0,h\), a quadratic \(q(s)=A+Bs+Cs^2\) has integral \(2hA+2Ch^3/3\), equal to \(h(q(-h)+4q(0)+q(h))/3\). Adding pairs counts shared endpoints twice, giving</p>
<div>\[S_n=\frac h3\left(y_0+4\sum_{j=1}^{n/2}y_{2j-1}+2\sum_{j=1}^{n/2-1}y_{2j}+y_n\right).\]</div>

<section class="result" id="simpson-error">
  <h3>Theorem 7.5.8. Signed error of Simpson’s rule</h3>
  <p>For even \(n\) and \(f\in C^4[a,b]\), some \(c\in[a,b]\) satisfies</p>
  \[S_n-I=\frac{(b-a)h^4}{180}f^{(4)}(c).\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 7.5.8</span></summary>
    <div class="proof">
      <p>Consider a pair of cells centered at \(m\) and write \(F(t)=f(m+t)+f(m-t)\) for \(0\le t\le h\). Then \(F'(0)=F'''(0)=0\), and \(\int_0^h F\) is the original integral on the pair. Use the nonnegative weight</p>
      \[K(t)=\frac{(h-t)^3(h+3t)}{72}.\]
      <p>Here \(K(h)=K'(h)=K''(h)=K'(0)=0\), \(K'''(0)=2h/3\), \(K'''(h)=-h/3\) and \(K^{(4)}=-1\). Integrating by parts four times gives</p>
      \[\begin{aligned}\int_0^h KF^{(4)}&amp;=[KF'''-K'F''+K''F'-K'''F]_0^h-\int_0^h F\\&amp;=\frac h3\big(F(h)+2F(0)\big)-\int_0^h F.\end{aligned}\]
      <p>The right side is Simpson’s estimate minus the integral on that pair. Since \(F^{(4)}(t)=f^{(4)}(m+t)+f^{(4)}(m-t)\), the total weight on the two sides is \(2\int_0^h K=h^5/90\). Adding \(n/2\) pairs gives total weight \((b-a)h^4/180\). The weighted average of the continuous fourth derivative equals \(f^{(4)}(c)\) for some \(c\).</p>
    </div>
  </details>
</section>

<section class="result" id="simpson-bound">
  <h3>Corollary 7.5.9. A fourth derivative bound</h3>
  <p>For even \(n\) and \(f\in C^4[a,b]\) with \(|f^{(4)}|\le B_4\),</p>
  \[|S_n-I|\le\frac{(b-a)^5B_4}{180n^4}.\]
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Corollary 7.5.9</span></summary>
    <div class="proof">
      <p>Take absolute values in Theorem 7.5.8 and use \(h^4=(b-a)^4/n^4\). Doubling \(n\) divides this bound by \(16\).</p>
    </div>
  </details>
</section>

<section class="result" id="gaussian-fourth">
  <h3>Example 7.5.10. The Gaussian and its scaling</h3>
  <p>For \(g(x)=e^{-x^2}\) on \([0,1]\) we may take \(B_4=20\). Thus the errors for \(S_8(g)\) and \(S_{16}(g)\) are bounded by \(1/36864\) and \(1/589824\). For \(f=4g\) the corresponding bounds are \(1/9216\) and \(1/147456\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 7.5.10</span></summary>
    <div class="proof">
      <p>Differentiating twice more from Example 7.5.5 gives \(g^{(4)}(x)=4e^{-x^2}(4x^4-12x^2+3)\). The polynomial \(4u^2-12u+3\) decreases from \(3\) to \(-5\) on \(0\le u\le1\). With \(u=x^2\), the derivative has absolute value at most \(20\). Corollary 7.5.9 gives \(1/(9n^4)\) for \(g\). Multiplication by \(4\) multiplies every sample, the integral and the derivative bound by \(4\). The printed example names \(4g\) but displays the derivative and error estimates for \(g\).</p>
    </div>
  </details>
</section>

## Reusing samples {#reuse}

<p>When the mesh is halved, the new partition points are exactly the old midpoints. Grouping the terms at old and new points gives</p>
<div>\[T_{2n}=\tfrac12(T_n+M_n),\qquad S_{2n}=\tfrac13 T_n+\tfrac23 M_n.\]</div>
<p>For example, start with \(T_1=(b-a)(f(a)+f(b))/2\). A single new midpoint value gives both \(T_2\) and \(S_2\). Exercises 9 and 10 derive these identities.</p>
