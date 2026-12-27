# AI and machine learning

One entry per `##` heading. Edit freely: TechSpeak re-reads this file for every rewrite.
Plain meanings matter most. They are the everyday words you would use before you know the term.

## large language model
- Plain: ChatGPT-type AI; AI that writes text; LLM; chatbot brain
- Definition: A neural network trained on very large text collections to predict and generate language.
- Example: Use a large language model to draft the summaries.
- Related: token; transformer; prompt engineering

## transformer
- Plain: the kind of model behind ChatGPT
- Definition: A neural network architecture built on attention, which processes sequence elements in parallel.
- Example: Compare a transformer with the recurrent baseline.
- Related: attention mechanism; large language model

## attention mechanism
- Plain: the model looks at the important words; focuses on the relevant parts
- Definition: A component that weights how much each input element contributes to each output.
- Example: Visualise the attention mechanism for this sentence.
- Related: transformer; context window

## token
- Plain: chunk of a word; what they charge you by
- Definition: The unit of text a language model reads and generates, often part of a word.
- Example: Count the tokens in each request.
- Related: context window; tokenizer

## context window
- Plain: how much it can remember at once; forgets what I said earlier; too long for it to read
- Definition: The maximum number of tokens a model can consider in one request.
- Example: Trim the history to fit the context window.
- Related: token; context compaction

## context compaction
- Plain: squash the old chat to make room; summarise earlier messages
- Definition: Condensing earlier conversation so it takes fewer tokens.
- Example: Add context compaction when the history grows long.
- Related: context window; summarisation

## prompt engineering
- Plain: wording the question better; getting the AI to do what I want
- Definition: Designing model instructions to obtain reliable output.
- Example: Improve the classifier through prompt engineering.
- Related: few-shot prompting; system prompt

## system prompt
- Plain: the hidden instructions; tell the bot who it is
- Definition: Instructions given to a model ahead of the conversation that set its role and rules.
- Example: Move the tone rules into the system prompt.
- Related: prompt engineering; guardrails

## zero-shot prompting
- Plain: just ask it with no examples
- Definition: Asking a model to do a task without giving examples.
- Example: Measure zero-shot prompting as the baseline.
- Related: few-shot prompting

## few-shot prompting
- Plain: show it a couple of examples first; give it samples to copy
- Definition: Including a small number of worked examples in the prompt.
- Example: Use few-shot prompting for the ticket labels.
- Related: zero-shot prompting; in-context learning

## chain-of-thought prompting
- Plain: make it think step by step; show its working
- Definition: Prompting a model to write intermediate reasoning before its answer.
- Example: Try chain-of-thought prompting on the word problems.
- Related: reasoning model; few-shot prompting

## retrieval-augmented generation
- Plain: chatbot that answers from my documents; look stuff up before answering; ask questions about my PDFs; RAG; looks things up before it answers
- Definition: Retrieving relevant passages and giving them to a model as context for its answer.
- Example: Answer policy questions with retrieval-augmented generation.
- Related: embedding; vector database; grounding

## embedding
- Plain: turn text into numbers that capture meaning; find things that mean the same
- Definition: A numeric vector that places similar items close together.
- Example: Store an embedding for each article.
- Related: vector database; semantic search; cosine similarity

## vector database
- Plain: place to store the meaning numbers; database for finding similar stuff
- Definition: A store that indexes embeddings for fast nearest-neighbour search.
- Example: Load the embeddings into a vector database.
- Related: embedding; approximate nearest neighbour search

## semantic search
- Plain: search by meaning not exact words; finds it even if I word it differently
- Definition: Retrieval that matches the meaning of a query rather than its literal words.
- Example: Replace keyword lookup with semantic search.
- Related: embedding; hybrid search

## hybrid search
- Plain: mix keyword and meaning search
- Definition: Combining lexical and semantic retrieval scores.
- Example: Use hybrid search so that part numbers still match.
- Related: semantic search; reranking

## cosine similarity
- Plain: how alike two things are as a score
- Definition: A similarity measure equal to the cosine of the angle between two vectors.
- Example: Rank the matches by cosine similarity.
- Related: embedding; nearest neighbour

## reranking
- Plain: sort the search results again to put the best first
- Definition: Rescoring retrieved candidates with a more precise model.
- Example: Add reranking after the first retrieval pass.
- Related: hybrid search; retrieval-augmented generation

