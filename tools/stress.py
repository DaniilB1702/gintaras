#!/usr/bin/env python3
"""Ударения и таблицы форм литовских слов из Викисловаря. Нужен только Python 3.

  python3 tools/stress.py kelias virusas       ударение (может быть несколько вариантов)
  python3 tools/stress.py --forms kelias eiti  готовые строки для forms.js
  python3 tools/stress.py < words.txt          список слов, по одному в строке

Слова писать без ударений. Если вариантов несколько, выбирать по смыслу; если слова нет,
смотреть в словаре DLKŽ: https://ekalba.lt/dabartines-lietuviu-kalbos-zodynas/
"""
import json, re, sys, time, unicodedata, urllib.parse, urllib.request

API = 'https://en.wiktionary.org/w/api.php'
CASES = ['nominative', 'genitive', 'dative', 'accusative', 'instrumental', 'locative']


def clean(s, strip=False):
    """NFC; лишняя точка над i убирается; strip=True снимает ударения (точка над ė остаётся)."""
    out = []
    for c in unicodedata.normalize('NFD', s.replace('‧', '')):
        if strip and c in '\u0300\u0301\u0303':
            continue
        if c == '\u0307':
            j = len(out) - 1
            while j >= 0 and unicodedata.combining(out[j]):
                j -= 1
            if j >= 0 and out[j] in 'iI':
                continue
        out.append(c)
    return unicodedata.normalize('NFC', ''.join(out)).strip()


def call(params, post=False):
    enc = urllib.parse.urlencode(dict(params, format='json', formatversion='2'))
    for attempt in range(6):
        try:
            req = urllib.request.Request(API if post else API + '?' + enc, data=enc.encode() if post else None,
                                         headers={'User-Agent': 'lt-stress-check/1.0'})
            return json.loads(urllib.request.urlopen(req, timeout=60).read())
        except Exception as e:  # 429 — слишком часто, ждём
            print('жду:', e, file=sys.stderr)
            time.sleep(10 * (attempt + 1))
    raise SystemExit('Викисловарь не отвечает')


def sections(words):
    pages = sorted({w for w in words} | {w.lower() for w in words})
    res = {}
    for i in range(0, len(pages), 50):  # до 50 страниц за запрос
        d = call({'action': 'query', 'prop': 'revisions', 'rvprop': 'content', 'rvslots': 'main', 'titles': '|'.join(pages[i:i + 50])})
        for p in d['query']['pages']:
            if 'revisions' not in p:
                continue
            t = p['revisions'][0]['slots']['main']['content']
            a = t.find('==Lithuanian==')
            if a >= 0:
                m = re.search(r'\n==[^=]', t[a + 15:])
                res[p['title']] = t[a:a + 15 + m.start()] if m else t[a:]
        time.sleep(1.5)
    return res


def heads(sec, page):
    """Только заголовочное слово из шаблонов: другие формы на странице могут иметь иное ударение."""
    out = []
    for name, args in re.findall(r'\{\{([^{}|]+)\|([^{}]*)\}\}', sec):
        cand = re.split(r'[|<]', args)[:1] if name.startswith('lt-') else []
        for x in cand + re.findall(r'head\d*=([^|<]+)', args):
            x = clean(x)
            if clean(x, True).lower() == page.lower() and x != clean(x, True) and x not in out:
                out.append(x)
    return out


def cell(html):
    x = clean(' '.join(re.sub(r'<[^>]+>', ' ', re.sub(r'<sup.*?</sup>', '', html, flags=re.S)).replace('&nbsp;', ' ').replace('&#160;', ' ').split()))
    x = re.split(r'\s*,\s*', x)[0].replace(' ', '')
    return '-' if x in ('', '—', '-') else x


