from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.db.database import get_db
from backend.app.db.models import Mine
from backend.app.schemas.schemas import MineResponse

router = APIRouter()

@router.get("/mines", response_model=List[MineResponse])
def get_mines(db: Session = Depends(get_db)):
    mines = db.query(Mine).all()
    return mines

@router.get("/mines/{id}", response_model=MineResponse)
def get_mine(id: int, db: Session = Depends(get_db)):
    mine = db.query(Mine).filter(Mine.id == id).first()
    if not mine:
        raise HTTPException(status_code=404, detail="Mine not found")
    return mine