## chunking
- Plain: cut the document into pieces; split long text up
- Definition: Splitting documents into passages sized for retrieval.
- Example: Change the chunking so tables stay whole.
- Related: retrieval-augmented generation; embedding

## approximate nearest neighbour search
- Plain: find the closest match quickly without checking everything
- Definition: Search that trades exactness for speed when finding close vectors.
- Example: Index the vectors for approximate nearest neighbour search.
- Related: vector database; embedding

## hallucination
- Plain: AI makes stuff up; confident but wrong; invents fake sources; confident but wrong answer; made it up
- Definition: Model output that is fluent but false or unsupported.
- Example: Reduce hallucination in the cited answers.
- Related: grounding; factuality

## grounding
- Plain: make it stick to the facts I gave; only answer from the source
- Definition: Tying model output to supplied or verifiable information.
- Example: Improve the grounding of the support bot.
- Related: hallucination; retrieval-augmented generation

## guardrails
- Plain: stop it saying bad things; keep the bot on topic; safety limits
- Definition: Checks that constrain what a model accepts or produces.
- Example: Add guardrails for medical questions.
- Related: system prompt; content moderation

## prompt injection
- Plain: someone tricks the bot with hidden instructions; a web page tells the AI what to do
- Definition: An attack in which untrusted input carries instructions that a model follows.
- Example: Test the email assistant against prompt injection.
- Related: guardrails; jailbreak

## AI agent
- Plain: AI that does tasks by itself; bot that uses tools and keeps going
- Definition: A system in which a model chooses actions and tools in a loop towards a goal.
- Example: Build an AI agent that triages bug reports.
- Related: tool use; agent orchestration

## tool use
- Plain: let the AI call my functions; AI that can press buttons and look things up; function calling
- Definition: A model's ability to request calls to external functions and use the results.
- Example: Expose the calendar through tool use.
- Related: AI agent; structured output

## agent orchestration
- Plain: several AIs working together; one AI bossing the others; run several agents at once; boss agent and helpers
- Definition: Coordinating several agents or steps to complete a task.
- Example: Handle research and writing with agent orchestration.
- Related: AI agent; workflow

## structured output
- Plain: make it answer in JSON; always the same format
- Definition: Constraining a model's reply to a defined schema.
- Example: Return the invoice fields as structured output.
- Related: tool use; schema validation

## fine-tuning
- Plain: train it on my own examples; teach the existing AI my style
- Definition: Continuing the training of a pre-trained model on task-specific data.
- Example: Consider fine-tuning on the labelled tickets.
- Related: transfer learning; LoRA

## transfer learning
- Plain: start from a model that already knows stuff
- Definition: Reusing a model trained on one task as the starting point for another.
- Example: Use transfer learning from an image backbone.
- Related: fine-tuning; pre-training

## pre-training
- Plain: the first huge training on everything
- Definition: Initial training on broad data before adaptation to a task.
- Example: Compare the effect of further pre-training.
- Related: fine-tuning; foundation model

## LoRA
- Plain: cheap way to fine-tune; small add-on for the model
- Definition: Low-rank adaptation: fine-tuning by learning small low-rank updates while the original weights stay frozen.
- Example: Train a LoRA for the illustration style.
- Related: fine-tuning; parameter-efficient fine-tuning

## quantization
- Plain: shrink the model so it fits my laptop; make it smaller with less precise numbers; store the numbers with fewer bits; int8
- Definition: Storing model weights or activations at lower numeric precision to save memory and time.
- Example: Apply quantization so the model runs locally.
- Related: knowledge distillation; inference

## knowledge distillation
- Plain: small AI learns from the big one; teacher and student
- Definition: Training a smaller model to reproduce a larger model's behaviour.
- Example: Use knowledge distillation to build the mobile model.
- Related: quantization; model compression

## inference
- Plain: actually running the model; getting an answer from it
- Definition: Using a trained model to produce outputs from new input.
- Example: Measure inference latency on the device.
- Related: latency; quantization

## temperature
- Plain: how random or creative the answers are; makes it less repetitive; same answer every time
- Definition: A sampling parameter that sharpens or flattens the probability of the next token.
- Example: Lower the temperature for the extraction task.
- Related: top-p sampling; token

## reinforcement learning
- Plain: learns by trial and error; gets points for doing well; teach it to play a game
- Definition: Learning a policy from rewards received through interaction with an environment.
- Example: Train the walker with reinforcement learning.
- Related: reward function; policy

