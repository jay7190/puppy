from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from apps.accounts.models import UserProfile
from apps.puppies.models import Breed, Puppy, PuppyImage
from apps.enquiries.models import Enquiry
from apps.content.models import Testimonial, GalleryItem, FAQ, SiteSettings

class Command(BaseCommand):
    help = 'Seeds database with 6 breeds, 15 puppies, 5 testimonials, 8 gallery items, 12 FAQs, demo admin & staff'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.NOTICE("Seeding PawNest Dubai database..."))

        # 1. Site Settings Singleton
        settings = SiteSettings.load()
        settings.business_name = "PawNest Dubai"
        settings.tagline = "Every puppy is family"
        settings.phone = "+971 4 399 2211"
        settings.whatsapp = "+971 50 123 4567"
        settings.email = "adoptions@pawnest.ae"
        settings.address = "Warehouse 14, Al Quoz Creative Zone 3, Dubai, UAE"
        settings.currency = "AED"
        settings.save()
        self.stdout.write(self.style.SUCCESS("✓ SiteSettings configured"))

        # 2. Demo Users: 1 Admin and 1 Staff (for role testing)
        admin_user, _ = User.objects.get_or_create(username='admin', defaults={'email': 'admin@pawnest.ae'})
        admin_user.set_password('Admin@123')
        admin_user.is_staff = True
        admin_user.is_superuser = True
        admin_user.first_name = "System"
        admin_user.last_name = "Admin"
        admin_user.save()
        admin_profile, _ = UserProfile.objects.get_or_create(user=admin_user)
        admin_profile.role = 'admin'
        admin_profile.save()

        staff_user, _ = User.objects.get_or_create(username='staff', defaults={'email': 'staff@pawnest.ae'})
        staff_user.set_password('Staff@123')
        staff_user.is_staff = True
        staff_user.is_superuser = False
        staff_user.first_name = "Senior"
        staff_user.last_name = "Counselor"
        staff_user.save()
        staff_profile, _ = UserProfile.objects.get_or_create(user=staff_user)
        staff_profile.role = 'staff'
        staff_profile.save()
        self.stdout.write(self.style.SUCCESS("✓ Demo users ready: admin / Admin@123 (Admin), staff / Staff@123 (Staff)"))

        # 3. 6 Breeds
        breeds_data = [
            {
                "name": "French Bulldog",
                "description": "Compact, affectionate and calm. Ideal companion for Dubai luxury apartment living with minimal exercise requirements.",
                "origin": "France",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Maltipoo",
                "description": "Gentle, intelligent and hypoallergenic. Highly popular across UAE families looking for soft, low-shedding luxury companions.",
                "origin": "United States",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Golden Retriever",
                "description": "Devoted, patient, and loving. The gold standard for family dogs in spacious villa communities across Arabian Ranches and Palm Jumeirah.",
                "origin": "Scotland",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Pomeranian",
                "description": "Vibrant, glamorous and compact with a royal teddy bear double coat. Thrives on companionship and attention.",
                "origin": "Germany",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Cavapoo",
                "description": "Loving mix of Cavalier King Charles Spaniel and Poodle. Exceptionally friendly, empathetic, and gentle around young children.",
                "origin": "United Kingdom",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Toy Poodle",
                "description": "Remarkably intelligent, hypoallergenic, and non-shedding. Highly adaptable to urban penthouses and luxury living.",
                "origin": "France",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80"
            }
        ]

        breeds_map = {}
        for b in breeds_data:
            obj, _ = Breed.objects.update_or_create(name=b["name"], defaults=b)
            breeds_map[b["name"]] = obj
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(breeds_map)} breeds"))

        # 4. 15 Puppies
        puppies_seed = [
            {
                "name": "Milo",
                "breed": breeds_map["French Bulldog"],
                "gender": "male",
                "age_months": 2.5,
                "color": "Lilac Fawn",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 8500.00,
                "description": "Milo is a rare lilac fawn boy with sweet round eyes and a calm demeanor. Raised in our Al Quoz showroom, crate-acclimated, and loves lap naps.",
                "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981001",
            },
            {
                "name": "Bella",
                "breed": breeds_map["Maltipoo"],
                "gender": "female",
                "age_months": 2.8,
                "color": "Apricot Champagne",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": False,
                "video": "",
                "price_aed": 7200.00,
                "description": "Bella is an enchanting hypoallergenic Maltipoo princess with silk-soft curls. Highly affectionate and gentle, perfect for allergy-sensitive households.",
                "image": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981002",
            },
            {
                "name": "Leo",
                "breed": breeds_map["Golden Retriever"],
                "gender": "male",
                "age_months": 3.0,
                "color": "Honey Cream",
                "origin": "imported",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 9800.00,
                "description": "Leo boasts champion European lineage and an exceptionally docile character. Well-socialized, leash-trained, and eager to please.",
                "image": "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981003",
            },
            {
                "name": "Chloe",
                "breed": breeds_map["Pomeranian"],
                "gender": "female",
                "age_months": 2.2,
                "color": "Pure White",
                "origin": "imported",
                "status": "available",
                "is_featured": True,
                "has_video": False,
                "video": "",
                "price_aed": 11500.00,
                "description": "Chloe is a Teacup Pomeranian with an angelic polar-bear coat and compact teddy snout. Playful, radiant, and accustomed to gentle grooming.",
                "image": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981004",
            },
            {
                "name": "Oliver",
                "breed": breeds_map["Cavapoo"],
                "gender": "male",
                "age_months": 2.6,
                "color": "Ruby Red & White",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": False,
                "video": "",
                "price_aed": 7800.00,
                "description": "Oliver has silky ruby curls and a heart badge on his chest. Soft, empathetic temperament; thrives around young children and friendly pets.",
                "image": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981005",
            },
            {
                "name": "Coco",
                "breed": breeds_map["Toy Poodle"],
                "gender": "female",
                "age_months": 2.4,
                "color": "Chocolate Red",
                "origin": "imported",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 8900.00,
                "description": "Coco is a miniature red curly beauty with quick wit and unmatched charm. Fast learner who has already grasped basic pad training.",
                "image": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981006",
            },
            {
                "name": "Teddy",
                "breed": breeds_map["Pomeranian"],
                "gender": "male",
                "age_months": 2.7,
                "color": "Golden Orange",
                "origin": "local",
                "status": "available",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 9400.00,
                "description": "Teddy is a miniature bundle of joy with a glorious fox-like tail and lively step. Extremely affectionate and vocal when greeting family.",
                "image": "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981007",
            },
            {
                "name": "Luna",
                "breed": breeds_map["Cavapoo"],
                "gender": "female",
                "age_months": 2.9,
                "color": "Blonde Cream",
                "origin": "imported",
                "status": "available",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7500.00,
                "description": "Luna is a gentle soul with soft wavy fur and huge hazel eyes. Loves quiet evenings, cuddles, and outdoor grass strolls.",
                "image": "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981008",
            },
            {
                "name": "Simba",
                "breed": breeds_map["Golden Retriever"],
                "gender": "male",
                "age_months": 3.2,
                "color": "Warm Golden",
                "origin": "local",
                "status": "available",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 8800.00,
                "description": "Simba is strong, playful, and loves water games. He is very patient with children and shows outstanding emotional intelligence.",
                "image": "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981009",
            },
            {
                "name": "Winston",
                "breed": breeds_map["French Bulldog"],
                "gender": "male",
                "age_months": 2.8,
                "color": "Platinum Cream",
                "origin": "imported",
                "status": "available",
                "is_featured": False,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 10200.00,
                "description": "Winston is a platinum Frenchie with a robust chest and adorable bat ears. He is calm, quiet, and well-suited for high-rise Dubai towers.",
                "image": "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981010",
            },
            {
                "name": "Daisy",
                "breed": breeds_map["Maltipoo"],
                "gender": "female",
                "age_months": 2.5,
                "color": "Snow White",
                "origin": "local",
                "status": "reserved",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7100.00,
                "description": "Daisy is reserved for a family in Palm Jumeirah pending final home delivery. Pure white coat, microchipped and fully vet cleared.",
                "image": "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981011",
            },
            {
                "name": "Bruno",
                "breed": breeds_map["French Bulldog"],
                "gender": "male",
                "age_months": 3.0,
                "color": "Blue Brindle",
                "origin": "imported",
                "status": "reserved",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 8900.00,
                "description": "Bruno has striking blue brindle markings. Reserved for a villa in Arabian Ranches III awaiting vaccination booster sign-off.",
                "image": "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981012",
            },
            {
                "name": "Cleo",
                "breed": breeds_map["Toy Poodle"],
                "gender": "female",
                "age_months": 2.7,
                "color": "Dark Apricot",
                "origin": "local",
                "status": "reserved",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 8400.00,
                "description": "Cleo is reserved by a couple in Downtown Dubai. Playful, alert, and hypoallergenic.",
                "image": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981013",
            },
            {
                "name": "Zara",
                "breed": breeds_map["Maltipoo"],
                "gender": "female",
                "age_months": 3.5,
                "color": "Vanilla Cream",
                "origin": "local",
                "status": "sold",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7500.00,
                "description": "Zara found her happy forever home in Emirates Hills! She is doing wonderful with her new family and sibling retriever.",
                "image": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981014",
            },
            {
                "name": "Rocky",
                "breed": breeds_map["Golden Retriever"],
                "gender": "male",
                "age_months": 4.0,
                "color": "Light Golden",
                "origin": "imported",
                "status": "sold",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 9200.00,
                "description": "Rocky graduated to his forever home in Jumeirah Islands. Loving his garden lawn and family beach trips.",
                "image": "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810981015",
            }
        ]

        for p in puppies_seed:
            health_badge = {
                "vaccinated": True,
                "microchipped": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "microchip_id": f"981098{p['microchip']}",
                "clinic": "Dubai Central Veterinary Clinic",
                "warranty_months": 12
            }
            pup, _ = Puppy.objects.update_or_create(
                name=p["name"],
                defaults={
                    "breed": p["breed"],
                    "gender": p["gender"],
                    "age_months": p["age_months"],
                    "color": p["color"],
                    "origin": p["origin"],
                    "status": p["status"],
                    "is_featured": p["is_featured"],
                    "has_video": p["has_video"],
                    "video": p["video"],
                    "price_aed": p["price_aed"],
                    "description": p["description"],
                    "health_info": health_badge
                }
            )
            # Create primary and gallery image
            PuppyImage.objects.get_or_create(
                puppy=pup,
                image_url=p["image"],
                defaults={"is_primary": True, "caption": f"{pup.name} portrait"}
            )
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(puppies_seed)} puppies with primary and gallery images"))

        # 5. 5 Testimonials
        testimonials_seed = [
            {
                "client_name": "Tariq & Sarah Mansoor",
                "location": "Palm Jumeirah, Dubai",
                "puppy_name": "Barnaby (French Bulldog)",
                "rating": 5,
                "quote": "PawNest made adopting Barnaby seamless and completely stress-free. He arrived with his official UAE passport, registered microchip, and full health clearance. Truly the gold standard.",
                "avatar_url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
                "is_featured": True
            },
            {
                "client_name": "Dr. Elena Rostova",
                "location": "Dubai Marina",
                "puppy_name": "Mochi (Maltipoo)",
                "rating": 5,
                "quote": "As someone with mild dog allergies, finding a genuine hypoallergenic puppy was crucial. Mochi doesn't shed at all and has the sweetest soul. The Al Quoz lounge viewing was private and relaxing.",
                "avatar_url": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
                "is_featured": True
            },
            {
                "client_name": "Marcus & Chloe Sterling",
                "location": "Arabian Ranches III",
                "puppy_name": "Simba (Golden Retriever)",
                "rating": 5,
                "quote": "Our children are in love with Simba. He's calm, gentle, and the 1-year genetic health guarantee gave us complete confidence. The white-glove home delivery kit was a wonderful surprise.",
                "avatar_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
                "is_featured": True
            },
            {
                "client_name": "Humaid Al-Nuaimi",
                "location": "Downtown Dubai",
                "puppy_name": "Chloe (Pomeranian)",
                "rating": 5,
                "quote": "The team was responsive on WhatsApp from minute one. They provided video check-ins and arranged a private viewing that fit my schedule. Exemplary professionalism.",
                "avatar_url": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
                "is_featured": True
            },
            {
                "client_name": "Nathalie Dupont",
                "location": "Jumeirah Islands",
                "puppy_name": "Oliver (Cavapoo)",
                "rating": 5,
                "quote": "Oliver has brought so much joy into our home. Knowing that PawNest enforces zero-puppy-mill standards gave us total ethical peace of mind.",
                "avatar_url": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
                "is_featured": True
            }
        ]

        for t in testimonials_seed:
            Testimonial.objects.update_or_create(client_name=t["client_name"], defaults=t)
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(testimonials_seed)} verified testimonials"))

        # 6. 8 Gallery Items
        gallery_seed = [
            {
                "title": "The Mansoor Family with Barnaby",
                "image_url": "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80",
                "category": "happy_family",
                "puppy_name": "Barnaby",
                "is_featured": True
            },
            {
                "title": "Dr. Elena & Mochi First Day Home",
                "image_url": "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=800&q=80",
                "category": "happy_family",
                "puppy_name": "Mochi",
                "is_featured": True
            },
            {
                "title": "Simba in the Garden",
                "image_url": "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
                "category": "happy_family",
                "puppy_name": "Simba",
                "is_featured": True
            },
            {
                "title": "Zara Safely Settled in Emirates Hills",
                "image_url": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=800&q=80",
                "category": "gone_home",
                "puppy_name": "Zara",
                "is_featured": True
            },
            {
                "title": "Rocky Handover in Jumeirah Islands",
                "image_url": "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80",
                "category": "gone_home",
                "puppy_name": "Rocky",
                "is_featured": True
            },
            {
                "title": "Al Quoz VIP Puppy Socialization Room",
                "image_url": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80",
                "category": "sanctuary",
                "puppy_name": "Sanctuary View",
                "is_featured": True
            },
            {
                "title": "Morning Playroom Routine",
                "image_url": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
                "category": "sanctuary",
                "puppy_name": "Nursery",
                "is_featured": True
            },
            {
                "title": "Veterinary Health Inspection Station",
                "image_url": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80",
                "category": "sanctuary",
                "puppy_name": "Clinical Exam",
                "is_featured": True
            }
        ]

        for g in gallery_seed:
            GalleryItem.objects.update_or_create(title=g["title"], defaults=g)
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(gallery_seed)} gallery items"))

        # 7. 12 FAQs
        faqs_seed = [
            # Adoption
            {
                "question": "How does the adoption process work?",
                "answer": "Browse our online catalog, enquire online or via WhatsApp, schedule a private meet & greet at our Al Quoz viewing lounge, and complete the adoption paperwork with full veterinary sign-off.",
                "category": "adoption",
                "order": 1
            },
            {
                "question": "Can we visit your showroom in Dubai to meet the puppies in person?",
                "answer": "Yes, absolutely! Our climate-controlled VIP Sanctuary and socialization lounge is located in Al Quoz Creative Zone 3, Dubai. We are open for appointments 7 days a week from 10:00 AM to 8:00 PM.",
                "category": "adoption",
                "order": 2
            },
            {
                "question": "What is the difference between Local Showroom and Imported companions?",
                "answer": "Local showroom puppies are raised in our partner UAE nurseries and ready for immediate meet & greet. Imported companions are carefully sourced from accredited European kennels with flight manifests and travel veterinary clearance.",
                "category": "adoption",
                "order": 3
            },
            # Health
            {
                "question": "What vaccinations and health checks are included?",
                "answer": "Every puppy receives DHPPi and Rabies vaccinations, deworming treatments, an official 15-digit microchip registered with Dubai Municipality, and a signed health examination certificate from our veterinary partners.",
                "category": "health",
                "order": 1
            },
            {
                "question": "What does the 1-Year Genetic Health Guarantee cover?",
                "answer": "Our legally binding 1-year guarantee protects against congenital and hereditary health disorders affecting life expectancy, such as congenital heart defects or severe hip dysplasia.",
                "category": "health",
                "order": 2
            },
            {
                "question": "Which breeds are hypoallergenic and good for allergy sufferers?",
                "answer": "Maltipoos, Toy Poodles, and Cavapoos are our most popular low-dander, low-shedding breeds well-suited for families with mild to moderate dog allergies.",
                "category": "health",
                "order": 3
            },
            # Delivery
            {
                "question": "Do you deliver to Abu Dhabi, Sharjah, and other Emirates?",
                "answer": "Yes! We offer chauffeur-driven, climate-controlled white-glove pet delivery across all 7 Emirates: Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah.",
                "category": "delivery",
                "order": 1
            },
            {
                "question": "How quickly can my puppy be delivered?",
                "answer": "Available local showroom puppies can be delivered within 24 to 48 hours following final veterinary checkout. You can also pick up directly from our Al Quoz lounge.",
                "category": "delivery",
                "order": 2
            },
            {
                "question": "What comes in the PawNest Luxury Starter Kit?",
                "answer": "Every companion arrives with premium Royal Canin puppy food, a memory-foam orthopedic bed, scented blanket from the mother, stainless steel feeding bowls, chew toys, leash, and collar.",
                "category": "delivery",
                "order": 3
            },
            # General
            {
                "question": "Are your pricing fees fully transparent?",
                "answer": "Yes, 100%. All adoption fees are clearly stated in UAE Dirhams (AED) and include 5% UAE VAT, microchipping, vaccinations, health certifications, and initial starter kit with no hidden surprises.",
                "category": "general",
                "order": 1
            },
            {
                "question": "Do you support payment or online card checkouts?",
                "answer": "No. PawNest is an ethical adoption catalog and lead-generation portal. We do not process online transactions; all adoptions involve direct counselor consultation and in-person or verified bank settlement.",
                "category": "general",
                "order": 2
            },
            {
                "question": "What ongoing post-adoption support is provided?",
                "answer": "We provide lifetime support including direct telephone and WhatsApp access to our pet nutritionists and trainers, as well as a complimentary 7-day veterinary checkup voucher.",
                "category": "general",
                "order": 3
            }
        ]

        for f in faqs_seed:
            FAQ.objects.update_or_create(question=f["question"], defaults=f)
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(faqs_seed)} FAQs across 4 categories"))
        self.stdout.write(self.style.SUCCESS("✨ Database seeding complete!"))
