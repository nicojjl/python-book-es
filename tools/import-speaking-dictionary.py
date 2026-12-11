"""Importa una selección local de FreeDict eng-spa desde el TEI original."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
NS = {"tei": "http://www.tei-c.org/ns/1.0"}
VERSION = "2026.12.07"
SOURCE = f"https://download.freedict.org/dictionaries/eng-spa/{VERSION}/freedict-eng-spa-{VERSION}.src.tar.xz"


def inflection_candidates(word):
    if word.endswith("ies"):
        yield word[:-3] + "y", {"n", "v"}
    if word.endswith("s"):
        yield word[:-1], {"n", "v"}
    if word.endswith(("ses", "xes", "zes", "ches", "shes", "oes")):
        yield word[:-2], {"n", "v"}
    if word.endswith(("ed", "ing")):
        stem = word[:-2] if word.endswith("ed") else word[:-3]
        yield stem, {"v"}
        yield stem + "e", {"v"}
        if stem.endswith("i"):
            yield stem[:-1] + "y", {"v"}
        if re.search(r"([bdfgmnprt])\1$", stem):
            yield stem[:-1], {"v"}


def import_translations(tei_path, wanted):
    entries = {}
    candidates = {word: list(inflection_candidates(word)) for word in wanted}
    relevant = wanted | {base for options in candidates.values() for base, _ in options}
    for _, entry in ET.iterparse(tei_path, events=("end",)):
        if entry.tag != f"{{{NS['tei']}}}entry":
            continue
        word = entry.findtext("tei:form/tei:orth", namespaces=NS)
        pos = entry.findtext("tei:gramGrp/tei:pos", namespaces=NS)
        if word and word.isascii() and word.lower() in relevant:
            equivalents = entries.setdefault(word.lower(), {}).setdefault(pos, [])
            for quote in entry.findall("tei:sense/tei:cit[@type='trans'][@xml:lang='es']/tei:quote",
                                       {**NS, "xml": "http://www.w3.org/XML/1998/namespace"}):
                text = " ".join("".join(quote.itertext()).split())
                if 0 < len(text) <= 55 and text.casefold() not in {item.casefold() for item in equivalents}:
                    equivalents.append(text)
        entry.clear()
    translations = {}
    for word in sorted(wanted):
        by_pos = entries.get(word, {})
        exact = list(dict.fromkeys(item for pos, items in by_pos.items() if pos != "pn" for item in items))
        exact = exact or by_pos.get("pn", [])
        if exact:
            translations[word] = "; ".join(exact[:3])
            continue
        bases = {}
        for base, allowed in candidates[word]:
            items = [item for pos, items in entries.get(base, {}).items() if pos in allowed for item in items]
            if items and len(base) >= 3:
                bases[base] = list(dict.fromkeys(items))
        if len(bases) == 1:
            base, items = next(iter(bases.items()))
            translations[word] = f"Forma de «{base}»: " + "; ".join(items[:2])
    return translations


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tei", type=Path)
    args = parser.parse_args()
    by_level = json.loads(subprocess.check_output(
        ["node", "tools/speaking-dictionary-words.mjs", "--json"], cwd=ROOT, encoding="utf-8",
    ))
    wanted = set().union(*by_level.values())
    words = import_translations(args.tei, wanted)
    payload = {"source": SOURCE, "license": "CC BY-SA 4.0", "words": words}
    output = ROOT / "ingles/data/speaking-dictionary.json"
    with output.open("w", encoding="utf-8", newline="\n") as stream:
        json.dump(payload, stream, ensure_ascii=False, indent=2)
        stream.write("\n")
    for level, candidates in by_level.items():
        print(f"{level}: {len(words.keys() & set(candidates))}/{len(candidates)}")
    print(f"Total: {len(words)}/{len(wanted)} ({output.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