def form_line(tpl, html):
    rows = [[(k, cell(v) if k == 'd' else ' '.join(re.sub(r'<[^>]+>', ' ', v).split())) for k, v in re.findall(r'<t([hd])[^>]*>(.*?)</t[hd]>', tr, re.S)]
            for tr in re.findall(r'<tr[^>]*>(.*?)</tr>', html, re.S)]
    H = lambda r: [v for k, v in r if k == 'h']
    D = lambda r: [v for k, v in r if k == 'd']
    J = ' '.join
    if tpl.startswith('{{lt-ndecl'):
        head = next(H(r) for r in rows if 'singular' in H(r) or 'plural' in H(r))
        c = {H(r)[0]: D(r) for r in rows if H(r) and H(r)[0] in CASES}
        sg = [c[x][0] for x in CASES] if 'singular' in head else []
        pl = [c[x][-1] for x in CASES] if 'plural' in head else []
        return f"{(sg or pl)[0]}|n|m_или_f|{J(sg)}|{J(pl)}"
    if tpl.startswith('{{lt-adecl'):
        deg, P, neu = 'p', {}, ''
        for r in rows:
            h = H(r)
            if h and 'comparative' in h[0]: deg = 'c'
            elif h and 'superlative' in h[0]: deg = 's'
            elif h and h[0] == 'neuter' and deg == 'p': neu = D(r)[0]
            elif h and h[0] in CASES: P[deg, h[0]] = D(r)
        col = lambda i: J(P['p', x][i] for x in CASES)
        deg2 = lambda g: J([P[g, 'nominative'][0], P[g, 'nominative'][2]]) if (g, 'nominative') in P else ''
        return f"{P['p', 'nominative'][0]}|a|{col(0)}|{col(1)}|{col(2)}|{col(3)}|{deg2('c')}|{deg2('s')}|{neu}"
    if tpl.startswith('{{lt-conj'):
        a1, a2, a3, b1, b2, b3 = [D(r) for r in rows if H(r) and re.match(r'^[123]\s*(st|nd|rd)?\s*person', H(r)[0])][:6]
        k = next(i for i, r in enumerate(rows) if r and r[0][1] == 'adjectival')
        pt = next(D(r) for r in rows[k:] if H(r) and H(r)[0] == 'past')
        P5 = lambda x, y, z, i, j, t: J([x[i], y[i], z[t], x[j], y[j]])
        return '|'.join([D(rows[0])[0], 'v', P5(a1, a2, a3, 0, 1, 0), P5(b1, b2, b3, 0, 1, 0), P5(b1, b2, b3, 2, 3, 1), P5(a1, a2, a3, 2, 3, 1), P5(a1, a2, a3, 4, 5, 2), J([b2[4], b2[5], b1[5]]), J((pt + ['-'])[:2])])
    return ''


def main():
    args = [a for a in sys.argv[1:] if a != '--forms']
    if '-h' in args or '--help' in args or (not args and sys.stdin.isatty()):
        return print(__doc__)
    words = [clean(w, True) for w in (args or sys.stdin.read().split('\n')) if w.strip()]
    sec = sections(words)
    get = lambda w: sec.get(w) or sec.get(w.lower()) or ''
    if '--forms' not in sys.argv:
        for w in words:
            print(f"{w}: {' / '.join(heads(get(w), w)) or 'нет в Викисловаре'}")
        return
    tpl = [(w, t) for w in words for t in re.findall(r'\{\{lt-(?:ndecl|adecl|conj)\|[^{}]*\}\}', get(w))]
    for w in words:
        if w not in [x for x, _ in tpl]:
            print(f'{w}: таблицы нет', file=sys.stderr)
    for i in range(0, len(tpl), 10):
        ch = tpl[i:i + 10]
        d = call({'action': 'parse', 'text': '\n\nSPLITMARK\n\n'.join(t for _, t in ch), 'prop': 'text', 'contentmodel': 'wikitext', 'disablelimitreport': '1'}, True)
        for (w, t), html in zip(ch, d['parse']['text'].split('SPLITMARK')):
            print(form_line(t, html))
        time.sleep(2)


if __name__ == '__main__':
    main()
