# Kriti — Personal Portfolio ("Live Build")

A high-performance personal portfolio website engineered with React 18, Vite, Tailwind CSS, and Framer Motion adhering to the **"Live Build"** architecture.

---

## 🐳 Docker Deployment & Hosting

### Option 1: Using Docker Compose (Recommended)

To build and start the production container on port 80:

```bash
docker compose up -d --build
```

Access the site at: `http://localhost`

To run on a custom port (e.g. port 8080):
```bash
PORT=8080 docker compose up -d --build
```

To stop the container:
```bash
docker compose down
```

---

### Option 2: Using Raw Docker Commands

#### 1. Build the Docker Image:
```bash
docker build -t kriti-portfolio .
```

#### 2. Run the Container:
```bash
docker run -d -p 80:80 --name kriti-portfolio --restart unless-stopped kriti-portfolio
```

---

## 🚀 Cloud Deployment Options

- **Railway / Render / Fly.io**: Connect your Git repository; the included multi-stage `Dockerfile` is automatically detected and deployed.
- **VPS (Ubuntu / Debian / DigitalOcean)**: Install Docker, clone this repository, and run `docker compose up -d --build`.
- **Vercel / Netlify / Cloudflare Pages**: Connect repo and set build command to `npm run build` and publish directory to `dist`.

---

## 🛠 Local Development

```bash
npm install
npm run dev
```

The dev server will run on `http://localhost:5173`.

---

## 📦 Production Build (Without Docker)

```bash
npm run build
npm run preview
```
