from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json
from.models import RegisterForm,FileUpload
from django.views.decorators.csrf import csrf_exempt

def message(request):
    return HttpResponse("<h1>Welcome to our page</h1>")
@csrf_exempt
def registerdata(request):
    if request.method=='POST':
    
        data=json.loads(request.body.decode("utf-8"))
    #print(data)
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirmpassword=data.get("confirmpassword")
        registernumber=data.get("registernumber")
        phonenumber=data.get("phonenumber")
        address=data.get("address")
        RegisterForm.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpassword=confirmpassword,
            registernumber=registernumber,
            phonenumber=phonenumber,
            address=address
        )

        return JsonResponse({"Message":"Registered Successfully"})

    return JsonResponse({"error":"Only Post method  is allowed"})
@csrf_exempt
def login(request):
    if request.method=="POST":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        password=data.get("password")
        user=RegisterForm.objects.filter(
            email=email,
            password=password
            )
        if user:
            return JsonResponse({"Message":"Login Successfully"})
        else:
            return JsonResponse({"Error":"Invalid Email/Password"})
    return JsonResponse({"error":"Only Post method  is allowed"})

@csrf_exempt
def fileupload(request):
    if request.method=="POST":
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        document=request.FILES.get("document")
        image=request.FILES.get("image")
        medialink=request.POST.get("medialink")
        FileUpload.objects.create(
            email=email,
            queries=queries,
            document=document,
            image=image,
            medialink=medialink
        )
        return JsonResponse({"Message":"File Upload successfully"})

    return JsonResponse({"error":"Only Post method  is allowed"})
@csrf_exempt
def getalldata(request):
    if request.method=="GET":
        users=RegisterForm.objects.all()
        data=[]
        for user in users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "password":user.password,
                "confirmpassword":user.confirmpassword,
                "registernumber":user.registernumber,
                "phonenumber":user.phonenumber,
                "address":user.address
            
            })
        return JsonResponse({"data":data})
    return JsonResponse({"error":"Get Method"})
@csrf_exempt
def deletedata(request):
    if request.method=="DELETE":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        user=RegisterForm.objects.filter(
            email=email)
        if user.exists():
            user.delete()
            return JsonResponse({"Message":"Removed Successfully"})
        else:
            return JsonResponse({"error":"Not Found"})
    return JsonResponse({"error":"Only Delete Method"})
@csrf_exempt
def UpdateData(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        user=RegisterForm.objects.filter(email=email).update(
        firstname=data.get("firstname"),
        lastname=data.get("lastname"),
        password=data.get("password"),
        confirmpassword=data.get("confirmpassword"),
        registernumber=data.get("registernumber"),
        phonenumber=data.get("phonenumber"),
        address=data.get("address")
        )
        return JsonResponse({"Message":"Update Successfully"})
    return JsonResponse({"error":"Only PUT Method"})