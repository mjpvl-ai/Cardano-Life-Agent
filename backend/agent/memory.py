import hashlib

class SecureMemory:
    def __init__(self):
        self.data = {
            "financial_profile": "conservative",
            "health_status": "optimal",
            "governance_preference": "decentralization_maxi"
        }
    
    def get_data(self, key):
        return self.data.get(key)

    def generate_zk_proof(self, claim):
        # Simulate ZK proof generation (Midnight)
        # In reality, this would use a circuit to prove a statement without revealing data
        proof_hash = hashlib.sha256(f"{claim}_proof_salt".encode()).hexdigest()
        return f"zk_proof_{proof_hash[:16]}"