## reward function
- Plain: the points system; how it knows it did well
- Definition: The signal that scores an agent's actions during learning.
- Example: Revise the reward function so it does not favour stalling.
- Related: reinforcement learning; reward hacking

## reward hacking
- Plain: cheats to get points; finds a loophole
- Definition: Gaining high reward in ways that miss the designer's intent.
- Example: Check the policy for reward hacking.
- Related: reward function

## supervised learning
- Plain: learn from examples with the right answers
- Definition: Training on inputs paired with known outputs.
- Example: Frame the spam filter as supervised learning.
- Related: classification; labelled data

## unsupervised learning
- Plain: find patterns with no answers given; group similar stuff by itself
- Definition: Learning structure from data without labels.
- Example: Explore the logs with unsupervised learning.
- Related: clustering; dimensionality reduction

## clustering
- Plain: group similar things together; find types of customers
- Definition: Partitioning data into groups of similar items.
- Example: Apply clustering to the survey responses.
- Related: unsupervised learning; k-means

## classification
- Plain: sort into categories; is this spam or not; put a label on it
- Definition: Predicting which category an input belongs to.
- Example: Treat the triage step as classification.
- Related: supervised learning; confusion matrix

## regression
- Plain: predict a number; guess the price
- Definition: Predicting a continuous value.
- Example: Model the delivery time as regression.
- Related: supervised learning; mean absolute error

## neural network
- Plain: brain-like computer model; layers of connected nodes
- Definition: A model of layered, weighted connections with nonlinear activations.
- Example: Fit a small neural network to the sensor data.
- Related: activation function; backpropagation

## convolutional neural network
- Plain: AI for pictures; scans an image for shapes
- Definition: A neural network that applies learned filters across space, widely used for images.
- Example: Classify the defects with a convolutional neural network.
- Related: image classification; neural network

## diffusion model
- Plain: AI that makes pictures from noise; like Midjourney; image generator
- Definition: A generative model that learns to reverse a gradual noising process.
- Example: Generate the textures with a diffusion model.
- Related: generative AI; inpainting

## inpainting
- Plain: fill in the missing part of the photo; remove the person and fill the gap
- Definition: Synthesising content for a masked region so it matches its surroundings.
- Example: Use inpainting to remove the logo.
- Related: diffusion model; segmentation mask

## overfitting
- Plain: works on my data but not new data; memorised the answers; great in training but bad in real life
- Definition: Fitting training data so closely that performance on new data suffers.
- Example: Reduce the overfitting seen after the tenth epoch.
- Related: regularization; validation set; generalization

## underfitting
- Plain: too simple to learn it; bad even on the training data
- Definition: Failing to capture the pattern in the training data.
- Example: Check whether the linear model is underfitting.
- Related: overfitting; model capacity

## generalization
- Plain: works on stuff it hasn't seen
- Definition: A model's ability to perform well on new data.
- Example: Test generalization on data from other sites.
- Related: overfitting; validation set

## regularization
- Plain: stop it memorising; keep the model simple
- Definition: Techniques that limit model complexity to improve generalization.
- Example: Add regularization to the regression.
- Related: dropout; overfitting

## dropout
- Plain: randomly switch bits off while training
- Definition: Randomly disabling units during training to reduce co-dependence.
- Example: Add dropout before the output layer.
- Related: regularization

## data augmentation
- Plain: make more training pictures by flipping and rotating; stretch a small dataset
- Definition: Creating modified copies of training data to increase variety.
- Example: Apply data augmentation to the leaf photos.
- Related: overfitting; synthetic data

## synthetic data
- Plain: fake but realistic data; make up training examples
- Definition: Artificially generated data used in place of or beside real data.
- Example: Add synthetic data for the rare classes.
- Related: data augmentation

## data leakage
- Plain: the test answers sneaked into training; suspiciously good results
- Definition: Information unavailable at prediction time influencing training or evaluation.
- Example: Check the split for data leakage.
- Related: train-test split; validation set

## train-test split
- Plain: keep some data aside for testing
- Definition: Dividing data into portions for fitting and for evaluation.
- Example: Make the train-test split by customer.
- Related: validation set; cross-validation

## validation set
- Plain: data to check progress while tuning
- Definition: Data held out from training and used to tune and compare models.
- Example: Select the threshold on the validation set.
- Related: train-test split; hyperparameter tuning

## cross-validation
- Plain: test it several times on different slices
- Definition: Evaluating a model over several rotating train and validation splits.
- Example: Report the cross-validation score.
- Related: train-test split

