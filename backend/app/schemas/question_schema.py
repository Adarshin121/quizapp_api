from pydantic import BaseModel, Field

class QuestionRequest(BaseModel):
    topic: str = Field(..., min_length=2)
    difficulty: str
    num_questions: int = Field(..., gt=0, le=10)

class QuestionResponse(BaseModel):
    questions: list[str]