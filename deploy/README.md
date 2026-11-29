# Deployment

Die App läuft als Docker-Container auf einem Hetzner-Server. Caddy davor kümmert sich um HTTPS.
Jeder Push auf `main` baut ein Image (GitHub Container Registry) und startet es auf dem Server neu,
siehe [.github/workflows/deploy.yml](../.github/workflows/deploy.yml).

```
Internet ──▶ Caddy (:80/:443, Let's Encrypt) ──▶ web (Next.js, :3000)
```

## Einmalige Einrichtung

### 1. Server

- Hetzner Cloud, kleinster Typ (2 vCPU, 4 GB RAM reichen), Ubuntu 24.04, Standort Deutschland.
- Beim Anlegen den eigenen SSH-Key hinterlegen.
- Hetzner-Firewall: eingehend nur TCP 22, 80, 443 und UDP 443.

Auf dem Server als root:

```bash
apt update && apt upgrade -y
apt install -y unattended-upgrades
curl -fsSL https://get.docker.com | sh

adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
install -d -o deploy -g deploy /opt/maicardz
```

### 2. Deploy-Schlüssel

Lokal ein eigenes Schlüsselpaar nur für GitHub Actions erzeugen:

```bash
ssh-keygen -t ed25519 -f maicardz-deploy -N "" -C "github-actions"
```

Den Inhalt von `maicardz-deploy.pub` auf dem Server in `/home/deploy/.ssh/authorized_keys` eintragen
(Ordner mit `install -d -m 700 -o deploy -g deploy /home/deploy/.ssh` anlegen).

### 3. GitHub

Unter *Settings → Environments* ein Environment `production` anlegen mit diesen Secrets:

| Secret | Wert |
|---|---|
| `DEPLOY_HOST` | IP oder Hostname des Servers |
| `DEPLOY_USER` | `deploy` |
| `DEPLOY_SSH_KEY` | Inhalt von `maicardz-deploy` (privater Schlüssel) |
| `DEPLOY_KNOWN_HOSTS` | Ausgabe von `ssh-keyscan <server-ip>` |

Unter *Settings → Variables* die Variable `SITE_URL` setzen, z. B. `https://maicardz.de`.

### 4. Zugriff auf das Image

Das Image liegt privat in der GitHub Container Registry. Auf dem Server als `deploy` einmal anmelden,
mit einem Personal Access Token (classic), der nur `read:packages` darf:

```bash
docker login ghcr.io -u <github-benutzer>
```

### 5. Umgebungsvariablen auf dem Server

`/opt/maicardz/.env` (gehört `deploy`, Rechte `600`):

```bash
DOMAIN=maicardz.de
WEB_IMAGE=ghcr.io/<github-benutzer>/<repo>:latest

# Nayax Lynx API, sobald der Zugang da ist
NAYAX_API_BASE_URL=
NAYAX_API_TOKEN=
```

### 6. DNS

A-Record (und AAAA für IPv6) für `maicardz.de` und `www.maicardz.de` auf die Server-IP setzen.
Caddy holt das Zertifikat beim ersten Start automatisch.

### 7. Erster Deploy

Auf `main` pushen oder den Workflow unter *Actions* manuell starten.

## Betrieb

```bash
cd /opt/maicardz
docker compose ps              # Status
docker compose logs -f web     # Logs der App
docker compose restart web     # Neustart
```

**Zurück auf eine ältere Version:** In `.env` `WEB_IMAGE=…:<commit-sha>` setzen und
`docker compose up -d` ausführen. Jedes Image ist zusätzlich mit seinem Commit-SHA getaggt.

**Backups:** Auf dem Server liegen keine Daten außer `.env`. Alles andere kommt aus dem Repo und von Nayax.
