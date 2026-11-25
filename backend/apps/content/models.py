from django.db import models

class Testimonial(models.Model):
    client_name = models.CharField(max_length=120)
    location = models.CharField(max_length=100, default="Dubai Marina")
    puppy_name = models.CharField(max_length=100)
    rating = models.PositiveSmallIntegerField(default=5)
    quote = models.TextField()
    avatar_url = models.URLField(max_length=600, blank=True)
    is_featured = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-is_featured', '-created_at']

    def __str__(self):
        return f"{self.client_name} ({self.puppy_name})"


class GalleryItem(models.Model):
    CATEGORY_CHOICES = [
        ('happy_family', 'Happy Families'),
        ('gone_home', 'Gone Home'),
        ('sanctuary', 'Sanctuary Lounge'),
    ]

    title = models.CharField(max_length=150)
    image_url = models.URLField(max_length=800)
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default='happy_family')
    puppy_name = models.CharField(max_length=100, blank=True)
    is_featured = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.title} [{self.category}]"


class FAQ(models.Model):
    CATEGORY_CHOICES = [
        ('adoption', 'Adoption Process'),
        ('health', 'Health & Guarantee'),
        ('delivery', 'Delivery & UAE Logistics'),
        ('general', 'General Care'),
    ]

    question = models.CharField(max_length=255)
    answer = models.TextField()
    category = models.CharField(max_length=30, choices=CATEGORY_CHOICES, default='adoption')
    order = models.PositiveIntegerField(default=1)

    class Meta:
        ordering = ['category', 'order', 'id']
        verbose_name = 'FAQ'
        verbose_name_plural = 'FAQs'

    def __str__(self):
        return self.question


class SiteSettings(models.Model):
    business_name = models.CharField(max_length=100, default="PawNest Dubai")
    tagline = models.CharField(max_length=150, default="Every puppy is family")
    phone = models.CharField(max_length=40, default="+971 4 399 2211")
    whatsapp = models.CharField(max_length=40, default="+971 50 123 4567")
    email = models.EmailField(default="adoptions@pawnest.ae")
    address = models.CharField(max_length=255, default="Warehouse 14, Al Quoz Creative Zone 3, Dubai, UAE")
    currency = models.CharField(max_length=10, default="AED")

    def save(self, *args, **kwargs):
        # Guarantee singleton pattern
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj

    def __str__(self):
        return self.business_name
