# 🛠️ TACKL.engine

A minimal, high-density full-stack sprint management board designed to deploy requirements, calculate team telemetry velocities, and manage pipeline execution queues cleanly. Built using Django (Backend) and React (Frontend).

---

## 🚀 Getting Started

Follow these steps to clone the repository and execute the full-stack cluster locally on your machine.

### 📋 Prerequisites
Make sure you have the following installed on your system:
* [Python 3.x](https://www.python.org/)
* [Node.js (v16 or higher)](https://nodejs.org/)
* [Git](https://git-scm.com/)

---

## 🐍 1. Backend Setup (Django)

Navigate into the backend service directory, configure the virtual environment layer, and boot up the server engine.

```bash
# Navigate to the backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install required dependencies
pip install -r requirements.txt

# Run initial database migrations
python manage.py migrate

# Start the local development server
python manage.py runserver



# Navigate to the frontend directory
cd frontend

# Install project node dependencies
npm install

# Boot up the interactive interface instance
npm start
