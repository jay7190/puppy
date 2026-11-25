from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from apps.accounts.models import UserProfile
from apps.puppies.models import Breed, Puppy, PuppyImage
from apps.enquiries.models import Enquiry
from apps.content.models import Testimonial, GalleryItem, FAQ, SiteSettings

class Command(BaseCommand):
    help = 'Seeds database with 6 breeds, 20 reference puppies matching https://puppy.instabizweb.com/, testimonials, FAQs, demo admin & staff'

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.NOTICE("Seeding PawNest Dubai database with reference dataset..."))

        # 1. Site Settings Singleton
        settings = SiteSettings.load()
        settings.business_name = "PawNest Dubai"
        settings.tagline = "Every puppy is family"
        settings.phone = "+971 4 399 2211"
        settings.whatsapp = "971501234567"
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
                "name": "Maltipoo",
                "slug": "maltipoo",
                "description": "Gentle, intelligent, teddy-bear coat and hypoallergenic. Highly popular across UAE families looking for soft, low-shedding luxury companions.",
                "origin": "Korea & US",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Pomeranian",
                "slug": "pomeranian",
                "description": "Vibrant, glamorous and compact teacup with a royal double coat. Thrives on companionship, cuddles, and loving attention.",
                "origin": "Korea & Europe",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Toy Poodle",
                "slug": "poodle",
                "description": "Remarkably intelligent, hypoallergenic, and non-shedding. Highly adaptable to urban penthouses and family living.",
                "origin": "Korea & France",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Cavapoo",
                "slug": "cavapoo",
                "description": "Loving mix of Cavalier King Charles Spaniel and Poodle. Exceptionally friendly, empathetic, and gentle around children.",
                "origin": "UK & Europe",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "Shih Tzu",
                "slug": "shih-tzu",
                "description": "Sweet-natured, loyal, and royal lap companion. Renowned for affectionate character and calm disposition.",
                "origin": "Asia",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80"
            },
            {
                "name": "French Bulldog",
                "slug": "french-bulldog",
                "description": "Compact, affectionate and calm. Ideal companion for Dubai luxury apartment living with minimal exercise requirements.",
                "origin": "France",
                "is_popular": True,
                "icon_url": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80"
            }
        ]

        breeds_map = {}
        for b in breeds_data:
            obj, _ = Breed.objects.update_or_create(name=b["name"], defaults=b)
            breeds_map[b["slug"]] = obj
            breeds_map[b["name"]] = obj
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(breeds_data)} breeds"))

        # 4. 20 Exact Puppies matching https://puppy.instabizweb.com/puppies
        puppies_seed = [
            {
                "name": "Max",
                "slug": "maltipoo-max-male",
                "breed": breeds_map["maltipoo"],
                "gender": "male",
                "age_months": 3.0,
                "color": "Apricot Cream",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 7500.00,
                "description": "Max is an exceptionally sweet Maltipoo boy with round button eyes and soft apricot curls. Available for viewing in our Dubai showroom.",
                "image": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982001",
            },
            {
                "name": "Korean Teacup Maltipoo",
                "slug": "korean-teacup-maltipoo-female",
                "breed": breeds_map["maltipoo"],
                "gender": "female",
                "age_months": 2.0,
                "color": "Cream Champagne",
                "origin": "imported",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 9500.00,
                "description": "Miniature Korean teacup princess with a tiny teddy snout and ultra-soft non-shedding coat. Fully certified with international passport.",
                "image": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982002",
            },
            {
                "name": "Korean Teacup Poodle",
                "slug": "korean-teacup-poodle-female",
                "breed": breeds_map["poodle"],
                "gender": "female",
                "age_months": 2.0,
                "color": "Red Apricot",
                "origin": "imported",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 9800.00,
                "description": "Rare Korean micro teacup poodle girl with compact proportions and vivid red curls. Playful, alert, and hypoallergenic.",
                "image": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982003",
            },
            {
                "name": "Maltipoo & Cavapoo",
                "slug": "maltipoo-cavapoo-male",
                "breed": breeds_map["maltipoo"],
                "gender": "male",
                "age_months": 3.0,
                "color": "Golden Caramel",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": False,
                "video": "",
                "price_aed": 7800.00,
                "description": "Gentle curly boy ready for immediate homing. Loves lap cuddling, playful interactions, and has started puppy pad training.",
                "image": "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982004",
            },
            {
                "name": "Toy Poodle",
                "slug": "toy-poodle-male-female",
                "breed": breeds_map["poodle"],
                "gender": "female",
                "age_months": 2.0,
                "color": "Chocolate Pearl",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": False,
                "video": "",
                "price_aed": 6900.00,
                "description": "Miniature curly companion with affectionate energy. Non-shedding coat ideal for allergy-conscious families.",
                "image": "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982005",
            },
            {
                "name": "Maltipoo Girl",
                "slug": "maltipoo-female-2",
                "breed": breeds_map["maltipoo"],
                "gender": "female",
                "age_months": 3.0,
                "color": "Vanilla White",
                "origin": "local",
                "status": "available",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7200.00,
                "description": "Charming Maltipoo girl with silky waves and quiet demeanor. Raised with loving socialization in our Dubai sanctuary.",
                "image": "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982006",
            },
            {
                "name": "Pomeranian Princess",
                "slug": "pomeranian-female",
                "breed": breeds_map["pomeranian"],
                "gender": "female",
                "age_months": 3.0,
                "color": "Pure Snow White",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 8200.00,
                "description": "Fluffy polar-bear coat with charming button nose. Accustomed to brushing, gentle baths, and cuddle sessions.",
                "image": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982007",
            },
            {
                "name": "Copper",
                "slug": "copper-male",
                "breed": breeds_map["cavapoo"],
                "gender": "male",
                "age_months": 2.0,
                "color": "Rich Copper Red",
                "origin": "local",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 7900.00,
                "description": "Copper has gorgeous amber eyes and wavy reddish-brown fur. High emotional intelligence, gentle with little children.",
                "image": "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982008",
            },
            {
                "name": "Shih Tzu Girl",
                "slug": "shitzu-female",
                "breed": breeds_map["shih-tzu"],
                "gender": "female",
                "age_months": 2.0,
                "color": "Gold & White",
                "origin": "local",
                "status": "available",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 6500.00,
                "description": "Sweet-tempered Shih Tzu girl with luxurious double coat and calm lap presence. Dewormed and vet cleared.",
                "image": "https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982009",
            },
            {
                "name": "Shih Tzu Boy",
                "slug": "shitzu-male",
                "breed": breeds_map["shih-tzu"],
                "gender": "male",
                "age_months": 2.0,
                "color": "Tricolor",
                "origin": "local",
                "status": "available",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 6500.00,
                "description": "Loyal, peaceful Shih Tzu puppy. Loves gentle play, warm naps, and quiet family companionship.",
                "image": "https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982010",
            },
            {
                "name": "Maltipoo Honey",
                "slug": "maltipoo-female-1",
                "breed": breeds_map["maltipoo"],
                "gender": "female",
                "age_months": 2.5,
                "color": "Honey Blonde",
                "origin": "local",
                "status": "available",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7400.00,
                "description": "Sweet apricot Maltipoo girl with bouncy curls and a playful, loving attitude.",
                "image": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982011",
            },
            {
                "name": "Maltipoo Petite",
                "slug": "maltipoo-female",
                "breed": breeds_map["maltipoo"],
                "gender": "female",
                "age_months": 2.0,
                "color": "Apricot Cream",
                "origin": "local",
                "status": "available",
                "is_featured": False,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 7200.00,
                "description": "Petite Maltipoo girl with charming expressions. Vet inspected and microchipped with Dubai Municipality.",
                "image": "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982012",
            },
            {
                "name": "Korean Teacup Pomeranian",
                "slug": "korean-teacup-pomeranian-1",
                "breed": breeds_map["pomeranian"],
                "gender": "female",
                "age_months": 2.0,
                "color": "Ice White",
                "origin": "imported",
                "status": "available",
                "is_featured": True,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 11000.00,
                "description": "Direct from Seoul's top ethical breeding lines. Micro teacup sizing with plush double coat and teddy ears.",
                "image": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982013",
            },
            {
                "name": "Korean Teacup Pom Girl",
                "slug": "korean-teacup-pomeranian",
                "breed": breeds_map["pomeranian"],
                "gender": "female",
                "age_months": 2.0,
                "color": "Cream Orange",
                "origin": "imported",
                "status": "available",
                "is_featured": False,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 10500.00,
                "description": "Radiant teacup Pomeranian girl with warm cream-orange shading and a cheerful, cuddly personality.",
                "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982014",
            },
            {
                "name": "Korean Teacup Pom Boy",
                "slug": "korean-teacup-pomeranian-male",
                "breed": breeds_map["pomeranian"],
                "gender": "male",
                "age_months": 2.0,
                "color": "Pure White",
                "origin": "imported",
                "status": "available",
                "is_featured": False,
                "has_video": True,
                "video": "https://www.youtube.com/embed/dQw4w9WgXcQ",
                "price_aed": 10500.00,
                "description": "Little gentleman teacup Pomeranian with regal presence and dense cloud coat. Ready for delivery.",
                "image": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982015",
            },
            # Gone Home Puppies (Sold historical archive)
            {
                "name": "Ace",
                "slug": "pomeranian-ace-boy",
                "breed": breeds_map["pomeranian"],
                "gender": "male",
                "age_months": 3.0,
                "color": "Sable Gold",
                "origin": "local",
                "status": "sold",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7900.00,
                "description": "Ace happily adopted by a wonderful family in Dubai Marina! Living his best life with beach walks.",
                "image": "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982016",
            },
            {
                "name": "Leo",
                "slug": "poodle-leo-male",
                "breed": breeds_map["poodle"],
                "gender": "male",
                "age_months": 3.0,
                "color": "Apricot Red",
                "origin": "local",
                "status": "sold",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 8500.00,
                "description": "Leo found his forever home in Palm Jumeirah! Highly intelligent, beloved family member.",
                "image": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982017",
            },
            {
                "name": "Mia",
                "slug": "maltipoo-mia-girl",
                "breed": breeds_map["maltipoo"],
                "gender": "female",
                "age_months": 3.0,
                "color": "Champagne",
                "origin": "local",
                "status": "sold",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7800.00,
                "description": "Mia was welcomed into her new villa in Arabian Ranches. Adored by the children and doing great.",
                "image": "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982018",
            },
            {
                "name": "Sadie",
                "slug": "maltipoo-sadie-girl",
                "breed": breeds_map["maltipoo"],
                "gender": "female",
                "age_months": 3.0,
                "color": "Vanilla Cream",
                "origin": "local",
                "status": "sold",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 7600.00,
                "description": "Sadie found her family in Downtown Dubai. Loves rooftop terrace strolls and lap snuggles.",
                "image": "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982019",
            },
            {
                "name": "Blue Marle Pomeranian",
                "slug": "blue-marle-pomeranian",
                "breed": breeds_map["pomeranian"],
                "gender": "male",
                "age_months": 3.0,
                "color": "Blue Merle",
                "origin": "local",
                "status": "sold",
                "is_featured": False,
                "has_video": False,
                "video": "",
                "price_aed": 9500.00,
                "description": "Rare Blue Merle Pomeranian homed in Emirates Hills with a loving family.",
                "image": "https://images.unsplash.com/photo-1568572933382-74d440642117?auto=format&fit=crop&w=1000&q=80",
                "microchip": "9810982020",
            }
        ]

        for p in puppies_seed:
            health_badge = {
                "vaccinated": True,
                "microchipped": True,
                "dewormed": True,
                "passport": True,
                "health_certificate": True,
                "guarantee_months": 12,
                "microchip_id": p.pop("microchip"),
            }
            img_url = p.pop("image")
            pup_obj, _ = Puppy.objects.update_or_create(
                slug=p["slug"],
                defaults={**p, "health_info": health_badge}
            )
            # Primary puppy gallery image
            PuppyImage.objects.update_or_create(
                puppy=pup_obj,
                is_primary=True,
                defaults={"image_url": img_url, "caption": f"{pup_obj.name} primary photo"}
            )
        self.stdout.write(self.style.SUCCESS(f"✓ Created {len(puppies_seed)} puppies matching reference dataset"))

        # 5. Customer Enquiries
        Enquiry.objects.get_or_create(
            email="aisha@example.ae",
            defaults={
                "name": "Aisha Al-Hashimi",
                "phone": "+971 50 998 1234",
                "breed_interest": "Maltipoo",
                "message": "Hi PawNest, we visited your Al Quoz showroom last week. We would love to enquire about Max (Maltipoo). Is he available this Saturday?",
                "source": "modal",
                "status": "new"
            }
        )
        Enquiry.objects.get_or_create(
            email="tariq.mansoor@example.com",
            defaults={
                "name": "Tariq Mansoor",
                "phone": "+971 52 443 8901",
                "breed_interest": "Pomeranian",
                "message": "Interested in Korean Teacup Pomeranian. Can we receive a video on WhatsApp?",
                "source": "contact_page",
                "status": "contacted"
            }
        )
        self.stdout.write(self.style.SUCCESS("✓ Customer leads ready"))

        # 6. Testimonials
        testimonials_seed = [
            {
                "client_name": "Fatima Al-Nuaimi",
                "location": "Palm Jumeirah, Dubai",
                "puppy_name": "Max",
                "rating": 5,
                "quote": "Adopting our Maltipoo Max was the smoothest experience imaginable. Visiting the private showroom was peaceful, and all veterinary certificates were transparent. He is healthy, confident, and deeply loved by our children.",
                "avatar_url": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
                "is_featured": True,
            },
            {
                "client_name": "James & Sarah Sterling",
                "location": "Dubai Marina, Dubai",
                "puppy_name": "Copper",
                "rating": 5,
                "quote": "The white-glove delivery concierge brought Copper directly to our apartment with his complete starter kit, microchip registration, and vaccine records. Unrivalled professionalism in the UAE.",
                "avatar_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
                "is_featured": True,
            },
            {
                "client_name": "Dr. Mariam K.",
                "location": "Arabian Ranches II, Dubai",
                "puppy_name": "Princess",
                "rating": 5,
                "quote": "As a physician, my highest priority was finding an ethical, medical-grade adoption center. The veterinary dossier and 1-year congenital guarantee gave our family total peace of mind.",
                "avatar_url": "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
                "is_featured": True,
            }
        ]
        for t in testimonials_seed:
            Testimonial.objects.update_or_create(client_name=t["client_name"], defaults=t)
        self.stdout.write(self.style.SUCCESS("✓ Testimonials populated"))

        # 7. FAQs
        faqs_seed = [
            {
                "category": "adoption",
                "question": "What is the difference between Showroom Local and Imported companions?",
                "answer": "Showroom Local puppies are already residing in our Al Quoz sanctuary and are ready for immediate private viewing and adoption. Imported companions are ethically sourced through licensed international partners in South Korea and Europe, with chauffeured white-glove arrival in 7 to 14 days.",
                "order": 1
            },
            {
                "category": "health",
                "question": "Are all puppies microchipped and vaccinated before homing?",
                "answer": "Yes. Every puppy leaves our care microchipped with Dubai Municipality registration, up-to-date with age-appropriate core vaccinations (DHPP/parvovirus), dewormed, and accompanied by a physical health book signed by a licensed UAE veterinary surgeon.",
                "order": 2
            },
            {
                "category": "health",
                "question": "What does the 1-Year Health Guarantee cover?",
                "answer": "Our guarantee covers any life-threatening congenital or hereditary conditions for 12 months from the date of adoption. In the unforeseen event of a hereditary diagnosis, we provide complimentary veterinary treatment support or companion replacement.",
                "order": 3
            },
            {
                "category": "delivery",
                "question": "How does chauffeured white-glove delivery work in the UAE?",
                "answer": "We offer climate-controlled chauffeured transport across all seven emirates (Dubai, Abu Dhabi, Sharjah, Ajman, RAK, UAQ, Fujairah). A senior puppy care counselor accompanies your puppy directly to your doorstep with their VIP travel crate, food transition pack, and registration dossier.",
                "order": 4
            }
        ]
        for f in faqs_seed:
            FAQ.objects.update_or_create(question=f["question"], defaults=f)
        self.stdout.write(self.style.SUCCESS("✓ FAQs populated"))

        # 8. Happy Families Gallery
        gallery_seed = [
            {
                "title": "Max & The Al-Nuaimi Family in Palm Jumeirah",
                "puppy_name": "Max (Maltipoo)",
                "category": "happy_family",
                "image_url": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
                "is_featured": True,
            },
            {
                "title": "Copper with James & Sarah in Dubai Marina",
                "puppy_name": "Copper (Cavapoo)",
                "category": "happy_family",
                "image_url": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
                "is_featured": True,
            },
            {
                "title": "Ace Settling In Downtown Dubai",
                "puppy_name": "Ace (Pomeranian)",
                "category": "happy_family",
                "image_url": "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=800&q=80",
                "is_featured": True,
            }
        ]
        for g in gallery_seed:
            GalleryItem.objects.update_or_create(title=g["title"], defaults=g)
        self.stdout.write(self.style.SUCCESS("✓ Gallery items populated"))

        self.stdout.write(self.style.SUCCESS("🎉 PawNest Dubai database seeding finished successfully!"))
