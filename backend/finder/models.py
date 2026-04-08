from django.core.validators import RegexValidator
from django.db import models


BLOOD_GROUP_CHOICES = [
    ('A+', 'A+'),
    ('A-', 'A-'),
    ('B+', 'B+'),
    ('B-', 'B-'),
    ('AB+', 'AB+'),
    ('AB-', 'AB-'),
    ('O+', 'O+'),
    ('O-', 'O-'),
]


phone_validator = RegexValidator(
    regex=r'^\+?[0-9]{10,15}$',
    message='Phone number must contain 10 to 15 digits and may start with +.',
)


class Donor(models.Model):
    name = models.CharField(max_length=120)
    blood_group = models.CharField(max_length=3, choices=BLOOD_GROUP_CHOICES)
    phone = models.CharField(max_length=16, validators=[phone_validator])
    location = models.CharField(max_length=120)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} ({self.blood_group}) - {self.location}'


class Request(models.Model):
    blood_group = models.CharField(max_length=3, choices=BLOOD_GROUP_CHOICES)
    phone = models.CharField(max_length=16, validators=[phone_validator])
    location = models.CharField(max_length=120)
    is_notified = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'Request for {self.blood_group} in {self.location}'
