// LanBridge Chrome extension popup
// - Remembers the LAN server host (IP/hostname) in chrome.storage
// - Lets user quickly open the LanBridge web client with room & name prefilled

const serverHostInput = document.getElementById("server-host");
const roomIdInput = document.getElementById("room-id");
const userNameInput = document.getElementById("user-name");
const openBtn = document.getElementById("open-btn");
const errorEl = document.getElementById("error");

// Load saved host and last-used room/name
chrome.storage.sync.get(["lanbridgeServerHost", "lanbridgeRoomId", "lanbridgeUserName"], (data) => {
  if (data.lanbridgeServerHost) {
    serverHostInput.value = data.lanbridgeServerHost;
  }
  if (data.lanbridgeRoomId) {
    roomIdInput.value = data.lanbridgeRoomId;
  }
  if (data.lanbridgeUserName) {
    userNameInput.value = data.lanbridgeUserName;
  }
});

openBtn.addEventListener("click", () => {
  errorEl.textContent = "";

  const host = serverHostInput.value.trim();
  const room = roomIdInput.value.trim();
  const name = userNameInput.value.trim();

  if (!host) {
    errorEl.textContent = "Please enter the LanBridge server host (IP or hostname).";
    return;
  }

  // Persist settings for convenience
  chrome.storage.sync.set({
    lanbridgeServerHost: host,
    lanbridgeRoomId: room,
    lanbridgeUserName: name,
  });

  // Build URL to web client served from that host.
  // Assumes LanBridge client runs at http://<host>:8000/ as in the README.
  const baseUrl = `http://${host}:8000/`;
  const params = new URLSearchParams();
  if (room) params.set("room", room);
  if (name) params.set("name", name);

  const fullUrl = params.toString() ? `${baseUrl}?${params.toString()}` : baseUrl;

  chrome.tabs.create({ url: fullUrl });
});

