---
layout: lecture-note
permalink: /teaching/math-341/section-5-2/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "5.2"
title: Combinations of Continuous Functions
reading: Bartle & Sherbert, §5.2
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=146
exercise_set: math341_section_5_2
exercise_source: Bartle & Sherbert, §5.2, pp. 133–134
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=149
---

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#algebra">Sums, products and quotients</a></li>
    <li><a href="#elementary">Polynomials and trigonometric functions</a></li>
    <li><a href="#roots">Absolute values and square roots</a></li>
    <li><a href="#composition">Composition and the order of the estimates</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>Consider \(F(x)=\sqrt{1+|\sin x|}/(x^2-1)\). Its formula involves five familiar operations. Which one restricts the domain? Once we identify that restriction, the continuity of \(F\) follows one operation at a time.</p>

## Sums, products and quotients {#algebra}

<section class="result" id="pointwise">
  <h3>Theorem 5.2.1. Arithmetic at a point</h3>
  <p>Suppose \(f,g,h\colon A\to\mathbb R\) are continuous at \(c\in A\) and \(b\in\mathbb R\).</p>
  <p><strong>(a)</strong> The functions \(f+g\), \(f-g\), \(fg\) and \(bf\) are continuous at \(c\).</p>
  <p><strong>(b)</strong> If \(h\) never vanishes on \(A\), then \(f/h\) is continuous at \(c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.2.1(b)</span></summary>
    <div class="proof">
      <p>Let \(x_n\to c\) in \(A\). The three image sequences converge to \(f(c),g(c),h(c)\). Applying the sum, difference, product and scalar multiple laws gives the value of each combination at \(c\). For the quotient, \(h(c)\ne0\) allows the quotient law, giving \(f(x_n)/h(x_n)\to f(c)/h(c)\). Apply the Sequential Criterion for Continuity.</p>
    </div>
  </details>
</section>

<section class="result" id="global">
  <h3>Theorem 5.2.2. Arithmetic on a set</h3>
  <p>If \(f,g,h\) are continuous on \(A\), all four combinations in part (a) are continuous on \(A\). The quotient \(f/h\) is continuous on \(A\) whenever \(h\) is nowhere zero there.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.2.2</span></summary>
    <div class="proof">
      <p>Apply Theorem 5.2.1 at each point of \(A\). Each point satisfies the same hypotheses.</p>
    </div>
  </details>
</section>

<p>If \(h\) has zeros, work on \(A_0=\{x\in A\mid h(x)\ne0\}\). Restrictions of continuous functions are continuous, since every sequence in \(A_0\) is also a sequence in \(A\). The quotient rule now applies on \(A_0\).</p>

## Polynomials and trigonometric functions {#elementary}

<section class="result" id="standard">
  <h3>Examples 5.2.3. Building continuous functions</h3>
  <p><strong>(a)</strong> Every real polynomial is continuous on \(\mathbb R\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.2.3(a)</span></summary>
    <div class="proof">
      <p>Start with the identity and constant functions. Repeated products produce \(x^k\), and scalar multiples and finite sums produce any polynomial.</p>
    </div>
  </details>
  <p><strong>(b)</strong> A ratio of polynomials is continuous at every point where its denominator is nonzero.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.2.3(b)</span></summary>
    <div class="proof">
      <p>Restrict both polynomials to the set where the denominator is nonzero, then use Theorem 5.2.2.</p>
    </div>
  </details>
  <p><strong>(c)–(d)</strong> Sine and cosine are continuous on the real line.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 5.2.3(c)–(d)</span></summary>
    <div class="proof">
      <p>Using \(|\sin t|\le |t|\), \(|\cos t|\le1\) and the difference identity gives</p>
      \[|\sin x-\sin c|=2\left|\sin\frac{x-c}{2}\cos\frac{x+c}{2}\right|\le |x-c|.\]
      <p>Thus \(\delta=\varepsilon\) works. Replacing both inputs by their translates through \(\pi/2\) gives the cosine estimate because \(\cos x=\sin(x+\pi/2)\).</p>
    </div>
  </details>
  <p><strong>(e)</strong> Tangent, cotangent, secant and cosecant are continuous throughout their respective domains.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.2.3(e)</span></summary>
    <div class="proof">
      <p>Write them as \(\sin x/\cos x\), \(\cos x/\sin x\), \(1/\cos x\), and \(1/\sin x\). Exclude zeros of the corresponding denominator and apply the quotient rule.</p>
    </div>
  </details>
</section>

## Absolute values and square roots {#roots}

<section class="result" id="absolute">
  <h3>Theorem 5.2.4. Taking absolute values</h3>
  <p>If \(f\) is continuous at \(c\), then so is \(|f|\). Consequently continuity on \(A\) passes to \(|f|\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.2.4</span></summary>
    <div class="proof">
      <p>The reverse triangle inequality gives \(\big||f(x)|-|f(c)|\big|\le |f(x)-f(c)|\). A radius controlling the right side controls the left. Apply this at each \(c\) for the second assertion.</p>
    </div>
  </details>
</section>

<section class="result" id="radical">
  <h3>Theorem 5.2.5. Taking square roots</h3>
  <p>Let \(f\ge0\) on \(A\). Continuity of \(f\) at \(c\in A\) implies continuity of \(\sqrt f\) at \(c\). The same holds throughout \(A\) if \(f\) is continuous there.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.2.5</span></summary>
    <div class="proof">
      <p>For \(u\ge v\ge0\), multiply \(\sqrt u-\sqrt v\le\sqrt u+\sqrt v\) by \(\sqrt u-\sqrt v\). Interchanging the variables when needed gives</p>
      \[\left|\sqrt u-\sqrt v\right|^2\le |u-v|.\]
      <p>Choose the radius for \(f\) with error \(\varepsilon^2\). Substitution of \(f(x)\) and \(f(c)\) proves the claim even when \(f(c)=0\). Repeat at every point for the global version.</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="root-domain" title="A domain with two pieces"
  problem="Where is \(\sqrt{x^2-1}\) defined and continuous? Do the endpoints belong?"
  hint="The square root requires a nonnegative input."
  solution="On \((-\infty,-1]\cup[1,\infty)\) the polynomial \(x^2-1\) is nonnegative and continuous. Theorem 5.2.5 includes both endpoints."
%}

## Composition and the order of the estimates {#composition}

<figure class="number-line">
  <svg viewBox="0 0 520 151" role="img" aria-labelledby="compose-title compose-desc">
    <title id="compose-title">Choosing radii for the composition of two continuous functions</title>
    <desc id="compose-desc">Inputs near c are carried by f into a neighborhood of b, then by g into a neighborhood of g of b. Choose the output tolerance first, then the intermediate radius, then the input radius.</desc>
    <path d="M12 75H132M200 75H320M388 75H508M140 75H192l-8 -5m8 5-8 5M328 75H380l-8 -5m8 5-8 5" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <text x="72" y="36">c</text>
    <text x="260" y="36">b = f(c)</text>
    <text x="448" y="36">g(b)</text>
    <text x="166" y="58" font-style="italic">f</text>
    <text x="354" y="58" font-style="italic">g</text>
    <g class="interval">
      <path d="M41 75h62" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="72" cy="75" r="5.5"/><path d="M72 94v6h31v-6" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="87.5" y="126">δ</text>
      <path d="M220 75h80" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="260" cy="75" r="5.5"/><path d="M260 94v6h40v-6" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="280" y="126">η</text>
      <path d="M400 75h96" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="448" cy="75" r="5.5"/><path d="M448 94v6h48v-6" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="472" y="126">ε</text>
    </g>
  </svg>
  <figcaption>Function evaluation runs from left to right. The proof chooses the radii in reverse order. First \(\varepsilon\) fixes a target near \(g(b)\), then \(g\) supplies \(\eta\), and finally \(f\) supplies \(\delta\).</figcaption>
</figure>

<section class="result" id="compose-point">
  <h3>Theorem 5.2.6. Continuity of a composition</h3>
  <p>Let \(f\colon A\to\mathbb R\), \(g\colon B\to\mathbb R\), and \(f(A)\subseteq B\). If \(f\) is continuous at \(c\in A\) and \(g\) at \(b=f(c)\), then \(g\circ f\) is continuous at \(c\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.2.6</span></summary>
    <div class="proof">
      <p>Given \(\varepsilon&gt;0\), first choose \(\eta&gt;0\) so that \(y\in B\) and \(|y-b|&lt;\eta\) imply \(|g(y)-g(b)|&lt;\varepsilon\). Now choose \(\delta&gt;0\) so that \(x\in A\) and \(|x-c|&lt;\delta\) imply \(|f(x)-b|&lt;\eta\). Since \(f(x)\in B\), we can use \(y=f(x)\) in the first estimate. This gives \(|g(f(x))-g(f(c))|&lt;\varepsilon\).</p>
    </div>
  </details>
</section>

<section class="result" id="compose-set">
  <h3>Theorem 5.2.7. Composition on a set</h3>
  <p>If \(f\) is continuous on \(A\), \(g\) is continuous on \(B\) and \(f(A)\subseteq B\), then \(g\circ f\) is continuous on \(A\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.2.7</span></summary>
    <div class="proof">
      <p>For each \(c\in A\), the point \(f(c)\) belongs to \(B\). The continuity assumptions at these two points give Theorem 5.2.6 immediately.</p>
    </div>
  </details>
</section>

<section class="result" id="outer">
  <h3>Examples 5.2.8. Choosing an outer function</h3>
  <p>For a continuous \(f\) on \(A\), the functions (a) \(|f|\), (b) \(\sqrt f\) when \(f\ge0\), and (c) \(\sin f\) are continuous on \(A\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Examples 5.2.8</span></summary>
    <div class="proof">
      <p>Use the continuous outer functions \(t\mapsto |t|\), \(t\mapsto\sqrt t\) on \([0,\infty)\), and \(t\mapsto\sin t\) in Theorem 5.2.7. In particular, composing the reciprocal with sine gives continuity of \(\sin(1/x)\) at every nonzero input.</p>
    </div>
  </details>
</section>

<p>For the opening function, \(1+|\sin x|\) is continuous and at least \(1\). Its square root is continuous everywhere. The denominator excludes exactly \(-1\) and \(1\), so \(F\) is continuous throughout \(\mathbb R\setminus\{-1,1\}\).</p>
