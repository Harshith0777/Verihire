from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.all import Application, Job, Candidate, User

class ApplicationsService:
    @staticmethod
    def create_application(db: Session, job_id: str, candidate_user: User):
        # Find candidate profile for user
        candidate = db.query(Candidate).filter(Candidate.user_id == candidate_user.id).first()
        if not candidate:
            raise HTTPException(status_code=404, detail="Candidate profile not found")

        job = db.query(Job).filter(Job.id == job_id).first()
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        # Check if already applied
        existing = db.query(Application).filter(
            Application.job_id == job_id,
            Application.candidate_id == candidate.id
        ).first()
        if existing:
            return existing

        application = Application(
            job_id=job_id,
            candidate_id=candidate.id,
            status="applied"
        )
        db.add(application)
        db.commit()
        db.refresh(application)
        return application

    @staticmethod
    def get_applications(db: Session, current_user: User, job_id: str = None):
        if current_user.role != "recruiter":
            raise HTTPException(status_code=403, detail="Only recruiters can view applications")

        # Fetch applications for jobs owned by this recruiter
        query = db.query(Application).join(Job).filter(Job.recruiter_id == current_user.id)
        if job_id:
            query = query.filter(Application.job_id == job_id)

        applications = query.all()
        result = []
        for app in applications:
            result.append({
                "id": app.id,
                "job_id": app.job_id,
                "candidate_id": app.candidate_id,
                "status": app.status,
                "created_at": app.created_at,
                "job": {
                    "id": app.job.id,
                    "title": app.job.title,
                    "company": app.job.company
                },
                "candidate": {
                    "id": app.candidate.id,
                    "user_id": app.candidate.user.id,
                    "full_name": app.candidate.user.full_name,
                    "email": app.candidate.user.email
                }
            })
        return result

    @staticmethod
    def update_application_status(db: Session, application_id: str, status: str, current_user: User):
        if current_user.role != "recruiter":
            raise HTTPException(status_code=403, detail="Only recruiters can update applications")
            
        app = db.query(Application).filter(Application.id == application_id).first()
        if not app:
            raise HTTPException(status_code=404, detail="Application not found")
            
        # Verify ownership
        if app.job.recruiter_id != current_user.id:
            raise HTTPException(status_code=403, detail="Not authorized")
            
        app.status = status
        db.commit()
        db.refresh(app)
        return app
