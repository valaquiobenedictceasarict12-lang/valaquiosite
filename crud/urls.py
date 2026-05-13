from django.urls import path
from . import views

urlpatterns = [
    path('gender/list/', views.gender_list, name='gender_list'),
    path('gender/add/', views.add_gender, name='gender_add'),
    path('gender/edit/<int:genderId>', views.edit_gender, name='edit_gender'),
    path('gender/delete/<int:genderId>', views.delete_gender, name='delete_gender'),
]