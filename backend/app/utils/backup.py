import subprocess
from datetime import datetime

def daily_backup(db_url: str, out_dir: str = "/backups"):
    ts = datetime.utcnow().strftime("%Y%m%dT%H%M%SZ")
    filename = f"{out_dir}/murataj_backup_{ts}.sql"
    # Shembull me pg_dump (duhet të jetë i instaluar në host)
    cmd = f"pg_dump {db_url} -F c -f {filename}"
    subprocess.run(cmd, shell=True, check=True)
    return filename
