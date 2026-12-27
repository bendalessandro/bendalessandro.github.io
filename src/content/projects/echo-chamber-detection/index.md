---
title: Detecting Echo Chambers on Reddit
summary: An NLP pipeline that scores 40 Reddit communities for echo-chamber behavior using topic modeling and BERT classifiers.
date: 2026-05-28
when: Summer 2025 – May 2026
role: Solo researcher, with a faculty advisor
team: Solo
tools: [Python, pandas, scikit-learn (LDA), Hugging Face Transformers, BERT, NLTK, ConvoKit]
status: complete
tags: [research, nlp, machine-learning]
category: research
links:
  - label: Code, paper and poster on GitHub
    href: https://github.com/bendalessandro/scientific-research-archive
cover: ./ranking.png
coverBackground: '#fafafa'
featured: 2
---

## Background

For my independent research project at Westtown School, I developed a Python pipeline to measure how concentrated the discussion is in a given Reddit community. I proposed the research question and scoring framework and refined both with feedback from my advisor. I wrote most of the code and presented my research at a Westtown school event. The full title of my paper is “Which artificial intelligence and natural language processing techniques are effective at quantifying and identifying echo chambers on the internet?”

![Ben D’Alessandro stands beside his blue-and-white Reddit echo-chamber research poster, which sits propped on a wooden table behind a closed laptop.](./reddit-echo-chamber-poster-portrait.jpg)

*With the printed poster.*

In an echo chamber, users are primarily exposed to information that reinforces their preexisting beliefs. While I could use Reddit posts to determine what users were discussing, I could not determine from the posts alone which opposing viewpoints a given user encountered. Specifically, I wanted to know which aspects of an echo chamber I could quantify using natural language processing on Reddit posts and comments.

Much of the research I reviewed involved analyzing how information was shared on Twitter. For instance, researchers could use retweets to determine which users were distributing partisan content and how far that content spread. Comparatively little of the research I found dealt with political discourse on smaller, pseudonymous forums.

![Three-column research poster on identifying echo chambers with AI and NLP. It includes abstract, methods flowcharts, four results charts, discussion, and conclusion.](./poster.jpg)

