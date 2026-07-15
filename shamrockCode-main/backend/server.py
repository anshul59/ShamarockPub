from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import resend

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
PUB_EMAIL = 'bern@theshamrock.ch'

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ReservationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    date: str
    time: str
    guests: int
    special_requests: Optional[str] = ""

class Reservation(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    date: str
    time: str
    guests: int
    special_requests: str = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "pending"

# Routes
@api_router.get("/")
async def root():
    return {"message": "The Shamrock API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

@api_router.post("/reservations", response_model=Reservation)
async def create_reservation(input: ReservationCreate):
    reservation_obj = Reservation(
        name=input.name,
        email=input.email,
        phone=input.phone,
        date=input.date,
        time=input.time,
        guests=input.guests,
        special_requests=input.special_requests or ""
    )
    
    doc = reservation_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    _ = await db.reservations.insert_one(doc)
    
    # Send email notification
    if resend.api_key:
        try:
            html_content = f"""
            <html>
            <body style="font-family: Arial, sans-serif; background-color: #050a09; color: #E8E6D9; padding: 20px;">
                <div style="max-width: 600px; margin: 0 auto; background-color: #0b1412; padding: 30px; border: 1px solid #D4AF37;">
                    <h1 style="color: #D4AF37; margin-bottom: 20px;">New Reservation Request</h1>
                    <p><strong>Name:</strong> {input.name}</p>
                    <p><strong>Email:</strong> {input.email}</p>
                    <p><strong>Phone:</strong> {input.phone}</p>
                    <p><strong>Date:</strong> {input.date}</p>
                    <p><strong>Time:</strong> {input.time}</p>
                    <p><strong>Number of Guests:</strong> {input.guests}</p>
                    <p><strong>Special Requests:</strong> {input.special_requests or 'None'}</p>
                    <hr style="border-color: #D4AF37; margin: 20px 0;">
                    <p style="color: #A3A3A3; font-size: 12px;">This reservation was made via theshamrock.ch</p>
                </div>
            </body>
            </html>
            """
            
            params = {
                "from": SENDER_EMAIL,
                "to": [PUB_EMAIL],
                "subject": f"New Reservation: {input.name} - {input.date} at {input.time}",
                "html": html_content
            }
            
            await asyncio.to_thread(resend.Emails.send, params)
            logger.info(f"Reservation email sent for {input.name}")
        except Exception as e:
            logger.error(f"Failed to send reservation email: {str(e)}")
    else:
        logger.warning("RESEND_API_KEY not configured - email not sent")
    
    return reservation_obj

@api_router.get("/reservations", response_model=List[Reservation])
async def get_reservations():
    reservations = await db.reservations.find({}, {"_id": 0}).to_list(1000)
    for res in reservations:
        if isinstance(res.get('created_at'), str):
            res['created_at'] = datetime.fromisoformat(res['created_at'])
    return reservations

# Menu data endpoint
@api_router.get("/menu")
async def get_menu():
    return {
        "food": {
            "loaded_fries": [
                {"name": "Paprika Fries", "price": 8.90, "description": "Crispy fries with paprika powder"},
                {"name": "Jalapeños Fries", "price": 9.90, "description": "Jalapeños & coriander mayo"},
                {"name": "Cheesy Bacon Fries", "price": 11.90, "description": "Cheddar cheese sauce, bacon & spring onion"}
            ],
            "pub_snacks": [
                {"name": "Chicken Wings", "price": 12.90, "description": "BBQ / Spicy / Garlic Mayo"},
                {"name": "Chicken Nuggets", "price": 12.90, "description": "Crispy nuggets with dipping sauce"},
                {"name": "Onion Rings", "price": 8.90, "description": "Served with spicy mayo"}
            ],
            "classics": [
                {"name": "Club Sandwich", "price": 22.90, "description": "Chicken, egg, bacon, lettuce, tomato & cocktail sauce"},
                {"name": "Fish & Chips", "price": 25.90, "description": "Crispy battered fish, fries & tartar sauce"}
            ],
            "sharers": [
                {"name": "Loaded Nachos", "price": 12.90, "description": "Cheese, jalapeños, salsa & guacamole"}
            ],
            "burgers": [
                {"name": "Veg Burger", "price": 18.90, "description": "Veg patty, cheddar, lettuce, tomato & house sauce"},
                {"name": "Chicken Burger", "price": 20.90, "description": "Crispy chicken, spicy mayo, lettuce & pickles"},
                {"name": "Beef Burger (180g)", "price": 22.90, "description": "Cheddar, tomato, onions & pub sauce", "note": "All burgers are served with fries"}
            ]
        },
        "drinks": {
            "beers": [
                {"name": "Guinness Draught", "price": 7.50, "description": "The iconic Irish stout"},
                {"name": "Kilkenny", "price": 7.00, "description": "Irish cream ale"},
                {"name": "Local Lager", "price": 6.50, "description": "Fresh Swiss lager"},
                {"name": "Craft IPA", "price": 8.00, "description": "Hoppy India Pale Ale"}
            ],
            "whiskey": [
                {"name": "Jameson", "price": 9.00, "description": "Classic Irish whiskey"},
                {"name": "Tullamore D.E.W.", "price": 10.00, "description": "Triple distilled smooth"},
                {"name": "Bushmills", "price": 11.00, "description": "Single malt Irish"},
                {"name": "Redbreast 12", "price": 15.00, "description": "Premium pot still"}
            ],
            "cocktails": [
                {"name": "Irish Coffee", "price": 12.00, "description": "Coffee, Irish whiskey, cream"},
                {"name": "Guinness Cocktail", "price": 14.00, "description": "Guinness reduction, vanilla, espresso"},
                {"name": "Dublin Mule", "price": 13.00, "description": "Irish whiskey, ginger beer, lime"}
            ],
            "wines": [
                {"name": "House Red", "price": 7.00, "description": "Glass of selected red wine"},
                {"name": "House White", "price": 7.00, "description": "Glass of selected white wine"},
                {"name": "Prosecco", "price": 8.00, "description": "Italian sparkling"}
            ]
        }
    }

# Sports fixtures endpoint
@api_router.get("/sports/fixtures")
async def get_sports_fixtures():
    """Get upcoming sports fixtures - Football, Rugby, Ice Hockey"""
    from datetime import datetime, timedelta
    
    # Generate dynamic fixtures based on current date
    today = datetime.now()
    
    fixtures = [
        # Premier League
        {
            "id": 1,
            "league": "Premier League",
            "home": "Arsenal",
            "away": "Chelsea",
            "date": (today + timedelta(days=2)).strftime("%Y-%m-%d"),
            "time": "15:00",
            "sport": "football"
        },
        {
            "id": 2,
            "league": "Premier League",
            "home": "Liverpool",
            "away": "Manchester United",
            "date": (today + timedelta(days=2)).strftime("%Y-%m-%d"),
            "time": "17:30",
            "sport": "football"
        },
        {
            "id": 3,
            "league": "Premier League",
            "home": "Manchester City",
            "away": "Tottenham",
            "date": (today + timedelta(days=3)).strftime("%Y-%m-%d"),
            "time": "14:00",
            "sport": "football"
        },
        # Six Nations Rugby
        {
            "id": 4,
            "league": "Six Nations",
            "home": "Ireland",
            "away": "France",
            "date": (today + timedelta(days=5)).strftime("%Y-%m-%d"),
            "time": "14:15",
            "sport": "rugby"
        },
        {
            "id": 5,
            "league": "Six Nations",
            "home": "England",
            "away": "Wales",
            "date": (today + timedelta(days=5)).strftime("%Y-%m-%d"),
            "time": "16:45",
            "sport": "rugby"
        },
        {
            "id": 6,
            "league": "Six Nations",
            "home": "Scotland",
            "away": "Italy",
            "date": (today + timedelta(days=6)).strftime("%Y-%m-%d"),
            "time": "15:00",
            "sport": "rugby"
        },
        # Swiss Ice Hockey
        {
            "id": 7,
            "league": "Swiss National League",
            "home": "SC Bern",
            "away": "ZSC Lions",
            "date": (today + timedelta(days=1)).strftime("%Y-%m-%d"),
            "time": "19:45",
            "sport": "hockey"
        },
        {
            "id": 8,
            "league": "Swiss National League",
            "home": "EV Zug",
            "away": "Genève-Servette",
            "date": (today + timedelta(days=3)).strftime("%Y-%m-%d"),
            "time": "19:45",
            "sport": "hockey"
        },
        # Champions League
        {
            "id": 9,
            "league": "Champions League",
            "home": "Real Madrid",
            "away": "Bayern Munich",
            "date": (today + timedelta(days=7)).strftime("%Y-%m-%d"),
            "time": "21:00",
            "sport": "football"
        },
    ]
    
    return {"fixtures": fixtures}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
