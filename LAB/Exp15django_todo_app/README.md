# Experiment 15: Django To-Do Web Application

**Name:** Anant Kumar  
**SAP ID:** 590012056  
**Batch:** 03  

---

## 1. Experiment Number and Title

**Experiment 15:** Full-Stack To-Do List Web Application Using Django (MVT Architecture, ORM, Template Inheritance, Static Assets, and Admin Customization)

---

## 2. Objective

To understand Django's Model-View-Template (MVT) architecture, configure a Django project and app, perform database CRUD operations using Django ORM and SQLite, implement template inheritance (`extends`) and component reuse (`include`), manage organized static files (CSS, JS, images), and customize the Django Admin interface.

---

## 3. Aim of the Experiment

To develop and enhance a Django-based To-Do List web application (`todo_project` / `todo`) that allows users to create, view, toggle completion status, and delete tasks persisted in SQLite, alongside an enhanced Django Admin panel and styled responsive UI.

---

## 4. Software and Technologies Required

| Technology | Purpose |
|---|---|
| **Python 3** | Backend programming language |
| **Django (6.1.2)** | High-level Python web framework (MVT) |
| **SQLite (`db.sqlite3`)** | Lightweight relational database |
| **HTML5 & Django Template Language (DTL)** | Dynamic template rendering, `extends`, `include`, `{% csrf_token %}` |
| **CSS3** (`style.css`) | Page layout, task cards, shadows, completed strikethrough styling |
| **JavaScript** (`app.js`) | DOM load confirmation and task item hover animation |
| **Visual Studio Code** & **Web Browser** | Development and local testing |

---

## 5. Concepts Covered

- **Django MVT Pattern:** Models (`Task`), Views (`task_list`, `add_task`, `toggle_task`, `delete_task`), and Templates (`base.html`, `task_list.html`, `add_task.html`)
- **Django ORM & Migrations:** Defining `models.Model`, generating migrations (`makemigrations`), applying schema changes (`migrate`), and querying (`Task.objects.all().order_by('-created_at')`)
- **URL Routing:** Project-level `todo_project/urls.py` delegating to app-level `todo/urls.py` with named routes (`name='task_list'`, etc.)
- **CSRF Protection:** Using `{% csrf_token %}` in POST forms (`add_task.html`)
- **Template Inheritance & Partials:** `{% extends 'todo/base.html' %}` and `{% include 'todo/header.html' %}` / `footer.html`
- **Static File Management:** Loading CSS, JS, and `logo.png` via `{% load static %}` and `{% static '...' %}`
- **Django Admin Customization:** `@admin.register(Task)` with `ModelAdmin` (`list_display`, `list_filter`, `search_fields`, `ordering`)

---

## 6. Complete Folder Structure

```text
Exp15django_todo_app/
├── todo/
│   ├── migrations/
│   │   ├── __init__.py
│   │   └── 0001_initial.py          # Initial migration creating todo_task table
│   ├── static/
│   │   └── todo/
│   │       ├── css/
│   │       │   └── style.css        # UI styling (cards, buttons, completed tasks)
│   │       ├── images/
│   │       │   └── logo.png         # Custom application logo
│   │       └── js/
│   │           └── app.js           # Hover animation and console load log
│   ├── templates/
│   │   └── todo/
│   │       ├── add_task.html        # Task creation form page
│   │       ├── base.html            # Base layout loading CSS, header, content block, footer, JS
│   │       ├── footer.html          # Reusable footer partial
│   │       ├── header.html          # Reusable header partial with logo
│   │       └── task_list.html       # Main task list with Toggle/Delete links
│   ├── __init__.py
│   ├── admin.py                     # TaskAdmin registration with search/filter/display
│   ├── apps.py                      # App configuration (TodoConfig)
│   ├── models.py                    # Task model (title, completed, created_at)
│   ├── tests.py                     # Django test file
│   ├── urls.py                      # App URL patterns
│   └── views.py                     # CRUD view functions
├── todo_project/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py                  # Project settings (INSTALLED_APPS includes 'todo')
│   ├── urls.py                      # Root URL routing (/admin/ and todo.urls)
│   └── wsgi.py
├── venv/                            # Python virtual environment (already present locally)
├── .gitignore
├── db.sqlite3                       # SQLite database file
├── manage.py                        # Django CLI utility
└── README.md                        # Experiment documentation
```

---

## 7. Explanation of Each Source Code File

