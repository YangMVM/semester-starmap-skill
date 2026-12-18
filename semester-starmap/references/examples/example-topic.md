---
id: ml3-log-loss
title: Log-loss (cross-entropy loss)
summary: The loss used to score a soft predictor on one observed pair, the negative logarithm of the score it gave to what actually happened.
formula: -\log q(t \mid x)
source: MLE L3 slides 46-54
requires:
  - ml3-hard-soft-predictors | The log-loss scores a soft predictor
---

A soft predictor outputs a distribution, not a value, so the losses for hard predictions do not apply to it. The log-loss fills the gap: it looks at the score the predictor gave to the value that actually occurred and penalises the predictor heavily if that score was low. It is one of the central quantities of machine learning, also known as the cross-entropy loss.

## Definition

:::def Log-loss, or cross-entropy loss
For a soft predictor $q(t \mid x)$ and an observed input-output pair $(x, t)$, the log-loss is

$$
-\log q(t \mid x)
$$
:::

Only one score enters: the one assigned to the observed $t$. The scores for the values that did not happen matter only indirectly, because all scores for a given $x$ must sum to 1, so mass spent on wrong values is mass taken from the right one. The lecture uses the natural logarithm.

## How it behaves

- The loss is **small** when the predictor gave high probability to the correct output.
- The loss is **large** when it gave low probability to the correct output.
- A score of 1 gives a loss of exactly 0. A score of 0 gives an infinite loss: the predictor declared impossible something that then happened.

:::widget ml3-log-loss
caption: Slide the score given to the outcome that occurred. At 0.80 the loss is 0.223; at 0.20 it is 1.609. The hollow dot shows the loss at half the score: halving always adds 0.693, however small the score already is, which is why the curve shoots up near zero.
:::

The loss is not proportional to the missing probability. Going from a score of 0.8 to a score of 0.2 is a fourfold drop in probability mass, but the loss rises from about 0.22 to about 1.61, roughly seven times. What counts is the ratio of scores: every halving costs the same extra $\ln 2$.

## Surprise

In information theory $-\log q(t \mid x)$ is the **surprise** of the predictor on seeing $t$ after $x$: the less it expected the outcome, the more surprised it is. A good soft predictor is one that is rarely surprised by what happens.

The log-loss is the standard choice but not the only one. Other ways of scoring a soft predictor exist and are collectively called **scoring rules**.

## Sign of the log-loss

| Problem | Range of the score $q(t \mid x)$ | Range of the log-loss |
|---|---|---|
| Detection (discrete $t$) | a probability, between 0 and 1 | always $\geq 0$, and zero only if $q(t \mid x) = 1$ |
| Estimation (continuous $t$) | a probability density, $\geq 0$ and possibly above 1 | can be negative |

For a continuous target the scores are densities. A narrow Gaussian, for example, has a peak density well above 1, and the logarithm of a number above 1 is positive, so the log-loss is negative there. This is not a problem: the log-loss is only ever used to compare predictors, so only differences between log-losses matter.

:::example Scoring the lecture's soft predictor on one day
Take the soft predictor of [[ml3-hard-soft-predictors]], with $q(1 \mid 1) = 0.7$. Today is sunny ($x = 1$).

If tomorrow is sunny ($t = 1$), the score of what happened is 0.7:

$$
-\ln 0.7 = 0.357
$$

If tomorrow is rainy ($t = 0$), the score of what happened is $1 - 0.7 = 0.3$:

$$
-\ln 0.3 = 1.204
$$

The predictor is punished about three and a half times more on the day it leaned the wrong way.

For a continuous case: a Gaussian soft predictor with standard deviation 0.1 has a peak density of $1 / (0.1\sqrt{2\pi}) = 3.99$. If the target lands exactly on the mean, the log-loss is $-\ln 3.99 = -1.38$, a negative value.
:::

:::key
Log-loss $= -\log q(t \mid x)$: minus the log of the score given to the value that actually occurred. High score, small loss; score near zero, enormous loss.
:::

:::warn
Never let a soft predictor assign a score of exactly 0 to something that can happen. One such outcome gives an infinite log-loss, which no number of good predictions can average away.
:::
