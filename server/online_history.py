"""Player counts only. Keep the original aggregate table readable by earlier releases."""
from contextlib import closing
from pathlib import Path
import sqlite3

FILE = Path(__file__).with_name("online.sqlite3")
PERIOD = 30
RETENTION = 30 * 86400
RANGES = {"1h": 3600, "6h": 21600, "24h": 86400, "7d": 604800, "30d": RETENTION}
MODES = ("free", "jiangshi", "defense", "escape", "rescue")


def _open():
    db = sqlite3.connect(FILE, timeout=2)
    db.execute("CREATE TABLE IF NOT EXISTS counts (ts INTEGER PRIMARY KEY, free INTEGER, "
               "jiangshi INTEGER, defense INTEGER)")
    # The empty campus is a per-sample total, including campuses retired later.
    db.execute("""CREATE TABLE IF NOT EXISTS campus_counts (
        ts INTEGER, campus TEXT, free INTEGER, jiangshi INTEGER, defense INTEGER, survival INTEGER,
        PRIMARY KEY(ts, campus)) WITHOUT ROWID""")
    db.execute("""CREATE TABLE IF NOT EXISTS rescue_counts (
        ts INTEGER, campus TEXT, crew INTEGER, PRIMARY KEY(ts, campus)) WITHOUT ROWID""")
    return db


def record(now, counts, campuses=None):
    with closing(_open()) as db, db:
        db.execute("INSERT OR REPLACE INTO counts VALUES (?, ?, ?, ?)", (now, *counts))
        db.execute("DELETE FROM counts WHERE ts < ?", (now - RETENTION,))
        db.execute("DELETE FROM campus_counts WHERE ts < ? OR ts = ?", (now - RETENTION, now))
        db.execute("DELETE FROM rescue_counts WHERE ts < ? OR ts = ?", (now - RETENTION, now))
        if campuses:
            db.executemany("INSERT INTO rescue_counts VALUES (?, ?, ?)",
                           [(now, key, values[4]) for key, values in campuses.items() if len(values)>4])
            db.executemany("INSERT INTO campus_counts VALUES (?, ?, ?, ?, ?, ?)",
                           [(now, key, *values[:4]) for key, values in campuses.items()])


def query(start, end, campus=None):
    """None preserves the original API. A blank campus requests a per-mode total."""
    interval = next(i for i in (30, 60, 300, 1800, 7200) if end - start <= i * 480)
    # Keep all series at the same timestamp when downsampling. For old counts
    # we know total co-op players but cannot attribute them to either game.
    if campus is None:
        source = "SELECT ts,free,jiangshi,defense,0 AS survival,0 AS crew,0 AS legacy FROM counts WHERE ts BETWEEN ? AND ?"
        args = (start, end)
    elif campus:
        source = """SELECT ts,free,jiangshi,defense,survival,coalesce(crew,0) AS crew,0 AS legacy FROM campus_counts LEFT JOIN rescue_counts USING(ts,campus)
                    WHERE ts BETWEEN ? AND ? AND campus=?"""
        args = (start, end, campus)
    else:
        source = """SELECT a.ts,a.free,a.jiangshi,b.defense,b.survival,coalesce(c.crew,0) AS crew,
                    CASE WHEN b.ts IS NULL THEN a.defense ELSE 0 END AS legacy
                    FROM counts a LEFT JOIN campus_counts b ON a.ts=b.ts AND b.campus=''
                    LEFT JOIN rescue_counts c ON a.ts=c.ts AND c.campus=''
                    WHERE a.ts BETWEEN ? AND ?"""
        args = (start, end)
    with closing(_open()) as db:
        rows = db.execute(f"""
            WITH raw AS ({source}), samples AS (
                SELECT *, ROW_NUMBER() OVER (PARTITION BY ts / ? ORDER BY
                  free+jiangshi+crew+coalesce(defense+survival,legacy) DESC, ts DESC) AS rank FROM raw
            )
            SELECT ts,free,jiangshi,defense,survival,crew,legacy FROM samples WHERE rank=1 ORDER BY ts
        """, (*args, interval)).fetchall()
    if campus is None:
        rows = [row[:4] for row in rows]
    return {"start": start, "end": end, "interval": interval, "points": rows}
