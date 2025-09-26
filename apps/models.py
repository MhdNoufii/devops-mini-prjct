from django.db import models

# Create your models here.
class PoppUp(models.Model):
    Name = models.CharField(max_length=255)
    Age = models.IntegerField()
    Number = models.IntegerField()
    Email = models.CharField(max_length=255)
    class Meta:
        db_table = 'poppup'