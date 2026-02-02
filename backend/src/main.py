from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from src.services.memory_engine import MemoryManager
import os
from dotenv import load_dotenv

# Load env vars
load_dotenv()

app = FastAPI(title="GovSentinel Core API", version="2.1")

# Dependency
def get_memory_manager():
    return MemoryManager()

# Models
class MemoryIngestRequest(BaseModel):
    content: str
    tenant_id: str
    memory_type: str = "event" # fact, event, decision, insight
    source_module: str = "api"
    metadata: Dict[str, Any] = {}

class RecallRequest(BaseModel):
    query: str
    tenant_id: str
    limit: int = 5
    threshold: float = 0.7

# Endpoints
@app.get("/health")
def health_check():
    return {"status": "ok", "version": "2.1"}

@app.post("/v1/memory")
def ingest_memory(request: MemoryIngestRequest, manager: MemoryManager = Depends(get_memory_manager)):
    try:
        result = manager.ingest_memory(
            content=request.content,
            tenant_id=request.tenant_id,
            memory_type=request.memory_type,
            source_module=request.source_module,
            metadata=request.metadata
        )
        return {"status": "success", "data": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/v1/recall")
def recall_context(request: RecallRequest, manager: MemoryManager = Depends(get_memory_manager)):
    try:
        results = manager.recall_context(
            query=request.query,
            tenant_id=request.tenant_id,
            limit=request.limit,
            threshold=request.threshold
        )
        return {"status": "success", "data": results}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("src.main:app", host="0.0.0.0", port=8000, reload=True)
