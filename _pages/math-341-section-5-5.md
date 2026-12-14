---
layout: lecture-note
permalink: /teaching/math-341/section-5-5/
draft: true
sitemap: false
course: MATH 341 · Foundations of Analysis
course_url: /teaching/math-341/
term: Spring 2027
section: "5.5"
title: Continuity and Gauges
reading: Bartle & Sherbert, §5.5
reading_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=165
exercise_set: math341_section_5_5
exercise_source: Bartle & Sherbert, §5.5, pp. 152–153
exercise_url: https://mashadi.staff.unri.ac.id/files/2018/10/BUKU-REAL-ANALYSIS.pdf#page=168
---

<p style="text-align: center;"><strong>This section will not be covered in class.</strong></p>

<nav class="note-contents" aria-labelledby="contents">
  <h2 id="contents">Contents</h2>
  <ul>
    <li><a href="#partitions">Intervals, tags and gauges</a></li>
    <li><a href="#examples">Comparing gauges and forcing tags</a></li>
    <li><a href="#existence">Existence of fine partitions</a></li>
    <li><a href="#applications">Four proofs using finitely many tags</a></li>
    <li><a href="#practice">Practice problems</a></li>
  </ul>
</nav>

<p>This optional section returns to an estimate from ordinary continuity. At each point \(t\) we can choose a radius small enough to control \(f\) near \(t\). Those radii can vary from point to point. How can we cover an entire closed interval using just finitely many of them?</p>

## Intervals, tags and gauges {#partitions}

<section class="result" id="partition">
  <h3>Definition 5.5.1. Tagged partition</h3>
  <p>For \(a&lt;b\), a <em>partition</em> of \(I=[a,b]\) is specified by points</p>
  \[a=x_0&lt;x_1&lt;\cdots&lt;x_n=b.\]
  <p>Its intervals \(I_i=[x_{i-1},x_i]\) cover \(I\) and have disjoint interiors. Choosing a <em>tag</em> \(t_i\in I_i\) for each interval gives a <em>tagged partition</em> \(\dot{\mathcal P}=\{(I_i,t_i)\mid 1\le i\le n\}\). A tag can be an endpoint.</p>
</section>

<section class="result" id="gauge">
  <h3>Definition 5.5.2. Gauge and fineness</h3>
  <p>A <em>gauge</em> on \(I\) is a function \(\delta\colon I\to(0,\infty)\). The tagged partition is <em>\(\delta\)-fine</em> when</p>
  \[t_i\in I_i\subseteq[t_i-\delta(t_i),t_i+\delta(t_i)]\qquad(1\le i\le n).\]
  <p>Equivalently, both \(t_i-x_{i-1}\) and \(x_i-t_i\) must be at most \(\delta(t_i)\). The check uses the gauge at the chosen tag.</p>
</section>

<figure class="number-line">
  <svg viewBox="0 0 510 155" role="img" aria-labelledby="tag-title tag-desc">
    <title id="tag-title">An interval inside the window allowed by a tag</title>
    <desc id="tag-desc">The tag is one half. Its radius one quarter allows any interval containing the tag and contained between one quarter and three quarters. The example interval extends from three eighths to three quarters.</desc>
    <path d="M35 93H475" stroke="currentColor" stroke-width="1.3"/>
    <path class="interval" d="M145 24H365V104H145Z" opacity=".13"/>
    <path class="interval" d="M145 43V31H365V43M200 86V99M365 86V99M200 93H365" stroke="currentColor" stroke-width="3" fill="none"/>
    <path d="M145 42V99M255 40V99M365 42V83" stroke="currentColor" stroke-dasharray="4 4"/>
    <circle class="interval" cx="255" cy="93" r="5"/>
    <text x="255" y="19">Allowed interval</text>
    <text x="145" y="125">¼</text><text x="200" y="125">⅜</text>
    <text x="255" y="125">½</text><text x="365" y="125">¾</text>
    <text x="35" y="125">0</text><text x="475" y="125">1</text>
  </svg>
  <figcaption>With tag \(1/2\) and gauge value \(1/4\), the interval \([3/8,3/4]\) passes the test. Equality at the right endpoint is allowed.</figcaption>
