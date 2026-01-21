import os
import time
from prometheus_client import Gauge, start_http_server

PORT = int(os.getenv("EXPORTER_PORT", "9200"))

build_info = Gauge(
    "custom_python_build_info",
    "Build and runtime information for the Python exporter",
    ["version", "python_version"],
)

build_info.labels(
    version=os.getenv("EXPORTER_VERSION", "dev"),
    python_version=os.sys.version.split(" ")[0],
).set(1)

uptime_seconds = Gauge("custom_python_uptime_seconds", "Exporter uptime in seconds")

start_http_server(PORT)
start_time = time.time()

print(f"Python exporter listening on {PORT}")

while True:
    uptime_seconds.set(time.time() - start_time)
    time.sleep(5)
