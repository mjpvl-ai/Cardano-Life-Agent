# Cardano Life Agent

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Cardano](https://img.shields.io/badge/Cardano-0033AD?style=for-the-badge&logo=cardano&logoColor=white)
![IPFS](https://img.shields.io/badge/IPFS-65C2CB?style=for-the-badge&logo=ipfs&logoColor=white)

**Team Name:** Cognitive Agentic AI  
**Team Leader:** Jayaprakash Murugan

## Problem Statement
Today's personalized AI assistants (Siri, Alexa, etc.) are centrally owned by corporations, leading to massive privacy violations, monetization of user data without consent, and a lack of interoperable agency. Users are unable to grant a trusted, self-sovereign digital assistant the authority to securely manage their personal finance, health, and identity in the decentralized web (Web3).

## Solution: Cardano Life Agents
We propose "Cardano Life Agents", a network of self-learning AI agents that act as digital life companions and personal assistants, running securely on the Cardano blockchain.
*   **Decentralized Ownership**: Agents are owned by the user, not corporations.
*   **Self-Sovereign Automation**: Capable of executing high-value tasks (DeFi swaps, DAO votes) via Smart Contracts.
*   **Privacy First**: Sensitive data is stored in secure, encrypted memory (IPFS) and verified using Zero-Knowledge Proofs (Midnight).

## Key Features
1.  **Automated Financial Management**: Executes smart contract-based micro-payments and investment strategies.
2.  **Secure Communication**: Manages correspondence based on user preferences.
3.  **DAO/Governance Participation**: Acts as a trusted proxy to vote in DAOs based on user-defined parameters.
4.  **Decentralized Data Learning**: Continuously improves by learning from secure, encrypted data streams.

## Architecture & Technologies
*   **Frontend**: React, TypeScript, Vite, TailwindCSS.
*   **Backend (Agent Orchestrator)**: Python, FastAPI.
*   **Blockchain Layer (Simulated for Hackathon)**:
    *   **Cardano/Plutus**: For smart contracts and transaction logging.
    *   **Atala PRISM**: For Decentralized Identity (DID).
    *   **Midnight**: For Zero-Knowledge Proofs (privacy preservation).
    *   **Masumi Network**: Protocol for AI agent economy and orchestration.

## Project Structure
```
cardano_life_agent/
├── frontend/                 # React Application
│   ├── src/
│   │   ├── components/       # UI Components (Dashboard, Chat, Wallet, Settings)
│   │   ├── App.tsx           # Main Application Logic
│   │   └── ...
│   └── ...
├── backend/                  # Python Agent Orchestrator
│   ├── agent/
│   │   ├── core.py           # Masumi Agent Logic
│   │   ├── memory.py         # Secure Memory & ZK Proof Simulation
│   │   ├── ledger.py         # Mock Blockchain Ledger
│   │   └── did.py            # DID Simulation
│   ├── main.py               # API Entry Point
│   └── requirements.txt      # Python Dependencies
└── smart_contracts/          # Placeholder for Plutus/Midnight contracts
```

## Getting Started

### Prerequisites
*   Node.js (v18+)
*   Python (v3.8+)

### Installation & Running

1.  **Clone the Repository**
    ```bash
    git clone <repository_url>
    cd cardano_life_agent
    ```

2.  **Start the Backend Server**
    ```bash
    cd backend
    python3 -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8000
    ```
    The backend API will be available at `http://localhost:8000`.

3.  **Start the Frontend Application**
    Open a new terminal:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    The application will be accessible at `http://localhost:5173`.

## Usage Guide
1.  **Dashboard**: View your agent's status, financial health, and recent activities.
2.  **Agent Chat**: Interact with your agent naturally. Try commands like:
    *   "Analyze the market and invest."
    *   "Vote on the latest DAO proposal."
    *   "Verify my health status for insurance."
3.  **Wallet**: Monitor your agent's wallet balance and view the immutable decision log (hashed on-chain).
4.  **Settings**: Manage privacy settings and view Midnight ZK Proof capabilities.

## Future Roadmap
*   **Mainnet Integration**: Replace simulations with actual Plutus smart contracts and Atala PRISM SDK.
*   **Midnight Integration**: Implement real ZK-circuits for private data verification.
*   **Masumi Network**: Deploy agent on the live Masumi Network for cross-agent collaboration.
