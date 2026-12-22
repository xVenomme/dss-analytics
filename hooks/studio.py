"""Hook MkDocs del sito:
- compone la pagina "Riassunto" con tutti i riquadri "In breve";
- aggiunge a ogni pagina di teoria il tempo di lettura e il blocco finale di autoverifica;
- raccoglie tutte le domande aperte in assets/domande.json (le usa la simulazione d'esame)."""
import json, os, posixpath, re

QUESTIONS = []
NUM = re.compile(r"teoria/[^/]+/(\d+)-")
SECT = {"decisioni": "Decisioni e DSS", "modelli": "Modelli", "complessita": "Complessità e TSP",
        "euristiche": "Euristiche e metaeuristiche", "analytics": "Casi reali, incertezza e analytics"}


def on_pre_build(config):
    QUESTIONS.clear()


def _abstract(md):
    m = re.search(r'^!!! abstract "[^"]*"\n((?:    .*\n|\s*\n)+)', md, re.M)
    return re.sub(r"^    ", "", m.group(1), flags=re.M).strip() if m else ""


def _fix_links(md, src_dir):
    def f(m):
        url = m.group(2)
        if re.match(r"[a-z]+:|#", url):
            return m.group(0)
        path = posixpath.normpath(posixpath.join(src_dir, url))
        return f"{m.group(1)}({posixpath.relpath(path, 'esame')})"
    return re.sub(r"(\[[^\]]*\])\(([^)\s]+)\)", f, md)


def on_page_markdown(markdown, page, config, files):
    src = page.file.src_uri
    if src == "esame/riassunto.md":
        out, last = [], None
        for f in sorted((f for f in files if NUM.search(f.src_uri)), key=lambda f: int(NUM.search(f.src_uri).group(1))):
            with open(f.abs_src_path, encoding="utf-8") as fh:
                md = fh.read()
            sec = f.src_uri.split("/")[1]
            if sec != last:
                out.append(f"## {SECT[sec]}\n")
                last = sec
            title = re.search(r"^# (.+)$", md, re.M).group(1)
            rel = posixpath.relpath(f.src_uri, "esame")
            out.append(f"### {title}\n\n{_fix_links(_abstract(md), posixpath.dirname(f.src_uri))}\n\n[Apri la pagina completa]({rel})\n")
        return markdown.replace("<!-- RIASSUNTO -->", "\n".join(out))
    m = NUM.search(src)
    if m:
        body, sep, verifica = markdown.partition("\n## Verifica")
        minutes = max(5, round(len(re.findall(r"\w+", markdown)) / 130))
        tag = f'<div class="page-meta" data-page="{m.group(1).lstrip("0")}" data-min="{minutes}"></div>'
        markdown = re.sub(r"^(# .+)$", lambda k: k.group(1) + "\n\n" + tag, body, count=1, flags=re.M) + sep + verifica
        markdown += f'\n\n## Mettiti alla prova\n\n<div class="page-tools" data-page="{m.group(1).lstrip("0")}"></div>\n'
    return markdown


def on_page_content(html, page, config, files):
    # le sigle spiegate (<abbr>) non sono valide dentro le figure SVG
    html = re.sub(r"<svg.*?</svg>", lambda k: re.sub(r"</?abbr[^>]*>", "", k.group(0)), html, flags=re.S)
    src = page.file.src_uri
    m = NUM.search(src)
    if not m and src != "esame/domande.md":
        return html
    here = page.url
    n = int(m.group(1)) if m else 0
    sect = (("Casi reali" if n in (20, 21, 27) else "Incertezza e rischio" if n in (22, 23) else "Analytics" if n >= 24
             else "Metaeuristiche" if n >= 14 else "Euristiche" if n >= 11 else SECT.get(src.split("/")[1])) if m else None)

    def fix(mm):
        u = mm.group(2)
        if re.match(r"[a-z]+:|#|/", u):
            return mm.group(0) if not u.startswith("#") else f'{mm.group(1)}="{here}{u}"'
        return f'{mm.group(1)}="{posixpath.normpath(posixpath.join(here, u))}/"' if "#" not in u else \
            f'{mm.group(1)}="{posixpath.normpath(posixpath.join(here, u.split("#")[0]))}/#{u.split("#")[1]}"'

    pos, cur = 0, sect
    for mm in re.finditer(r'<h2[^>]*>(.*?)<a class="headerlink"|<details class="exam">\s*<summary>(.*?)</summary>(.*?)</details>', html, re.S):
        if mm.group(1) is not None:
            if not m:
                cur = re.sub(r"<[^>]+>", "", mm.group(1)).strip()
            continue
        if cur.startswith("Laboratorio"):
            continue
        QUESTIONS.append({"p": int(m.group(1)) if m else 0, "s": cur, "q": re.sub(r"^\d+[a-z]?\.\s*", "", mm.group(2).strip()),
                          "a": re.sub(r'(href|src)="([^"]*)"', fix, mm.group(3).strip()), "u": here})
    return html


def on_post_build(config):
    d = os.path.join(config["site_dir"], "assets")
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "domande.json"), "w", encoding="utf-8") as fh:
        json.dump(QUESTIONS, fh, ensure_ascii=False)
