import os
from typing import List, Dict, Optional, Any
from supabase import create_client, Client
from openai import OpenAI
import json
from datetime import datetime

class MemoryManager:
    def __init__(self):
        self.supabase: Client = create_client(
            os.getenv("SUPABASE_URL", ""),
            os.getenv("SUPABASE_SERVICE_KEY", "")
        )
        api_key = os.getenv("OPENAI_API_KEY")
        if api_key:
            self.openai = OpenAI(api_key=api_key)
        else:
            self.openai = None
            print("WARNING: OPENAI_API_KEY not set. Memory embedding will fail.")
        self.embedding_model = "text-embedding-3-small"

    def _get_embedding(self, text: str) -> List[float]:
        """Generates embedding for the given text."""
        if not self.openai:
            # Return dummy embedding if no key (for structural testing only)
            return [0.0] * 1536
        
        response = self.openai.embeddings.create(
            input=text,
            model=self.embedding_model
        )
        return response.data[0].embedding

    def ingest_memory(self, content: str, tenant_id: str, memory_type: str, source_module: str, metadata: Dict[str, Any] = None) -> Dict[str, Any]:
        """
        Ingests a new memory into the system.
        
        Args:
            content: The text content of the memory.
            tenant_id: The UUID of the tenant.
            memory_type: 'fact', 'event', 'decision', or 'insight'.
            source_module: origin of the memory (e.g., 'crisis_room').
            metadata: Additional JSON metadata.
        """
        if metadata is None:
            metadata = {}
            
        # 1. Generate Embedding
        embedding = self._get_embedding(content)
        
        # 2. Prepare Record
        record = {
            "tenant_id": tenant_id,
            "content": content,
            "embedding": embedding,
            "memory_type": memory_type,
            "source_module": source_module,
            "metadata": metadata,
            # importance_score: 0.5 (default in DB)
            # created_at: default now()
        }
        
        # 3. Persist to Supabase
        response = self.supabase.table("project_memories").insert(record).execute()
        return response.data[0] if response.data else {}

    def recall_context(self, query: str, tenant_id: str, limit: int = 5, threshold: float = 0.7) -> List[Dict[str, Any]]:
        """
        Recalls relevant memories based on a semantic query.
        
        Args:
            query: The search query.
            tenant_id: The UUID of the tenant to filter by.
            limit: Max number of results.
            threshold: Similarity threshold (0-1).
        """
        # 1. Generate Query Embedding
        query_embedding = self._get_embedding(query)
        
        # 2. Execute RPC call for similarity search
        # Note: We assume a 'match_memories' function exists in Supabase for vector search.
        # If not, we might need to rely on the library's filtering or implement the RPC.
        # Using Supabase py client 'rpc' method.
        
        params = {
            "query_embedding": query_embedding,
            "match_threshold": threshold,
            "match_count": limit,
            "filter_tenant_id": tenant_id
        }
        
        try:
            response = self.supabase.rpc("match_memories", params).execute()
            return response.data
        except Exception as e:
            print(f"Error during memory recall: {e}")
            # Fallback or empty retrieval
            return []

    def consolidate_daily_memories(self, tenant_id: str):
        """
        Consolidates events from the last 24h into insights.
        (Placeholder Implementation)
        """
        # Logic to fetch recent events and summarize using LLM would go here.
        pass
