# Attendify — Django frontend prototype

A responsive academic attendance dashboard with student, teacher and administrator previews. All records are fictional. No biometric integration, real authentication, role enforcement or record persistence is implemented in the previews. Django's built-in admin uses its own real authentication.

## Run as a separate project (recommended on Windows)

Extract this ZIP into a new folder, then open the extracted `attendify` folder in VS Code. In PowerShell:

```powershell
python -m venv venv
.\venv\Scripts\python.exe -m pip install -r requirements.txt
.\venv\Scripts\python.exe manage.py migrate
.\venv\Scripts\python.exe manage.py runserver
```

Open `http://127.0.0.1:8000/` manually in your browser. If port 8000 is already occupied, stop the earlier development server or use `manage.py runserver 8001`.

Routes:
- `/` — student home screen
- `/login/` — simulated login screen (do not enter real credentials)
- `/teacher/` — teacher session and CSV export simulation
- `/administrator/` — planned administrative modules
- `/admin/` — Django's built-in admin (create a superuser with `manage.py createsuperuser` for this separate database)

## Integrate into your existing attendance-system folder instead

Back up the project or commit it to Git before copying. Keep your existing `manage.py`, database, virtual environment, settings, and existing models. Copy `templates/`, `static/`, and the new `attendance/urls.py` into your project root, merging folders. Merge the view functions and sample data in `attendance/views.py` rather than overwriting existing work. Add `attendance` to `INSTALLED_APPS` if missing. In `config/settings.py`, set `TEMPLATES[0]['DIRS']` to `[BASE_DIR / 'templates']`, and add `STATICFILES_DIRS = [BASE_DIR / 'static']` (merge any existing directories). Ensure `STATIC_URL` is `/static/`. In `config/urls.py`, import `include` from `django.urls` and add `path('', include('attendance.urls'))` to urlpatterns, retaining the admin route and any existing routes. Resolve duplicate URL names or paths if present. Then run `python manage.py check` and `python manage.py runserver` from the directory containing manage.py.

## Files
- `templates/base.html` shared document shell
- `templates/components/` sidebar, navbar and reusable stat card
- `templates/login.html` sign-in preview
- `templates/student/dashboard.html` student home screen
- `templates/teacher/dashboard.html` teacher preview
- `templates/administrator/dashboard.html` admin preview
- `static/css/style.css` theme tokens, shared controls, login layout
- `static/css/dashboard.css` dashboard layout and responsive styling
- `static/js/main.js` theme, navigation, dropdowns, demo sessions, CSV export
- `static/js/dashboard.js` charts and attendance predictor
- `attendance/views.py` sample records and view functions
- `attendance/urls.py` routes

## Notes
Inter, Lucide and Chart.js are loaded from public CDNs; internet is needed for those assets. A system font and text/CSS chart fallback are provided. For offline or production use, vendor these assets locally. The requested subject percentages and aggregate totals are independent illustrative samples, not a reconciled attendance ledger. The 80% example target is defined in the student view; adjust the sample warning copy and overview note when changing it. The demo login intentionally does not submit credentials. Remember me and password recovery are placeholders. Teacher corrections reset on reload; admin modules are visual placeholders. Do not deploy the development settings or use actual student data until authentication, authorization, security settings, consent and data handling have been implemented.
