from fastapi import APIRouter

from app.routes.health import router as health_router
from app.api.v1.routes.ai import router as ai_router

apiRouter = APIRouter()

apiRouter.include_router(
    health_router,
    tags=["Health"]
)

apiRouter.include_router(ai_router)