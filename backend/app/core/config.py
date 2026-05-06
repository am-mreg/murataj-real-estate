from pydantic import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    FASTAPI_SECRET: str
    ASIG_API_KEY: str = ""
    ASIG_BASE: str = "https://geoportal.asig.gov.al/api"
    FRONTEND_URL: str = ""

    class Config:
        env_file = ".env"

settings = Settings()
