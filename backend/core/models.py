from django.db import models
from django.utils.text import slugify

class Breed(models.Model):
    SIZE_CHOICES = [
        ('Small', 'Small (< 10 kg)'),
        ('Medium', 'Medium (10 - 25 kg)'),
        ('Large', 'Large (> 25 kg)'),
    ]

    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    size = models.CharField(max_length=20, choices=SIZE_CHOICES, default='Small')
    temperament = models.CharField(max_length=255, help_text="e.g. Friendly, Active, Loyal")
    hypoallergenic = models.BooleanField(default=False)
    origin = models.CharField(max_length=100, blank=True)
    description = models.TextField(blank=True)
    image_url = models.URLField(max_length=500, blank=True)

    class Meta:
        ordering = ['name']

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Puppy(models.Model):
    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
    ]

    STATUS_CHOICES = [
        ('Available', 'Available'),
        ('Reserved', 'Reserved'),
        ('Adopted', 'Adopted'),
    ]

    name = models.CharField(max_length=100)
    breed = models.ForeignKey(Breed, on_delete=models.CASCADE, related_name='puppies')
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    age_weeks = models.PositiveIntegerField(help_text="Age in weeks")
    color = models.CharField(max_length=80)
    price_aed = models.DecimalField(max_digits=10, decimal_places=2, help_text="Price in UAE Dirhams")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Available')
    featured = models.BooleanField(default=False)
    microchip_id = models.CharField(max_length=50, blank=True)
    
    # Health checks & Certifications
    vaccinated = models.BooleanField(default=True, help_text="Up-to-date vaccinations")
    dewormed = models.BooleanField(default=True, help_text="Dewormed")
    health_certified = models.BooleanField(default=True, help_text="Dubai Vet Health Certificate")
    passport_ready = models.BooleanField(default=True, help_text="UAE Pet Passport Ready")
    
    # Media
    primary_image = models.CharField(max_length=600, blank=True, help_text="URL or direct link")
    image_file = models.ImageField(upload_to='puppies/', null=True, blank=True)

    description = models.TextField()
    personality_traits = models.CharField(max_length=255, blank=True, help_text="Comma-separated: Playful, Gentle, Loyal")
    birth_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-featured', '-created_at']
        verbose_name_plural = 'Puppies'

    def __str__(self):
        return f"{self.name} ({self.breed.name}) - AED {self.price_aed:,.0f}"

    @property
    def image(self):
        if self.image_file:
            return self.image_file.url
        return self.primary_image or "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"


class PuppyImage(models.Model):
    puppy = models.ForeignKey(Puppy, on_delete=models.CASCADE, related_name='gallery_images')
    image_url = models.CharField(max_length=600, blank=True)
    image_file = models.ImageField(upload_to='puppies/gallery/', null=True, blank=True)
    caption = models.CharField(max_length=150, blank=True)

    def __str__(self):
        return f"Gallery Image for {self.puppy.name}"

    @property
    def image(self):
        if self.image_file:
            return self.image_file.url
        return self.image_url


class Enquiry(models.Model):
    CONTACT_PREFERENCE = [
        ('WhatsApp', 'WhatsApp'),
        ('Phone', 'Phone Call'),
        ('Email', 'Email'),
    ]

    STATUS_CHOICES = [
        ('New', 'New'),
        ('Contacted', 'Contacted'),
        ('In Progress', 'In Progress'),
        ('Closed', 'Closed'),
    ]

    puppy = models.ForeignKey(Puppy, on_delete=models.SET_NULL, null=True, blank=True, related_name='enquiries')
    customer_name = models.CharField(max_length=120)
    email = models.EmailField()
    phone = models.CharField(max_length=30)
    city = models.CharField(max_length=80, default="Dubai")
    preferred_contact = models.CharField(max_length=20, choices=CONTACT_PREFERENCE, default='WhatsApp')
    message = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='New')
    admin_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Enquiries'

    def __str__(self):
        target = self.puppy.name if self.puppy else 'General Inquiry'
        return f"{self.customer_name} -> {target} ({self.status})"


class Testimonial(models.Model):
    customer_name = models.CharField(max_length=120)
    location = models.CharField(max_length=100, default="Dubai Marina")
    puppy_name = models.CharField(max_length=100)
    breed_name = models.CharField(max_length=100)
    rating = models.PositiveSmallIntegerField(default=5)
    comment = models.TextField()
    avatar_url = models.URLField(max_length=500, blank=True)
    is_approved = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.customer_name} ({self.puppy_name})"
