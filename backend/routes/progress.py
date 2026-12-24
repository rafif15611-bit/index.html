# -*- coding: utf-8 -*-
"""Rute API progres belajar: /api/progress/<client_id>."""
import json
import re

from flask import Blueprint, jsonify, request

import database
from . import get_db

bp = Blueprint("progress_api", __name__, url_prefix="/api/progress")

CLIENT_RE = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
MAX_STATE_BYTES = 64 * 1024  # 64 KB


def _validate_client_id(client_id):
    if not CLIENT_RE.match(client_id or ""):
        return False
    return True


@bp.get("/<client_id>")
def get_progress(client_id):
    if not _validate_client_id(client_id):
        return jsonify({"error": "client_id tidak valid. Gunakan 1–64 karakter huruf, angka, minus, atau garis bawah."}), 400
    db = get_db()
    record = database.get_progress(db, client_id)
    if record is None:
        return jsonify({"error": "Progres belum tersimpan untuk client_id ini."}), 404
    return jsonify(record)


@bp.put("/<client_id>")
def put_progress(client_id):
    if not _validate_client_id(client_id):
        return jsonify({"error": "client_id tidak valid. Gunakan 1–64 karakter huruf, angka, minus, atau garis bawah."}), 400

    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"error": "Body harus berupa objek JSON yang valid."}), 400

    encoded = json.dumps(payload, ensure_ascii=False)
    if len(encoded.encode("utf-8")) > MAX_STATE_BYTES:
        return jsonify({"error": "State progres terlalu besar. Batas maksimum 64 KB."}), 400

    db = get_db()
    result = database.save_progress(db, client_id, payload)
    return jsonify(result), 200
