---
title: "Five days of re:Invent 2026"
dek: "Eighteen sessions in Vegas."
date: 2026-12-15
location: "AWS re:Invent · Las Vegas"
cover: /blog/reinvent-2026/expo-floor-cover.jpg
coverAlt: "The re:Invent expo floor"
tags: [aws, agents, inference, databases]
---

I spent the first week of December 2026 at AWS re:Invent, walking through winding carpeted corridors and shuttle-bussing between hotel ballrooms and conference centres of the Vegas Strip. Over five days of the conference I sat in on eighteen sessions and hurriedly typed down my thoughts in [Obsidian](https://obsidian.md). What follows is a more readable form of my notes - tidied up and arranged day by day.  I have supplied a list of the talks at the end for the curious, with YouTube links to the recordings where they are available.

I focussed my time primarily on the talks on productionising LLMs. By Friday afternoon, one idea in particular had come up so frequently that it felt like the week's unofficial theme, across the talks from engineers and solutions architects and keynotes from the C-suite.  

In short, an LLM is a probabilistic component.  The engineering worth studying as we head into 2027 (I think!) is the deterministic apparatus that you build around the model itself: the schedulers that keep accelerators busy, the VMs that keep sessions apart, and the policies that decide what each agent can do (and when).

```gallery
/blog/reinvent-2026/paris-arch.jpg | Paris Las Vegas on a quiet Saturday morning
/blog/reinvent-2026/venetian-piazza.jpg | The Venetian's indoor piazza under its painted sky
/blog/reinvent-2026/bellagio-lobby.jpg | The Bellagio lobby and its glass ceiling
/blog/reinvent-2026/caesars-billboard.jpg | A billboard outside Caesars Palace
/blog/reinvent-2026/wynn-bar-parasol.jpg | Bar Parasol at the Wynn
/blog/reinvent-2026/wynn-tower.jpg | The Wynn tower on a clear afternoon
/blog/reinvent-2026/strip-night.jpg | The Strip after dark
```

## Monday

### Voice agents behind your own firewall

After finding my way from the MGM Grand monorail station, through the maze out of the hotel and carpark, a quality cooked breakfast in the warehouse-esque dining hall awaited.  

The week then began at 9 am with ElevenLabs and a live voice agent booking flights. This impressive consumer app demo involved a fictional and markedly impatient caller.  It checked his loyalty status, decided whether to waive a baggage fee and carried on gracefully despite persistent interruptions and verbal abuse.  It effectively demonstrated tool calling to great effect for the end user. The case put forward by the ElevenLabs FDE was that people warm to a voice far more readily than a chat window. An agent never gets flustered, and no human has to deal with the emotional difficulty of an abusive caller.

The deployment mechanisms for AWS-based customers involves speech recognition (STT), speech synthesis (TTS), turn-taking, and orchestration models that run inside a customer's own VPC, packaged as containers.  This offering is available on AWS Marketplace, and the primary attraction for enterprises is that no new third party (i.e. ElevenLabs) ever handles the audio.  

In the questions afterwards someone asked about slow tool calls, and how that is managed smoothly by their software - the FDE's response: fill the pause with a holding pattern.  This could be a short progress update, visuals or other vocalisations to fill the time - an interesting UX / HCI challenge for 2026.

### Amazon Bedrock's infrastructure under the hood

This was my favourite session of the week.  It built up the problem of serving large models to millions of callers.  This was a level 500 (distinguished) talk with a Distinguished Engineer and VP as the speaker - Anthony Liguori.  His team rebuilt a critical part of this engine with Kiro, AWS's agentic coding tool: [six senior engineers shipped about 100,000 lines of Rust in 76 days](https://kiro.dev/case-studies/bedrock/), work first scoped for thirty engineers over twelve to eighteen months.

Inference has two phases with conflicting demands: prefill reads the whole prompt at once and keeps the GPU's units fully occupied, whilst decode produces one token at a time and spends most of its effort fetching from memory while those same units sit idle.  For a good explainer, see [the chapter on inference mechanics](https://www.baseten.co/inference-engineering/book/02-models/llm-inference-mechanics/) in Baseten's free book _Inference Engineering_.  When you put both of these functions on one machine then they effectively block each other, with a long prompt holding up everyone else's output.  The remedy?  So-called [_disaggregation_](https://www.baseten.co/inference-engineering/book/05-techniques/disaggregation/): with separate fleets of nodes for prefill and decode with requests batched continuously on the decode side.

The routing system was subtler and more complex than vanilla load balancing, where something like an Application Load Balancer on AWS spreads requests evenly across hosts in a round robin. Even spreading ignores the prompt cache. Most requests begin with a long shared prefix, such as a system prompt, a set of documents or the conversation so far, and a host that has already processed that prefix can reuse the work instead of computing it again. Bedrock therefore routes requests to hosts that already hold their prefix, so a shared prefix is computed once and every request after it starts from there. Taken too far this creates hot spots: a customer who sends thousands of requests sharing one long prefix would all land on a single host. So Bedrock deliberately allows a small, controlled rate of cache misses, which copies popular prefixes onto more hosts and spreads the load across the fleet. The chapter on [caching](https://www.baseten.co/inference-engineering/book/05-techniques/caching/) in _Inference Engineering_ explains prefix caching and cache-aware routing well.

Under heavy load a system like this can tip into collapse. As hosts fill up, requests spill onto hosts that lack their prefix, each of those costs a full recomputation, and the extra work slows the fleet further, so every request costs more than the last. Shedding load early and deliberately protects the work that matters, an idea AWS explains in its Builders' Library article [Using load shedding to avoid overload](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/).

Capacity planning made up the rest of the hour. New models arrive constantly, their weights take minutes to load and demand can move to a newcomer within days of its release. Reactive autoscaling copes badly with all of that. Bedrock replaced it with a planner that scores the shape of the fleet against demand forecasts and proposes better arrangements, weighing the cost of moving hosts from one model to another. I came away with a much clearer picture of what sits behind the latency figures I see from an API.

### Tencent Games on SageMaker HyperPod

Tencent, the developer of PUBG and Honor of Kings, is used to building systems that operate at scale, serious scale ([100 million players a day](https://techcrunch.com/2020/11/01/tencent-claims-record-100m-daily-users-on-mobile-game-honor-of-kings)).  They have a dedicated voice AI team that builds real-time translation and voice-controlled teammates for its games. That means recognising speech through cheap microphones over the sound of gunfire in many languages, whilst the slang shifts with every region.  They settled on one platform with the same building blocks in every region, and they sized their quotas and capacity for the scale they meant to reach well before they needed it.  It was an effective demonstration of the power of SageMaker HyperPod, which can run thousands of GPUs in a single cluster and scale up and down quickly.

### Trusting agents in production: end-to-end security on AgentCore

The afternoon's security-focussed session followed an imaginary payments agent with three tools: read an invoice, check the payee and transfer the money. 

Its premise was that you cannot easily write policy for software whose path is decided at runtime, so the guarantees have to come from the platform around it.

Each session runs in its own Firecracker microVM. The agent acts for the user through delegation, carrying a token that names both of them, so the audit log records which one acted and the agent's permissions stay narrower than the user's. Every tool call passes through a gateway that the agent cannot route around, and policies written in Cedar decide what it may do. A newer policy language called Dogwood adds rules that can look back over what has already happened in a session. A customer then described giving each of its own customers an isolated agent session, which limits the damage any single compromise can do.

![Slide showing two Firecracker microVMs for two users, each with its own kernel, memory and filesystem and nothing shared](/blog/reinvent-2026/slide-one-session-one-microvm.jpg "One session per microVM")

## Tuesday

### Inside the AgentCore Runtime virtualisation architecture with Marc Brooker

Distinguished Engineer and VP Marc Brooker spent time digging into the microVM infrastructure underlying AgentCore runtime.  His initial point was that isolation should belong to the infrastructure because agent harnesses change far too often to be trusted as a security boundary themselves.

Booting a fresh virtual machine for each session is slow, so instead of keeping a warm pool of idle machines, the runtime restores sessions from memory snapshots. These snapshots form a tree in which each child inherits its parent's pages.  Pages are fetched lazily from S3 Express the first time a session touches them, which turns what would be an expensive memory bill into a far cheaper storage one.

Placement matters also.  Pairing workloads whose busy hours never coincide gives each host a steady load and leads to a consistent demand pattern.  Every guest is treated as an active adversary.  An ordinary process talks to the Linux kernel through an enormous syscall surface (a serious risk), whilst a Firecracker guest talks to its own kernel and sees very little of the host.  He emphasised the strength of virtualisation as one of the best security tools available, especially given [the events of summer 2026](https://openai.com/index/hugging-face-incident-and-the-road-ahead/).

### nanochat on Trainium

A code talk ported Andrej Karpathy's nanochat to Trainium. nanochat trains a small ChatGPT-style model from scratch on a single eight-GPU node in a few hours. The port amounted to little more than changing the device and compiling with the Neuron backend. The code is on GitHub at [jlonge4/nanochat-neuron](https://github.com/jlonge4/nanochat-neuron).

### Twenty years of cloud architecture

Colm MacCárthaigh, who leads the EU Sovereign cloud at AWS, traced the ideas that have made the cloud possible at scale - approximately 20 years on from its initial appearance. He started with photos of himself in a mid-2000s job, locked in debugging amid towering data centre racks, no doubt to show how things were done before cloud computing arrived.

![Timeline from 2006 to 2026 marking eventual consistency, autoscaling, infrastructure as code, recovery-oriented computing, serverless, containerisation and agentic systems](/blog/reinvent-2026/slide-twenty-years-timeline.jpg "Twenty years of cloud architecture, from eventual consistency to agents")

He began with virtualisation and the LAMP stack (he worked as a contributor to Apache in that era) and moved on to REST and idempotency.  S3 and EC2 each found ways to make a repeated request safe, and where that is impossible you are left with the slower machinery of multi-phase commit.  Eventual consistency defined the early years.  A notable S3 outage in 2008 helped make fault isolation a guiding principle in the architecture of AWS, with regions and Availability Zones growing from this principle.  Today, customers expect strong consistency out of the box.

Autoscaling, in his words, is an engineering control system that should scale up *quickly* and down *cautiously*.  The related concept of recovery-oriented computing means stopping the bleeding before you diagnose anything.  He closed on what he sees as the next architectural pattern, the control loop for agents: again drawing upon engineering concepts such as the PID controller.

## Wednesday

### Neurosymbolic AI and provable security with Byron Cook

Byron Cook, Distinguished Scientist and UCL professor, opened Wednesday with a talk on neurosymbolic AI - which was explicitly called out in Matt Garman's keynote earlier in the week.  He drew upon the history of AI as a whole to describe the meeting of formal logic and neural networks. Interestingly, AWS has leaned on automated reasoning to harden and fault-proof its services for years.  It sits, for example, behind IAM Access Analyzer and the code that evaluates IAM policies.  This code runs [over a billion times per second](https://aws.amazon.com/blogs/security/an-unexpected-discovery-automated-reasoning-often-makes-systems-more-efficient-and-easier-to-maintain/) and is formally proven correct.  He talked about the concept of soundness in logic, and how they try to incorporate this into their ways of working on the automated reasoning teams at AWS.

The same techniques now check language models themselves: automated reasoning checks in Bedrock Guardrails verify model output, and AgentCore Policy builds on Dogwood, which can express rules over time.  Similar technology powers the newly announced service, [AWS Greenlight](https://aws.amazon.com/greenlight/), and [Project C2](https://aws.amazon.com/ai/agentic-ai/c2/) applies proofs to code itself to find bugs that models miss.

![Slide filled with 99.9% multiplied many times over, ending in a 90.4% success rate](/blog/reinvent-2026/slide-errors-compound.jpg "Why small error rates matter once an agent takes many steps")

### Autonomous defence at Visa

Members of Visa's security team argued that when attackers are using swarms of agents, defence has to move at machine speed.  Now, the bottleneck has shifted from finding weaknesses in code to validating the fixes at pace.  They described building a single live map of their cloud estate, with agents that can read widely across it but act only through narrow and pre-approved paths.  In this system, humans remain in the loop wherever stakes are highest.

```gallery
/blog/reinvent-2026/wynn-corridor.jpg | Between sessions in the Wynn convention corridors
/blog/reinvent-2026/strip-dusk.jpg | The Strip at dusk from a walkway outside the Wynn
/blog/reinvent-2026/lounge.jpg | One of the conference lounges
/blog/reinvent-2026/venue-lounge.jpg | A lounge with the palms of the Strip beyond the glass
```

### Self-healing data pipelines

A session on data engineering showed how a lakehouse with a catalogue, versioned Iceberg tables and data quality rules gives an agent what it needs to mend a broken pipeline: something to read, something to undo and a check to run again. The agent diagnoses the failure and proposes a fix in a development environment. A person reviews the change and ships it.

![Slide of a self-correcting pipeline in four stages: detect, diagnose, remediate and verify](/blog/reinvent-2026/slide-self-correcting-pipeline.jpg "Detect, diagnose, remediate, verify")

### Evaluations and observability

A code talk made the case for moving observability earlier, running the same evaluations against an agent on a laptop and in staging that will later watch over it in production. The speakers encouraged us to install the [Amazon CloudWatch Omni](https://aws.amazon.com/cloudwatch/omni/) extension for VS Code and use it to trace and evaluate VegasEats, a multi-agent restaurant advisor for the Strip. Five agents built with LangGraph, Strands and CrewAI work together to find, filter and recommend restaurants, and Omni follows every request from the chat window through each agent and model call. The sample application is on GitHub at [sunkavar/multi-agent-ai-observability-evals-sample](https://github.com/sunkavar/multi-agent-ai-observability-evals-sample).

![Infinity loop diagram with pre-production steps (build, observe, on-demand evals, CI/CD eval gates) on one side and production steps (deploy, observe, online evals, feedback loop) on the other](/blog/reinvent-2026/slide-agent-observability-loop.jpg "The same evaluations run before and after deployment")

## Thursday

Mindful that I wanted a broader week than just agents, I spent Thursday diving into databases and storage, with a brief break for some work that AWS ProServe completed for the US Army.

### What a DynamoDB bill is made of: cost optimisation

Thursday opened with a tour of what drives the cost of DynamoDB. Capacity and storage account for most of it, and both depend heavily on item size. They started with the basics that anyone who has completed the [AWS Developer Associate certification](https://aws.amazon.com/certification/certified-developer-associate/) will be familiar with - reads are billed in 4 KB units and writes in 1 KB units, so long attribute names, strings where numbers would do and uncompressed values all cost money.

Rick Houlihan's [single table design](https://www.youtube.com/watch?v=HaEPXoXVf2k) was discussed as good practice.

One query that fetches what you need beats many individual reads. A secondary index earns its keep for a genuine access pattern, while a rare one is often cheaper served by a scan. For vector search, project only what the results need and never copy embeddings into a secondary index.

![Slide titled "Vector indexes" asking how to keep vector search costs down in DynamoDB, with advice to project only what results need, use a partition key and keep embeddings out of secondary indexes](/blog/reinvent-2026/slide-dynamodb-vector-indexes.jpg "Keeping vector search cheap in DynamoDB")

The rest was a matter of matching features to workloads: on-demand capacity by default, the Standard-IA table class once storage dominates, TTL for data with a known lifespan and reserved capacity for steady traffic.

### Transactions in Aurora DSQL

The Aurora DSQL team dived deep into how they pulled off something genuinely hard: a relational database with full SQL transactions distributed across several regions. At that scale you would normally expect a NoSQL store such as DynamoDB or Cassandra, which give up much of SQL's flexibility to get there.

![Slide titled "Aurora DSQL in 2026" listing 56 features shipped, 11 new AWS Regions, up to 50% higher write throughput and active-active clusters across continents](/blog/reinvent-2026/slide-dsql-2026.jpg "A year of Aurora DSQL")

The talk made a good companion to the chapter on transactions in [_Designing Data-Intensive Applications_](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html). I have been working through the second edition in print and on audio to make the ideas stick.

### Cyber-defence agents for the US Army

An AWS ProServe team described a system that helps US Army security analysts keep pace with a flood of security alerts - similar to the Visa case described above.

### Apache Iceberg v4

The final talk of the day came from two AWS engineers who work on Apache Iceberg, the open-source table format that lets engines such as Spark, Trino and Athena treat files in object storage as database tables. They traced how the format has grown, from atomic commits and time travel in its first version to row-level deletes and richer data types in the second and third. Version 4, still in development, overhauls how a table keeps track of its own files. Tables should cope with far more frequent writes, update a single column without rewriting whole rows and move between locations more easily. Each version builds on the last, so upgrading changes only the metadata and leaves the data alone. It will be some time before the new version is widely supported.

![Slide titled "Iceberg table spec evolution" showing four versions: v1 analytic tables (2017 to 2020), v2 row-level deletes (2021), v3 extended types and capabilities (2025) and v4 metadata structure and representation (in development)](/blog/reinvent-2026/slide-iceberg-spec-evolution.jpg "Four versions of the Iceberg table format")

## Friday

### Evaluating AI safety with formal guarantees

Friday began with Qian Hu of Amazon making the case for certifying models instead of benchmarking them. Benchmarks replay a fixed set of attack prompts. The method presented, C3LLM, samples whole conversations from a defined distribution and puts a statistical bound on how likely a model is to give a catastrophic answer, such as help with a bioweapon or a cyberattack. Every frontier model tested carried real risk over multi-turn conversations, though the spread was wide. Claude Sonnet 4 and Amazon's Nova Premier came out safest, while DeepSeek-R1's lower bound passed 70% for cybercrime.

For more info, see [the paper](https://arxiv.org/abs/2510.03969) and [GitHub repo](https://github.com/uiuc-focal-lab/C3LLM).

### Which customisation compute?

My penultimate session dealt with the moment a prototype built on a frontier model meets production traffic and the (potentially substantial) bill arrives. A small model fine-tuned on your own data can match or beat a far larger one on narrow tasks at a fraction of the cost and latency, but only when appropriately fine-tuned.

The speakers laid out a sequence of decisions to confirm that fine-tuning is a suitable path. Initially, confirm that a base model actually falls short on your own evaluations. Then choose a technique such as supervised fine-tuning, DPO or reinforcement learning for fine-tuning, and the smallest model that clears the bar.  Only then choose the compute, from serverless options for quick projects, to training jobs and HyperPod for larger ones.

They demonstrated impressive results from a fine-tuned 0.6B parameter model that beat Haiku 5.5 on a basic classification task for tickets.  Fine-tuning the model cost just $0.34. Running it cost $22 per million tickets against $473 for Haiku 5.5, which the slide below puts at 21.5 times cheaper.  I would be very interested to try fine-tuning a small model for narrow tasks on SageMaker AI's serverless in the future.

![Slide comparing a fine-tuned 0.6B model with Claude Haiku 5.5 on ticket routing: 1.4 times faster per ticket, 21.5 times cheaper per million tickets, and 99.5% against 97% accuracy](/blog/reinvent-2026/slide-fine-tuned-vs-haiku.jpg "A fine-tuned 0.6B model against Haiku 5.5 on ticket routing")

### ECS deployment failures and AWS Ops Agent

The final session of the week was an effective demonstration of the AWS Ops Agent, which is AWS' own attempt at an automated agentic SRE.  On the expo floor, multiple startups demonstrated their own offering of a similar idea.  Their competition is the Ops Agent itself, which is straightforward to enable on AWS.  In this talk, running the Ops Agent to autonomously debug and remediate ECS deployment failures at pace was shown to be effective.  The agent can diagnose the problem, propose a fix and roll it out with human approval - a clear example of agentic AI improving the productivity and responsiveness of a human operator.

![Slide titled "Incident Response & Preventions" showing an investigation flow from context gathering to hypotheses to root cause, four categories of recommendation and a lifecycle that turns investigations into fewer incidents](/blog/reinvent-2026/slide-ops-agent-incident-response.jpg "How Ops Agent investigates an incident and learns from it")

## What I brought home to London

When I reflect on these talks, the same shape appears throughout. Visa, the Army team, the AgentCore engineers and Byron Cook all place the model inside something that can be audited and constrained.  The key primitives of computing and cloud remain as important as ever: databases, virtualisation, identity and autoscaling.

It's an exciting time to be in the industry.  The frontier models are evolving at pace, and the deterministic machinery to place around them is here and already being used to make them safe and reliable.  This is especially critical in the sorts of high-stakes enterprise environments that agents must serve to have a real impact on the economy and offer the sorts of returns that will justify the dizzying levels of investment in the AI buildout.

![Slide reading "The agent reasons. The platform decides." above a diagram of deterministic platform components around a payments agent](/blog/reinvent-2026/slide-agent-reasons-platform-decides.jpg "The week in a slide")

## The talks

Where a talk's title is a link, it goes to the recording on YouTube.  The rest had not been uploaded when I wrote this.

| Day | Talk (YouTube link) | Speakers |
|---|---|---|
| Mon | [Deploying Frontier Voice Agents Privately on AWS (AIM118-S)](https://www.youtube.com/watch?v=tl4lX7UWJd0) | Nicolas Bernier (ElevenLabs) |
| Mon | Inside the engine that powers Bedrock inference at scale (INV517) | Anthony Liguori |
| Mon | [Data Prep to Deployment: How Tencent Games Scaled to 1,000 GPUs on SageMaker HyperPod (AIM343)](https://www.youtube.com/watch?v=6a4ZpKct6yA) | Tencent Games and AWS |
| Mon | [Trusting agents in production: end-to-end security with AgentCore (AIM370)](https://www.youtube.com/watch?v=dblQnozBBeY) | Evandro Franco, Guilherme Greco, Oscar Mekler |
| Tue | Virtualization Architecture Behind AgentCore's Runtime Security Model (INV525) | Marc Brooker |
| Tue | [Build nanochat models with PyTorch and Trainium: Easier than you think (AIM339)](https://www.youtube.com/watch?v=M-zUTOkvbzM) | Josh Longenecker, Pinak Panigrahi |
| Tue | [Twenty years of cloud architecture (ARC410)](https://www.youtube.com/watch?v=mr42NNbatpA) | Colm MacCárthaigh |
| Wed | [From proofs to production: Neurosymbolic AI and provable security (SEC425)](https://www.youtube.com/watch?v=BHxlpZO3qBI) | Byron Cook |
| Wed | [Visa: Building autonomous defense for payments security in the agentic AI era (IND3350)](https://www.youtube.com/watch?v=U-u1nGpLzyY) | Gaurav Priyolkar, Vaijayanti Korde, Luke Wilson |
| Wed | Automating data pipelines with agentic AI and Apache Iceberg (ANT413) | Asif Abbasi, Utkarsh Mittal |
| Wed | [Building eval-driven observability for AI agents (COP401)](https://www.youtube.com/watch?v=1ZCnuSRRn3Q) | Sudhir Kumar, Raviteja Sunkavalli |
| Thu | Cost optimization for Amazon DynamoDB (DAT306) | John Terhune, Lee Hannigan |
| Thu | Demystifying Aurora DSQL transactions and concurrency control (DAT417) | Aditya Samant, Mike Hershey |
| Thu | [Building mission-grade cyber defense agents, for the Army and beyond (IND220)](https://www.youtube.com/watch?v=S9SBh1NQyQ4) | Tim Wilhoit, Brian Stucker, Jim Collins |
| Thu | [Apache Iceberg V4: Fast commits, smart metadata, and portable tables (OPN404)](https://www.youtube.com/watch?v=Uea4tT8bpZQ) | Rishabh Bhatia, Shawn Chang |
| Fri | Beyond Benchmarks: Evaluating AI Safety with Formal Guarantees (INV503) | Qian Hu |
| Fri | Which customization compute? A decision approach for model fine-tuning (AIM362) | Jaewon Choi, Shashi Kiran |
| Fri | [Troubleshooting and recovering failed Amazon ECS deployments (CON340)](https://www.youtube.com/watch?v=gXaeoc7YFeQ) | Mikhail Shapirov |