- **`manage.py`**: Entry-point CLI script for running Django administrative commands (`runserver`, `migrate`, `check`, `createsuperuser`).
- **`todo_project/settings.py`**: Registers `'todo'` in `INSTALLED_APPS`, configures SQLite (`BASE_DIR / 'db.sqlite3'`), sets `STATIC_URL = 'static/'`, and configures template discovery (`APP_DIRS: True`).
- **`todo_project/urls.py`**: Maps `/admin/` to Django Admin and `''` (root) to `todo.urls`.
- **`todo/models.py`**: Defines the `Task` model with `title` (`CharField(max_length=200)`), `completed` (`BooleanField(default=False)`), `created_at` (`DateTimeField(auto_now_add=True)`), and `__str__`.
- **`todo/views.py`**: Implements `task_list` (ordered `-created_at`), `add_task` (handles GET form and POST creation), `toggle_task` (flips `task.completed`), and `delete_task` (removes task).
- **`todo/urls.py`**: Maps `''`, `'add/'`, `'toggle/<int:task_id>/'`, and `'delete/<int:task_id>/'` to views.
- **`todo/admin.py`**: Registers `Task` using `@admin.register(Task)` with `list_display`, `list_filter`, `search_fields`, and `ordering`.
- **`todo/templates/todo/*.html`**: `base.html` loads static assets and wraps `header.html`, `{% block content %}`, and `footer.html`; `task_list.html` and `add_task.html` extend `base.html`.
- **`todo/static/todo/`**: Contains `css/style.css` for card-based UI styling, `js/app.js` for `DOMContentLoaded` logging and `translateX(5px)` hover effect, and `images/logo.png` for the header brand.

---

## 8. Step-by-Step Implementation

1. **Create Virtual Environment & Install Django**: Set up `venv` and install Django (`django-admin startproject todo_project .` and `python manage.py startapp todo`).
2. **Register App in `settings.py`**: Add `'todo'` to `INSTALLED_APPS`.
3. **Define the `Task` Model (`todo/models.py`)**: Add `title`, `completed`, and `created_at`, then run `makemigrations` and `migrate`.
4. **Implement CRUD Views & URLs (`todo/views.py`, `todo/urls.py`, `todo_project/urls.py`)**: Build `task_list`, `add_task`, `toggle_task`, and `delete_task`, and wire URLs.
5. **Build Reusable Templates (`todo/templates/todo/`)**: Create `base.html`, `header.html`, `footer.html`, `task_list.html`, and `add_task.html` using `extends`, `include`, `{% url %}`, and `{% csrf_token %}`.
6. **Organize Static Assets & Enhance Admin (`todo/static/todo/`, `todo/admin.py`)**: Add `style.css`, `app.js`, and `logo.png`, and configure `TaskAdmin` with search, filters, and ordering.

---

## 9. Complete Commands to Run the Experiment

Navigate to the project directory:

```powershell
cd "LAB\Exp15django_todo_app"
```

### Step 1: Activate the Existing Virtual Environment (or Create One if Missing)

```powershell
# If venv does not exist yet:
# python -m venv venv

.\venv\Scripts\Activate.ps1
```

*(If Django is not installed in a fresh environment, run `python -m pip install django`.)*

### Step 2: Verify Configuration and Apply Migrations

```powershell
python manage.py check
python manage.py makemigrations
python manage.py migrate
```

### Step 3: (Optional) Create Admin Superuser

```powershell
python manage.py createsuperuser
```

### Step 4: Start the Development Server

```powershell
python manage.py runserver
```

Access the application in your browser:
- **To-Do App:** `http://127.0.0.1:8000/`
- **Add Task:** `http://127.0.0.1:8000/add/`
- **Django Admin:** `http://127.0.0.1:8000/admin/`

---

## 10. Expected Output (with examples)

### `python manage.py check` Output

```text
System check identified no issues (0 silenced).
```

### `python manage.py runserver` Output

```text
Starting development server at http://127.0.0.1:8000/
Quit the server with CTRL-BREAK.
```

### Web Application & Console Behavior

- **Task List (`/`):** Shows the header with `logo.png` and `"My To-Do Application"`, an `"Add New Task"` link, white rounded task cards (`<li>`) with **Toggle** and **Delete** links (or `"No tasks yet."` when empty), and the footer.
- **Completed Tasks:** Clicking **Toggle** renders the task title with strikethrough (`<s>{{ task.title }}</s>`).
- **Browser Console (`F12`):** Prints `Django To-Do App JavaScript loaded!`, and hovering over `.task-item` shifts it `5px` to the right.
- **Admin Panel (`/admin/`):** Displays `Task` records with columns `title`, `completed`, `created_at`, sidebar filters, and a title search box.

