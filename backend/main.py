from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.agent.core import MasumiAgent

app = FastAPI(title="Cardano Life Agent Orchestrator")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = MasumiAgent()

@app.get("/")
def read_root():
    return {"message": "Masumi Agent Orchestrator is running"}

@app.post("/chat")
def chat(message: str):
    response = agent.process_message(message)
    return {"response": response}

@app.get("/wallet")
def get_wallet():
    return agent.get_wallet_status()

@app.get("/history")
def get_history():
    return agent.get_decision_log()
