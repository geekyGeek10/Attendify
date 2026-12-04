from django.urls import path
from . import views
urlpatterns = [path('',views.student,name='student'),path('login/',views.login_page,name='login'),path('teacher/',views.teacher,name='teacher'),path('administrator/',views.administrator,name='administrator')]
