#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Sinkronkan data/courses.json ke js/courses-data.js.

Halaman DESACODE memuat kurikulum lewat fetch("data/courses.json"). Saat situs
dibuka langsung dengan protokol file://, fetch diblokir peramban sehingga
JavaScript memakai salinan cadangan di js/courses-data.js (window.DESACODE_DATA).

Jalankan setiap kali data/courses.json berubah:

    python3 scripts/sync_data.py

Opsi:
    --check   hanya periksa apakah salinan sudah sama (exit 1 bila berbeda)
"""
import argparse
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(ROOT, "data", "courses.json")
TARGET = os.path.join(ROOT, "js", "courses-data.js")
HEADER = "/* File ini dihasilkan dari data/courses.json oleh scripts/sync_data.py. */\n"


def build_js(data):
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    # Cegah penutupan tag <script> bila suatu saat ada teks "</script>" di data.
    payload = payload.replace("</", "<\\/")
    return HEADER + "window.DESACODE_DATA = " + payload + ";\n"


def load_source():
    with open(SOURCE, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    if not isinstance(data, dict):
        raise ValueError("Struktur data/courses.json harus berupa objek JSON.")
    for key in ("courses", "categories", "paths"):
        if not isinstance(data.get(key), list):
            raise ValueError("Kunci '%s' wajib berupa array di data/courses.json." % key)
    return data


def main():
    parser = argparse.ArgumentParser(description="Sinkronkan data kurikulum DESACODE.")
    parser.add_argument("--check", action="store_true", help="Periksa kesamaan tanpa menulis berkas.")
    args = parser.parse_args()

    data = load_source()
    content = build_js(data)

    if args.check:
        try:
            with open(TARGET, "r", encoding="utf-8") as fh:
                current = fh.read()
        except OSError:
            current = None
        if current == content:
            print("OK: js/courses-data.js sudah sinkron dengan data/courses.json.")
            return 0
        print("BEDA: js/courses-data.js belum sinkron. Jalankan: python3 scripts/sync_data.py", file=sys.stderr)
        return 1

    tmp = TARGET + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(content)
    os.replace(tmp, TARGET)

    print(
        "Sinkron: %d modul, %d kategori, %d jalur -> %s"
        % (
            len(data["courses"]),
            len(data["categories"]),
            len(data["paths"]),
            os.path.relpath(TARGET, ROOT),
        )
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
