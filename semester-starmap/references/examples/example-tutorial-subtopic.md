---
id: mlt3-log-loss
title: T3 Questions 3 and 4: Log-loss and a tied soft predictor
summary: Computes the population log-loss of a predictor that always says one half, then fits a soft predictor with a shared parameter to four training pairs.
formula: L_D(\theta, \phi) = -\tfrac14\left(2\ln\theta + \ln(1-\theta) + \ln\phi\right)
source: MLE Tutorial 3, Questions 3 and 4 (Problems 3.5 and 3.6)
requires:
  - mlt3-inference-log-loss | The joint table and the log-loss definition are on the parent topic
  - mlt3-hard-predictors | Question 3 compares against the posterior computed there
uses:
  - ml3-log-loss | Question 3 scores a soft predictor with the log-loss
  - ml3-optimal-soft-predictor | The posterior is the optimal soft predictor
---

A soft predictor reports probabilities, and the log-loss charges $-\ln$ of the probability it gave to the label that actually occurred. Confident and right costs almost nothing; confident and wrong costs a great deal. These two questions first score a predictor that knows nothing, then train one from data.

:::question Question 3 (Problem 3.5): log-loss of a flat predictor
On the three inputs of the parent topic, a soft predictor uses $q(t = 1 \mid x) = \tfrac12$ for every $x$. Find the population log-loss $L_p(q) = E[-\ln q(t \mid x)]$. The posterior from Question 1 has a strictly smaller population log-loss: why?

:::solution
Whatever $x$ and $t$ are, the predictor assigned probability $\tfrac12$ to the label that occurred, so every outcome costs the same:

$$
-\ln q(t \mid x) = -\ln\tfrac12 = \ln 2
$$

The population loss averages this constant over the joint:

$$
L_p(q) = \sum_{x,t} p(x, t)\,\ln 2 = \ln 2 \sum_{x,t} p(x, t) = \ln 2 = 0.693
$$

because the joint sums to 1. The individual entries of the table are never needed.

**Interpretation.** The population log-loss is minimised, uniquely, by the true posterior $q(t \mid x) = p(t \mid x)$. The flat predictor ignores $x$ and differs from the posterior, so it must do worse.

For comparison, the posterior's own loss is

$$
L_p(p) = -\sum_{x,t} p(x, t)\ln p(t \mid x) = 0.674
$$

(for example the first cell contributes $-0.14 \ln 0.4 = 0.128$). The gain over $0.693$ is small because all three posteriors are close to one half: here $x$ carries little information about $t$.
:::
:::

:::note
$\ln 2 = 0.693$ nats is the benchmark for any binary soft predictor: it is the log-loss of a coin flip. A model that scores worse than that would be better replaced by always answering "50:50".
:::

:::widget mlt-tied-logloss
caption: Training log-loss for the four pairs of Question 4. Slide θ and the loss bottoms out at θ = 2/3, the fraction of ones among the three pooled points. Lowering φ lifts the whole curve without moving its minimum, so the two parameters can be optimised separately.
:::

:::question Question 4 (Problem 3.6): fitting a tied soft predictor
Four training pairs $(x, t)$ are given: $(0, 1)$, $(0, 1)$, $(1, 0)$, $(2, 1)$. A soft predictor uses one shared parameter for two inputs, $q(t = 1 \mid x = 0) = q(t = 1 \mid x = 1) = \theta$, and a separate one, $q(t = 1 \mid x = 2) = \phi$. (a) Find the $\theta$ and $\phi$ that minimise the training log-loss. (b) Write the training log-loss at that minimum. Which rows are pooled to get $\theta$?

:::solution
**Write the loss.** For each pair, take the probability the predictor gives to the observed label.

| Pair $(x, t)$ | Probability assigned to the observed label |
|---|---|
| $(0, 1)$ | $\theta$ |
| $(0, 1)$ | $\theta$ |
| $(1, 0)$ | $1 - \theta$ |
| $(2, 1)$ | $\phi$ |

The training log-loss is the average of minus the log of these:

$$
L_D(\theta, \phi) = -\frac14\left(2\ln\theta + \ln(1 - \theta) + \ln\phi\right)
$$

**(a) Minimise over $\phi$.** Only the term $-\tfrac14\ln\phi$ contains $\phi$, and it decreases all the way as $\phi$ increases (its derivative $-1/(4\phi)$ is never zero). So the best value is at the edge of the range, $\phi = 1$, where $\ln\phi = 0$. This makes sense: the only example with $x = 2$ has $t = 1$, so the data never contradict "always 1 at $x = 2$".

**Minimise over $\theta$.** Set the derivative of $2\ln\theta + \ln(1 - \theta)$ to zero:

$$
\frac{2}{\theta} - \frac{1}{1 - \theta} = 0 \quad\Rightarrow\quad 2(1 - \theta) = \theta \quad\Rightarrow\quad \theta = \frac23
$$

**(b) Loss at the minimum.** Substitute $\theta = \tfrac23$, $\phi = 1$:

$$
2\ln\tfrac23 + \ln\tfrac13 = 2\ln 2 - 3\ln 3 = 1.386 - 3.296 = -1.910
$$

$$
L_D = \frac{3\ln 3 - 2\ln 2}{4} = \frac{1.910}{4} = 0.477
$$

**Interpretation.** The rows $x = 0$ and $x = 1$ are pooled: their three examples, two with $t = 1$ and one with $t = 0$, are treated as one group, and $\theta = 2/3$ is simply the fraction of ones in that group. The row $x = 2$ is fitted on its own.
:::
:::

## What the tying costs

Without the tie, each input would get its own parameter: 1 at $x = 0$ (both examples are ones), 0 at $x = 1$ and 1 at $x = 2$, giving a training loss of exactly zero. The tied class cannot do that, because one number has to serve two inputs whose examples disagree. That is the price of a smaller model class. The benefit is that $\theta$ is estimated from three examples instead of one or two, and a training loss of zero from four data points says very little about new data.

:::warn
A fitted probability of exactly 0 or 1, like $\phi = 1$ here, is a warning sign. If a new example $(2, 0)$ ever arrives, its log-loss is $-\ln 0 = \infty$. Fitting to one example produces overconfidence.
:::

:::key
Minimising the training log-loss sets each free probability to the observed fraction of ones among the examples that share it: $\theta = 2/3$ from three pooled points, $\phi = 1$ from one.
:::
