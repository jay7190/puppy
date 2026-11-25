from django.db import models
from apps.puppies.models import Puppy

class Enquiry(models.Model):
    STATUS_CHOICES = [
        ('new', 'New Lead'),
        ('contacted', 'Contacted'),
        ('in_progress', 'In Progress'),
        ('closed', 'Closed'),
    ]

    SOURCE_CHOICES = [
        ('website_form', 'Website Form'),
        ('whatsapp_click', 'WhatsApp Click'),
        ('modal', 'Puppy Modal'),
    ]

    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=40)
    email = models.EmailField()
    breed_interest = models.CharField(max_length=100, blank=True)
    puppy = models.ForeignKey(Puppy, on_delete=models.SET_NULL, null=True, blank=True, related_name='enquiries')
    message = models.TextField()
    source = models.CharField(max_length=30, choices=SOURCE_CHOICES, default='website_form')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    admin_notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Enquiries'

    def __str__(self):
        target = self.puppy.name if self.puppy else (self.breed_interest or "General")
        return f"{self.name} -> {target} [{self.status.upper()}]"
