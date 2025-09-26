from django.shortcuts import render,redirect
from apps.models import PoppUp
from django.views.decorators.csrf import csrf_exempt

# Create your views here.
def indexx(request):
    return render(request,'index.html')

@csrf_exempt
def confirm(request):
    if request.method == 'POST':
        name = request.POST.get('Name')
        age = request.POST.get('Age')
        number = request.POST.get('Number')
        mail = request.POST.get('Email')
        print(name,age,number,mail)

        ppl = PoppUp.objects.create(Name = name,
                                    Age = age,
                                    Number = number,
                                    Email = mail)
        return redirect('/')