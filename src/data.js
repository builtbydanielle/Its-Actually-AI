export const terms=[
{term:"Artificial Intelligence (AI)",def:"The simulation of human intelligence by computer systems — including learning, reasoning, problem-solving, perception, and language understanding.",cat:"Fundamentals"},
{term:"AI algorithms",def:"Computational procedures used to train models, recognize patterns, make predictions, plan actions, or generate outputs.",cat:"Fundamentals"},
{term:"Augmented intelligence",def:"A design philosophy treating AI as a tool to enhance human judgment rather than replace it.",cat:"Fundamentals"},
{term:"Automation",def:"Use of technology, software, or robotics to execute tasks with minimal human intervention.",cat:"Fundamentals"},
{term:"Cognitive computing",def:"Systems that mimic human thought to solve complex problems and deliver personalized recommendations.",cat:"Fundamentals"},
{term:"Narrow AI (Weak AI)",def:"AI designed for a single specific task. All commercially deployed AI as of 2026 is narrow AI.",cat:"AI Types"},
{term:"Artificial General Intelligence (AGI)",def:"A hypothetical AI that matches human-level cognitive ability across all domains — still theoretical as of 2026.",cat:"AI Types"},
{term:"Artificial Superintelligence (ASI)",def:"A hypothetical AI that surpasses human intelligence in every domain. Considered a long-term risk scenario.",cat:"AI Types"},
{term:"Embodied AI",def:"AI integrated into physical robots that interact with the world via sensors and actuators, enabling spatial reasoning.",cat:"AI Types"},
{term:"Machine learning (ML)",def:"A branch of AI where systems learn patterns from data and improve performance over time without explicit reprogramming.",cat:"ML Core"},
{term:"Supervised learning",def:"ML training on labeled datasets where the algorithm learns to map inputs to known outputs.",cat:"ML Core"},
{term:"Unsupervised learning",def:"ML on unlabeled data where the algorithm discovers hidden structure and patterns.",cat:"ML Core"},
{term:"Reinforcement learning (RL)",def:"ML where an agent learns by taking actions, receiving rewards or penalties, and optimizing for maximum cumulative reward.",cat:"ML Core"},
{term:"Semi-supervised learning",def:"ML combining small labeled datasets with large unlabeled ones, reducing annotation costs.",cat:"ML Core"},
{term:"Self-supervised learning",def:"Models generate their own training labels from data structure — the foundation of LLM pretraining.",cat:"ML Core"},
{term:"Transfer learning",def:"Reusing a model trained on one task as a starting point for a related task, cutting training time dramatically.",cat:"ML Core"},
{term:"Few-shot learning",def:"A model's ability to learn a new task from only a handful of examples.",cat:"ML Core"},
{term:"Zero-shot learning",def:"Performing a task the model was never explicitly trained on by generalizing from related knowledge.",cat:"ML Core"},
{term:"Federated learning",def:"Distributed ML where models train across many devices without centralizing raw data, reducing some privacy risks while still requiring additional safeguards.",cat:"ML Core"},
{term:"Contrastive learning",def:"Self-supervised training by comparing similar and dissimilar data pairs, foundational to models like CLIP.",cat:"ML Core"},
{term:"Overfitting",def:"When a model memorizes training data including its noise, performing poorly on unseen examples.",cat:"ML Core"},
{term:"Regularization",def:"Techniques to prevent overfitting by penalizing model complexity — L1/L2 penalties, dropout.",cat:"ML Core"},
{term:"Gradient descent",def:"An optimization algorithm that adjusts model parameters iteratively to minimize a loss function.",cat:"ML Core"},
{term:"Backpropagation",def:"The algorithm for training neural networks — computes gradients of loss with respect to each weight and propagates them backward.",cat:"ML Core"},
{term:"Loss function",def:"A measure of the gap between a model's predictions and ground truth, guiding training optimization.",cat:"ML Core"},
{term:"Embedding",def:"A dense numerical vector representing data where semantic similarity maps to geometric closeness.",cat:"ML Core"},
{term:"Feature engineering",def:"Using domain knowledge to create or transform input variables that improve model performance.",cat:"ML Core"},
{term:"Deep learning",def:"A subset of ML using neural networks with many layers to learn hierarchical representations — enabling breakthroughs in vision, language, and audio.",cat:"Deep Learning"},
{term:"Neural network",def:"A computational graph of interconnected nodes (neurons) in layers that learns patterns from data.",cat:"Deep Learning"},
{term:"CNN (Convolutional Neural Network)",def:"A neural network with convolutional layers that detect spatial patterns, commonly used in image recognition and computer vision.",cat:"Deep Learning"},
{term:"RNN (Recurrent Neural Network)",def:"Neural network for sequential data where previous outputs feed into current steps, enabling temporal memory.",cat:"Deep Learning"},
{term:"LSTM",def:"Long Short-Term Memory — an advanced RNN with gating mechanisms to selectively retain or discard information over long sequences.",cat:"Deep Learning"},
{term:"Transformer architecture",def:"A neural network architecture centered on attention mechanisms, enabling parallel training and powering most modern LLMs.",cat:"Deep Learning"},
{term:"Attention mechanism",def:"Dynamically weights the importance of different input parts when producing each output token.",cat:"Deep Learning"},
{term:"Self-attention",def:"A sequence attending to itself to compute relationships between all positions — the core transformer operation.",cat:"Deep Learning"},
{term:"Positional encoding",def:"Injects token position information into transformer inputs since the architecture has no inherent sequence order.",cat:"Deep Learning"},
{term:"Activation function",def:"A nonlinear function (ReLU, GELU, sigmoid) applied to neuron outputs that lets networks learn complex patterns.",cat:"Deep Learning"},
{term:"Dropout",def:"Randomly deactivates neurons during training to prevent co-adaptation and overfitting.",cat:"Deep Learning"},
{term:"Generative AI",def:"AI systems that produce new content — text, images, audio, video, code — by learning from training data distributions.",cat:"Generative AI"},
{term:"Large Language Model (LLM)",def:"A large model, usually transformer-based, pretrained on extensive data to process and generate language across diverse tasks.",cat:"Generative AI"},
{term:"Foundation model",def:"A large model trained on broad data that can be fine-tuned for many downstream tasks. GPT-4, Claude, Gemini, Llama are examples.",cat:"Generative AI"},
{term:"Multimodal model",def:"An AI model that processes and generates across multiple data types — text, images, audio, video.",cat:"Generative AI"},
{term:"Diffusion model",def:"A generative model that learns to reverse noise addition to produce images — used by Stable Diffusion and DALL-E 3.",cat:"Generative AI"},
{term:"GAN (Generative Adversarial Network)",def:"Two competing networks: a generator creating synthetic data and a discriminator distinguishing real from fake — trained adversarially.",cat:"Generative AI"},
{term:"VAE (Variational Autoencoder)",def:"A generative model encoding inputs to a probabilistic latent space and decoding samples into new outputs.",cat:"Generative AI"},
{term:"Autoregressive model",def:"Generates data one element at a time, conditioning each token on all prior tokens — the basis of GPT-style LLMs.",cat:"Generative AI"},
{term:"Text-to-image model",def:"Generates images from natural language descriptions (DALL-E, Midjourney, Stable Diffusion).",cat:"Generative AI"},
{term:"Text-to-video model",def:"Produces video from a text prompt or image input (Sora, Runway Gen-3).",cat:"Generative AI"},
{term:"Text-to-speech (TTS)",def:"Converts written text into natural-sounding spoken audio using neural vocoder models.",cat:"Generative AI"},
{term:"Speech-to-text (STT)",def:"Transcribes spoken audio into text — enabling voice interfaces, accessibility tools, and meeting transcription.",cat:"Generative AI"},
{term:"Code generation model",def:"An LLM specialized for generating, completing, explaining, and debugging source code.",cat:"Generative AI"},
{term:"Prompt",def:"The input text, instruction, or context provided to a language model to elicit a desired output.",cat:"LLM Concepts"},
{term:"Prompt engineering",def:"Crafting and iterating on prompts to reliably elicit accurate, useful outputs from AI models.",cat:"LLM Concepts"},
{term:"System prompt",def:"An instruction given to an LLM before the conversation begins, establishing behavior, persona, and constraints.",cat:"LLM Concepts"},
{term:"Context window",def:"The maximum text (in tokens) a model can process at once. Modern LLMs range from 8K to 1M+ tokens.",cat:"LLM Concepts"},
{term:"Token",def:"The basic unit LLMs process — roughly 3/4 of an English word. All input and output is tokenized.",cat:"LLM Concepts"},
{term:"Temperature",def:"A sampling parameter controlling output variability. Lower values are generally more consistent, while higher values are more varied; supported ranges differ by model and provider.",cat:"LLM Concepts"},
{term:"Hallucination",def:"When an AI model generates factually incorrect, inconsistent, or fabricated output with apparent confidence.",cat:"LLM Concepts"},
{term:"Grounding",def:"Connecting model outputs to verifiable external sources to reduce hallucination and improve factual accuracy.",cat:"LLM Concepts"},
{term:"RAG (Retrieval-Augmented Generation)",def:"Enhancing LLM outputs by retrieving relevant documents at inference time and including them in prompt context.",cat:"LLM Concepts"},
{term:"Fine-tuning",def:"Further training a pretrained model on a specific dataset to adapt it to a particular domain, task, or style.",cat:"LLM Concepts"},
{term:"RLHF",def:"Reinforcement Learning from Human Feedback — uses human preference ratings to fine-tune LLMs to produce preferred outputs.",cat:"LLM Concepts"},
{term:"Constitutional AI",def:"Anthropic's alignment technique where a model critiques and revises its own outputs according to a written set of principles.",cat:"LLM Concepts"},
{term:"Instruction tuning",def:"Fine-tuning on instruction-output pairs to teach a model to reliably follow diverse natural language directives.",cat:"LLM Concepts"},
{term:"LoRA",def:"Low-Rank Adaptation — inserts small trainable matrices into a frozen model, enabling fine-tuning with minimal compute.",cat:"LLM Concepts"},
{term:"QLoRA",def:"Quantizes the base model to 4-bit precision before LoRA fine-tuning — enabling training on consumer hardware.",cat:"LLM Concepts"},
{term:"Emergent behavior",def:"Capabilities appearing in large models at scale that were absent in smaller versions and not explicitly trained for.",cat:"LLM Concepts"},
{term:"Chain-of-thought prompting",def:"Eliciting step-by-step reasoning from a model by including reasoning examples or asking it to think step by step.",cat:"LLM Concepts"},
{term:"Reasoning model",def:"An LLM designed to use additional inference-time computation before answering, often improving performance on math, logic, and coding tasks.",cat:"LLM Concepts"},
{term:"In-context learning",def:"A model learning from examples provided in the prompt itself — no weight updates required.",cat:"LLM Concepts"},
{term:"Mixture of Experts (MoE)",def:"Architecture where different expert subnetworks activate for different inputs — enabling large capacity with manageable compute per token.",cat:"LLM Concepts"},
{term:"Knowledge distillation",def:"Training a smaller student model to mimic a larger teacher model, producing compact models retaining most capability.",cat:"LLM Concepts"},
{term:"Model quantization",def:"Reducing weight precision (32-bit → 4-bit) to decrease memory and compute with minimal accuracy loss.",cat:"LLM Concepts"},
{term:"Speculative decoding",def:"A smaller draft model proposes tokens and a larger model verifies them in parallel — speeding up inference.",cat:"LLM Concepts"},
{term:"Perplexity",def:"Measures how well a language model predicts a text sample — lower perplexity means higher probability assigned to observed text.",cat:"LLM Concepts"},
{term:"Benchmark",def:"A standardized evaluation task for comparing AI capabilities (MMLU, HumanEval, HELM, ARC, GPQA).",cat:"LLM Concepts"},
{term:"AI agent",def:"An AI system that perceives its environment, makes decisions, and takes multi-step actions autonomously to achieve goals.",cat:"Agents"},
{term:"Agentic AI",def:"AI operating autonomously over extended action sequences, using tools and APIs to accomplish complex tasks.",cat:"Agents"},
{term:"Tool use",def:"An LLM's ability to call external functions — search, code execution, APIs, databases — beyond text generation.",cat:"Agents"},
{term:"Function calling",def:"A structured mechanism allowing an LLM to invoke predefined tools with typed parameters for reliable system integration.",cat:"Agents"},
{term:"ReAct",def:"An agent framework interleaving reasoning and tool actions: think → act → observe → repeat until complete.",cat:"Agents"},
{term:"Multi-agent system",def:"Architecture where multiple AI agents collaborate or specialize to accomplish tasks too complex for a single agent.",cat:"Agents"},
{term:"MCP (Model Context Protocol)",def:"Anthropic's open protocol standardizing how AI agents connect to external tools, data sources, and services.",cat:"Agents"},
{term:"Computer use",def:"AI capability allowing models to interact with GUIs — clicking, typing, scrolling — to operate software as a human would.",cat:"Agents"},
{term:"Orchestrator agent",def:"An agent that decomposes high-level goals and delegates subtasks to specialized subagents.",cat:"Agents"},
{term:"AI alignment",def:"The challenge of ensuring AI systems pursue goals consistent with human values and intentions.",cat:"Safety & Alignment"},
{term:"AI safety",def:"The field focused on preventing AI from causing unintended harm — covering robustness, interpretability, and value alignment.",cat:"Safety & Alignment"},
{term:"Interpretability",def:"The degree to which humans can understand the internal mechanisms and decisions of an AI model.",cat:"Safety & Alignment"},
{term:"Mechanistic interpretability",def:"Reverse-engineering neural network computations to understand what specific circuits and features represent.",cat:"Safety & Alignment"},
{term:"Red teaming",def:"Adversarial testing of AI systems by humans or AI to identify harmful, biased, or unsafe outputs.",cat:"Safety & Alignment"},
{term:"Jailbreaking",def:"Using adversarial prompting techniques to bypass an AI model's safety guidelines.",cat:"Safety & Alignment"},
{term:"Prompt injection",def:"An attack embedding malicious instructions in external content that an AI agent processes, hijacking its behavior.",cat:"Safety & Alignment"},
{term:"Guardrails",def:"Constraints applied to AI systems via fine-tuning, classifiers, or runtime filters to prevent harmful outputs.",cat:"Safety & Alignment"},
{term:"Reward hacking",def:"When an RL agent exploits gaps between its proxy reward and the true objective to achieve unintended outcomes.",cat:"Safety & Alignment"},
{term:"Bias (AI)",def:"Systematic errors in AI outputs reflecting unfair prejudices present in training data or model design.",cat:"Safety & Alignment"},
{term:"Model collapse",def:"A failure mode where a model trained on AI-generated data progressively loses quality and diversity.",cat:"Safety & Alignment"},
{term:"Deepfake",def:"Synthetic media (video, audio, images) where a person's likeness is manipulated by AI to depict something they never did.",cat:"Safety & Alignment"},
{term:"GPU",def:"Graphics Processing Unit — the dominant hardware for AI training due to massively parallel matrix operations.",cat:"Infrastructure"},
{term:"TPU",def:"Tensor Processing Unit — Google's custom chip designed specifically for deep learning workloads.",cat:"Infrastructure"},
{term:"MLOps",def:"Machine Learning Operations — practices for deploying, monitoring, versioning, and maintaining ML models in production.",cat:"Infrastructure"},
{term:"Vector database",def:"A database optimized for storing and querying high-dimensional embeddings, often used for semantic search and RAG systems.",cat:"Infrastructure"},
{term:"Semantic search",def:"Retrieves results based on meaning and intent rather than exact keyword matching — powered by embeddings.",cat:"Infrastructure"},
{term:"Model serving",def:"Infrastructure for deploying trained ML models to handle real-time prediction requests at scale.",cat:"Infrastructure"},
{term:"Model card",def:"Documentation describing a model's intended uses, performance, limitations, and ethical considerations.",cat:"Infrastructure"},
{term:"Latency",def:"Time delay between sending a request to an AI model and receiving a response — critical for real-time applications.",cat:"Infrastructure"},
{term:"Edge AI",def:"Running AI inference directly on end devices (phones, sensors, cameras) rather than the cloud, reducing latency.",cat:"Infrastructure"},
{term:"Cloud computing",def:"Delivering computing services — storage, processing, databases — over the internet on demand.",cat:"Infrastructure"},
{term:"Data augmentation",def:"Generating additional training examples via transformations (cropping, flipping, paraphrasing) to improve robustness.",cat:"Data"},
{term:"Synthetic data",def:"Artificially generated data mimicking real data statistics — used when real data is scarce, private, or imbalanced.",cat:"Data"},
{term:"Training / Validation / Test split",def:"Dividing data into three sets: training (learns parameters), validation (tunes hyperparameters), test (final unbiased evaluation).",cat:"Data"},
{term:"Data drift",def:"Change in input data statistics over time that degrades deployed model performance.",cat:"Data"},
{term:"Knowledge graph",def:"A structured representation of entities and relationships used to ground AI systems with factual knowledge.",cat:"Data"},
{term:"Big data",def:"Extremely large, high-velocity, varied datasets that exceed the capacity of traditional data processing tools.",cat:"Data"},
{term:"NLP (Natural Language Processing)",def:"The field enabling computers to understand, interpret, and generate human language.",cat:"NLP"},
{term:"Named entity recognition (NER)",def:"Identifies and classifies entities in text (people, places, organizations) into predefined categories.",cat:"NLP"},
{term:"Sentiment analysis",def:"Classifies the emotional tone of text as positive, negative, or neutral.",cat:"NLP"},
{term:"BERT",def:"Bidirectional Encoder Representations from Transformers — Google's influential 2018 model that popularized deeply bidirectional transformer pretraining for NLP.",cat:"NLP"},
{term:"Word embeddings",def:"Dense vector representations where semantically similar words are geometrically close (Word2Vec, GloVe).",cat:"NLP"},
{term:"Tokenizer",def:"Converts raw text into tokens using a vocabulary map (BPE or WordPiece) for model input.",cat:"NLP"},
{term:"Computer vision",def:"The AI field enabling machines to interpret visual information from images and video.",cat:"Computer Vision"},
{term:"Object detection",def:"Locating and classifying multiple objects in an image with bounding boxes (YOLO, Faster R-CNN).",cat:"Computer Vision"},
{term:"Image segmentation",def:"Partitioning an image at the pixel level — semantic labels each pixel, instance segmentation distinguishes objects.",cat:"Computer Vision"},
{term:"OCR (Optical Character Recognition)",def:"Extracts text from images or scanned documents, converting visual text into machine-readable strings.",cat:"Computer Vision"},
{term:"Facial recognition",def:"Identifies or verifies individuals from facial features — with significant privacy and bias implications.",cat:"Computer Vision"},
{term:"Robotics",def:"Engineering discipline for designing and operating robots — increasingly powered by AI for perception and control.",cat:"Robotics"},
{term:"Cobots (collaborative robots)",def:"Robots designed to safely work alongside humans, augmenting workers rather than replacing them.",cat:"Robotics"},
{term:"RPA (Robotic Process Automation)",def:"Software automating repetitive digital tasks by mimicking human interactions with computer interfaces.",cat:"Robotics"},
{term:"Autonomous vehicles",def:"Cars, drones, and other vehicles using AI, sensors, and maps to perform some or all navigation tasks with varying levels of human oversight.",cat:"Robotics"},
{term:"Digital twin",def:"A real-time virtual replica of a physical system used to simulate, monitor, and optimize the physical counterpart.",cat:"Robotics"},
{term:"Recommendation system",def:"Predicts and surfaces content, products, or connections a user is likely to want.",cat:"Applications"},
{term:"Predictive analytics",def:"Using historical data and ML models to forecast future outcomes — sales, churn, demand, failure.",cat:"Applications"},
{term:"Anomaly detection",def:"Identifies data points deviating from expected patterns — used in fraud detection, security, and QA.",cat:"Applications"},
{term:"AI in drug discovery",def:"Deep learning predicting protein structures, identifying drug candidates, and simulating molecular interactions.",cat:"Applications"},
{term:"Precision medicine",def:"Using AI to analyze genomic and clinical data to tailor treatments to individual patients.",cat:"Applications"},
{term:"Smart grid",def:"Electricity network using AI to balance supply and demand, integrate renewables, and optimize distribution in real time.",cat:"Applications"},
{term:"AI ethics",def:"Applied ethics examining fairness, accountability, transparency, privacy, and societal impact of AI systems.",cat:"Ethics & Society"},
{term:"Explainability (XAI)",def:"Methods for making AI outputs or decision processes more understandable to people. Explanations may be legally required depending on the jurisdiction, industry, and way a system is used.",cat:"Ethics & Society"},
{term:"Differential privacy",def:"A mathematical privacy framework that adds calibrated randomness to limit how much an output can reveal about any one person's data.",cat:"Ethics & Society"},
{term:"AI governance",def:"Policies, regulations, and practices ensuring AI systems are safe, fair, and accountable.",cat:"Ethics & Society"},
{term:"Watermarking (AI content)",def:"Embedding imperceptible signals in AI-generated content to enable detection of synthetic media.",cat:"Ethics & Society"},
{term:"Carbon footprint (AI)",def:"Greenhouse gas emissions from training and running AI models — a growing concern as model scale increases.",cat:"Ethics & Society"},
{term:"Adversarial examples",def:"Inputs with imperceptible perturbations designed to fool ML models into confident wrong predictions.",cat:"Security"},
{term:"Data poisoning",def:"Injecting malicious training examples to corrupt a model's learned behavior.",cat:"Security"},
{term:"Cybersecurity (AI)",def:"Applying AI to detect and respond to cyber threats — and defending AI systems from adversarial attacks.",cat:"Security"},
{term:"Biometrics",def:"Identification or verification using physical or behavioral characteristics such as fingerprints, face, iris, or voice, sometimes analyzed with AI.",cat:"Security"},
];