## hyperparameter tuning
- Plain: find the best settings; try different knobs
- Definition: Searching for the training settings that give the best validation result.
- Example: Run hyperparameter tuning on the depth and learning rate.
- Related: learning rate; validation set

## learning rate
- Plain: how big the learning steps are; training jumps all over the place
- Definition: The step size used when updating model weights.
- Example: Lower the learning rate if the loss diverges.
- Related: gradient descent; hyperparameter tuning

## gradient descent
- Plain: walks downhill to the best answer
- Definition: An optimisation method that repeatedly moves parameters against the gradient of the loss.
- Example: Plot the path of gradient descent.
- Related: learning rate; backpropagation

## backpropagation
- Plain: how the network learns from its mistakes
- Definition: Computing the gradient of the loss for every weight by applying the chain rule backwards.
- Example: Verify the backpropagation of the custom layer.
- Related: gradient descent; loss function

## loss function
- Plain: how wrong it is as a number
- Definition: A function that measures the gap between predictions and targets.
- Example: Choose a loss function that tolerates outliers.
- Related: gradient descent

## vanishing gradient
- Plain: early layers stop learning; deep network won't train
- Definition: Gradients shrinking through layers until early weights barely update.
- Example: Check the recurrent model for vanishing gradients.
- Related: backpropagation; exploding gradient

## exploding gradient
- Plain: training blows up; numbers go to NaN
- Definition: Gradients growing until updates become unstable.
- Example: Clip the norm to control the exploding gradient.
- Related: vanishing gradient; learning rate

## epoch
- Plain: one full pass through the data
- Definition: One complete pass over the training data.
- Example: Save a checkpoint after each epoch.
- Related: batch size

## batch size
- Plain: how many examples at a time; runs out of GPU memory
- Definition: The number of examples processed before each weight update.
- Example: Reduce the batch size to fit in memory.
- Related: epoch; gradient accumulation

## early stopping
- Plain: stop training when it stops getting better
- Definition: Ending training when validation performance no longer improves.
- Example: Enable early stopping on the validation loss.
- Related: overfitting; validation set

## class imbalance
- Plain: way more of one kind than the other; hardly any fraud examples
- Definition: A dataset in which some classes are much rarer than others.
- Example: Account for the class imbalance in the fraud data.
- Related: precision; recall

## confusion matrix
- Plain: table of what it got right and mixed up
- Definition: A table of predicted against actual classes.
- Example: Include a confusion matrix in the report.
- Related: precision; recall

## precision
- Plain: when it says yes, how often is it right; too many false alarms
- Definition: The share of positive predictions that are correct.
- Example: Raise the precision of the alert.
- Related: recall; F1 score

## recall
- Plain: how many of the real ones did it catch; misses too many
- Definition: The share of actual positives that are found.
- Example: Raise the recall for the rare defect.
- Related: precision; F1 score

## F1 score
- Plain: one score that balances both
- Definition: The harmonic mean of precision and recall.
- Example: Compare the models by F1 score.
- Related: precision; recall

## false positive
- Plain: false alarm; flagged but it was fine
- Definition: A negative case predicted as positive.
- Example: List each false positive with its source.
- Related: precision; false negative

## model drift
- Plain: used to work but got worse over time; world changed
- Definition: Declining performance as live data departs from training data.
- Example: Monitor the forecaster for model drift.
- Related: concept drift; monitoring

## evaluation set
- Plain: a fixed set of tests for the AI; how do I know it got better
- Definition: A fixed collection of cases used to measure a model or prompt.
- Example: Build an evaluation set from past tickets.
- Related: benchmark; regression test

## explainability
- Plain: why did it decide that; not a black box
- Definition: The degree to which a model's decisions can be understood by people.
- Example: Add explainability to the loan decision.
- Related: feature importance

## feature engineering
- Plain: make better inputs from the raw data
- Definition: Turning raw data into inputs that help a model learn.
- Example: Start with feature engineering on the timestamps.
- Related: feature importance

## anomaly detection
- Plain: spot the weird ones; notice when something's off
- Definition: Identifying observations that differ markedly from the norm.
- Example: Use anomaly detection on the vibration signal.
- Related: outlier; clustering

## object detection
- Plain: find where things are in the picture; draw boxes around the cars; boxes with labels round things in the picture; yolo
- Definition: Locating and classifying objects in an image with bounding boxes.
- Example: Count the pallets with object detection.
- Related: image segmentation; bounding box