---

## 11. Practical Features and Functionality

- Persistent CRUD operations backed by SQLite via Django ORM.
- Clean template architecture using `base.html` inheritance and reusable `header.html` / `footer.html` partials.
- CSRF-protected task creation form.
- Customized Django Admin dashboard (`TaskAdmin`) with filtering, search, and reverse-chronological sorting.
- Organized static asset hierarchy (`css/`, `js/`, `images/`) with hover micro-interactions.

---

## 12. Important Code Explanations

- **Template Inheritance & Static Tags (`todo/templates/todo/base.html`)**:
  ```django
  {% load static %}
  <link rel="stylesheet" href="{% static 'todo/css/style.css' %}">
  {% include 'todo/header.html' %}
  {% block content %}{% endblock %}
  {% include 'todo/footer.html' %}
  <script src="{% static 'todo/js/app.js' %}"></script>
  ```
  `{% load static %}` enables Django's static URL resolver, while `{% block content %}` acts as the placeholder overridden by child templates.
- **Toggling Completion in `todo/views.py`**:
  ```python
  def toggle_task(request, task_id):
      task = Task.objects.get(id=task_id)
      task.completed = not task.completed
      task.save()
      return redirect('task_list')
  ```
  Retrieves the task by primary key, flips its boolean `completed` flag, persists to SQLite, and redirects back to `task_list`.

---

## 13. Common Errors and Troubleshooting

| Error / Issue | Possible Cause | Solution |
|---|---|---|
| `Activate.ps1 cannot be loaded because running scripts is disabled` | Windows PowerShell ExecutionPolicy restriction | Run `.\venv\Scripts\python.exe manage.py runserver` directly or set `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| `Couldn't import Django` | Virtual environment `venv` is not activated | Run `.\venv\Scripts\Activate.ps1` before running `python manage.py ...` |
| `OperationalError: no such table: todo_task` | Database migrations have not been applied | Run `python manage.py migrate` |
| Static CSS/JS/Logo not updating in browser | Browser cached older static assets | Hard refresh with `Ctrl + F5` and ensure `DEBUG = True` in `settings.py` |
| `Forbidden (403) CSRF verification failed` | Form missing `{% csrf_token %}` | Verify `{% csrf_token %}` is inside `<form method="post">` in `add_task.html` |

---

## 14. Result / Conclusion

A complete Django To-Do List web application was developed, enhanced, and verified using `python manage.py check` (0 issues). The project successfully demonstrates Django MVT structure, ORM CRUD operations with SQLite, template inheritance and inclusion, organized static files (CSS, JS, logo), and Django Admin customization.

---

## 15. Viva Questions with Answers

1. **Q: How does Django's MVT (Model-View-Template) pattern differ from MVC?**  
   **A:** In Django MVT, the **Model** handles data/ORM, the **Template** handles presentation (HTML/DTL), and the **View** contains request-handling logic (acting like MVC's Controller), while Django's framework URL dispatcher routes requests to views.

2. **Q: What is the difference between `makemigrations` and `migrate`?**  
   **A:** `makemigrations` inspects changes in `models.py` and creates Python migration files (like `0001_initial.py`), whereas `migrate` executes those migration files against the database (`db.sqlite3`) to create or alter tables.

3. **Q: Why is `{% csrf_token %}` required inside POST forms in Django?**  
   **A:** Django's `CsrfViewMiddleware` protects against Cross-Site Request Forgery attacks by requiring a secret token in POST requests to prove the submission originated from the application's own form.

4. **Q: What is the difference between `{% extends %}` and `{% include %}` in Django templates?**  
   **A:** `{% extends 'todo/base.html' %}` sets a parent skeleton layout that a child template overrides via `{% block %}`, whereas `{% include 'todo/header.html' %}` embeds a reusable partial snippet inside a template.

5. **Q: What does `@admin.register(Task)` with `ModelAdmin` accomplish in `todo/admin.py`?**  
   **A:** It registers the `Task` model in Django's admin site and customizes the admin UI with columns (`list_display`), sidebar filters (`list_filter`), search (`search_fields`), and default sorting (`ordering`).
