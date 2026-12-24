# -*- coding: utf-8 -*-
"""Registrasi blueprints API dan utilitas koneksi database per request."""
from flask import current_app, g

import database


def get_db():
    """Kembalikan koneksi SQLite untuk request aktif (dibuat sekali per request)."""
    if "db" not in g:
        g.db = database.get_connection(current_app.config["DB_PATH"])
    return g.db


def close_db(exc=None):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def register_routes(app):
    from . import community, courses, progress

    app.register_blueprint(courses.bp)
    app.register_blueprint(progress.bp)
    app.register_blueprint(community.bp)