*The poster I presented at Westtown. [View the full-size PDF](https://github.com/bendalessandro/scientific-research-archive/blob/main/project/poster/research_poster_final.pdf).*

## Methods

### Sampling and preprocessing

I analyzed 997 threads from the 40 largest text-based subreddits (by number of conversations, excluding NSFW communities) in Cornell’s ConvoKit Reddit archive, which includes data through October 2018. The archive (reddit-corpus-small) includes a conversation ID for each comment, so I could group comments by the post they were responding to.

I shuffled the threads in each subreddit using a fixed random seed so I could reproduce the sample, and selected up to 25 threads per subreddit.

I then filtered out comments from bots, deleted or removed comments, and responses shorter than three words. Specifically, I excluded AutoModerator and usernames ending in “bot,” as well as empty comments and those containing only “[deleted]” or “[removed].” After filtering, I kept up to 50 comments per thread, for a total of 20,316 comments.

![Six-step flowchart: load ConvoKit data, sample 40 subreddits and 997 threads, classify sentiment and lean with BERT, model topics with LDA, combine features, and score and rank.](./pipeline.svg)

*The analysis pipeline, from raw Reddit data to ranked communities.*

### Topic modeling and comment classification

Latent Dirichlet Allocation (LDA) is a statistical model that identifies topics based on which words occur together. I used LDA to estimate the topic distribution of each thread.

To compare comments within a thread, I treated each comment as a separate document. To compare threads within a subreddit, I combined all of the sampled comments in each thread into one document. By fitting LDA separately for each subreddit, I could compare all of its threads using the same set of topics.

Before fitting each model, I used scikit-learn to calculate term frequency–inverse document frequency (TF-IDF), which gives more weight to words that occur frequently in a given document but infrequently in the rest of the collection. I excluded common English words, words that appeared in only one document, and those that appeared in over 95% of the documents.

I also used two pretrained classifiers from the BERT family of language models, which interpret words in context. One classified each comment by political lean (left, center, or right) and the other by sentiment (positive, neutral, or negative). I did not train or fine-tune either classifier.

Using Hugging Face’s Transformers library, I ran each comment through both classifiers. Each returned three probabilities that sum to 1. I recorded all three probabilities along with the most likely classification for each model. I then grouped the results by conversation ID to score individual threads and by subreddit to score entire communities.

### Scoring threads and subreddits

Each subreddit’s composite score is a weighted average of four metrics.

- **Topic narrowness (30%)** measures how similar the threads are to one another. I averaged the cosine similarity between all pairs of threads using their distributions over 10 topics.
- **Political polarization (30%)** is the sum of the probabilities that a given comment leans left or right, averaged over all comments.
- **Political lean concentration (25%)** is the fraction of comments that share the most common political classification in the subreddit.
- **Sentiment polarization (15%)** is the sum of the probabilities of positive and negative sentiment, averaged over all comments.

Since I added the probabilities of a comment leaning left or right, political polarization could be high even if the comments were evenly split between the two. I included political lean concentration to account for how consistently the model assigned the same label. Similarly, sentiment polarization measures how likely a comment is to express a nonneutral sentiment, regardless of its direction.

I based the relative weights on prior research relating topic clustering and political polarization to the spread of information in echo chambers. If there were too few comments to fit an LDA model for a thread, I divided the weighted sum of the remaining metrics by the sum of their weights.

Finally, I normalized the composite scores such that the lowest score was 0 and the highest was 1. Specifically, I subtracted the minimum raw score from each score and divided the difference by the range of raw scores. I did this separately for threads and subreddits.

The Python script that runs the pipeline saves the thread and subreddit scores to separate CSV files. It also saves the classified comments so that I can change the weights and recalculate the scores without running both classifiers again.

### Challenges

The hardest part of this project was defining the score. I had to turn a vague idea, the echo chamber, into something I could measure, then choose the metrics and their weights. I relied on prior research and feedback from my advisor, and I reduced the scope of the project. Decisions about the data and definitions ultimately took more work than the code.

## Results

Of the 40 subreddits, r/movies, r/Drugs, and r/relationships ranked highest, while r/Libertarian, r/unitedkingdom, and r/guns ranked lowest.

![Diverging lollipop chart of 40 subreddits' raw scores minus the 0.661 median. Values span about -0.07 (r/Libertarian, well below the rest) to +0.067 (r/movies).](./ranking.png)

*Raw score relative to the median (0.661) for all 40 subreddits.*

Political polarization differed very little between r/movies and r/Libertarian (0.96 and 0.93, respectively). However, 67% of comments in r/movies received the same political label, compared to 49% in r/Libertarian. Topic narrowness differed the most (0.61 and 0.35, respectively).

After applying the weights, the difference in topic narrowness accounted for 0.078 of the 0.137 difference in raw scores, while political lean concentration accounted for another 0.044.

![Grouped bar chart of four metrics (0–1) for r/movies (0.728) vs r/Libertarian (0.591). Topic narrowness (~0.61 vs 0.35) and lean share (~0.67 vs 0.49) differ most; polarization is close.](./movies-vs-libertarian.png)

*The four metrics for the highest- and lowest-ranked subreddits.*

Across all 40 subreddits, topic narrowness correlated most highly with the raw composite score (r ≈ 0.70), followed closely by political lean concentration (r ≈ 0.63).

Although I weighted political polarization and topic narrowness equally, political polarization varied relatively little across the sample (0.84 to 0.98), while topic narrowness ranged from 0.28 to 0.61. Political polarization and sentiment polarization correlated with the raw score at r ≈ 0.36 and r ≈ 0.10, respectively.

![Heatmap showing correlations with the raw score of 0.70 for topic narrowness, 0.63 for dominant lean share, 0.36 for political polarization and 0.10 for sentiment polarization.](./correlations.png)

*The first row compares each measure with the raw score across all 40 subreddits.*

## Limitations

The raw scores fell within a fairly narrow range (0.591 to 0.728). Normalization also limits comparisons to subreddits in the same run.

These correlations describe how the individual metrics vary with the score I calculated from them. They do not establish whether a given subreddit is an echo chamber. I based the weights on existing research and did not have labeled data to validate the model.

Computing power limited the size of my sample. Since I selected the subreddits with the most conversations, the sample is also more representative of activity in large, text-based communities than of Reddit as a whole.

If I started over, I would arrange for more computing power early so that I could analyze a larger sample. I would also narrow the question to one signal or one type of community and study it in more depth.

Future work could use reply networks to determine which users interact with one another and calibrate the weights against independently labeled communities.