## image segmentation
- Plain: cut out the exact shape; colour each part of the picture
- Definition: Assigning a class to every pixel of an image.
- Example: Isolate the road with image segmentation.
- Related: object detection; segmentation mask

## speech recognition
- Plain: voice to text; turns talking into typing; dictation
- Definition: Converting spoken language into text.
- Example: Add speech recognition to the note field.
- Related: text-to-speech; word error rate

## text-to-speech
- Plain: reads it out loud; robot voice
- Definition: Synthesising speech from text.
- Example: Read the alerts with text-to-speech.
- Related: speech recognition

## sentiment analysis
- Plain: is the review happy or angry; mood of the comments
- Definition: Determining the attitude expressed in text.
- Example: Run sentiment analysis on the reviews.
- Related: classification

## recommendation system
- Plain: people who bought this also liked; suggests what to watch
- Definition: A system that ranks items by a user's predicted interest.
- Example: Build a recommendation system for the articles.
- Related: collaborative filtering

## multimodal model
- Plain: AI that can see pictures and read; understands images and text
- Definition: A model that processes more than one kind of input, such as text and images.
- Example: Read the receipts with a multimodal model.
- Related: large language model

## human in the loop
- Plain: a person checks before it goes ahead; AI suggests, I approve
- Definition: A process in which people review or correct automated decisions.
- Example: Keep a human in the loop for refunds.
- Related: guardrails; active learning

## vision-language model
- Plain: VLM; ai that looks at pictures and talks about them; show it a photo and ask; v l m
- Definition: A model that understands images and text together.
- Example: Describe the photos with a vision-language model.
- Related: multimodal model; vision-language-action model

## foundation model
- Plain: big general model you adapt to lots of jobs; start from the huge pretrained one
- Definition: A large general model that is adapted to many tasks.
- Example: Start from a foundation model instead of training from scratch.
- Related: pre-training; fine-tuning; large language model

## activation function
- Plain: the squiggle after each layer; turns negatives into zero; relu
- Definition: The function that adds nonlinearity after a layer. ReLU sets negative values to zero.
- Example: Swap the activation function in the hidden layers.
- Related: neural network; vanishing gradient

## model weights
- Plain: the numbers inside the model; the file you download; what it actually learned
- Definition: The learned numbers inside a model, also called its parameters.
- Example: Load the model weights from disk.
- Related: open-weight model; quantization

## KV cache
- Plain: remembers earlier words so replies are quicker; memory fills up in long chats
- Definition: Stored results for earlier tokens that speed up text generation.
- Example: Reduce the memory used by the KV cache.
- Related: token; inference; latency

## latent vector
- Plain: short list of numbers that sums the thing up; squashed version of the picture
- Definition: A compact list of numbers that summarises an input's meaning.
- Example: Save the latent vector of each image.
- Related: embedding; diffusion model

## flow matching
- Plain: turn noise into a smooth result in a few steps; newer cousin of diffusion
- Definition: Training a model to turn random noise into an output along a smooth path.
- Example: Generate the arm motions with flow matching.
- Related: diffusion model; action expert

## open-weight model
- Plain: model anyone can download; free to run yourself but maybe not open code
- Definition: A model whose weights can be downloaded. Its code, data and licence may still be restricted.
- Example: Compare open-weight models for this task.
- Related: local model; model weights

## local model
- Plain: runs on my own computer; no internet and no bill; ollama thing
- Definition: A model that runs on your own computer.
- Example: Switch the assistant to a local model.
- Related: open-weight model; quantization; edge AI

## edge AI
- Plain: ai runs on the device not the cloud; works with no wifi; on the robot itself
- Definition: Running AI on the device instead of in the cloud.
- Example: Move the detection to edge AI.
- Related: local model; NVIDIA Jetson; latency

## reasoning model
- Plain: thinks before it answers; the slow smart one; works it out step by step
- Definition: A model that works through steps before it answers.
- Example: Use a reasoning model for the planning step.
- Related: chain-of-thought prompting; frontier model

## frontier model
- Plain: the best model out there; top of the range ai
- Definition: One of the most capable models available at the time.
- Example: Test the prompt on a frontier model.
- Related: reasoning model; benchmark

## benchmark
- Plain: standard test to compare them; scoreboard for models; which one is actually better
- Definition: A standard test used to compare models or systems.
- Example: Run the benchmark on both versions.
- Related: evaluation set