</figure>

<section class="result" id="coverage">
  <h3>Lemma 5.5.3. Finding a nearby tag</h3>
  <p>For a \(\delta\)-fine partition of \(I\) and each \(x\in I\), some tag \(t_i\) satisfies \(|x-t_i|\le\delta(t_i)\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Lemma 5.5.3</span></summary>
    <div class="proof">
      <p>Choose any \(I_i\) containing \(x\). Fineness gives \(t_i-\delta(t_i)\le x_{i-1}\le x\le x_i\le t_i+\delta(t_i)\). Subtract \(t_i\) to obtain the estimate.</p>
    </div>
  </details>
</section>

## Comparing gauges and forcing tags {#examples}

<section class="result" id="comparisons">
  <h3>Examples 5.5.4. Four ways to control a partition</h3>
  <p><strong>(a)</strong> If \(\delta\le\gamma\) on \(I\), every \(\delta\)-fine partition is \(\gamma\)-fine.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.5.4(a)</span></summary>
    <div class="proof">
      <p>Each closed interval centered at a tag with radius \(\delta(t_i)\) lies inside the one with radius \(\gamma(t_i)\).</p>
    </div>
  </details>
  <p><strong>(b)</strong> The pointwise minimum of two gauges is a gauge. A partition fine for the minimum is fine for both.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.5.4(b)</span></summary>
    <div class="proof">
      <p>The minimum of two positive numbers is positive. Apply (a) once for each original gauge.</p>
    </div>
  </details>
  <p><strong>(c)</strong> On \([0,1]\) put \(\delta(0)=1/10\) and \(\delta(t)=t/2\) for \(t&gt;0\). Every \(\delta\)-fine partition must use \(0\) as the first tag.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.5.4(c)</span></summary>
    <div class="proof">
      <p>A positive tag allows only points in \([t/2,3t/2]\). This excludes \(0\), an endpoint of the first interval.</p>
    </div>
  </details>
  <p><strong>(d)</strong> Let \(\gamma(0)=\gamma(1)=1/10\) and \(\gamma(t)=\min\{t,1-t\}/2\) for \(0&lt;t&lt;1\). Both endpoint tags are forced.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Example 5.5.4(d)</span></summary>
    <div class="proof">
      <p>The radius at every interior tag is smaller than its distance to either endpoint. Also the radius at either endpoint is too small to reach the other. Thus the first and last tags must be \(0\) and \(1\).</p>
    </div>
  </details>
</section>

{% include practice-problem.html
  id="tag-test" title="Length versus tag position"
  problem="For the constant gauge \(\delta=1/4\), can \([0,1/2]\) be tagged at \(0\)? Can it be tagged at \(1/4\)?"
  hint="Check the farther endpoint."
  solution="At \(0\) the right endpoint is \(1/2\) away, too far. At \(1/4\) both endpoint distances equal \(1/4\), so this tag works."
%}

## Existence of fine partitions {#existence}

<section class="result" id="existence-theorem">
  <h3>Theorem 5.5.5. Existence of a fine tagged partition</h3>
  <p>Every gauge \(\delta\) on \([a,b]\) admits a \(\delta\)-fine tagged partition of that interval.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Theorem 5.5.5</span></summary>
    <div class="proof">
      <p>Let \(E\) be the set of \(x\in(a,b]\) such that \([a,x]\) has a \(\delta\)-fine partition. Taking \(x=\min\{b,a+\delta(a)\}\) and tag \(a\) proves \(E\) nonempty. It is bounded above by \(b\), so \(u=\sup E\) exists and \(a&lt;u\le b\).</p>
      <p>First show \(u\in E\). Choose \(v\in E\) with \(u-\delta(u)&lt;v\le u\). If \(v=u\), this is enough. Otherwise append \([v,u]\) tagged at \(u\) to a fine partition of \([a,v]\). The appended interval is allowed, so \(u\in E\).</p>
      <p>If \(u&lt;b\), take \(w=\min\{b,u+\delta(u)\}&gt;u\). Appending \([u,w]\) with tag \(u\) proves \(w\in E\), contradicting the upper bound. Thus \(u=b\) and \(b\in E\).</p>
    </div>
  </details>
</section>

## Four proofs using finitely many tags {#applications}

<p>Assume \(f\) is continuous on \(I=[a,b]\). At \(t\), continuity supplies estimates for \(|x-t|&lt;r(t)\). Choosing the smaller gauge \(\delta(t)=r(t)/2\) ensures the estimates also hold with \(|x-t|\le\delta(t)\). Each proof uses Theorem 5.5.5 to select a fine partition.</p>

<section class="result" id="bounded">
  <h3>Boundedness Theorem 5.3.2</h3>
  <p>The function \(f\) is bounded on \(I\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Boundedness Theorem 5.3.2</span></summary>
    <div class="proof">
      <p>Choose \(\delta(t)&gt;0\) so that \(|x-t|\le\delta(t)\) implies \(|f(x)-f(t)|&lt;1\) for \(x\in I\). For a fine partition set \(K=\max_i |f(t_i)|\). Lemma 5.5.3 supplies a tag for each \(x\), so \(|f(x)|\le |f(x)-f(t_i)|+|f(t_i)|&lt;1+K\).</p>
    </div>
  </details>
</section>

<section class="result" id="extrema">
  <h3>Maximum-Minimum Theorem 5.3.4</h3>
  <p>The function \(f\) attains both extrema.</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Maximum-Minimum Theorem 5.3.4</span></summary>
    <div class="proof">
      <p>Let \(M=\sup f(I)\), finite by boundedness. If all \(f(t)&lt;M\), choose a gauge making \(|f(x)-f(t)|&lt;(M-f(t))/2\) whenever \(|x-t|\le\delta(t)\). Using the tags of a fine partition gives</p>
      \[f(x)&lt;\max_i\frac{M+f(t_i)}2&lt;M\]
      <p>for every \(x\). The finite maximum is an upper bound strictly below the supremum, a contradiction. Apply the argument to \(-f\) for the minimum.</p>
    </div>
  </details>
</section>

<section class="result" id="roots">
  <h3>Location of Roots Theorem 5.3.5</h3>
  <p>If \(f(a)\) and \(f(b)\) have opposite signs, \(f\) has a zero inside \(I\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Location of Roots Theorem 5.3.5</span></summary>
    <div class="proof">
      <p>If there is no zero, use the positive error \(|f(t)|/2\) at each \(t\) to choose a gauge preserving the sign of \(f(t)\) on its allowed interval in \(I\). Each piece of a fine partition then has one sign. Adjacent pieces share an endpoint, so they have the same sign. Induction gives the same sign at \(a\) and \(b\), a contradiction.</p>
    </div>
  </details>
</section>

<section class="result" id="uniform">
  <h3>Uniform Continuity Theorem 5.4.3</h3>
  <p>The function \(f\) is uniformly continuous on \(I\).</p>
  <details>
    <summary><span>Show</span><span>Hide</span> proof<span class="proof-label"> of Uniform Continuity Theorem 5.4.3</span></summary>
    <div class="proof">
      <p>Given \(\varepsilon&gt;0\), choose \(r(t)&gt;0\) giving error below \(\varepsilon/2\) within distance \(r(t)\) of \(t\). Put \(\delta(t)=r(t)/3\) and select a fine partition. Let \(\eta=\min_i\delta(t_i)&gt;0\). If \(x,y\in I\) and \(|x-y|&lt;\eta\), take a tag with \(|x-t_i|\le\delta(t_i)\). Then</p>
      \[|y-t_i|&lt;\eta+\delta(t_i)\le2\delta(t_i)&lt;r(t_i).\]
      <p>Both outputs differ from \(f(t_i)\) by less than \(\varepsilon/2\), so \(|f(x)-f(y)|&lt;\varepsilon\). This single \(\eta\) works for every pair.</p>
    </div>
  </details>
</section>
