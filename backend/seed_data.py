import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from api.models import SchoolInfo, Announcement

def seed():
    # Seed School Info
    SchoolInfo.objects.get_or_create(
        name='Aurora Academy',
        defaults={
            'description': 'Aurora Academy is a premier international school dedicated to excellence in education and character building.',
            'email': 'admissions@auroraacademy.edu',
            'phone': '+1 (555) 123-4567',
            'address': '123 Education Lane, Learning City, 90210'
        }
    )

    # Seed Announcements
    announcements = [
        {'title': 'Admissions Open 2025', 'content': 'Secure your child\'s future with a value-based progressive education.'},
        {'title': 'Science Fair Winners', 'content': 'Congratulations to all our brilliant students who participated in this year\'s Science Fair!'},
        {'title': 'Parent-Teacher Meeting', 'content': 'Our quarterly PTM is scheduled for this Friday. Please check your emails for slots.'},
    ]

    for ann in announcements:
        Announcement.objects.get_or_create(title=ann['title'], defaults={'content': ann['content']})

    print("Seeding completed successfully.")

if __name__ == '__main__':
    seed()
