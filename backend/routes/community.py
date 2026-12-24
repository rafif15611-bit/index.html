# -*- coding: utf-8 -*-
"""Rute API komunitas: /api/community/threads..."""
from flask import Blueprint, jsonify, request

import database
from . import get_db

bp = Blueprint("community_api", __name__, url_prefix="/api/community")


def _error(message, status=400):
    return jsonify({"error": message}), status


def _clean_text(value):
    return value.strip() if isinstance(value, str) else ""


def _clean_author(value, fallback="Pembelajar DESACODE"):
    author = _clean_text(value)
    if not author:
        return fallback
    return author[:40]


def _clean_tags(raw):
    if isinstance(raw, str):
        raw = raw.split(",")
    if not isinstance(raw, list):
        return []
    tags = []
    for item in raw:
        if not isinstance(item, str):
            continue
        tag = item.strip().lower().lstrip("#").strip()
        if not tag:
            continue
        tag = tag[:24]
        if tag not in tags:
            tags.append(tag)
    return tags[:4]


@bp.get("/threads")
def list_threads():
    db = get_db()
    threads = database.list_threads(db)
    return jsonify({"total": len(threads), "threads": threads})


@bp.post("/threads")
def create_thread():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return _error("Body harus berupa objek JSON yang valid.")

    title = _clean_text(payload.get("title"))
    body = _clean_text(payload.get("body"))
    channel = _clean_text(payload.get("channel")).lower() or "diskusi"

    if len(title) < 8:
        return _error("Judul terlalu pendek. Gunakan minimal 8 karakter.")
    if len(title) > 120:
        return _error("Judul terlalu panjang. Maksimal 120 karakter.")
    if len(body) < 20:
        return _error("Isi diskusi terlalu pendek. Jelaskan minimal 20 karakter agar mudah dipahami.")
    if len(body) > 2000:
        return _error("Isi diskusi terlalu panjang. Maksimal 2000 karakter.")
    if channel not in database.CHANNELS:
        return _error("Channel tidak dikenal. Gunakan salah satu: " + ", ".join(database.CHANNELS) + ".")

    db = get_db()
    thread = database.create_thread(db, {
        "title": title,
        "body": body,
        "channel": channel,
        "author": _clean_author(payload.get("author")),
        "tags": _clean_tags(payload.get("tags")),
    })
    return jsonify({"thread": thread}), 201


@bp.get("/threads/<thread_id>")
def get_thread(thread_id):
    db = get_db()
    thread = database.get_thread(db, thread_id)
    if thread is None:
        return _error("Diskusi tidak ditemukan.", 404)
    return jsonify({"thread": thread})


@bp.post("/threads/<thread_id>/replies")
def add_reply(thread_id):
    db = get_db()
    if database.get_thread(db, thread_id) is None:
        return _error("Diskusi tidak ditemukan.", 404)

    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return _error("Body harus berupa objek JSON yang valid.")

    body = _clean_text(payload.get("body"))
    if len(body) < 2:
        return _error("Balasan terlalu pendek. Tulis minimal 2 karakter.")
    if len(body) > 1000:
        return _error("Balasan terlalu panjang. Maksimal 1000 karakter.")

    thread = database.add_reply(db, thread_id, {
        "author": _clean_author(payload.get("author"), "Pembelajar"),
        "body": body,
    })
    return jsonify({"thread": thread}), 201


@bp.post("/threads/<thread_id>/like")
def like_thread(thread_id):
    db = get_db()
    if database.get_thread(db, thread_id) is None:
        return _error("Diskusi tidak ditemukan.", 404)
    thread = database.like_thread(db, thread_id)
    return jsonify({"thread": thread}), 200
