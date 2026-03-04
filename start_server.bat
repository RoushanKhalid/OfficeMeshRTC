@echo off
echo ============================================
echo  LanLink - Start Signaling Server
echo ============================================
echo.
echo Clearing port 5000 if in use...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000 ^| findstr LISTENING') do (
    echo Killing process with PID: %%a
    taskkill /f /pid %%a 2>nul
)
rem wait a second for the OS to release the port
ping 127.0.0.1 -n 2 >nul

echo Starting LanLink server on 0.0.0.0:5000...
echo Web Client: http://localhost:5000/client/
echo.

python server\server.py
pause
