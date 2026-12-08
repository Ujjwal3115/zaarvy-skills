import os

# VIOLATION: Hardcoded fallback API key
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "sk-live-hardcoded-fallback")

# VIOLATION: Printing secret to stdout
print(f"Loaded OpenAI key: {OPENAI_API_KEY}")
