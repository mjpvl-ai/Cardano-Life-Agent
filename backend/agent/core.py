from backend.agent.memory import SecureMemory
from backend.agent.ledger import Ledger
from backend.agent.did import DIDManager
import random

class MasumiAgent:
    def __init__(self):
        self.memory = SecureMemory()
        self.ledger = Ledger()
        self.did = DIDManager()
        self.identity = self.did.create_identity()
        print(f"Agent initialized with DID: {self.identity}")

    def process_message(self, message: str) -> str:
        # Simulate LLM processing
        print(f"Processing message: {message}")
        
        # Simple keyword matching for demo
        if "finance" in message.lower() or "invest" in message.lower():
            action = "Analyze market data and suggest investment"
            self.ledger.log_decision(self.identity, action)
            return "I have analyzed the market. Based on your risk profile (stored in secure memory), I suggest diversifying into Cardano native tokens."
        
        elif "vote" in message.lower() or "dao" in message.lower():
            action = "Cast vote in DAO"
            self.ledger.log_decision(self.identity, action)
            return "I have cast your vote in the Catalyst DAO for the 'DeFi for All' proposal, aligned with your governance preferences."
            
        elif "health" in message.lower():
             # Simulate Midnight ZK proof
            proof = self.memory.generate_zk_proof("health_status_ok")
            return f"I have verified your health data using a Zero-Knowledge Proof (Midnight). Status: {proof}. No raw data was revealed."

        else:
            return "I am your Cardano Life Agent. I can help with Finance, DAO voting, and managing your Digital Identity."

    def get_wallet_status(self):
        return self.ledger.get_balance(self.identity)

    def get_decision_log(self):
        return self.ledger.get_logs(self.identity)
