# LanLink 🚀

A lightning-fast, peer-to-peer chat and video calling system designed for local networks (LAN). Discover colleagues instantly and connect directly using WebRTC—no central server required for communication!

---

## ✨ Features

- **📡 Instant LAN Discovery**: Automatically scans your local network to find other LanLink users.
- **💬 Direct P2P Chat**: Messages travel directly between browsers via secure WebRTC data channels.
- **🎥 HD Video & Audio**: High-quality P2P voice and video calls with real-time camera toggles.
- **🌐 Universal Web Client**: Access the system from any browser without installing anything.
- **🆔 Persistent Identity**: Unique device IDs that persist across sessions for easy recognition.
- **🔄 Auto-Scan**: Background scanning via the extension keeps your peer list up-to-date.
- **🌙 Modern Dark UI**: Sleek, glassmorphic interface that's easy on the eyes.

---

## 🏗️ How it Works

LanLink is built for privacy and speed. Instead of a central server on the internet, it uses a **direct connection** between your browsers.

```mermaid
sequenceDiagram
    participant A as User A
    participant B as User B
    
    Note over A,B: 1. Discovery
    A->>B: Scans LAN & finds User B's local server
    
    Note over A,B: 2. Signaling
    A->>B: Exchange "Handshake" data
    
    Note over A,B: 3. Direct Connection
    A<-->>B: Secure WebRTC P2P (Chat & Video)
```

### The Three Pillars

1. **Discovery**: Your local server (`server.py`) broadcasts your presence.
2. **Signaling**: A quick handshake sets up the connection path.
3. **P2P Connection**: Browsers talk directly. Fast, secure, and offline-ready.

---

## 🚀 Setup & Running

Getting started with LanLink is easy! Follow these steps:

### 1. Prerequisites

- **Python 3.10+** installed on your system.
- **Google Chrome** (recommended) or any Chromium browser.
- All users must be on the **same local network/subnet**.

### 2. Start the Signaling Server

Each user needs to run their own local server to facilitate peer discovery.

- Simply run `start_server.bat` from the project root.
- The server starts on **port 5000**.

### 3. Open the Web Client

- Run `open_web_client.bat` or navigate to `http://localhost:5000/client/`.
- Enter your display name and join a room to start chatting!

### 4. Install the Extension (Best Experience)

- Go to `chrome://extensions/` in your browser.
- Enable **Developer mode** (top right).
- Click **Load unpacked** and select the `/extension` folder in this project.
- Click the LanLink icon, go to **Settings** (⚙️), and set your **Subnet** (e.g., `192.168.1`).
- Hit **Scan** to find peers instantly!

---

## 🛠️ Troubleshooting

### Can't find peers?

- Double-check your **Subnet** in settings (e.g., `192.168.1`).
- Ensure the **Signaling Server** is running on all machines.
- Check that your firewall allows traffic on **Port 5000**.

### Connection Failed?

- Ensure both devices are on the same subnet.
- Some public or corporate Wi-Fi networks block P2P traffic.

---

## 🔒 Privacy & Security

- **End-to-End Encryption**: WebRTC encrypts todos voice, video, and data streams.
- **LAN-Only**: No data ever leaves your local network. No external servers involved.
- **No Accounts**: No central registration; your identity stays on your machine.

---

## 📄 License

MIT License - See [LICENSE](LICENSE) for details.
