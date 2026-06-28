# 🤖 Tech Company AI Chatbot

This project contains two parts:

* **Frontend** → React + Vite + TailwindCSS
* **Backend** → FastAPI + LangChain + Ollama + FAISS

The chatbot answers questions using the content from your website.

# Step 1: Install Required Software

Before running the project, install the following software.

## 1. Ollama

Download Ollama from:

https://ollama.com/download

Install it like any normal software.
After installation, verify:

```bash
ollama --version
```

# Step 2: Download an AI Model

Open Command Prompt or Terminal.
Download the recommended model:

```bash
ollama pull qwen3:8b
```

Wait until the download finishes.
You can check installed models:

```bash
ollama list
```

Example:
    ```
    NAME
    qwen3:8b
    ```

# Step 3: Start Ollama

Before starting the chatbot, start Ollama.

```bash
ollama serve
```

**Keep this terminal open.**

# Step 4: Setup Backend

Open a **new terminal**.
Go to the backend folder.
    ```bash
    cd backend
    ```

## Create a Virtual Environment

### Windows
```bash
python -m venv botvenv
```
**Activate it:**
    ```bash
    botvenv\Scripts\activate
    ```

## Install Python Packages
    ```bash
    pip install -r requirements.txt
    ```

Wait until all packages are installed.


## Configure the Backend

Open the `.env` file inside the backend folder.

Example:
        ```env
        HOST=0.0.0.0
        PORT=5000

        OLLAMA_BASE_URL=http://localhost:11434
        OLLAMA_MODEL=llama3.2:latest

        EMBEDDING_MODEL=BAAI/bge-base-en-v1.5

        REACT_PROJECT_PATH=../frontend

        VECTOR_DB_PATH=vector_db

        TOP_K=5

        CHUNK_SIZE=1000
        CHUNK_OVERLAP=200

        FRONTEND_URL=http://localhost:5173
        ```

Save the file.


# Step 5: Build the Vector Database

This step reads your website and prepares it for AI search.

Run:

```bash
python rag/vector_store.py
```

This is required **only the first time** or whenever you change the website content.


# Step 6: Start Backend

Run:
    ```bash
    python app.py
    ```

If everything is correct, you should see:

```
Backend is ready.
```

Keep this terminal open.

---

# Step 7: Setup Frontend

Open **another terminal**.

Go to the frontend folder.
    ```bash
    cd frontend
    ```

Install packages.
    ```bash
    npm install
    ```

# Step 8: Configure Frontend

Create a file named:

```
frontend/.env
```

Add:

```env
VITE_API_URL=http://localhost:5000
```

Save the file.

# Step 9: Start Frontend

Run:

```bash
npm run dev
```

You will see something like:

```
http://localhost:5173
```

Open that URL in your browser.
Your chatbot should now be working.


# Whenever You Change the Website

If you edit your React pages, rebuild the vector database.
Open a terminal inside the backend folder and run:

```bash
python rag/vector_store.py
```

Then restart the backend.

# Running the Project Every Day

You do **not** need to reinstall everything.

Simply open **three terminals**.

### Terminal 1

```bash
ollama serve
```

### Terminal 2

```bash
cd backend

botvenv\Scripts\activate
python app.py
```

### Terminal 3

```bash
cd frontend
npm run dev
```

Open:

```
http://localhost:5173
```

That's it!


# If Something Doesn't Work

## Ollama Error

Run:

```bash
ollama serve
```


## Model Not Found

Download it again:

```bash
ollama pull qwen3:8b
```


## Backend Cannot Find Frontend

Check that this line in `backend/.env` is correct:

```env
REACT_PROJECT_PATH=../frontend
```

## Chatbot Doesn't Answer Correctly After Website Changes

Rebuild the vector database:

```bash
cd backend

python rag/vector_store.py
```
Then restart the backend.

---

# Quick Summary

### First Time Setup

1. Install Python
2. Install Node.js
3. Install Git
4. Install Ollama
5. Download the AI model (`ollama pull llama3.2:latest`)
6. Install backend packages (`pip install -r requirements.txt`)
7. Install frontend packages (`npm install`)
8. Build the vector database (`python rag/vector_store.py`)
9. Start Ollama (`ollama serve`)
10. Start the backend (`python app.py`)
11. Start the frontend (`npm run dev`)

---

### Daily Usage

1. Start Ollama
2. Start the backend
3. Start the frontend
4. Open **http://localhost:5173**
5. Chat with your AI assistant 🚀



# Note:: To all terminal task inside backend folder

1. Open Terminal
    a. python --version
    b. node -v
    c. npm -v
    d. git --version
    e. ollama serve
    *Leave terminal as open*

2. Open New Terminal 
    ollama -v
        OR
    ollama --version

3. Install the Model 
    ollama pull qwen3:8b
            OR
    ollama pull llama3.2:1b

4. create venv in backend
    python -m venv {foldername}

5. Activate venv from folder
    foldername\Scripts\activate

6. Install all the required packages present in {requirements.txt}
    pip install -r requirements.txt

7. To read the website and AI search
    python rag/vector_store.py

    ## It requires only first time to run or any changes in website content

8. python app.py
    You see "Backend is ready"
    *Keep this terminal open*

9. Go to frontend Folder

10. Install packages as 
        npm i
        OR
        npm install

11. Create .env file 
    ADD :   
        VITE_API_URL=http://localhost:5000

12. Run the frontend:
        npm run dev

13. Open URL in browser

Note : If there is any changes in frontend code, you need to run 
    Step 7 again.
    Then only restart the backend