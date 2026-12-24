# -*- coding: utf-8 -*-
"""Rute API kurikulum: /api/courses dan /api/paths."""
import json
import os

from flask import Blueprint, jsonify, request

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA_FILE = os.path.join(ROOT_DIR, "data", "courses.json")

bp = Blueprint("courses_api", __name__, url_prefix="/api")

_cache = {"mtime": None, "data": None, "path": None}


def load_courses():
    """Muat data/courses.json dengan cache sederhana berbasis waktu modifikasi."""
    global _cache
    try:
        mtime = os.path.getmtime(DATA_FILE)
    except OSError:
        return None
    if _cache["data"] is None or _cache["mtime"] != mtime or _cache["path"] != DATA_FILE:
        with open(DATA_FILE, "r", encoding="utf-8") as fh:
            _cache = {"mtime": mtime, "data": json.load(fh), "path": DATA_FILE}
    return _cache["data"]


def data_error():
    return jsonify({"error": "Data kurikulum tidak ditemukan atau tidak dapat dibaca."}), 500


@bp.get("/courses")
def list_courses():
    data = load_courses()
    if data is None:
        return data_error()

    courses = list(data.get("courses", []))
    category = (request.args.get("category") or "").strip().lower()
    level = (request.args.get("level") or "").strip().lower()
    q = (request.args.get("q") or "").strip().lower()

    if category and category != "all":
        courses = [c for c in courses if str(c.get("category", "")).lower() == category]
    if level and level != "all":
        courses = [c for c in courses if str(c.get("level", "")).lower() == level]
    if q:
        def matches(course):
            haystack = " ".join([
                str(course.get("title", "")),
                str(course.get("description", "")),
                " ".join(str(t) for t in (course.get("tags") or [])),
            ]).lower()
            return q in haystack
        courses = [c for c in courses if matches(c)]

    return jsonify({"total": len(courses), "courses": courses})


@bp.get("/paths")
def list_paths():
    data = load_courses()
    if data is None:
        return data_error()
    paths = list(data.get("paths", []))
    return jsonify({"total": len(paths), "paths": paths})
