import { earlierWork } from "./earlier-work"

export type WorkEntry = {
  slug: string; title: string; subtitle: string; summary: string;
  kind: "research" | "software" | "applied-ai" | "engineering";
  status: string; date?: string; context?: string;
  homepage?: "research" | "projects"; publish: boolean;
  sections: { title: string; paragraphs: string[] }[];
  links: { label: string; href: string }[];
  related?: string[];
}

export const work: WorkEntry[] = [
  {
    slug: "reasoning-verification", title: "Autoregressive–Diffusion Answer Verification",
    subtitle: "Investigating complementary judgments across language-model generation paradigms.",
    summary: "Investigating whether combining autoregressive and diffusion language-model verifiers reduces correlated verification errors compared with combining autoregressive models from different families. Built configurable inference and evaluation components using paired correct and incorrect solutions, isolated prompts, and automated scoring.",
    kind: "research", status: "Ongoing research", date: "Sep 2026–Present", context: "USC CSCI 544 Research Project", homepage: "research", publish: true,
    sections: [
      { title: "Motivation", paragraphs: ["Generating an answer and deciding whether to trust it are different problems. My current research asks whether different generative processes can offer complementary evidence about an answer’s correctness. I am particularly interested in the relationship between autoregressive and diffusion language models, and in the practical cost of using them as verifiers.", "The central question is: can different generative processes provide complementary signals for verifying language-model answers under practical inference constraints? Diversity is useful only if it contributes information. Agreement among verifiers does not by itself show that an answer is reliable."] },
      { title: "Research questions", paragraphs: ["How do sampling and decoding choices affect verifier diversity? When do different verifiers make correlated errors, and when do their judgments provide additional information? How well does verifier confidence reflect correctness?", "A related systems question is how to allocate a limited inference budget between individual verifiers and ensembles. More samples or more models incur additional inference costs; comparisons should account for those constraints."] },
      { title: "Current direction", paragraphs: ["I am exploring autoregressive and diffusion approaches to reasoning and answer verification, with an emphasis on error correlation, calibration, and verifier ensembles. This is an investigation of possible complementarity, rather than a claim that either model family is inherently a better verifier."] },
      { title: "Implementation and evaluation", paragraphs: ["Built configurable autoregressive inference and evaluation components using paired correct and incorrect solutions, isolated prompts, and automated scoring. The evaluation compares verifier configurations on the same candidate answers using AUROC and joint false-acceptance rates at matched correct-answer acceptance rates.", "Final comparative results are pending. The project investigates whether differences in generation paradigm produce complementary judgments; no measured improvement is claimed yet."] },
      { title: "Status", paragraphs: ["This is ongoing work; results will be added as the investigation develops."] },
    ], links: [{ label: "GitHub repository", href: "https://github.com/Manas-33/CSCI-544-Course-Project" }], related: ["policy-bounded-authorization", "sam-input-space-stability"],
  },
  {
    slug: "policy-bounded-authorization", title: "Policy-Bounded Authorization and Approval Learning for Tool-Using LLM Agents",
    subtitle: "Reusable approvals within explicit user-defined permissions.",
    summary: "Researching how tool-using agents can reduce repeated approval requests without expanding user-granted authority. My primary responsibility is the Gatekeeper workstream and its integration with an external permission controller, with evaluation across unprotected, Wall-only, and Wall-plus-Gatekeeper settings.",
    kind: "research", status: "Ongoing research", date: "Sep 2026–Present", context: "Graduates Rising in Data Science (GRIDS), USC", homepage: "research", publish: true,
    sections: [
      { title: "Research question", paragraphs: ["Can an agent reduce repeated approval requests without expanding the authority granted by its user? An external authorization controller evaluates proposed actions before tool execution, separating agent planning from permission enforcement."] },
      { title: "System and contribution", paragraphs: ["The system combines a deterministic Wall, a Laya-based Gatekeeper, an Approval Manager, and a contextual permission learner. The Wall enforces fixed constraints on tools, resources, recipients, and arguments. The Gatekeeper assesses actions against the original request and trusted evidence, producing structured ALLOW, ASK, or BLOCK decisions.", "My primary responsibility has been the Gatekeeper workstream and its integration with the external permission controller. Scoped grants support narrowly defined permission reuse, while the learner selects among eligible grants without overriding policy denials or mandatory confirmation. Evaluation includes AgentDojo-based comparisons across unprotected, Wall-only, and Wall-plus-Gatekeeper settings."] },
      { title: "Controlled evaluation", paragraphs: ["In 36 constructed action sequences with 504 permission-action checks per strategy, explicit scoped grants reduced repeated confirmation questions from 168 to 139, a 17.3% reduction. The contextual learner reduced them to 159, a 5.4% reduction. All three strategies recorded zero forbidden dispatches within this constructed evaluation.", "A separate 12-case CPU inference check matched 10 of 12 provisional controller outcomes. The remaining two expected ASK cases were classified as BLOCK."] },
      { title: "Scope and next steps", paragraphs: ["These findings describe controlled scenarios rather than real-user utility or universal safety. Independent label review, calibration, and complete real-agent trajectory validation remain future work."] },
    ], links: [{ label: "GitHub repository", href: "https://github.com/AtharvaThorat/permission-that-learn" }, { label: "Research overview", href: "https://atharvathorat.github.io/permission-that-learn/" }, { label: "Results", href: "https://atharvathorat.github.io/permission-that-learn/results.html" }], related: ["reasoning-verification", "trojan-compass"],
  },
  {
    slug: "sam-input-space-stability", title: "Sharpness-Aware Minimization and Input-Space Stability",
    subtitle: "Examining the relationship between input sensitivity and generalization.",
    summary: "Comparing SGD, Sharpness-Aware Minimization (SAM), and Input Gradient Regularization to investigate whether stability to small input perturbations contributes to SAM’s generalization benefits. Three-seed CIFAR-100 experiments associate SAM with lower input sensitivity and higher clean accuracy.",
    kind: "research", status: "Ongoing research", date: "2026–Present", homepage: "research", publish: true,
    sections: [
      { title: "Research question", paragraphs: ["The research examines relationships among clean accuracy, input sensitivity, and approximate weight-space sharpness. It compares standard stochastic gradient descent (SGD), SAM, and Input Gradient Regularization (IGR) to investigate potential explanations for improved generalization."] },
      { title: "Reduced reproduction", paragraphs: ["A CIFAR-10 reproduction using WideResNet-28-10 for 50 epochs achieved 96.24% test accuracy with SAM and 95.63% with SGD. Test cross-entropy was 0.1138 and 0.1758, respectively. Training took approximately 8.72 hours for SAM and 2.53 hours for SGD. This reproduction used one random seed and a reduced training schedule."] },
      { title: "Main experiment", paragraphs: ["ResNet-18 was trained on CIFAR-100 for 100 epochs across three random seeds. SAM achieved 77.07 ± 0.07% clean test accuracy compared with 76.43 ± 0.30% for SGD. Mean input-gradient norms were 15.11 ± 0.22 for SAM and 17.93 ± 0.52 for SGD, corresponding to approximately 15.7% lower input sensitivity.", "Approximate sharpness was lower on average for SAM, although the paired confidence interval for the difference included zero. All evaluated configurations recorded 0% PGD-20 adversarial accuracy."] },
      { title: "Interpretation and limitations", paragraphs: ["The selected IGR configuration used λ = 0 after the tested nonzero penalties substantially reduced validation accuracy. It therefore served as an additional SGD control rather than an active regularization treatment.", "The results associate SAM with lower input sensitivity but do not establish a causal explanation for its generalization improvement. Further work requires a better-calibrated nonzero IGR experiment."] },
    ], links: [], related: ["reasoning-verification", "deep-learning-sandbox"],
  },
  {
    slug: "trojan-compass", title: "Trojan Compass", subtitle: "A multi-agent AI companion for USC students.",
    summary: "An independent AI USC Hackathon prototype that helps students navigate academics, careers, housing, and campus services through a source-grounded conversational interface. A planner coordinates specialist agents with typed, allow-listed tools over curated USC information.",
    kind: "software", status: "Hackathon prototype", date: "2026", homepage: "projects", publish: true,
    sections: [
      { title: "Purpose and workflow", paragraphs: ["Trojan Compass brings campus information into a conversational interface. A planner/supervisor coordinates specialist agents for academics, careers, housing, and campus services, using typed, allow-listed tools over curated information."] },
      { title: "Architecture", paragraphs: ["Structured records and Pinecone-backed retrieval support metadata filtering and reranking. A verifier checks factual support, calculations, source coverage, and freshness.", "The backend uses FastAPI and LangGraph. The frontend uses React and Vite, with server-sent events for streamed responses."] },
      { title: "Evaluation and scope", paragraphs: ["The repository includes 79 evaluation questions and search-quality fixtures. The prototype uses synthetic profiles and curated or public information."] },
    ], links: [{ label: "GitHub repository", href: "https://github.com/Siddharth-magesh/trojan-compass" }, { label: "Project website", href: "https://trojan-compass.siddharth-magesh.me/" }], related: ["policy-bounded-authorization", "sentimatrix"],
  },
  {
    slug: "multimodal-neuroscience", title: "Vision-Language Models for Computational Neuroscience",
    subtitle: "Model adaptation and multimodal research tooling for digital histology.",
    summary: "At IIT Madras’s Sudha Gopalakrishnan Brain Centre, I worked on adapting vision-language models for digital histology and neuroscience workflows. My work included OpenCLIP and BLIP-2 fine-tuning, multimodal data pipelines, and tools for model inference and research workflows using NVIDIA DGX A100 infrastructure.",
    kind: "research", status: "Research experience", date: "Dec 2025–Feb 2026", context: "SGBC, IIT Madras", publish: true,
    sections: [
      { title: "Context and problem", paragraphs: ["At the Sudha Gopalakrishnan Brain Centre, my work focused on adapting language and vision-language models to digital histology and neuroscience research. The broader environment included high-resolution Nissl- and H&E-stained imagery, MRI-linked data, annotations, and biomedical metadata. Data preparation and alignment were central parts of these workflows.", "The work took place around the centre’s brain-imaging efforts and the DHARANI initiative. My contribution was to model adaptation and supporting tools within that environment."] },
      { title: "My contribution", paragraphs: ["I worked on preprocessing, image/text alignment, annotation encoding, and model adaptation. This included OpenCLIP and BLIP-2 fine-tuning and the preparation of multimodal data pipelines for research use.", "I also built internal inference tools and REST API interfaces to make model execution usable within research workflows. The work connected experimentation with practical interfaces for running inference on prepared data."] },
      { title: "Approach and implementation", paragraphs: ["Experimentation used NVIDIA DGX A100 infrastructure. The research environment involved million-scale histology imaging datasets; that describes the data context, rather than a claim that every available image or modality was jointly used in a single model.", "OpenCLIP and BLIP-2 were model-adaptation components. MRI-linked material and other biomedical metadata formed part of the broader data workflows. Each workflow should be understood in its own context, rather than as one fully integrated end-to-end system."] },
      { title: "Evidence and scope", paragraphs: ["The internship certificate confirms involvement in the Large Language Model Team from December 1, 2025 to February 28, 2026. This account describes contributions and implementation scope; it does not report a numerical accuracy improvement or clinical validation.", "Research data, internal tools, and model artifacts are not reproduced here. No unpublished research images are included."] },
    ], links: [{ label: "Internship certificate (PDF)", href: "/CERTIFICATIONS/Intern Certifications/SGBC/SGBC_certificate.pdf" }], related: ["reasoning-verification", "ecofloater"],
  },
  {
    slug: "ossarth", title: "OSSARTH", subtitle: "An LLM-native operating system research prototype.",
    summary: "A prototype exploring language-model-driven task planning and orchestration over a Linux-based system. My work included hierarchical agent orchestration, MCP tool integration, and a simulated task-management interface with a seven-panel system monitor.",
    kind: "research", status: "Research prototype", date: "May 2024–Mar 2026", homepage: "research", publish: true,
    sections: [
      { title: "Overview", paragraphs: ["OSSARTH explores how language models could translate user intent into task plans and coordinate tools over a Linux-based system. The project includes an architectural proposal, orchestration components, and a simulated task-management prototype.", "My contribution focused on hierarchical agent orchestration, MCP tool integration, and the task-management interface."] },
      { title: "Proposed architecture", paragraphs: ["The architectural proposal uses language models to interpret intent and plan tasks, with hierarchical agents coordinating execution through tools. MCP provides an interface for tool integration. Scheduling and resource-management workflows are part of the proposed design over the Linux kernel.", "The architectural scope describes a research direction; the implemented components demonstrate a narrower interaction and orchestration workflow."] },
      { title: "Implemented scope", paragraphs: ["The prototype includes orchestration components and a simulated task-management interface with a seven-panel system monitor. This provides a way to explore task coordination and inspect simulated system activity.", "This is a research prototype. It is not a replacement Linux kernel, a production operating system, or evidence of a new scheduler outperforming existing systems."] },
      { title: "Current status", paragraphs: ["No reproducible operating-system performance measurements are presented on this page. Broader architectural capabilities remain distinct from the implemented simulation."] },
    ], links: [], related: ["reasoning-verification", "sentimatrix"],
  },
  {
    slug: "sentimatrix", title: "Sentimatrix", subtitle: "Multimodal sentiment intelligence, packaged for developers.",
    summary: "A Python package for asynchronous data collection, multimodal sentiment and emotion analysis, cloud/local LLM integration, CLI and REST API access, and structured reporting. The project received first place at INNOTHAN 2024 at KCG College of Technology.",
    kind: "software", status: "Open-source Python project", date: "Aug 2024–Jun 2026", homepage: "projects", publish: true,
    sections: [
      { title: "The developer problem", paragraphs: ["Sentiment-analysis workflows extend beyond running a classifier. Data has to be collected, prepared, analyzed, and exported in a useful form. Sentimatrix brings these responsibilities into a reusable Python package, with interfaces for programmatic use and application integration.", "My engineering work connected asynchronous collection and analysis with cloud and local language-model integration, command-line and REST API interfaces, and structured exports. The package grew beyond its earlier competition prototype into a reusable developer tool."] },
      { title: "My contribution", paragraphs: ["I worked on the Python package and its analysis workflows, including collection, sentiment and emotion processing, integration with language-model providers, and developer-facing interfaces. CLI and REST API access support different ways of using the analysis pipeline, while structured output makes results available to reporting and downstream applications."] },
      { title: "Package design", paragraphs: ["The published package separates configuration, logging, caching, and pipeline orchestration from collection and model providers. Analysis and export sit above those components.", "The package documentation includes asynchronous HTTP and browser-based collection, text sentiment and emotion analysis, audio transcription, and image captioning. It lists cloud providers such as OpenAI and Anthropic, and local interfaces including Ollama. Exports include JSON, CSV, Excel, HTML, and Markdown."] },
      { title: "Evidence and use", paragraphs: ["Sentimatrix is published on PyPI. The package page links to its documentation and repository and provides examples for sentiment analysis, collection, and batch processing. Follow those versioned instructions for installation and API usage.", "The public package demonstrates a distributable implementation. This page does not claim adoption numbers, a throughput advantage, or independently reproduced test coverage."] },
      { title: "Limitations", paragraphs: ["Analysis depends on model choice, provider configuration, and input data. Collectors can depend on external service behavior. Package availability alone does not establish accuracy across languages, domains, or modalities; those require evaluation for the intended use."] },
    ], links: [{ label: "Project website", href: "http://sentimatrix.siddharth-magesh.me/" }, { label: "GitHub repository", href: "https://github.com/Siddharth-magesh/Sentimatrix" }, { label: "PyPI", href: "https://pypi.org/project/sentimatrix/" }], related: ["ossarth", "retail-vision-systems"],
  },
  {
    slug: "deep-learning-sandbox", title: "Deep Learning Sandbox", subtitle: "Architecture implementations and reproducible experimentation in PyTorch.",
    summary: "A research and implementation workspace spanning CLIP, GPT-2, residual networks, Siamese networks, and vision transformers. Combines architecture notes, notebooks, and modular PyTorch experiments.",
    kind: "software", status: "Open-source research workspace", homepage: "projects", publish: true,
    sections: [
      { title: "Scope", paragraphs: ["Deep Learning Sandbox brings together paper notes, architecture implementations, and experiments. It covers contrastive image–text learning, autoregressive language modeling, attention, and visual representation learning."] },
      { title: "Implementation", paragraphs: ["The repository includes CLIP, GPT-2, ResNet, DenseNet, Siamese networks, transformers, ViT, and Swin Transformer work. PyTorch implementations sit alongside notebooks and supporting references; experimentation tooling includes PyTorch Lightning, Optuna, and TensorBoard."] },
      { title: "Status", paragraphs: ["This is an evolving research and learning workspace, not a benchmark claim or a production model release. The repository documents the available implementations and experiments."] },
    ], links: [{ label: "GitHub repository", href: "https://github.com/Siddharth-magesh/deep-learning-sandbox" }], related: ["sentimatrix"],
  },
  {
    slug: "ecofloater", title: "EcoFloater", subtitle: "On-device perception for an autonomous water drone.",
    summary: "At Scrapify Ecotech, I contributed to EcoFloater’s onboard AI stack for aquatic waste detection and navigation. My work included computer vision models, sensor integration, and deployment on NVIDIA Jetson Nano, addressing perception and inference constraints in a resource-limited system.",
    kind: "applied-ai", status: "Applied AI systems", context: "Scrapify Ecotech", date: "Nov 2024–Jan 2025", publish: true,
    sections: [
      { title: "Problem and constraints", paragraphs: ["EcoFloater is a water-drone project at Scrapify Ecotech. My work addressed the onboard AI stack for recognizing aquatic debris and supporting navigation. The challenge was to connect visual perception and sensor information with the compute, power, and connectivity constraints of an edge platform.", "The vehicle is a team system. My contribution concerns AI, perception, and deployment work, rather than sole ownership of its mechanical design or complete autonomy stack."] },
      { title: "My contribution", paragraphs: ["I worked on computer vision models for aquatic-waste perception, sensor and depth integration, and deployment on NVIDIA Jetson Nano. The work included attention to inference latency and model size on constrained hardware.", "Intel RealSense depth sensing was part of the sensor work. Recognition identifies relevant objects, while spatial information supports reasoning about the surrounding scene."] },
      { title: "Model and systems work", paragraphs: ["The work involved YOLO/YOLOv8 detection, vision-transformer approaches, and DeepLabV3+ segmentation. These represent perception methods used or explored, rather than a claim that all models ran together in a single real-time pipeline on the Nano.", "Additional work described in my engineering experience includes LLM decision components, mission sequencing, compression, and quantization. The engineering concern was fitting useful model behavior into an on-device system under resource constraints."] },
      { title: "Evidence and limitations", paragraphs: ["The internship certificate supports the role context; it is not a performance evaluation of the autonomous system. No FPS, power-consumption benchmark, deployment count, or autonomous-mission success rate is claimed here. Those properties require measurements of the particular hardware and integrated pipeline."] },
    ], links: [{ label: "Internship certificate (PDF)", href: "/scrapify-internship-certificate.pdf" }], related: ["multimodal-neuroscience", "retail-vision-systems"],
  },
  {
    slug: "retail-vision-systems", title: "Retail & Smart Café Vision Systems", subtitle: "Applied computer vision, stock analysis, and dataset development.",
    summary: "Machine-learning and computer-vision workflows for stock analysis, cleanliness assessment, and inventory monitoring at Inzpire Solutions, primarily for Aaladipattiyan Karupatti Coffee.",
    kind: "applied-ai", status: "Industry experience", context: "Inzpire Solutions", publish: true,
    sections: [
      { title: "Operational context", paragraphs: ["My work at Inzpire Solutions applied machine learning and computer vision to retail and café operations, primarily for Aaladipattiyan Karupatti Coffee. It covered stock handling, supply verification, utensil cleanliness, and inventory monitoring.", "These were distinct application and data tasks. A stock-transfer workflow and a visual cleanliness model address different operational questions, even within the same business."] },
      { title: "My contribution", paragraphs: ["I worked on stock analysis and verification of supplies transferred from a central warehouse to outlets. On the vision side, I developed classification and detection workflows for clean versus dirty utensils and glasses, along with inventory-monitoring and application-integration work.", "Dataset development included image acquisition, annotation, preprocessing, augmentation, splitting, and quality review. Variable lighting, backgrounds, and camera angles were practical challenges for collecting useful examples and applying models consistently."] },
      { title: "Data and implementation", paragraphs: ["Classification assigns a label to an image or crop; detection also locates objects in a scene. The clean/dirty glass work included both forms of dataset development.", "Related dataset contributions were Clean/Dirty Glass Classification, Clean/Dirty Glass Object Detection, and Rangoli Detection. Rangoli Detection was an additional contribution; it is not presented as part of the café cleanliness workflow."] },
      { title: "Evidence and limitations", paragraphs: ["An internship report and completion certificate are available below. This account covers dataset and model development and inference/application integration. No sales impact, stock-saving figure, accuracy percentage, or deployment scale is asserted."] },
    ], links: [{ label: "Internship report (PDF)", href: "/inzpire/internship-report-inzpire.pdf" }, { label: "Internship certificate (PDF)", href: "/inzpire/internship-certificate-inzpire.pdf" }], related: ["sentimatrix", "ecofloater"],
  },
  {
    slug: "vec-website", title: "VEC Website Backend", subtitle: "Production backend engineering and team leadership.",
    summary: "Backend architecture and implementation for Velammal Engineering College’s website, alongside team coordination, deployment, documentation, and handover through WebOps.",
    kind: "engineering", status: "Production website", context: "WebOps · Velammal Engineering College", homepage: "projects", publish: true,
    sections: [
      { title: "Context", paragraphs: ["The VEC website combined production engineering with a student technical-leadership role. It needed backend services for institutional content and application workflows, and a codebase that could pass to the next cohort.", "As Vice Chairman and Lead Backend Developer in WebOps, I helped lead a 17-member team. That describes the collaborative setting; it does not imply that I personally implemented every part of the website."] },
      { title: "My contribution", paragraphs: ["My responsibilities included backend architecture, database schemas, authentication, and REST API development using Node.js, Express.js, MongoDB, and Mongoose. The backend work covered more than 50 RESTful endpoints and integration with the MERN application.", "The work also involved access controls, AWS deployment, CI/CD, and monitoring, connecting feature development with maintaining a usable production service."] },
      { title: "Engineering and continuity", paragraphs: ["Team coordination, code review, and documentation were part of the engineering process. Consistent interfaces and understandable backend modules helped integrate frontend and backend work.", "Mentoring and handover were important responsibilities. The website needed continuity beyond the original contributors, so explaining the architecture and development practices was part of my contribution."] },
      { title: "Scope and evidence", paragraphs: ["This describes production website and backend work, not independently measured uptime, security certification, or a quantified speed improvement. The historical project page preserves additional context."] },
    ], links: [{ label: "Web team", href: "https://velammal.edu.in/webteam" }, { label: "GitHub organization", href: "https://github.com/Web-Developer-VEC" }], related: ["life-connect", "crosslink"],
  },
  {
    slug: "life-connect", title: "LifeConnect", subtitle: "A blood-donation platform developed through Youth Red Cross.",
    summary: "A technical contribution to connecting blood donors with people in urgent need, developed through YRC at Velammal Engineering College.",
    kind: "engineering", status: "Service project", context: "Youth Red Cross · Velammal Engineering College", publish: true,
    sections: [
      { title: "Problem and context", paragraphs: ["LifeConnect addresses the coordination problem of connecting people seeking blood donations with prospective donors. It was developed through Youth Red Cross technical work at Velammal Engineering College, alongside volunteering and community activities.", "The software contribution and wider service work are related but distinct. A platform can organize requests and donor information; medical outcomes depend on people and institutions beyond the application."] },
      { title: "My contribution and implementation", paragraphs: ["I contributed through my YRC technical role. The historical project describes a team-built application with blood-request submission, donor management, notification workflows, and administrator oversight.", "The recorded stack includes HTML, CSS, JavaScript, Node.js, Python, MongoDB, REST APIs, and email/SMS integration. These describe the historical application account, rather than an independently audited live service."] },
      { title: "Workflow", paragraphs: ["The application separates donor information from requests and includes administrator verification and notification steps. Those are coordination responsibilities: collecting information, helping identify prospective donors, and supporting human follow-up.", "Awareness and registration activities conducted by the YRC team form part of the community context. They do not establish that every request was matched or fulfilled."] },
      { title: "Evidence and limitations", paragraphs: ["The archived page preserves the original project account and source-code link. No donor count, successful-match count, hospital integration guarantee, or emergency-service reliability claim is carried forward here. LifeConnect is presented as a technical service project, not an emergency medical service."] },
    ], links: [{ label: "Historical project & source link", href: "/archive/projects/life-connect" }], related: ["crosslink", "yrc-website"],
  },
]

export const publishedWork = [...work, ...earlierWork].filter(entry => entry.publish)
export const findWork = (slug: string) => publishedWork.find(entry => entry.slug === slug)
export const workPath = (entry: WorkEntry) => `/work/${entry.slug}`
