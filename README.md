<div align="center">

# TaxTro
### Intelligent Taxation. Smarter Auditing. Better Compliance.

An AI-powered tax, accounting, and compliance platform that brings domain-specific assistance, document intelligence, and automated audit analysis into one workspace for individuals, accountants, auditors, and businesses.

<br/>

<img src="https://img.shields.io/badge/React-2026-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
<img src="https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/Pinecone-Vector%20Database-000000?style=for-the-badge&logo=pinecone&logoColor=white" />

<br/><br/>

**AI Tax Assistant · Document Knowledge Library · LEXA Audit Agent · Compliance Insights**

</div>

---

## 📌 Overview

**TaxTro** is an AI-powered tax, accounting, and compliance platform designed to simplify how individuals, accountants, auditors, and businesses work with financial information and tax documentation.

Tax-related information is often distributed across lengthy documents, making it difficult to find relevant answers, review financial records, and identify potential compliance issues. TaxTro brings these workflows together through an AI assistant, a searchable document knowledge library, and an intelligent audit workspace.

Users can ask questions across tax, accounting, finance, and compliance domains, receive context-aware answers with supporting source documents, and upload their own PDFs to create a private, searchable knowledge base. The platform also includes **LEXA**, an AI audit agent that analyzes uploaded documents and presents potential issues, findings, recommendations, and visual compliance summaries.

---

## ✨ Application Features

TaxTro brings together three core experiences to support tax-related research, document intelligence, and audit analysis.

### 1. AI Tax & Finance Assistant – Conversational Tax Intelligence

The AI Tax & Finance Assistant provides a conversational interface for asking questions related to taxation, accounting, finance, and compliance.

Users can explore domain-specific topics in natural language and receive answers grounded in relevant tax and financial knowledge.

**Features:**
- Natural-language questions across tax, accounting, finance, and compliance.
- Context-aware, AI-generated answers.
- Supporting PDF references for retrieved information.
- Access to relevant source documents.
- PDF download option for reviewing the underlying material.
- Recommendation summaries to help users understand the response.
- Follow-up conversations for exploring a topic further.

**AI Assistant Preview**

<!-- Add AI Tax & Finance Assistant screenshots below -->
<!-- Suggested images: chat interface, answer with PDF references, recommendation summary, source PDF download -->

<br/><br/>

---

### 2. Chat History & Document Knowledge Library – Searchable Document Intelligence

TaxTro provides a searchable chat history and a document knowledge library, allowing users to revisit conversations and work directly with their own financial and tax documents.

Users can upload and manage documents, which are processed and added to the searchable knowledge base. They can then ask questions about the uploaded content and receive answers grounded in the relevant document information.

**Chat History Features:**
- Search previous conversations.
- Reopen and continue existing chats.
- Keep tax and finance discussions accessible in one place.

**Document Library Features:**
- Upload tax, accounting, and financial PDF documents.
- View and manage uploaded documents.
- Delete documents from the library.
- Process document content into a searchable knowledge base.
- Ask questions directly about uploaded documents.
- Retrieve context-aware answers from document content.

**Chat History & Document Library Preview**

<!-- Add chat history and document library screenshots below -->
<!-- Suggested images: chat search, document library, upload flow, document management actions -->

<br/><br/>

**Document Querying Preview**

<!-- Add document-based question and answer screenshots below -->
<!-- Suggested images: user question about an uploaded PDF, retrieved answer, relevant document references -->

<br/><br/>

---

### 3. LEXA Audit Agent – AI-Powered Document Auditing

**LEXA** is TaxTro's intelligent audit agent, designed to analyze uploaded PDF documents and surface potential compliance issues through an interactive audit workspace.

Users upload a PDF and can provide additional instructions or queries for the analysis. LEXA processes the document and presents the results alongside the original PDF, allowing users to review the source material and audit insights together.

**Capabilities:**
- Upload PDF documents for automated analysis.
- Submit additional instructions or queries for document analysis.
- Identify potential issues and compliance observations.
- Classify findings using red, yellow, and green risk indicators.
- Present detailed findings, errors, and explanatory text.
- Generate recommendations based on identified observations.
- Display graphical summaries of red, yellow, and green flags.
- Review the original document through an integrated PDF viewer.
- Ask follow-up questions about the analyzed document.

**LEXA Audit Workspace Preview**

<!-- Add the main LEXA audit workspace screenshot below -->
<!-- Suggested image: PDF viewer on the left and audit findings/recommendations panel on the right -->

<br/><br/>

**Compliance Findings & Risk Analysis Preview**

<!-- Add screenshots of findings and risk summaries below -->
<!-- Suggested images: red/yellow/green flag breakdown, findings list, recommendations, compliance graphs -->

<br/><br/>

**Additional Document Queries Preview**

<!-- Add screenshots of the LEXA additional-query interface below -->
<!-- Suggested images: follow-up question tab and response grounded in the uploaded PDF -->

<br/><br/>

---

## 🧠 AI-Powered Document Intelligence

TaxTro combines retrieval-augmented generation with document processing and agent orchestration to support grounded answers and document-focused analysis.

