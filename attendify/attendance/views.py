from django.shortcuts import render

SUBJECTS = [
    {'name':'Data Structures and Algorithms','code':'CSE 201','present':23,'total':25},
    {'name':'Database Management Systems','code':'CSE 202','present':22,'total':25},
    {'name':'Engineering Mathematics','code':'MTH 203','present':19,'total':25},
    {'name':'Software Engineering','code':'CSE 204','present':15,'total':18},
    {'name':'Java Programming','code':'CSE 205','present':9,'total':11},
]
# Requested illustrative subject percentages are independent of the overall sample totals.
PERCENTAGES = [92,88,76,85,82]
RECORDS = [('Data Structures and Algorithms','Dec 04, 2026','10:00 AM','Face recognition','Present'),('Engineering Mathematics','Dec 04, 2026','11:00 AM','—','Absent'),('Database Management Systems','Dec 03, 2026','09:00 AM','Fingerprint','Present'),('Java Programming','Dec 03, 2026','01:00 PM','Manual','Late'),('Software Engineering','Dec 02, 2026','10:00 AM','Face recognition','Present')]
def student(request):
    subjects = [{'name':s['name'],'code':s['code'],'percent':p} for s,p in zip(SUBJECTS,PERCENTAGES)]
    return render(request,'student/dashboard.html',{'role':'Student','page_title':'Overview','subjects':subjects,'records':RECORDS,'threshold':80})
def login_page(request):
    return render(request,'login.html')
def teacher(request):
    return render(request,'teacher/dashboard.html',{'role':'Teacher','page_title':'Class management','students':[{'id':f'BE{i:03}','name':n,'status':s} for i,(n,s) in enumerate([('Aarav Sharma','Present'),('Anisha Thapa','Present'),('Rohan Rai','Pending'),('Srijana Gurung','Present'),('Nabin Shrestha','Pending')],1)]})
def administrator(request):
    return render(request,'administrator/dashboard.html',{'role':'Administrator','page_title':'Administration'})
