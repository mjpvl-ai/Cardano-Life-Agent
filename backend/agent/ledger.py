import time

class Ledger:
    def __init__(self):
        self.logs = []
        self.balances = {"default_did": 1000} # ADA

    def log_decision(self, did, action):
        entry = {
            "timestamp": time.time(),
            "did": did,
            "action": action,
            "hash": str(hash(action + str(time.time())))
        }
        self.logs.append(entry)
        print(f"Logged to Ledger: {entry}")

    def get_logs(self, did):
        return [log for log in self.logs if log["did"] == did]

    def get_balance(self, did):
        return self.balances.get(did, 0)
