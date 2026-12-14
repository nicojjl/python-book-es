"""Generate small, deterministic variants of a Python exercise solution."""

def mutation_candidates(source):
    try:
        tree = ast.parse(source)
    except SyntaxError:
        return []

    candidates = []
    rules = (
        ("frontera", ast.Compare, lambda n: any(isinstance(op, (ast.Lt, ast.Gt, ast.LtE, ast.GtE)) for op in n.ops)),
        ("indice", ast.Subscript, lambda n: isinstance(n.ctx, ast.Load) and isinstance(n.slice, ast.Constant)
         and type(n.slice.value) is int),
        ("retorno", ast.Return, lambda n: n.value is not None and not isinstance(n.value, ast.Constant)),
        ("operacion", ast.BinOp, lambda n: isinstance(n.op, (ast.Add, ast.Sub, ast.Mult))),
    )
    for label, cls, predicate in rules:
        variant = ast.parse(source)
        node = next((n for n in ast.walk(variant) if isinstance(n, cls) and predicate(n)), None)
        if node is None:
            continue
        if label == "frontera":
            changes = {ast.Lt: ast.LtE, ast.Gt: ast.GtE, ast.LtE: ast.Lt, ast.GtE: ast.Gt}
            pos = next(i for i, op in enumerate(node.ops) if type(op) in changes)
            node.ops[pos] = changes[type(node.ops[pos])]()
        elif label == "indice":
            node.slice.value += 1
        elif label == "retorno":
            node.value = ast.Constant(None)
        else:
            node.op = {ast.Add: ast.Sub, ast.Sub: ast.Add, ast.Mult: ast.Add}[type(node.op)]()
        candidates.append({"label": label, "code": ast.unparse(variant)})
    return candidates
