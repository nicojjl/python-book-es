#!/usr/bin/env python3
"""Resume un piloto anónimo. Los CSV admiten una fila por observación."""
import argparse
from collections import defaultdict
import csv
import json
import math
from pathlib import Path
from statistics import correlation, mean, median, StatisticsError

MIN_DISCRIMINATION_SAMPLE = 6


def rows(path, required):
    with path.open(encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        if set(reader.fieldnames or []) != set(required):
            raise ValueError(f"Columnas inválidas en {path.name}: se requiere {', '.join(required)}")
        for number, row in enumerate(reader, start=2):
            if None in row or any(value is None for value in row.values()):
                raise ValueError(f"Fila incompleta {path.name}:{number}")
            yield {key: value.strip() for key, value in row.items()}


def summarize_sessions(path):
    groups = defaultdict(list)
    expected = ["id_participante", "perfil", "semana", "actividad", "forma",
                "minutos", "ayudas", "explicacion", "incidencia"]
    for entry in rows(path, expected):
        minutes = float(entry["minutos"])
        aids = int(entry["ayudas"])
        score = int(entry["explicacion"])
        week = int(entry["semana"])
        if not math.isfinite(minutes) or minutes < 0 or aids < 0 or not 0 <= score <= 3 or not 1 <= week <= 17:
            raise ValueError("Revisa minutos, ayudas, explicación y semana de la sesión")
        group = (entry["perfil"], entry["actividad"], entry["forma"], week)
        groups[group].append((minutes, aids, score, entry["incidencia"]))
    return [
        {"perfil": group[0], "actividad": group[1], "forma": group[2], "semana": group[3],
         "n": len(values), "mediana_minutos": median(item[0] for item in values),
         "proporcion_sin_ayuda": mean(item[1] == 0 for item in values),
         "explicacion_media": mean(item[2] for item in values),
         "incidencias": [item[3] for item in values if item[3]]}
        for group, values in sorted(groups.items())
    ]


def coefficient(values, remaining):
    if len(values) < MIN_DISCRIMINATION_SAMPLE:
        return None
    try:
        return round(correlation(values, remaining), 4)
    except StatisticsError:
        return None


def summarize_items(path):
    forms = defaultdict(lambda: defaultdict(dict))
    maxima = {}
    for row in rows(path, ["id_participante", "forma", "item", "puntos", "maximo"]):
        person, form, item = (row[key] for key in ["id_participante", "forma", "item"])
        score, maximum = float(row["puntos"]), float(row["maximo"])
        if not all((person, form, item)) or not math.isfinite(maximum) or not 0 <= score <= maximum or maximum <= 0:
            raise ValueError(f"Puntuación o identificador inválido en {form} / {item}")
        if maxima.setdefault((form, item), maximum) != maximum or item in forms[form][person]:
            raise ValueError(f"Máximo inconsistente o respuesta duplicada en {form} / {item}")
        forms[form][person][item] = score / maximum

    result = []
    for form, participants in sorted(forms.items()):
        items = {item for answers in participants.values() for item in answers}
        complete = [answers for answers in participants.values() if answers.keys() == items]
        for item in sorted(items):
            observed = [answers[item] for answers in participants.values() if item in answers]
            item_scores = [answers[item] for answers in complete]
            other_scores = [mean(answer for key, answer in answers.items() if key != item)
                            for answers in complete] if len(items) > 1 else []
            result.append({
                "forma": form, "item": item, "n": len(observed),
                "dificultad": round(mean(observed), 4),
                "n_discriminacion": len(complete), "discriminacion": coefficient(item_scores, other_scores)
                if len(items) > 1 else None,
            })
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sesiones", type=Path)
    parser.add_argument("respuestas", type=Path)
    args = parser.parse_args()
    try:
        report = {"sesiones": summarize_sessions(args.sesiones), "items": summarize_items(args.respuestas)}
    except (OSError, ValueError) as error:
        parser.error(str(error))
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
