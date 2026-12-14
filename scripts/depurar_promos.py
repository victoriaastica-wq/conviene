"""Quita de promos.json las promos vencidas. Corre gratis todos los días en GitHub Actions."""
import json
from datetime import datetime, timedelta, timezone

hoy = (datetime.now(timezone.utc) - timedelta(hours=3)).date().isoformat()  # hora de Buenos Aires
with open("promos.json", encoding="utf-8") as f:
    data = json.load(f)
antes = len(data["promos"])
data["promos"] = [p for p in data["promos"] if not p.get("hasta") or p["hasta"] >= hoy]
quitadas = antes - len(data["promos"])
if quitadas:
    data["depurado"] = hoy
    with open("promos.json", "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
print(f"{hoy}: {quitadas} promos vencidas quitadas, quedan {len(data['promos'])}.")
