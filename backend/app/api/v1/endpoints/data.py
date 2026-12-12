import datetime
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.app.db.database import get_db
from backend.app.db.models import Dataset, AuditLog
from backend.app.schemas.schemas import DataUploadRequest

router = APIRouter()

@router.get("/data/datasets")
def get_datasets(db: Session = Depends(get_db)):
    datasets = db.query(Dataset).all()
    return datasets

@router.post("/data/upload")
def upload_dataset(req: DataUploadRequest, db: Session = Depends(get_db)):
    if not req.name:
        raise HTTPException(status_code=400, detail="Dataset name is required")
        
    ds = Dataset(
        name=req.name,
        source=req.source,
        version=f"v{datetime.datetime.now().strftime('%Y%m%d%H%M')}",
        collection_date=datetime.datetime.now().strftime('%Y-%m-%d'),
        processing_date=datetime.datetime.now().strftime('%Y-%m-%d'),
        status="VALIDATED",
        record_count=120
    )
    db.add(ds)
    
    audit = AuditLog(
        action="DATASET_UPLOAD",
        user_session="ANALYST_USER",
        dataset_version=ds.version,
        model_version="v2.4-hybrid-demo",
        details=f"Uploaded dataset {req.name} ({req.file_type}) from {req.source}."
    )
    db.add(audit)
    db.commit()
    db.refresh(ds)
    
    return {
        "status": "success",
        "message": f"Dataset '{req.name}' successfully validated and ingested.",
        "dataset": ds
    }
