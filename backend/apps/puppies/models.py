from django.db import models
from django.utils.text import slugify

class Breed(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True)
    origin = models.CharField(max_length=100, blank=True)
    is_popular = models.BooleanField(default=True)
    icon_url = models.URLField(max_length=500, blank=True)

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
        ('male', 'Male'),
        ('female', 'Female'),
    ]

    ORIGIN_CHOICES = [
        ('local', 'Local Showroom'),
        ('imported', 'Imported Companion'),
    ]

    STATUS_CHOICES = [
        ('available', 'Available'),
        ('reserved', 'Reserved'),
        ('sold', 'Gone Home / Sold'),
    ]

    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=140, unique=True, blank=True)
    breed = models.ForeignKey(Breed, on_delete=models.CASCADE, related_name='puppies')
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    age_months = models.DecimalField(max_digits=4, decimal_places=1, help_text="Age in months e.g. 2.5")
    color = models.CharField(max_length=80)
    description = models.TextField()
    origin = models.CharField(max_length=20, choices=ORIGIN_CHOICES, default='local')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    is_featured = models.BooleanField(default=False)
    has_video = models.BooleanField(default=False)
    video = models.URLField(max_length=500, blank=True, help_text="Video showcase link or embed")
    health_info = models.JSONField(default=dict, blank=True, help_text="Health badges and microchip info")
    price_aed = models.DecimalField(max_digits=10, decimal_places=2, help_text="Price in AED")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-is_featured', '-created_at']
        verbose_name_plural = 'Puppies'

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(f"{self.name}-{self.breed.name}")
            slug = base_slug
            counter = 1
            while Puppy.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.breed.name}) - {self.status.upper()}"

    @property
    def primary_image_url(self):
        primary = self.images.filter(is_primary=True).first()
        if primary:
            return primary.display_url
        first_img = self.images.first()
        if first_img:
            return first_img.display_url
        return "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80"


class PuppyImage(models.Model):
    puppy = models.ForeignKey(Puppy, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='puppies/', null=True, blank=True)
    image_url = models.URLField(max_length=800, blank=True)
    is_primary = models.BooleanField(default=False)
    caption = models.CharField(max_length=150, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-is_primary', 'id']

    @property
    def display_url(self):
        if self.image:
            return self.image.url
        return self.image_url or ""

    def __str__(self):
        return f"Image for {self.puppy.name} ({'Primary' if self.is_primary else 'Gallery'})"
