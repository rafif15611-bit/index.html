# -*- coding: utf-8 -*-
"""Lapisan database SQLite untuk DESACODE.

Modul ini tidak bergantung pada Flask sehingga mudah diuji dan dipakai ulang.
Koneksi untuk tiap request dikelola di app.py lewat ``flask.g``.
"""
import json
import os
import sqlite3
import uuid
from datetime import datetime, timedelta, timezone

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DB_PATH = os.path.join(BASE_DIR, "desacode.db")

CHANNELS = ("tanya", "proyek", "diskusi", "karier", "info")

SCHEMA = """
CREATE TABLE IF NOT EXISTS threads (
    id          TEXT PRIMARY KEY,
    title       TEXT NOT NULL,
    body        TEXT NOT NULL,
    channel     TEXT NOT NULL DEFAULT 'diskusi',
    author      TEXT NOT NULL DEFAULT 'Anonim',
    role        TEXT NOT NULL DEFAULT 'Anggota Komunitas',
    tags        TEXT NOT NULL DEFAULT '[]',
    likes       INTEGER NOT NULL DEFAULT 0,
    solved      INTEGER NOT NULL DEFAULT 0,
    created_at  TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS replies (
    id          TEXT PRIMARY KEY,
    thread_id   TEXT NOT NULL REFERENCES threads(id) ON DELETE CASCADE,
    author      TEXT NOT NULL DEFAULT 'Anonim',
    body        TEXT NOT NULL,
    created_at  TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_replies_thread ON replies(thread_id, created_at);

CREATE TABLE IF NOT EXISTS progress (
    client_id   TEXT PRIMARY KEY,
    state       TEXT NOT NULL,
    updated_at  TEXT NOT NULL
);
"""


# ---------------------------------------------------------------------------
# Utilitas waktu & ID
# ---------------------------------------------------------------------------
def utcnow():
    return datetime.now(timezone.utc)


def iso(dt=None):
    return (dt or utcnow()).isoformat(timespec="seconds")


def hours_ago(hours):
    return iso(utcnow() - timedelta(hours=float(hours)))


def new_id(prefix):
    return "%s-%s" % (prefix, uuid.uuid4().hex[:10])


# ---------------------------------------------------------------------------
# Koneksi & inisialisasi
# ---------------------------------------------------------------------------
def get_connection(db_path=None):
    conn = sqlite3.connect(db_path or DEFAULT_DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db(db_path=None, seed=True):
    """Buat skema dan seed diskusi bila basis data belum berisi thread."""
    path = db_path or DEFAULT_DB_PATH
    parent = os.path.dirname(os.path.abspath(path))
    if parent:
        os.makedirs(parent, exist_ok=True)
    conn = get_connection(path)
    try:
        conn.executescript(SCHEMA)
        if seed:
            seed_threads(conn)
        conn.commit()
    finally:
        conn.close()
    return path


def seed_threads(conn):
    if conn.execute("SELECT COUNT(*) FROM threads").fetchone()[0] > 0:
        return
    from seed_data import SEED_THREADS

    for t in SEED_THREADS:
        conn.execute(
            "INSERT INTO threads (id, title, body, channel, author, role, tags, likes, solved, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (
                t["id"],
                t["title"],
                t["body"],
                t.get("channel", "diskusi"),
                t.get("author", "Anonim"),
                t.get("role", "Anggota Komunitas"),
                json.dumps(t.get("tags", []), ensure_ascii=False),
                int(t.get("likes", 0)),
                1 if t.get("solved") else 0,
                hours_ago(t.get("hours_ago", 1)),
            ),
        )
        for r in t.get("replies", []):
            conn.execute(
                "INSERT INTO replies (id, thread_id, author, body, created_at) VALUES (?, ?, ?, ?, ?)",
                (r["id"], t["id"], r.get("author", "Anonim"), r["body"], hours_ago(r.get("hours_ago", 0.5))),
            )


# ---------------------------------------------------------------------------
# Komunitas: threads & replies
# ---------------------------------------------------------------------------
def reply_to_dict(row):
    return {
        "id": row["id"],
        "author": row["author"],
        "body": row["body"],
        "created_at": row["created_at"],
    }


def thread_to_dict(conn, row, with_replies=True):
    try:
        tags = json.loads(row["tags"] or "[]")
    except (TypeError, ValueError):
        tags = []
    if not isinstance(tags, list):
        tags = []
    item = {
        "id": row["id"],
        "title": row["title"],
        "body": row["body"],
        "channel": row["channel"],
        "tags": [str(t) for t in tags],
        "author": row["author"],
        "role": row["role"],
        "created_at": row["created_at"],
        "likes": row["likes"],
        "liked": False,
        "solved": bool(row["solved"]),
        "replies": [],
    }
    if with_replies:
        rows = conn.execute(
            "SELECT * FROM replies WHERE thread_id = ? ORDER BY created_at ASC, rowid ASC",
            (row["id"],),
        ).fetchall()
        item["replies"] = [reply_to_dict(r) for r in rows]
    return item


def list_threads(conn):
    rows = conn.execute("SELECT * FROM threads ORDER BY created_at DESC, rowid DESC").fetchall()
    return [thread_to_dict(conn, row) for row in rows]


def get_thread(conn, thread_id):
    row = conn.execute("SELECT * FROM threads WHERE id = ?", (thread_id,)).fetchone()
    return thread_to_dict(conn, row) if row else None


def create_thread(conn, data):
    thread_id = new_id("t")
    conn.execute(
        "INSERT INTO threads (id, title, body, channel, author, role, tags, likes, solved, created_at) "
        "VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, ?)",
        (
            thread_id,
            data["title"],
            data["body"],
            data["channel"],
            data["author"],
            "Anggota Komunitas",
            json.dumps(data.get("tags", []), ensure_ascii=False),
            iso(),
        ),
    )
    conn.commit()
    return get_thread(conn, thread_id)


def add_reply(conn, thread_id, data):
    reply_id = new_id("r")
    conn.execute(
        "INSERT INTO replies (id, thread_id, author, body, created_at) VALUES (?, ?, ?, ?, ?)",
        (reply_id, thread_id, data["author"], data["body"], iso()),
    )
    conn.commit()
    return get_thread(conn, thread_id)


def like_thread(conn, thread_id):
    conn.execute("UPDATE threads SET likes = likes + 1 WHERE id = ?", (thread_id,))
    conn.commit()
    return get_thread(conn, thread_id)


def count_threads(conn):
    return conn.execute("SELECT COUNT(*) FROM threads").fetchone()[0]


# ---------------------------------------------------------------------------
# Progres belajar
# ---------------------------------------------------------------------------
def get_progress(conn, client_id):
    row = conn.execute("SELECT * FROM progress WHERE client_id = ?", (client_id,)).fetchone()
    if not row:
        return None
    try:
        state = json.loads(row["state"])
    except (TypeError, ValueError):
        state = None
    return {"client_id": row["client_id"], "state": state, "updated_at": row["updated_at"]}


def save_progress(conn, client_id, state):
    stamp = iso()
    conn.execute(
        "INSERT INTO progress (client_id, state, updated_at) VALUES (?, ?, ?) "
        "ON CONFLICT(client_id) DO UPDATE SET state = excluded.state, updated_at = excluded.updated_at",
        (client_id, json.dumps(state, ensure_ascii=False), stamp),
    )
    conn.commit()
    return {"client_id": client_id, "saved": True, "updated_at": stamp}
