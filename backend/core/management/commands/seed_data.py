from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from core.models import Breed, Puppy, PuppyImage, Enquiry, Testimonial

class Command(BaseCommand):
    help = 'Seeds database with realistic Dubai puppy listings, breeds, testimonials, and demo admin'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.NOTICE("Clearing old data and seeding PawNest Dubai..."))

        # 1. Superuser / Staff account
        admin_user, created = User.objects.get_or_create(username='admin', defaults={'email': 'admin@pawnest.ae'})
        admin_user.set_password('Admin@123')
        admin_user.is_staff = True
        admin_user.is_superuser = True
        admin_user.first_name = "Hamdan"
        admin_user.last_name = "Al-Maktoum"
        admin_user.save()
        self.stdout.write(self.style.SUCCESS("✓ Admin user created/updated: admin / Admin@123"))

        # 2. Breeds
        breeds_data = [
            {
                "name": "French Bulldog",
                "size": "Small",
                "temperament": "Playful, Affectionate, Easygoing, Quiet",
                "hypoallergenic": False,
                "origin": "France",
                "description": "Compact, muscular companion with irresistible bat ears. Perfectly suited for Dubai apartment living and high-rise lifestyles.",
                "image_url": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80"
            },
            {
                "name": "Maltipoo",
                "size": "Small",
                "temperament": "Gentle, Intelligent, Affectionate, Playful",
                "hypoallergenic": True,
                "origin": "United States",
                "description": "Beloved cross between a Maltese and Toy Poodle. Fluffy, low-shedding, and hypoallergenic—a top favorite across UAE families.",
                "image_url": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=800&q=80"
            },
            {
                "name": "Golden Retriever",
                "size": "Large",
                "temperament": "Devoted, Intelligent, Friendly, Patient",
                "hypoallergenic": False,
                "origin": "Scotland",
                "description": "The quintessential gentle family giant. Loving with children, eager to please, and thrives in villa communities like Arabian Ranches.",
                "image_url": "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80"
            },
            {
                "name": "Pomeranian",
                "size": "Small",
                "temperament": "Lively, Extroverted, Curious, Loving",
                "hypoallergenic": False,
                "origin": "Germany",
                "description": "Teddy bear coat and bold, vivacious spirit. A luxurious miniature companion that loves being the center of attention in Downtown Dubai.",
                "image_url": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=800&q=80"
            },
            {
                "name": "Cavapoo",
                "size": "Small",
                "temperament": "Playful, Loving, Friendly, Sociable",
                "hypoallergenic": True,
                "origin": "United Kingdom",
                "description": "Gentle mix of Cavalier King Charles Spaniel and Poodle. Soft wavy coat, expressive round eyes, and deeply affectionate nature.",
                "image_url": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80"
            },
            {
                "name": "Toy Poodle",
                "size": "Small",
                "temperament": "Extremely Smart, Alert, Loyal, Trainable",
                "hypoallergenic": True,
                "origin": "France",
                "description": "Remarkably intelligent and non-shedding. Highly adaptable to urban Dubai penthouse life with a royal, aristocratic charm.",
                "image_url": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80"
            },
            {
                "name": "Siberian Husky",
                "size": "Large",
                "temperament": "Outgoing, Mischievous, Loyal, Energetic",
                "hypoallergenic": False,
                "origin": "Siberia",
                "description": "Striking wolf-like beauty with glacier-blue or heterochromatic eyes. Thrives in climate-controlled indoor UAE homes and cool winter park runs.",
                "image_url": "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80"
            },
            {
                "name": "Beagle",
                "size": "Medium",
                "temperament": "Amiable, Merry, Curious, Sturdy",
                "hypoallergenic": False,
                "origin": "United Kingdom",
                "description": "Happy-go-lucky hound with a heart of gold. Excellent temperament around children and loves weekend morning strolls along Kite Beach.",
                "image_url": "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=800&q=80"
            }
        ]

        created_breeds = {}
        for b_data in breeds_data:
            breed_obj, _ = Breed.objects.update_or_create(name=b_data["name"], defaults=b_data)
            created_breeds[b_data["name"]] = breed_obj
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(created_breeds)} breeds"))

        # 3. Puppies
        puppies_data = [
            {
                "name": "Milo",
                "breed": created_breeds["French Bulldog"],
                "gender": "Male",
                "age_weeks": 9,
                "color": "Lilac Fawn",
                "price_aed": 8500.00,
                "status": "Available",
                "featured": True,
                "microchip_id": "981098104423101",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80",
                "description": "Milo is a rare lilac fawn Frenchie boy with adorable wrinkled brow and curious button eyes. He loves lap cuddles and gentle play. Fully vet certified by Dubai Central Veterinary Clinic.",
                "personality_traits": "Cuddly, Gentle, Calm, Food Lover",
            },
            {
                "name": "Bella",
                "breed": created_breeds["Maltipoo"],
                "gender": "Female",
                "age_weeks": 10,
                "color": "Apricot Champagne",
                "price_aed": 7200.00,
                "status": "Available",
                "featured": True,
                "microchip_id": "981098104423102",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=800&q=80",
                "description": "Bella is an enchanting hypoallergenic Maltipoo princess with silk-soft apricot curls. Hypoallergenic and non-shedding, ideal for families with allergies. Loves learning tricks.",
                "personality_traits": "Hypoallergenic, Intelligent, Eager to Please, Playful",
            },
            {
                "name": "Leo",
                "breed": created_breeds["Golden Retriever"],
                "gender": "Male",
                "age_weeks": 11,
                "color": "Honey Cream",
                "price_aed": 9800.00,
                "status": "Available",
                "featured": True,
                "microchip_id": "981098104423103",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
                "description": "Leo has champion European bloodlines and an exceptionally docile, loving temperament. He has begun early puppy socialization and crate readiness. Perfect for villa gardens.",
                "personality_traits": "Loyal, Patient, Gentle with Children, Water Loving",
            },
            {
                "name": "Chloe",
                "breed": created_breeds["Pomeranian"],
                "gender": "Female",
                "age_weeks": 8,
                "color": "Pure White",
                "price_aed": 11500.00,
                "status": "Available",
                "featured": True,
                "microchip_id": "981098104423104",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=800&q=80",
                "description": "Chloe is a Teacup Pomeranian with an angelic polar-bear double coat and compact teddy bear snout. Playful, radiant, and accustomed to gentle grooming sessions.",
                "personality_traits": "Fluffy, Confident, Loving, Micro Companion",
            },
            {
                "name": "Oliver",
                "breed": created_breeds["Cavapoo"],
                "gender": "Male",
                "age_weeks": 10,
                "color": "Ruby Red & White",
                "price_aed": 7800.00,
                "status": "Available",
                "featured": True,
                "microchip_id": "981098104423105",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80",
                "description": "Oliver is a sweet-tempered Cavapoo boy with ruby curls and a heart badge on his chest. Inquisitive, soft, and thrives around children and friendly household cats.",
                "personality_traits": "Social, Cuddly, Child Friendly, Hypoallergenic",
            },
            {
                "name": "Coco",
                "breed": created_breeds["Toy Poodle"],
                "gender": "Female",
                "age_weeks": 9,
                "color": "Chocolate Red",
                "price_aed": 8900.00,
                "status": "Available",
                "featured": True,
                "microchip_id": "981098104423106",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80",
                "description": "Coco is a miniature red curly beauty with quick wit and unmatched charm. Fast learner who has already grasped basic pad training and responds to her name.",
                "personality_traits": "High IQ, Non-Shedding, Playful, Agile",
            },
            {
                "name": "Ghost",
                "breed": created_breeds["Siberian Husky"],
                "gender": "Male",
                "age_weeks": 12,
                "color": "Silver & White",
                "price_aed": 6500.00,
                "status": "Available",
                "featured": False,
                "microchip_id": "981098104423107",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80",
                "description": "Ghost possesses captivating bi-colored eyes (one crystal blue, one amber) with regal silver markings. Majestic, athletic, and raised in an air-conditioned climate sanctuary.",
                "personality_traits": "Active, Friendly, Vocal, Loyal",
            },
            {
                "name": "Daisy",
                "breed": created_breeds["Beagle"],
                "gender": "Female",
                "age_weeks": 10,
                "color": "Tri-Color Classic",
                "price_aed": 5400.00,
                "status": "Available",
                "featured": False,
                "microchip_id": "981098104423108",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=800&q=80",
                "description": "Daisy is a cheerful tri-color Beagle puppy with velvety floppy ears and an expressive tail wag. Wonderful with toddlers and loves scent discovery games.",
                "personality_traits": "Curious, Happy, Gentle, Robust",
            },
            {
                "name": "Rocky",
                "breed": created_breeds["French Bulldog"],
                "gender": "Male",
                "age_weeks": 11,
                "color": "Blue Brindle",
                "price_aed": 9200.00,
                "status": "Reserved",
                "featured": False,
                "microchip_id": "981098104423109",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
                "description": "Rocky is a stunning blue brindle Frenchie with a stout build and charming goofy personality. Reserved for a family in Palm Jumeirah pending final home delivery.",
                "personality_traits": "Affectionate, Clownish, Snuggly",
            },
            {
                "name": "Zara",
                "breed": created_breeds["Maltipoo"],
                "gender": "Female",
                "age_weeks": 12,
                "color": "Vanilla Cream",
                "price_aed": 7500.00,
                "status": "Adopted",
                "featured": False,
                "microchip_id": "981098104423110",
                "vaccinated": True,
                "dewormed": True,
                "health_certified": True,
                "passport_ready": True,
                "primary_image": "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=800&q=80",
                "description": "Zara found her forever luxury home in Emirates Hills! Healthy, playful, and happily settled into her new life.",
                "personality_traits": "Sweet, Serene, Highly Empathetic",
            }
        ]

        for p_data in puppies_data:
            pup, _ = Puppy.objects.update_or_create(
                microchip_id=p_data["microchip_id"],
                defaults=p_data
            )
            # Add secondary gallery images
            PuppyImage.objects.get_or_create(
                puppy=pup,
                image_url=p_data["primary_image"],
                defaults={"caption": f"{pup.name} looking fabulous"}
            )
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(puppies_data)} puppies with gallery images"))

        # 4. Enquiries
        enquiries_data = [
            {
                "customer_name": "Fatima Al-Nuaimi",
                "email": "fatima.nuaimi@example.ae",
                "phone": "+971 50 123 4567",
                "city": "Dubai (Downtown)",
                "preferred_contact": "WhatsApp",
                "message": "Hi PawNest team, we would love to visit your Al Quoz sanctuary this Saturday afternoon to meet Milo the French Bulldog puppy.",
                "status": "New",
                "puppy": Puppy.objects.filter(name="Milo").first(),
            },
            {
                "customer_name": "Alexander Wright",
                "email": "alex.wright@dubaiholding.ae",
                "phone": "+971 52 987 6543",
                "city": "Dubai (Palm Jumeirah)",
                "preferred_contact": "WhatsApp",
                "message": "Inquiring about Bella the Maltipoo. My daughter has mild allergies so hypoallergenic coat is a must for us. Could you share video updates?",
                "status": "Contacted",
                "puppy": Puppy.objects.filter(name="Bella").first(),
            },
            {
                "customer_name": "Rashid Al-Maktoum",
                "email": "rashid.ae@dubaimail.ae",
                "phone": "+971 55 444 8899",
                "city": "Dubai (Arabian Ranches)",
                "preferred_contact": "Phone",
                "message": "We have a large garden in Arabian Ranches and are looking for a Golden Retriever puppy like Leo. Please call me back.",
                "status": "In Progress",
                "puppy": Puppy.objects.filter(name="Leo").first(),
            }
        ]

        for e_data in enquiries_data:
            Enquiry.objects.get_or_create(
                customer_name=e_data["customer_name"],
                defaults=e_data
            )
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(enquiries_data)} initial customer enquiries"))

        # 5. Testimonials
        testimonials_data = [
            {
                "customer_name": "Tariq & Sarah Mansoor",
                "location": "Palm Jumeirah, Dubai",
                "puppy_name": "Barnaby",
                "breed_name": "French Bulldog",
                "rating": 5,
                "comment": "PawNest made our puppy adoption in Dubai absolute perfection. Barnaby arrived with his UAE pet passport, full vet clearances, and microchip already registered. Outstanding professionalism!",
                "avatar_url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
            },
            {
                "customer_name": "Dr. Elena Rostova",
                "location": "Dubai Marina",
                "puppy_name": "Mochi",
                "breed_name": "Maltipoo",
                "rating": 5,
                "comment": "Being allergic to most dogs, finding a genuine hypoallergenic puppy was crucial. Mochi is playful, gentle, and doesn't shed one hair. The PawNest team even checked on us 2 weeks after arrival.",
                "avatar_url": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
            },
            {
                "customer_name": "Marcus & Chloe Sterling",
                "location": "Arabian Ranches III",
                "puppy_name": "Simba",
                "breed_name": "Golden Retriever",
                "rating": 5,
                "comment": "Our kids are head-over-heels in love with Simba. He's calm, gentle, and the health guarantee gave us complete peace of mind. Hands down the most ethical pet service in the UAE.",
                "avatar_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
            }
        ]

        for t_data in testimonials_data:
            Testimonial.objects.get_or_create(
                customer_name=t_data["customer_name"],
                defaults=t_data
            )
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(testimonials_data)} verified customer testimonials"))
        self.stdout.write(self.style.SUCCESS("✨ PawNest Dubai database seeding complete!"))
