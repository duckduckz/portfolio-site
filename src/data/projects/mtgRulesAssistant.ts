import { assets } from '@/lib/assets';

import type { Project, ProjectTechnology, ProjectTechnologyCategory } from '@/types/project';

// create technology entries with a shared category
function createTechnologies(
    names: readonly string[],
    category: ProjectTechnologyCategory,
): ProjectTechnology[] {
    return names.map((name) => ({
        name,
        category,
        status: 'reported',
    }));
}

export const mtgRulesAssistant: Project = {
    id: 'mtg-rules-assistant',

    slug: 'mtg-rules-assistant',

    name: 'MTG Rules Assistant',

    tagline: "Authority-aware RAG and cost-efficient rule reasoning — Bachelor's thesis.",

    githubUrl: 'https://github.com/duckduckz/mtg-reasoning-assistant',

    illustration: assets.projects.mtgRulesAssistant,

    illustrationAlt: 'Black-and-white illustration representing a trading-card rules assistant',

    status: 'completed',

    featuredTechnologies: ['Python', 'RAG', 'Qdrant', 'BM25'],

    technologies: [
        ...createTechnologies(['React', 'TypeScript', 'Vite'], 'frontend'),

        ...createTechnologies(
            ['Python', 'FastAPI', 'Pydantic', 'Uvicorn', 'REST API', 'NumPy'],
            'backend',
        ),

        ...createTechnologies(['Qdrant'], 'database'),

        ...createTechnologies(
            [
                'RAG',
                'LLMs',
                'BM25',
                'Reciprocal Rank Fusion',
                'Vector Embeddings',
                'Sentence Transformers',
                'all-MiniLM-L6-v2',
                'PyTorch',
                'Hugging Face Transformers',
                'OpenAI',
                'Ollama',
                'Qwen',
                'Llama 3',
            ],
            'ai',
        ),

        ...createTechnologies(
            ['Docker', 'Google Colab', 'ngrok', 'GitHub Actions', 'GitHub Pages'],
            'infrastructure',
        ),

        ...createTechnologies(
            ['JSONL Evaluation', 'Retrieval Evaluation', 'LLM Evaluation'],
            'testing',
        ),
    ],

    overview:
        "MTG Rules Assistant is an evidence-grounded question-answering research prototype developed for my bachelor's thesis in Creative Technologies and Artificial Intelligence at Howest (2025–2026). The project investigates how a cost-efficient Retrieval-Augmented Generation architecture can improve factual grounding and rule reasoning in large language models. It combines structure-aware corpus ingestion, hybrid retrieval, source authority control, domain-specific query expansion and deterministic output validation. The thesis evaluation used a corpus of 113,419 indexed chunks and a 50-question stress evaluation set across three inference configurations, achieving retrieval pass rates of 92–96% and citation pass rates of 84–92%. The research identified answer generation, particularly timing and sequencing reasoning, as the primary remaining bottleneck.",

    architecture: {
        status: 'design',

        description:
            'The system separates information retrieval from language-model generation through a three-pass RAG pipeline. Historical community QA provides structured retrieval hints in the first pass. The second pass retrieves official evidence using BM25, Qdrant, weighted Reciprocal Rank Fusion, domain-specific retrieval priors and hierarchical rule expansion. The third pass generates an answer using selected evidence, followed by citation repair, incomplete-answer repair, cautious repair and a deterministic evidence gate. The React frontend and command-line interface share the same backend orchestration and retrieval pipeline. Optional uploaded material can provide additional user context.',

        image: {
            src: assets.projectDiagrams.mtgRulesAssistant,

            alt: 'Conceptual MTG Rules Assistant architecture showing corpus indexing, community QA hints, hybrid retrieval, authority-aware evidence selection, language-model generation and deterministic output validation',
        },

        components: [
            {
                id: 'frontend',

                name: 'React Research Interface',

                description:
                    'Provides interactive question answering, inference-provider configuration, document uploads and inspection of retrieved evidence, generated output and structured API responses.',
            },
            {
                id: 'api',

                name: 'FastAPI Application API',

                description:
                    'Exposes chat and file-upload endpoints, validates incoming requests and connects the browser interface to the RAG application services.',
            },
            {
                id: 'orchestration',

                name: 'Chat Orchestration',

                description:
                    'Coordinates query-mode detection, follow-up context, runtime provider configuration and conditional re-retrieval when an initial answer appears insufficient.',
            },
            {
                id: 'ingestion',

                name: 'Structure-Aware Corpus Ingestion',

                description:
                    'Processes Comprehensive Rules, Oracle card text, official rulings and historical community QA into source-specific chunks enriched with structural metadata.',
            },
            {
                id: 'qa-hints',

                name: 'Pass A — Community QA Hint Extraction',

                description:
                    'Retrieves similar historical questions and extracts rule references, card names and concepts without treating community answers as authoritative evidence.',
            },
            {
                id: 'sparse-retrieval',

                name: 'BM25 Sparse Retrieval',

                description:
                    'Provides lexical search for exact terminology, card names and numbered rule references using a serialized local BM25 index.',
            },
            {
                id: 'vector-store',

                name: 'Qdrant Dense Retrieval',

                description:
                    'Stores 384-dimensional document embeddings generated using all-MiniLM-L6-v2 and supports semantic similarity search with document-type filtering.',
            },
            {
                id: 'retrieval',

                name: 'Pass B — Hybrid Official Retrieval',

                description:
                    'Combines lexical and semantic retrieval through weighted Reciprocal Rank Fusion, exact-reference boosting, concept-to-rule priors and parent-child rule expansion.',
            },
            {
                id: 'authority-selection',

                name: 'Authority-Aware Evidence Selection',

                description:
                    'Applies source-type constraints and query-dependent evidence limits, prioritizing Comprehensive Rules, official rulings and Oracle card text while excluding historical QA from the default generation context.',
            },
            {
                id: 'generation',

                name: 'Pass C — Evidence-Grounded Generation',

                description:
                    'Builds provider-aware prompts containing selected evidence, citation identifiers, structured output requirements and domain-specific instructions.',
            },
            {
                id: 'model-providers',

                name: 'Multi-Provider LLM Integration',

                description:
                    'Supports OpenAI API generation and remote inference configurations for open-weight models, including Qwen and Llama 3, using a shared retrieval architecture.',
            },
            {
                id: 'repair',

                name: 'Post-Generation Repair',

                description:
                    'Performs bounded corrective model calls when citations are missing, answers are incomplete or confidence signals appear inconsistent with the retrieved evidence.',
            },
            {
                id: 'evidence-gate',

                name: 'Deterministic Evidence Gate',

                description:
                    'Validates citation identifiers, normalizes response fields and lowers confidence when valid supporting citations are unavailable.',
            },
            {
                id: 'evaluation',

                name: 'Research Evaluation Pipeline',

                description:
                    'Runs structured question datasets through the retrieval and generation pipeline and measures retrieval quality, citation grounding, answer completeness, schema compliance and timing-related behavior.',
            },
        ],
    },

    implementation: [
        {
            id: 'research-methodology',

            title: 'Research Methodology and Objectives',

            status: 'reported',

            details: [
                'Bachelor’s thesis research conducted within the Creative Technologies and Artificial Intelligence programme at Howest.',
                'Investigation of cost-efficient RAG architectures for factual grounding and formal rule reasoning.',
                'Literature research covering document segmentation, hybrid retrieval, rank fusion, corrective RAG and citation-grounded generation.',
                'Comparison of retrieval-augmented approaches with prompt-only generation and model fine-tuning.',
                'Architecture designed to support knowledge updates without retraining a language model.',
                'Structured prototype evaluation and reflection using technical and domain-specific expert feedback.',
            ],
        },
        {
            id: 'data-processing',

            title: 'Structure-Aware Corpus Ingestion and Indexing',

            status: 'reported',

            details: [
                'Processing of official Magic: The Gathering Comprehensive Rules, Oracle card text, official card rulings and historical community QA.',
                'Rule-level chunking that preserves numbered rules, definitions, procedures and exceptions.',
                'Card-level segmentation for Oracle text and official rulings.',
                'Question-answer pair segmentation for historical community retrieval hints.',
                'Metadata enrichment using document type, rule identifier, parent rule, section identifier and source version where available.',
                'A research corpus containing 113,419 indexed chunks.',
                'Dual indexing through a serialized BM25 index and Qdrant vector storage.',
                'CPU-compatible sentence embeddings generated using all-MiniLM-L6-v2 with 384-dimensional vectors.',
            ],
        },
        {
            id: 'retrieval',

            title: 'Hybrid Information Retrieval and Rank Fusion',

            status: 'reported',

            details: [
                'Sparse lexical retrieval using rank_bm25 for exact rule references, terminology and card-name matching.',
                'Dense semantic retrieval using Qdrant and Sentence Transformers.',
                'Weighted Reciprocal Rank Fusion to combine ranked candidate lists without comparing incompatible raw retrieval scores.',
                'Exact rule-reference and card-name boosting for domain-specific retrieval.',
                'Concept-to-rule retrieval priors that map informal player language to formal rule sections.',
                'Parent-child rule expansion to recover broader context surrounding retrieved subrules.',
                'Separate retrieval configurations for rule-only and card-related questions.',
                'Conditional re-retrieval when initial answer or evidence-quality signals indicate insufficient support.',
            ],
        },
        {
            id: 'authority-aware-rag',

            title: 'Three-Pass Authority-Aware RAG',

            status: 'reported',

            details: [
                'Pass A retrieves historical community QA and extracts structured hints such as rule references, card names and concepts.',
                'Pass B searches official evidence using the original question enriched with retrieval hints.',
                'Pass C generates an answer from the selected evidence using a structured response format.',
                'Explicit source authority hierarchy prioritizing Comprehensive Rules, official rulings and Oracle card text.',
                'Document-type filtering and evidence caps that limit lower-priority source material.',
                'Historical community QA is excluded from the default final generation context.',
                'Separation of retrieval aids from authoritative evidence to reduce the influence of outdated community answers.',
            ],
        },
        {
            id: 'model-integration',

            title: 'Cost-Aware Multi-Provider Generation',

            status: 'reported',

            details: [
                'Model-independent retrieval architecture supporting interchangeable inference providers.',
                'OpenAI API integration for hosted language-model generation.',
                'Remote inference integration for Ollama-compatible and Qwen configurations.',
                'Research experiments using OpenAI, Qwen and Llama 3 inference configurations.',
                'Provider-specific prompt formats and evidence-context budgets.',
                'Compact evidence maps to support smaller language models.',
                'Remote GPU inference experiments using Google Colab and Hugging Face models.',
                'Cost-quality trade-off analysis without custom large-language-model training.',
            ],
        },
        {
            id: 'output-validation',

            title: 'Citation Grounding and Output Validation',

            status: 'reported',

            details: [
                'Structured model output containing Answer, Confidence, NeedMoreEvidence and Citations.',
                'Evidence identifiers linking generated citations to retrieved document chunks.',
                'Citation repair for missing or malformed evidence references.',
                'Incomplete-answer repair for truncated responses and heading-only answers.',
                'Cautious repair for inconsistent confidence and evidence sufficiency signals.',
                'Bounded corrective generation with at most one additional model call per repair stage.',
                'Deterministic evidence validation without an additional language-model call.',
                'Removal of invalid citation identifiers and confidence reduction when valid citations are missing.',
                'Explicit uncertainty signals rather than presenting unsupported answers as certain.',
            ],
        },
        {
            id: 'chat-interface',

            title: 'Interactive Chat and Research Debugging',

            status: 'reported',

            details: [
                'React and TypeScript browser-based chatbot connected to a Python REST API.',
                'Conversation history and follow-up question handling.',
                'Configurable model provider, remote inference endpoint and retrieval display settings.',
                'Retrieval-only debugging mode that disables language-model generation.',
                'Evidence Used and Context Blocks views for inspecting selected and cited documents.',
                'Raw model output and structured JSON views for research and troubleshooting.',
                'Optional document and image uploads as supplementary query context.',
                'Document text extraction and optional OCR support when the required dependencies are installed.',
                'Command-line querying for development, experimentation and debugging.',
            ],
        },
        {
            id: 'evaluation',

            title: 'Quantitative Retrieval and Generation Evaluation',

            status: 'reported',

            details: [
                'Structured evaluation using a manually constructed 50-question stress evaluation set.',
                'Separate measurement of retrieval quality and final answer quality.',
                'Evaluation of required rule retrieval, Precision@10, citation pass rate, expected answer terms and answer completeness.',
                'Dedicated timing-related evaluation on a subset of 13 questions.',
                'Retrieval pass rates of 92–96% across the three evaluated inference configurations.',
                'Precision@10 results of 71.7–74.1% and citation pass rates of 84–92%.',
                'Answer completeness of 76% for OpenAI and 60% for both Qwen and Llama 3.',
                'Final structured-output schema compliance of 100% across the evaluated configurations.',
                'Timing completeness of 38% for OpenAI and 0% for Qwen and Llama 3.',
                'Automated JSONL-based evaluation and analysis of output repair behavior.',
                'Results reported from the bachelor’s thesis evaluation rather than an independent standardized benchmark.',
            ],
        },
        {
            id: 'infrastructure',

            title: 'Research Infrastructure and Deployment',

            status: 'reported',

            details: [
                'FastAPI and Uvicorn backend with a separate React frontend.',
                'Docker configuration for packaging the Python application.',
                'GitHub Actions workflow for building and publishing the static frontend through GitHub Pages.',
                'Google Colab notebooks for remote GPU inference experiments.',
                'Temporary HTTPS inference endpoints using ngrok.',
                'Provider configuration through environment variables and the research debugging interface.',
                'A separate running retrieval backend and prepared document indexes are required for functional question answering.',
            ],
        },
        {
            id: 'research-limitations',

            title: 'Research Findings and Future Improvements',

            status: 'reported',

            details: [
                'Strong retrieval performance did not consistently translate into complete or correct generated answers.',
                'Timing and sequencing reasoning remained the weakest evaluation dimension.',
                'Smaller models showed greater difficulty using retrieved evidence and following structured output requirements.',
                'Deterministic citation checks improve traceability but do not guarantee semantic correctness.',
                'The manually constructed evaluation set limits generalization beyond the studied research scenarios.',
                'Future work includes timing-aware generation, automated corpus updates, structured observability and broader evaluation datasets.',
                'Production deployment would require additional security, resource limits and operational controls.',
                'The prototype provides rules assistance and is not a replacement for official MTG rulings or qualified judges.',
            ],
        },
    ],

    engineeringFocus: [
        {
            id: 'document-indexing',

            title: 'Corpus engineering',

            description:
                'Structure-aware segmentation, hierarchical metadata and dual indexing of a multi-source research corpus.',

            icon: 'database',

            implementationId: 'data-processing',
        },
        {
            id: 'context-retrieval',

            title: 'Hybrid information retrieval',

            description:
                'BM25, semantic vector search, Reciprocal Rank Fusion and domain-specific query expansion.',

            icon: 'search',

            implementationId: 'retrieval',
        },
        {
            id: 'source-authority',

            title: 'Authority-aware RAG',

            description:
                'Explicit separation of retrieval hints and authoritative evidence through a three-pass architecture.',

            icon: 'layers',

            implementationId: 'authority-aware-rag',
        },
        {
            id: 'grounded-generation',

            title: 'Grounded AI responses',

            description:
                'Evidence-grounded prompts, interchangeable inference providers and cost-aware context management.',

            icon: 'ai',

            implementationId: 'model-integration',
        },
        {
            id: 'output-reliability',

            title: 'Deterministic output validation',

            description:
                'Citation grounding, bounded repair stages, schema normalization and uncertainty enforcement.',

            icon: 'validation',

            implementationId: 'output-validation',
        },
        {
            id: 'answer-quality',

            title: 'AI research and evaluation',

            description:
                'Quantitative comparison of retrieval performance, generation quality and model limitations.',

            icon: 'rankings',

            implementationId: 'evaluation',
        },
        {
            id: 'research-tooling',

            title: 'Research debugging tools',

            description:
                'Evidence inspection, configurable retrieval modes and structured output analysis.',

            icon: 'code',

            implementationId: 'chat-interface',
        },
        {
            id: 'cost-aware-infrastructure',

            title: 'Cost-aware AI infrastructure',

            description:
                'Hosted API integration, remote GPU inference, Docker packaging and static frontend deployment.',

            icon: 'deployment',

            implementationId: 'infrastructure',
        },
    ],
};
