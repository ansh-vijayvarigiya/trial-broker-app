from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

app = FastAPI(title="NestFinders API", description="Flat Rental Agency API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Property(BaseModel):
    id: int
    title: str
    price: int
    location: str
    area: str
    beds: int
    baths: int
    sqft: int
    image: str
    tag: str


class ContactForm(BaseModel):
    name: str
    email: str
    phone: str
    budget: Optional[str] = None
    message: str


properties_data = [
    {
        "id": 1,
        "title": "Luxury 2BHK in Koregaon Park",
        "price": 25000,
        "location": "Koregaon Park, Pune",
        "area": "Koregaon Park",
        "beds": 2,
        "baths": 2,
        "sqft": 1200,
        "image": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600",
        "tag": "Featured",
    },
    {
        "id": 2,
        "title": "Cozy Studio in Khadki",
        "price": 18000,
        "location": "Khadki, Pune",
        "area": "Khadki",
        "beds": 1,
        "baths": 1,
        "sqft": 550,
        "image": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600",
        "tag": "Available Now",
    },
    {
        "id": 3,
        "title": "Spacious 3BHK in Baner",
        "price": 35000,
        "location": "Baner, Pune",
        "area": "Baner",
        "beds": 3,
        "baths": 2,
        "sqft": 1800,
        "image": "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600",
        "tag": "New Listing",
    },
    {
        "id": 4,
        "title": "Penthouse in Aundh",
        "price": 55000,
        "location": "Aundh, Pune",
        "area": "Aundh",
        "beds": 4,
        "baths": 3,
        "sqft": 2500,
        "image": "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600",
        "tag": "Premium",
    },
    {
        "id": 5,
        "title": "Garden View 2BHK in Pashan",
        "price": 22000,
        "location": "Pashan, Pune",
        "area": "Pashan",
        "beds": 2,
        "baths": 2,
        "sqft": 1100,
        "image": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600",
        "tag": "Popular",
    },
    {
        "id": 6,
        "title": "City View 2BHK in Shivaji Nagar",
        "price": 28000,
        "location": "Shivaji Nagar, Pune",
        "area": "Shivaji Nagar",
        "beds": 2,
        "baths": 2,
        "sqft": 1350,
        "image": "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600",
        "tag": "Trending",
    },
]

services_data = [
    {
        "id": 1,
        "icon": "search",
        "title": "Property Search",
        "description": "Find your perfect flat from our curated collection of verified properties across Pune",
    },
    {
        "id": 2,
        "icon": "handshake",
        "title": "Brokerage Services",
        "description": "Professional guidance throughout the rental process with transparent pricing",
    },
    {
        "id": 3,
        "icon": "file-contract",
        "title": "Documentation",
        "description": "Complete paperwork assistance including agreement drafting and verification",
    },
    {
        "id": 4,
        "icon": "home",
        "title": "Move-in Assistance",
        "description": "End-to-end support ensuring a hassle-free transition to your new home",
    },
]

testimonials_data = [
    {
        "id": 1,
        "text": "NestFinders made my flat search incredibly easy. They understood my budget constraints and found me a beautiful apartment in Koregaon Park within a week!",
        "name": "Rahul Kumar",
        "role": "Software Engineer",
        "initials": "RK",
    },
    {
        "id": 2,
        "text": "As a student, I needed an affordable place near my college. The team helped me find a cozy studio in Khadki at a great price. Highly recommended!",
        "name": "Anjali Patil",
        "role": "MBA Student",
        "initials": "AP",
    },
    {
        "id": 3,
        "text": "Professional, transparent, and reliable - that's NestFinders. They handled all the paperwork and made my move-in process completely hassle-free.",
        "name": "Suresh Mehta",
        "role": "Business Owner",
        "initials": "SM",
    },
]


@app.get("/")
def root():
    return {"message": "Welcome to NestFinders API", "status": "running"}


@app.get("/api/properties")
def get_properties():
    return properties_data


@app.get("/api/properties/{property_id}")
def get_property(property_id: int):
    for prop in properties_data:
        if prop["id"] == property_id:
            return prop
    raise HTTPException(status_code=404, detail="Property not found")


@app.get("/api/services")
def get_services():
    return services_data


@app.get("/api/testimonials")
def get_testimonials():
    return testimonials_data


@app.get("/api/stats")
def get_stats():
    return {"properties": 500, "tenants": 1200, "years": 15, "satisfaction": 98}


@app.post("/api/contact")
def submit_contact(form: ContactForm):
    print(f"Contact form submitted: {form.name} - {form.email}")
    return {
        "message": "Thank you for your message! We will get back to you soon.",
        "success": True,
    }


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