The AI assistant uses a knowledge retrieval pipeline to find relevant information from tax and financial documentation before generating a response. The document library extends this capability to user-uploaded PDFs, allowing users to query their own documents.

LEXA provides a separate audit experience in which uploaded PDFs are analyzed and the resulting observations are organized into risk indicators, findings, recommendations, and visual summaries.

**Core AI capabilities:**
- Retrieval-augmented generation for domain-specific questions.
- Document ingestion, text extraction, and chunking.
- Embedding-based semantic retrieval.
- Vector search over tax and user-uploaded documents.
- LLM-powered answer generation.
- Agent-based document analysis and orchestration.
- Context-aware follow-up questions.
- Structured audit findings and risk categorization.

---

## 🏗️ AI & Application Architecture

TaxTro connects a React frontend to a FastAPI backend. The backend coordinates conversational requests, document processing, retrieval, and AI-powered analysis.

The RAG pipeline processes source documents, generates embeddings, and stores vector representations in Pinecone. When a user asks a question, relevant document context is retrieved and supplied to the LLM to generate a grounded response.

LangChain and LangGraph support the AI application and agent orchestration workflows, including the document analysis experience provided by LEXA.

```mermaid
flowchart TD
    U["User"] --> FE["TaxTro Frontend<br/>React + TypeScript"]
    FE --> API["FastAPI Backend"]

    API --> CHAT["AI Tax & Finance Assistant"]
    API --> LIB["Document Knowledge Library"]
    API --> LEXA["LEXA Audit Agent"]

    CHAT --> RET["Retrieval Pipeline"]
    LIB --> ING["Document Ingestion<br/>PDF Extraction & Chunking"]
    ING --> EMB["Hugging Face Embedding Model"]
    EMB --> VDB[("Pinecone Vector Database")]

    RET --> VDB
    VDB --> CTX["Retrieved Document Context"]
    CTX --> LLM["Llama LLM"]
    LLM --> CHAT

    LEXA --> ORCH["LangChain / LangGraph<br/>Agent Orchestration"]
    ORCH --> ANALYSIS["Document Analysis"]
    ANALYSIS --> FLAGS["Risk Flags<br/>Red · Yellow · Green"]
    ANALYSIS --> FIND["Findings & Recommendations"]
    ANALYSIS --> CHARTS["Compliance Visualizations"]

    CHAT --> API
    FLAGS --> API
    FIND --> API
    CHARTS --> API
    API --> FE
```

---

## 🛠️ Technology Stack

<div align="center">

### Frontend Technologies

<img src="https://skillicons.dev/icons?i=react,typescript" />

<img src="https://img.shields.io/badge/Axios-HTTP%20Client-5A29E4?style=for-the-badge&logo=axios&logoColor=white" />
<img src="https://img.shields.io/badge/Zustand-State%20Management-443E38?style=for-the-badge" />

### Backend Technologies

<img src="https://skillicons.dev/icons?i=python,fastapi" />

### AI, RAG & Agent Orchestration

<img src="https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white" />
<img src="https://img.shields.io/badge/Llama-LLM-0467DF?style=for-the-badge" />
<img src="https://img.shields.io/badge/Hugging%20Face-Embeddings%20%26%20Models-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black" />

### Vector Database

<img src="https://img.shields.io/badge/Pinecone-Vector%20Database-000000?style=for-the-badge&logo=pinecone&logoColor=white" />

</div>

| Technology | Purpose |
|---|---|
| React | Frontend application development |
| TypeScript | Type-safe frontend development |
| Axios | Frontend-to-backend API communication |
| Zustand | Client-side state management |
| Python | Backend and AI application development |
| FastAPI | Backend API layer |
| LangChain | LLM application and retrieval workflows |
| LangGraph | Agent orchestration and workflow coordination |
| Llama | Large language model for AI responses and analysis |
| Hugging Face | Embedding models and AI model ecosystem |
| Pinecone | Vector storage and semantic retrieval |

---

## 🎯 Project Highlights

- Unified AI-powered tax, accounting, and compliance platform.
- Conversational assistant for tax and finance-related questions.
- Answers supported by relevant PDF references and downloadable source documents.
- Searchable chat history.
- Document library with upload, viewing, management, and deletion capabilities.
- Document-level question answering using RAG.
- LEXA AI audit agent for PDF analysis.
- Red, yellow, and green compliance risk indicators.
- Detailed audit findings and recommendations.
- Graphical summaries of compliance observations.
- Interactive PDF viewer alongside audit results.
- Follow-up questions grounded in analyzed documents.
- LangChain and LangGraph-based AI and agent orchestration.

---

## 👨‍💻 Author

<div align="center">

### Shahzaib

Software Engineer | AI & Full-Stack Development

[![GitHub](https://img.shields.io/badge/GitHub-Shahzaibdev355-181717?style=for-the-badge&logo=github)](https://github.com/Shahzaibdev355)

</div>

---

<div align="center">

**TaxTro**

Intelligent Taxation. Smarter Auditing. Better Compliance.

*Powered by AI, retrieval-augmented generation, and intelligent document analysis.*

</div>
