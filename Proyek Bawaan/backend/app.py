# -*- coding: utf-8 -*-
"""DESACODE — aplikasi Flask.

Menjalankan dua peran sekaligus:
1. API JSON di bawah /api (kurikulum, progres, komunitas).
2. Penyaji berkas statis situs (index.html, pages/, css/, js/, data/, assets/).

Jalankan dari akar proyek:
    python3 backend/app.py
atau lewat Flask CLI:
    flask --app backend.app run
"""
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(BASE_DIR)
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from flask import Flask, Response, jsonify, request, send_from_directory  # noqa: E402

import database  # noqa: E402
from routes import close_db, register_routes  # noqa: E402
from routes.courses import load_courses  # noqa: E402

# Hanya berkas dan folder frontend ini yang boleh diakses lewat server.
FRONTEND_DIR = ROOT_DIR
FRONTEND_DIRS = ("pages", "css", "js", "data", "assets")
FRONTEND_ROOT_FILES = ("index.html", "404.html", "favicon.ico")
SERVICE_NAME = "desacode-api"
SERVICE_VERSION = "1.0.0"


def _safe_frontend_path(filename):
    norm = os.path.normpath(filename).replace("\\", "/")
    if norm.startswith("..") or norm.startswith("/") or norm == ".":
        return None
    if norm in FRONTEND_ROOT_FILES:
        return norm
    if "/" in norm and norm.split("/", 1)[0] in FRONTEND_DIRS:
        return norm
    return None


def _not_found_page():
    page = os.path.join(FRONTEND_DIR, "404.html")
    if os.path.isfile(page):
        try:
            with open(page, "r", encoding="utf-8") as fh:
                return Response(fh.read(), status=404, mimetype="text/html")
        except OSError:
            pass
    return Response(
        "<!DOCTYPE html><html lang=\"id\"><head><meta charset=\"utf-8\">"
        "<title>404 — DESACODE</title></head><body><h1>404 — Halaman tidak ditemukan</h1>"
        "<p><a href=\"/\">Kembali ke beranda DESACODE</a></p></body></html>",
        status=404,
        mimetype="text/html",
    )


def create_app(db_path=None):
    app = Flask(__name__, static_folder=None)
    try:
        app.json.sort_keys = False
    except AttributeError:  # Flask < 2.2
        app.config["JSON_SORT_KEYS"] = False

    app.config["DB_PATH"] = db_path or os.environ.get("DESACODE_DB") or database.DEFAULT_DB_PATH
    app.config["MAX_CONTENT_LENGTH"] = 256 * 1024  # 256 KB per request

    database.init_db(app.config["DB_PATH"])
    register_routes(app)

    @app.teardown_appcontext
    def _teardown(exc):
        close_db(exc)

    # ------------------------------------------------------------------
    # API: kesehatan server
    # ------------------------------------------------------------------
    @app.get("/api/health")
    def api_health():
        data = load_courses() or {}
        conn = database.get_connection(app.config["DB_PATH"])
        try:
            threads = database.count_threads(conn)
        finally:
            conn.close()
        return jsonify({
            "status": "ok",
            "service": SERVICE_NAME,
            "version": SERVICE_VERSION,
            "courses": len(data.get("courses", [])),
            "paths": len(data.get("paths", [])),
            "threads": threads,
            "time": database.iso(),
        })

    # ------------------------------------------------------------------
    # Berkas statis situs
    # ------------------------------------------------------------------
    @app.get("/")
    def index():
        return send_from_directory(FRONTEND_DIR, "index.html")

    @app.get("/<path:filename>")
    def frontend(filename):
        norm = os.path.normpath(filename).replace("\\", "/")
        if norm == "api" or norm.startswith("api/"):
            return jsonify({"error": "Endpoint API tidak ditemukan."}), 404
        safe = _safe_frontend_path(filename)
        if safe:
            full = os.path.join(FRONTEND_DIR, safe)
            if os.path.isfile(full):
                return send_from_directory(FRONTEND_DIR, safe)
        return _not_found_page()

    # ------------------------------------------------------------------
    # Header & penanganan galat
    # ------------------------------------------------------------------
    @app.after_request
    def _headers(response):
        if request.path.startswith("/api/"):
            response.headers["Access-Control-Allow-Origin"] = "*"
            response.headers["Access-Control-Allow-Headers"] = "Content-Type, Accept"
            response.headers["Access-Control-Allow-Methods"] = "GET, POST, PUT, OPTIONS"
            response.headers["Cache-Control"] = "no-store"
            if request.path.startswith("/api/community"):
                response.headers["Cache-Control"] = "no-store"
        else:
            response.headers.setdefault("X-Content-Type-Options", "nosniff")
            response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
            response.headers.setdefault("X-Frame-Options", "SAMEORIGIN")
        return response

    @app.errorhandler(404)
    def _handle_404(err):
        if request.path.startswith("/api/"):
            return jsonify({"error": "Endpoint API tidak ditemukan."}), 404
        return _not_found_page()

    @app.errorhandler(405)
    def _handle_405(err):
        if request.path.startswith("/api/"):
            return jsonify({"error": "Metode tidak diizinkan untuk endpoint ini."}), 405
        return Response("Metode tidak diizinkan.", status=405, mimetype="text/plain")

    @app.errorhandler(413)
    def _handle_413(err):
        if request.path.startswith("/api/"):
            return jsonify({"error": "Body permintaan terlalu besar."}), 413
        return Response("Permintaan terlalu besar.", status=413, mimetype="text/plain")

    @app.errorhandler(500)
    def _handle_500(err):
        if request.path.startswith("/api/"):
            return jsonify({"error": "Terjadi kesalahan pada server."}), 500
        return Response("Terjadi kesalahan pada server.", status=500, mimetype="text/plain")

    return app


app = create_app()


if __name__ == "__main__":
    host = os.environ.get("HOST", "127.0.0.1")
    port = int(os.environ.get("PORT", "5000"))
    print("DESACODE berjalan di http://%s:%d" % (host, port))
    app.run(host=host, port=port, debug=False)