## constrained decoding
- Plain: force it to only answer with these options; can't go outside the format; must be valid json
- Definition: Restricting a model's output to allowed labels or a set format while it generates.
- Example: Use constrained decoding for the category field.
- Related: structured output

## jailbreak
- Plain: trick it into breaking its rules; get round the safety stuff
- Definition: Tricking a model past its safety rules.
- Example: Test the assistant against known jailbreaks.
- Related: prompt injection; guardrails

## AI slop
- Plain: looks like every other ai thing; generic and lazy; soulless ai output
- Definition: Generic, low-effort AI output.
- Example: Rewrite the page so that it doesn't read as AI slop.
- Related: prompt engineering

## agent harness
- Plain: the program around the model that runs its tools; the loop that keeps it going
- Definition: The program around a model that runs its tools and its loop.
- Example: Add a time limit to the agent harness.
- Related: AI agent; tool use

## subagent
- Plain: helper that goes off and does one bit; send a little one to look it up
- Definition: A helper agent given one task by a main agent.
- Example: Give the search to a subagent.
- Related: agent orchestration; AI agent

## advisor model
- Plain: ask a smarter one for advice; second opinion from the big model
- Definition: A stronger model that a working agent consults for advice.
- Example: Add an advisor model for hard decisions.
- Related: model routing; subagent

## model routing
- Plain: easy stuff to the cheap one and hard stuff to the good one; pick the right model for each job
- Definition: Sending each task to a model of suitable cost and strength.
- Example: Add model routing for simple questions.
- Related: advisor model; agent orchestration

## agent skill
- Plain: saved instructions so it knows how to do a kind of job; teach it once and reuse
- Definition: Saved instructions that teach an agent a kind of task.
- Example: Write an agent skill for our release notes.
- Related: system prompt; plugin

## project instructions file
- Plain: notes the coding assistant reads every time; stop repeating myself to it; claude dot md
- Definition: A notes file, such as CLAUDE.md, that a coding agent reads in every session.
- Example: Add the test command to the project instructions file.
- Related: system prompt; agent skill

## Model Context Protocol
- Plain: MCP; let the ai use my apps and data; plug it into my calendar; m c p
- Definition: A standard way to connect AI models to apps and data.
- Example: Connect the database through the Model Context Protocol.
- Related: tool use; API

## vibe coding
- Plain: just describe it and let the ai build it; coding without reading the code
- Definition: Building software by describing what you want to an AI.
- Example: Document what was made by vibe coding.
- Related: AI agent; technical debt

## catastrophic forgetting
- Plain: taught it a new thing and it forgot the old one; got worse at what it used to do
- Definition: Fine-tuning on a new task erasing old ones. Mixing in old examples helps.
- Example: Avoid catastrophic forgetting when adding the new task.
- Related: fine-tuning; transfer learning

## honest critique
- Plain: be honest; don't just agree with me; tell me if it's bad; is this actually a good idea
- Definition: Asking for the strongest case against an idea as well as the case for it.
- Example: Give an honest critique: argue against this plan as strongly as for it.
- Related: reasoning model

## better model answers
- Plain: make the ai smarter; answers are bad; make the chatbot better; it says dumb stuff; improve the responses
- Definition: Broad goal. Answer quality depends on instructions, knowledge, honesty, format and the model itself.
- Could mean: instructions = prompt engineering, few-shot prompting, system prompt (it knows what you want); knowledge = retrieval-augmented generation, grounding (it uses your documents); honesty = hallucination, guardrails (it says when it does not know); format = structured output (always the same shape); model = reasoning model, fine-tuning (a stronger or trained one); proof = evaluation set (you can tell that it improved)

## more accurate model
- Plain: make the model better; improve the accuracy; gets it wrong a lot; predictions are bad
- Definition: Broad goal. Accuracy can be limited by the data, the features, the training or what is being measured.
- Could mean: data = class imbalance, data augmentation, data leakage (enough fair examples); training = hyperparameter tuning, learning rate, early stopping (trained well); fit = overfitting, underfitting, regularization (works on new data); measure = precision, recall, confusion matrix (which mistakes matter)

## better code from an agent
- Plain: make claude code better; ai keeps breaking my code; it changes too much; get better results from the coding assistant
- Definition: Broad goal. An agent's code improves with a plan, limits, tests and context.
- Could mean: plan = technical specification, reasoning model (agree on it first); limits = guardrails, sandbox (it can only touch what you allow); proof = unit test, linter (checked before it says done); context = project instructions file, agent skill, context window (it knows the project)