export const deckConfig={"Fundamentals":{},"AI Types":{},"ML Core":{},"Deep Learning":{},"Generative AI":{},"LLM Concepts":{},"Agents":{},"Safety & Alignment":{},"Infrastructure":{},"Data":{},"NLP":{},"Computer Vision":{},"Robotics":{},"Applications":{},"Ethics & Society":{},"Security":{}};

export const topicContent={
  basics:{
    label:'How AI Works',
    html:`<div class="learn-h2">How AI Works</div>
    <div class="dark-box"><h3>The Core Concepts</h3><div class="learn-grid">
      <div><strong style="color:var(--text)">Model</strong><p style="font-size:13px;margin-top:4px;color:var(--text2)">A trained mathematical system that maps input to output.</p></div>
      <div><strong style="color:var(--text)">Training</strong><p style="font-size:13px;margin-top:4px;color:var(--text2)">Feeding large amounts of data so the model learns patterns.</p></div>
      <div><strong style="color:var(--text)">Parameters</strong><p style="font-size:13px;margin-top:4px;color:var(--text2)">Internal numbers storing what the model learned.</p></div>
      <div><strong style="color:var(--text)">Inference</strong><p style="font-size:13px;margin-top:4px;color:var(--text2)">Using the trained model to produce an answer.</p></div>
      <div><strong style="color:var(--text)">Tokens</strong><p style="font-size:13px;margin-top:4px;color:var(--text2)">Small chunks of text processed by language models.</p></div>
      <div><strong style="color:var(--text)">Context Window</strong><p style="font-size:13px;margin-top:4px;color:var(--text2)">How much information the model can consider at once.</p></div>
    </div></div>
    <div class="learn-grid">
      <div class="learn-card"><h4>What AI Is</h4><p>Software that learns patterns from data to make predictions, generate content, or classify information. An extremely advanced pattern engine — not a thinking being.</p></div>
      <div class="learn-card"><h4>What AI Does</h4><ul><li>Predict what is statistically likely</li><li>Imitate patterns it has seen before</li><li>Generate content even when wrong</li></ul></div>
      <div class="learn-card"><h4>What AI Does NOT Do</h4><ul><li>Think</li><li>Have human-like understanding</li><li>Feel emotion</li><li>Have intent or awareness</li></ul></div>
    </div>
    <div class="info-box"><h4>What This Means for You</h4><p><strong>Context window limits:</strong> AI has limited working memory. Summarize key points before pasting entire documents.</p><p style="margin-top:8px"><strong>Pattern recognition reality:</strong> AI excels at language and idea generation. It's more error-prone with numerical reasoning, factual recall, and multi-step logic. Validate anything requiring precision.</p></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Key Technical Concepts <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><div class="learn-grid">
      <div class="learn-card"><h4>Neural Networks</h4><p>Systems inspired by the human brain — interconnected nodes that process information in layers.</p></div>
      <div class="learn-card"><h4>Hallucinations</h4><p>When AI generates false information that sounds plausible. Always verify critical facts.</p></div>
      <div class="learn-card"><h4>AGI</h4><p>Artificial General Intelligence — hypothetical AI with human-level intelligence across all domains. Does not exist yet.</p></div>
      <div class="learn-card"><h4>LLM</h4><p>Large Language Model — trained on massive text data to generate human-like text, answer questions, write code. Examples: GPT-4, Claude, Llama.</p></div>
      <div class="learn-card"><h4>Fine-tuning vs RAG</h4><p><strong>Fine-tuning:</strong> Retraining a model on specific data. <strong>RAG:</strong> Giving the model a live knowledge base to search before answering.</p></div>
      <div class="learn-card"><h4>Few-shot &amp; Zero-shot</h4><p><strong>Few-shot:</strong> AI learns from 2–3 examples you provide. <strong>Zero-shot:</strong> AI performs tasks it was never explicitly trained on.</p></div>
    </div></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Learning Methods <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><div class="learn-grid">
      <div class="learn-card"><h4>Supervised Learning</h4><p>Learns from labeled examples.<br><strong>Example:</strong> Email spam detection</p></div>
      <div class="learn-card"><h4>Unsupervised Learning</h4><p>Finds patterns without labeled data.<br><strong>Example:</strong> Customer segmentation</p></div>
      <div class="learn-card"><h4>Reinforcement Learning</h4><p>Learns through rewards and penalties.<br><strong>Example:</strong> Game-playing AI, robotics</p></div>
    </div></div></div></div>`
  },
  types:{
    label:'Types of AI',
    html:`<div class="learn-h2">Types of AI</div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Generative AI <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><p style="font-size:14px;color:var(--text2);margin-bottom:0.75rem"><strong style="color:var(--text)">What it is:</strong> AI that creates new content from scratch.</p><ul style="margin-left:1.25rem;font-size:14px;color:var(--text2);line-height:1.8"><li>Generates text, images, audio, video, and code</li><li>Examples: ChatGPT, DALL-E, Midjourney, Claude</li></ul></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Machine Learning <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><p style="font-size:14px;color:var(--text2);margin-bottom:0.75rem"><strong style="color:var(--text)">What it is:</strong> Systems that learn patterns from data to make predictions.</p><ul style="margin-left:1.25rem;font-size:14px;color:var(--text2);line-height:1.8"><li>Outputs probabilities, not certainties</li><li>Powers recommendation engines, fraud detection</li></ul></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Deep Learning <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><p style="font-size:14px;color:var(--text2);margin-bottom:0.75rem"><strong style="color:var(--text)">What it is:</strong> ML using neural networks with many layers.</p><ul style="margin-left:1.25rem;font-size:14px;color:var(--text2);line-height:1.8"><li>Foundation for most modern AI breakthroughs</li><li>Powers facial recognition, voice assistants</li></ul></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Narrow AI <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><p style="font-size:14px;color:var(--text2);margin-bottom:0.75rem"><strong style="color:var(--text)">What it is:</strong> AI designed for one specific task. All AI in use today is Narrow AI.</p><ul style="margin-left:1.25rem;font-size:14px;color:var(--text2);line-height:1.8"><li>Cannot transfer skills to other domains</li><li>Examples: Chess AI, spam filters, voice recognition</li></ul></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Multimodal AI <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><p style="font-size:14px;color:var(--text2);margin-bottom:0.75rem"><strong style="color:var(--text)">What it is:</strong> AI that works across multiple data types simultaneously.</p><ul style="margin-left:1.25rem;font-size:14px;color:var(--text2);line-height:1.8"><li>Works across text, image, audio, video</li><li>Examples: GPT-4, Gemini, Claude</li></ul></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Agentic AI <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><p style="font-size:14px;color:var(--text2);margin-bottom:0.75rem"><strong style="color:var(--text)">What it is:</strong> AI that takes autonomous actions to achieve goals — not just responding to prompts.</p><ul style="margin-left:1.25rem;font-size:14px;color:var(--text2);line-height:1.8"><li>Can browse the web, run code, access databases</li><li>Works through multi-step tasks without constant human direction</li></ul></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Predictive AI <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><p style="font-size:14px;color:var(--text2);margin-bottom:0.75rem"><strong style="color:var(--text)">What it is:</strong> AI that classifies data or predicts outcomes.</p><ul style="margin-left:1.25rem;font-size:14px;color:var(--text2);line-height:1.8"><li>Used for fraud detection, credit scoring, recommendations</li><li>Analyzes existing data rather than creating new content</li></ul></div></div></div>`
  },
  models:{
    label:'Model Types',
    html:`<div class="learn-h2">Common AI Model Types</div>
    <div class="learn-grid">
      <div class="learn-card"><h4>Language Models (LLM)</h4><ul><li>Creates new content</li><li>Answers questions, writes code</li></ul><p style="margin-top:10px"><strong>Examples:</strong> GPT-4, Claude, Llama</p></div>
      <div class="learn-card"><h4>Image Models</h4><ul><li>Generate or analyze images</li><li>Object recognition</li></ul><p style="margin-top:10px"><strong>Examples:</strong> DALL-E, Midjourney, Stable Diffusion</p></div>
      <div class="learn-card"><h4>Audio Models</h4><ul><li>Text-to-speech, transcription</li><li>Music generation</li></ul><p style="margin-top:10px"><strong>Examples:</strong> ElevenLabs, Whisper</p></div>
      <div class="learn-card"><h4>Video Models</h4><ul><li>Create or analyze video</li><li>Built from image + motion models</li></ul><p style="margin-top:10px"><strong>Examples:</strong> Sora, Runway</p></div>
      <div class="learn-card"><h4>Embedding Models</h4><ul><li>Turn meaning into numbers</li><li>Power search and similarity</li></ul><p style="margin-top:10px"><strong>Used in:</strong> Semantic search, RAG systems</p></div>
      <div class="learn-card"><h4>Reasoning Models</h4><ul><li>Extended internal thinking traces</li><li>Better at math, logic, coding</li></ul><p style="margin-top:10px"><strong>Examples:</strong> o1, DeepSeek R1</p></div>
    </div>`
  },
  tools:{
    label:'Tools & Platforms',
    html:`<div class="learn-h2">AI Tools &amp; Platforms</div>
    <div class="info-box"><h4>Choose Your Tool</h4>
      <p><strong>For writing:</strong> Compare ChatGPT and Claude using the same real task, then choose based on output quality, privacy controls, and workflow fit.</p>
      <p style="margin-top:8px"><strong>For data:</strong> Use a tool that supports your file type and lets you verify its calculations and sources.</p>
      <p style="margin-top:8px"><strong>For images:</strong> Compare visual quality, editing control, commercial terms, and whether local processing matters to you.</p>
    </div>
    <div class="tool-grid">
      <div class="tool-card"><h4>ChatGPT</h4><p><strong>Often used for:</strong> General assistance, brainstorming, coding, research, and multimodal work</p></div>
      <div class="tool-card"><h4>Claude</h4><p><strong>Often used for:</strong> Writing, document analysis, coding, research, and detailed explanations</p></div>
      <div class="tool-card"><h4>Gemini</h4><p><strong>Often used for:</strong> Google-connected workflows, research, coding, and multimodal tasks</p></div>
      <div class="tool-card"><h4>Midjourney</h4><p><strong>Often used for:</strong> Stylized and artistic image generation</p></div>
      <div class="tool-card"><h4>Stable Diffusion</h4><p><strong>Often used for:</strong> Customizable image generation, local workflows, and fine-tuning</p></div>
      <div class="tool-card"><h4>Ollama</h4><p><strong>Often used for:</strong> Running supported open models locally or offline</p></div>
    </div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Running AI Locally with Ollama <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner">
      <div class="learn-grid">
        <div class="learn-card"><h4>Requirements</h4><ul><li>Memory needs depend on model size and quantization</li><li>Storage can range from a few gigabytes to much more</li><li>A supported modern computer; a capable GPU can improve speed</li></ul></div>
        <div class="learn-card"><h4>Getting Started</h4><p><strong>1.</strong> Download Ollama from ollama.com</p><p style="margin-top:6px"><strong>2.</strong> Run: <code style="background:var(--surface3);padding:2px 6px;border-radius:4px;font-size:12px">ollama run llama3</code></p><p style="margin-top:6px">No API keys, no accounts needed.</p></div>
      </div>
      <div class="bad-box" style="margin-top:12px"><h4>When NOT to run locally</h4><p>You need best-in-class quality, lack powerful hardware, or want zero setup.</p></div>
      <div class="good-box"><h4>When local makes sense</h4><p>Offline access, greater control over data handling, experimentation, or building AI apps. Local processing still requires appropriate device and workplace security.</p></div>
    </div></div></div>`
  },
  practical:{
    label:'Practical Use',
    html:`<div class="learn-h2">Practical Applications</div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Common Use Cases <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><div class="learn-grid">
      <div class="learn-card"><h4>Content Creation</h4><p>Blog posts, social media, email copy, product descriptions, creative writing</p></div>
      <div class="learn-card"><h4>Data Analysis</h4><p>Trend identification, data summarization, insights extraction, predictions</p></div>
      <div class="learn-card"><h4>Coding Assistance</h4><p>Code generation, debugging, documentation, refactoring</p></div>
      <div class="learn-card"><h4>Customer Service</h4><p>Chatbots, automated responses, sentiment analysis, ticket routing</p></div>
      <div class="learn-card"><h4>Research</h4><p>Information synthesis, literature review, hypothesis generation</p></div>
      <div class="learn-card"><h4>Design &amp; Creative</h4><p>Image generation, logo design, mockups, concept art</p></div>
    </div></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">AI in Marketing <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><div class="learn-grid">
      <div class="learn-card"><h4>Personalization</h4><p>Dynamic content, personalized campaigns, product recommendations</p></div>
      <div class="learn-card"><h4>Content Generation</h4><p>Ad copy, social posts, landing pages, email sequences, SEO content</p></div>
      <div class="learn-card"><h4>Customer Segmentation</h4><p>Audience clusters, predictive lead scoring, behavior-based targeting</p></div>
      <div class="learn-card"><h4>Predictive Analytics</h4><p>Forecast trends, customer lifetime value, churn prediction</p></div>
      <div class="learn-card"><h4>Chatbots &amp; Support</h4><p>24/7 engagement, lead qualification, automated FAQ</p></div>
      <div class="learn-card"><h4>Marketing Automation</h4><p>Workflow optimization, smart scheduling, A/B test analysis</p></div>
    </div></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Prompt Engineering Basics <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner">
      <div class="dark-box"><h3>The Formula</h3><ul><li><strong>Be Specific:</strong> Clear, detailed requests get better results</li><li><strong>Provide Context:</strong> Share relevant, non-sensitive background information</li><li><strong>Use Examples:</strong> Show the AI what you want</li><li><strong>Set Constraints:</strong> Specify length, tone, format, style</li><li><strong>Ask for Support:</strong> Request sources, assumptions, checks, or a concise rationale when useful</li><li><strong>Define the Goal:</strong> Explain the audience and intended outcome</li><li><strong>Iterate:</strong> Refine based on responses</li></ul></div>
      <div class="step-box" style="margin-top:12px"><h4>Step 1 — Clear Goal</h4><p>Ask yourself: "What specific outcome do I want?" before typing anything.</p></div>
      <div class="step-box"><h4>Step 2 — Context</h4><p>Give the AI relevant background. The more it knows about your situation, the better it helps.</p></div>
      <div class="step-box"><h4>Step 3 — Format &amp; Constraints</h4><p><em>"Write this as a 2–3 paragraph email. Professional tone. Under 150 words."</em></p></div>
      <div class="step-box"><h4>Step 4 — Refine</h4><p>First output is rarely perfect. Ask for adjustments: <em>"Make it warmer" / "Remove the second paragraph."</em></p></div>
      <div class="step-box"><h4>Step 5 — Always Verify</h4><p>Never publish AI output without reviewing it. Make it yours.</p></div>
    </div></div></div>`
  },
  tips:{
    label:'Tips & Advice',
    html:`<div class="learn-h2">Tips &amp; Advice</div>
    <div class="warn-box"><h4>Biggest Mistake People Make</h4><p><strong>Treating AI like Google.</strong> AI predicts answers from patterns, not always from a live database of confirmed facts. It can sound completely certain and still be totally wrong. Always verify anything important.</p></div>
    <div class="warn-box"><h4>When NOT to Use AI</h4><ul><li><strong>Legal documents:</strong> Probably best to keep a human attorney around</li><li><strong>Medical advice:</strong> "Sounds right" isn't good enough for health decisions</li><li><strong>Financial projections:</strong> AI doesn't understand market context or nuance</li><li><strong>Crisis communications:</strong> Wrong tone can amplify problems</li></ul></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">Common Mistakes to Avoid <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><div class="learn-grid">
      <div class="learn-card"><h4>Treating Every Answer Like a Verified Search Result</h4><p>Some AI tools can search or retrieve sources, while others answer primarily from model training. Either way, verify dates, statistics, quotations, and technical claims against reliable sources.</p></div>
      <div class="learn-card"><h4>Accepting the First Response</h4><p>AI can do better with guidance. Ask for adjustments rather than starting over.</p></div>
      <div class="learn-card"><h4>Being Too Vague</h4><p>AI doesn't know your context unless you provide it. The more specific you are, the better the results.</p></div>
      <div class="learn-card"><h4>Trusting Without Verifying</h4><p>AI makes mistakes confidently. Always fact-check important information before using it.</p></div>
      <div class="learn-card"><h4>Using It for Everything</h4><p>Some tasks are faster to do yourself. AI is best for complex, time-consuming, or creative work.</p></div>
      <div class="learn-card"><h4>Ignoring Hallucinations</h4><p>AI can cite fake sources and invent statistics. If it sounds too perfect, check it.</p></div>
    </div></div></div></div>
    <div class="expandable"><button type="button" class="expandable-header" aria-expanded="false">AI Limitations to Know <span class="expandable-toggle" aria-hidden="true">+</span></button><div class="expandable-body"><div class="expandable-inner"><div class="learn-grid">
      <div class="learn-card"><h4>Knowledge Cutoffs</h4><p>Models only know information up to their training date. Ask about recent events and you may get outdated or fabricated answers.</p></div>
      <div class="learn-card"><h4>Reasoning Is Uneven</h4><p>Models can perform multi-step reasoning but still make basic logical errors, rely on faulty assumptions, or produce an unsupported explanation.</p></div>
      <div class="learn-card"><h4>Math &amp; Logic Struggles</h4><p>Complex calculations can produce confident errors. Always verify numerical results independently.</p></div>
      <div class="learn-card"><h4>Context Limits</h4><p>Models can only process a limited amount of text at once. Very long conversations or documents may get "forgotten."</p></div>
      <div class="learn-card"><h4>No Real-Time Data</h4><p>Without search tools, AI doesn't know current events, stock prices, or today's news.</p></div>
      <div class="learn-card"><h4>Confident When Wrong</h4><p>AI doesn't know what it doesn't know. It will answer with equal confidence whether it's right or completely wrong.</p></div>
    </div></div></div></div>`
  },
  ethics:{
    label:'Ethics & Responsibility',
    html:`<div class="learn-h2">Ethics &amp; Considerations</div>
    <div class="warn-box"><h4>Privacy</h4><p>Data handling differs by provider, product, account type, and settings. Check the applicable policy and workplace rules before use. Never enter passwords, protected personal information, or confidential business material without authorization and appropriate safeguards.</p></div>
    <div class="warn-box"><h4>Copyright &amp; Ownership</h4><p>In the United States, purely AI-generated material is not protected by copyright, while qualifying human-authored expression, creative arrangement, and substantial human modifications may be protected. Copyright, ownership, and usage rights can differ by country and platform terms, so check before commercial use.</p></div>
    <div class="warn-box"><h4>Bias &amp; Fairness</h4><p>AI systems can amplify biases from training data — especially in hiring, lending, or medical decisions. Always review outputs for unfair or discriminatory content.</p></div>
    <div class="warn-box"><h4>Deepfakes &amp; Misinformation</h4><p>AI can generate convincing false information at scale. Synthetic media can deceive. Always verify from multiple reliable sources.</p></div>
    <div class="warn-box"><h4>Environmental Impact</h4><p>Training and operating AI systems can require substantial electricity and water, but the impact varies widely by model size, hardware, data center, energy source, and usage volume.</p></div>
    <div class="warn-box"><h4>Job Displacement</h4><p>Focus on skills that complement AI: creativity, critical thinking, emotional intelligence, and judgment.</p></div>
    <div class="dark-box" style="margin-top:1.5rem"><h3>Best Practices</h3><ul>
      <li><strong>Always Verify:</strong> Fact-check critical information before using it.</li>
      <li><strong>Protect Privacy:</strong> Check data policies, settings, and workplace rules before entering sensitive information.</li>
      <li><strong>Be Transparent:</strong> Acknowledge AI use in professional and academic settings.</li>
      <li><strong>Check for Bias:</strong> Review outputs for discriminatory content.</li>
      <li><strong>Keep Humans in the Loop:</strong> Maintain oversight for important decisions.</li>
      <li><strong>Stay Informed:</strong> AI capabilities and regulations evolve rapidly.</li>
    </ul></div>`
  }
};

