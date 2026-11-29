#!/usr/bin/env python3
"""Validate public planning data and local references; no network or simulation."""
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
errors = []


def require(condition, message):
    if not condition:
        errors.append(message)


def read_json(relative):
    try:
        return json.loads((ROOT / relative).read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as exc:
        errors.append(f"{relative}: {exc}")
        return {}


def entries(document, key):
    result = document.get(key, [])
    require(isinstance(result, list), f"{key}: expected array")
    if not isinstance(result, list):
        return []
    require(all(isinstance(item, dict) for item in result), f"{key}: expected object entries")
    result = [item for item in result if isinstance(item, dict)]
    ids = [item.get("id") for item in result]
    require(all(isinstance(i, str) and i for i in ids), f"{key}: invalid id")
    require(len(ids) == len(set(ids)), f"{key}: duplicate ids")
    return result


def local_target(relative, label):
    require(isinstance(relative, str) and bool(relative), f"{label}: missing path")
    if not isinstance(relative, str) or not relative:
        return
    target = (ROOT / relative).resolve()
    require(target.is_relative_to(ROOT), f"{label}: path escapes repository")
    require(target.is_file(), f"{label}: missing file {relative}")


scenario_doc = read_json("data/scenarios.json")
asset_doc = read_json("data/assets.json")
event_doc = read_json("data/events.json")
assumption_doc = read_json("data/assumptions.json")
for label, document in [("scenarios", scenario_doc), ("assets", asset_doc),
                        ("events", event_doc), ("assumptions", assumption_doc)]:
    require(document.get("world_year") == 2040, f"{label}: world_year must be 2040")
    require(document.get("schema_version") == "1.0", f"{label}: schema_version must be 1.0")

scenarios = entries(scenario_doc, "scenarios")
assets = entries(asset_doc, "assets")
events = entries(event_doc, "events")
assumptions = entries(assumption_doc, "assumptions")
scenario_ids = {item.get("id") for item in scenarios}
assumption_ids = {item.get("id") for item in assumptions}
require(scenario_ids == {f"S{i:02d}" for i in range(1, 13)}, "S01–S12 must be present")
require(event_doc.get("status") == "illustrative_public_examples", "Events must be labelled public examples")
require(event_doc.get("timezone") == "Asia/Shanghai", "Events must use Asia/Shanghai")

for item in scenarios:
    label = item.get("id")
    for key in ("title", "slug", "priority", "domains", "prior_themes", "decision_question",
                "mvp", "metrics", "partner_categories", "document", "assumption_ids", "status"):
        require(key in item, f"{label}: missing {key}")
    local_target(item.get("document"), label)
    require(item.get("status") == "design", f"{label}: change design status only with recorded validation")
    require(item.get("priority") in {"flagship", "supporting", "exploratory"}, f"{label}: invalid priority")
    for key in ("domains", "prior_themes", "metrics", "partner_categories", "assumption_ids"):
        value = item.get(key)
        require(isinstance(value, list) and len(value) > 0, f"{label}: {key} must be a nonempty array")
        if isinstance(value, list):
            require(all(isinstance(v, str) for v in value), f"{label}: {key} must contain strings")
    refs = item.get("assumption_ids", [])
    if isinstance(refs, list):
        require(set(refs) <= assumption_ids, f"{label}: unknown assumptions")

for category, items in [("asset", assets), ("event", events), ("assumption", assumptions)]:
    for item in items:
        refs = item.get("scenario_ids", [])
        require(isinstance(refs, list) and bool(refs), f"{category} {item.get('id')}: missing scenario references")
        if isinstance(refs, list):
            require(set(refs) <= scenario_ids, f"{category} {item.get('id')}: unknown scenario")

for item in events:
    for key in ("time_window", "title", "public_brief", "decision", "observables", "branches", "assumption_note"):
        require(key in item, f"{item.get('id')}: missing {key}")
    require(isinstance(item.get("decision"), str), f"{item.get('id')}: decision must be text")
    branches = item.get("branches", [])
    require(isinstance(branches, list) and len(branches) >= 2, f"{item.get('id')}: at least two branches required")
    if isinstance(branches, list):
        require(all(isinstance(b, dict) and {"label", "consequence"} <= b.keys() for b in branches),
                f"{item.get('id')}: incomplete branch")

for item in assets:
    require(item.get("status") in {"verified_catalogue", "historical_lead", "new_for_2040"},
            f"{item.get('id')}: invalid asset status")
    require(isinstance(item.get("verification"), dict), f"{item.get('id')}: missing verification limits")
    if item.get("status") == "verified_catalogue":
        require(str(item.get("public_url", "")).startswith("https://"), f"{item.get('id')}: missing public URL")

for item in assumptions:
    local_target(item.get("source_register"), item.get("id"))
    expected = {s["id"] for s in scenarios if item.get("id") in s.get("assumption_ids", [])}
    require(expected == set(item.get("scenario_ids", [])), f"{item.get('id')}: bidirectional scenario mapping differs")

manifest = read_json("templates/run-manifest.json")
require(manifest.get("status") == "template_not_executed", "Run manifest must not claim execution")
require(manifest.get("scenario_id") in scenario_ids, "Manifest references unknown scenario")
try:
    for number, line in enumerate((ROOT / "templates/decision-log.jsonl").read_text(encoding="utf-8").splitlines(), 1):
        if line.strip():
            record = json.loads(line)
            require(record.get("status") == "illustrative_not_executed", f"Decision log {number}: missing example label")
            require(record.get("scenario_id") in scenario_ids, f"Decision log {number}: unknown scenario")
except (OSError, UnicodeError, json.JSONDecodeError) as exc:
    errors.append(f"Decision log: {exc}")

link_pattern = re.compile(r"\[[^\]]*\]\(([^\s)]+)(?:\s+\"[^\"]*\")?\)")
link_count = 0
for path in sorted(ROOT.rglob("*.md")):
    if ".git" in path.parts:
        continue
    content = path.read_text(encoding="utf-8")
    for match in link_pattern.finditer(content):
        url = match.group(1).strip("<>")
        parts = urlsplit(url)
        if parts.scheme or parts.netloc or not parts.path:
            continue
        link_count += 1
        target = (path.parent / unquote(parts.path)).resolve()
        require(target.is_relative_to(ROOT), f"{path.relative_to(ROOT)}: link escapes repository {url}")
        require(target.exists(), f"{path.relative_to(ROOT)}: broken relative link {url}")

if errors:
    print("Validation failed:")
    for message in errors:
        print(f"- {message}")
    sys.exit(1)

print(f"PASS: {len(scenarios)} scenarios, {len(assets)} assets, {len(events)} public events, {len(assumptions)} assumptions")
print(f"PASS: {link_count} relative Markdown links; example manifest/log; bidirectional references")
print("Asset statuses: " + json.dumps(dict(Counter(a["status"] for a in assets)), ensure_ascii=False))
print("Scope: structure and local references only; no external URL, runtime or domain validation.")
