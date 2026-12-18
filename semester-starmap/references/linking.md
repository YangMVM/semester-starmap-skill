# Linking the chapters together

After the writers finish, every chapter is an island: its topics link to each other and to nothing else. The map only becomes useful when the islands are joined, because that is what shows a student which early ideas the later ones stand on. Do this yourself, with the whole course in view.

## 1. Get every topic in front of you

List id, number, title and summary for the whole course. Either read the front matter of the files, or run `node build.js` and read the data, or use a one-liner such as:

```
grep -rh -A3 "^id:" "knowledge/<course folder>" --include=*.md
```

Also skim the lists of the other courses in the project; a few real connections across courses are worth having.

## 2. Write the list

`knowledge/_links/<code>-cross-chapter.txt`, one link per line, `#` for comments:

```
target-id | requires|uses|similar | other-id | reason
```

The link is written into the **target** topic's metadata, as if typed there. Read a line as "target requires other", "target uses other".

| Type | Meaning | Rule |
|---|---|---|
| `requires` | The other topic must be understood first | Only from a later chapter back to an earlier one. Then no cycle can form, and the build rejects cycles |
| `uses` | The target applies the other topic's result | Every tutorial, workshop and formula-sheet sub-topic points at the lecture topics it exercises |
| `similar` | The two say the same thing twice, or are easily confused | Write it once, in either direction. Typical: a recap in the next lecture; the discrete and continuous version of one idea |

The reason is one plain sentence and is shown to the reader beside the link, so write it for them: say what is carried over, not "related".

## 3. How many, and which

About one cross-chapter link per two or three topics. Fewer and the chapters float apart; many more and the map turns into a hairball and the halos stop meaning anything.

A topic's halo on the map is computed from `requires` alone: the more topics depend on one, directly or through a chain, the wider its halo. So:

- use `requires` only for a real prerequisite, something the later topic cannot be understood without;
- use `uses` when a result is merely applied;
- do not add a `requires` to make a topic look important.

Links to other courses: a handful where a student would gain from seeing the connection (the same Gaussian in a probability course and a machine learning course). Do not force them.

## 4. Apply and check

```
node tools/add-links.js knowledge/_links/<code>-cross-chapter.txt --dry
node tools/add-links.js knowledge/_links/<code>-cross-chapter.txt
node build.js --check
```

The tool refuses the whole file if any line names an id that does not exist, and skips links that are already present, so the list can be extended and rerun.

## Worked excerpt

From a machine learning course (lectures `ml1-` to `ml8-`, tutorials `mlt1-` ...):

```
# ===== lectures =====
ml3-bayesian-posterior | requires | ml2-bayes-theorem | The posterior is Bayes theorem applied to the model
ml3-population-loss | requires | ml2-expectation | The population loss is an expectation over the joint distribution
ml4-supervised-learning | requires | ml3-inference-setup | Learning is the inference problem with the model taken away
ml4-corridor-example | uses | ml2-continuous-gaussian | The measurement noise is Gaussian
ml4-underfitting-overfitting | similar | ml1-capacity-tradeoff | The same trade-off, first as a picture and here with losses
ml5-ridge | requires | ml4-least-squares | Ridge regression adds a penalty to the least-squares problem
ml7-sgd-update | requires | ml6-gradient-descent | SGD is gradient descent with a cheaper, noisy gradient

# ===== tutorials =====
mlt3-log-loss | uses | ml3-log-loss | Question 3 scores a soft predictor with the log-loss
mlt3-log-loss | uses | ml3-optimal-soft-predictor | The posterior is the optimal soft predictor
```
