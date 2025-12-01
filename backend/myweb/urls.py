from django.urls import path
from . import views
urlpatterns=[
    path("myweb/",views.message),
    path("data/",views.registerdata),
    path("login/",views.login),
    path("file/",views.fileupload),
    path("get/",views.getalldata),
    path("delete/",views.deletedata),
    path("update/",views.UpdateData)
]