export const qTypes=['define','reverse','category'];

export const livingPalettes={
  auroraBlossom:{
    label:'Aurora Blossom',
    colors:['#193153','#0B5777','#8E65C9','#EB96FF','#F9D4E0','#EB96FF'],
    darkest:'#193153',
    deep:'#0B5777',
    primary:'#6F4DA6',
    accent:'#EB96FF',
    highlight:'#F9D4E0',
    surface:'#FFF8FC',
    surface2:'#FCECF7',
    ink:'#193153',
    inkSoft:'#59657C',
    muted:'#7F8196',
    primaryText:'#6F4DA6',
    mutedText:'#59657C',
    control:'#6F4DA6'
  },
  arcticDepths:{
    label:'Arctic Depths',
    colors:['#193546','#065B98','#1B7FDC','#0DBBD3','#BDEFF5','#1B7FDC'],
    darkest:'#193546',
    deep:'#065B98',
    primary:'#1B7FDC',
    accent:'#0DBBD3',
    highlight:'#BDEFF5',
    surface:'#F4FCFE',
    surface2:'#E4F7FB',
    ink:'#193546',
    inkSoft:'#526C7A',
    muted:'#7892A0',
    primaryText:'#065B98',
    mutedText:'#526C7A',
    control:'#065B98'
  },
  jadeHorizon:{
    label:'Jade Horizon',
    colors:['#1A5140','#288760','#5CA87C','#B7E5BA','#E6F6E8','#5CA87C'],
    darkest:'#1A5140',
    deep:'#288760',
    primary:'#5CA87C',
    accent:'#78C799',
    highlight:'#B7E5BA',
    surface:'#F5FCF7',
    surface2:'#E6F6E9',
    ink:'#1A5140',
    inkSoft:'#547266',
    muted:'#799489',
    primaryText:'#246F50',
    mutedText:'#547266',
    control:'#246F50'
  },
  roseSunrise:{
    label:'Rosé Sunrise',
    colors:['#8F263D','#D62E3E','#F04D63','#E888D1','#F7C7D9','#F04D63'],
    darkest:'#8F263D',
    deep:'#D62E3E',
    primary:'#F04D63',
    accent:'#E888D1',
    highlight:'#F7C7D9',
    surface:'#FFF7FA',
    surface2:'#FCE8EF',
    ink:'#672135',
    inkSoft:'#80586A',
    muted:'#A07889',
    primaryText:'#8F263D',
    mutedText:'#80586A',
    control:'#8F263D'
  },
  slate:{
    label:'Slate',
    colors:['#1C202A','#3B4256','#5A6275','#9BA0AD','#DCE0E6','#F4F6F8'],
    darkest:'#1C202A',
    deep:'#3B4256',
    primary:'#5A6275',
    accent:'#9BA0AD',
    highlight:'#DCE0E6',
    surface:'#F6F7F9',
    surface2:'#E8EBF0',
    ink:'#1C202A',
    inkSoft:'#4F5666',
    muted:'#778091',
    primaryText:'#3B4256',
    mutedText:'#4F5666',
    control:'#3B4256'
  }
};
