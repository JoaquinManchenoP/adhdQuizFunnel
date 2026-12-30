"""Ratings for the Career Check's jobs (js/subquiz/data-career-jobs.js).

Reads the O*NET Work Context file (CSV, or the older tab-separated text) and
prints each occupation's five ratings from 0 to 100. A rating is a percentile
among all rated occupations, so 50 is a typical job. Ties count half.
The data isn't kept in this repo. Get it from onetcenter.org/database.html.

Run: python3 scripts/build-career-ratings.py work_context.csv 49-9094.00 ...
     (no codes = every rated occupation)
"""
import bisect, collections, csv, json, sys

HANDS = 'Spend Time Using Your Hands to Handle, Control, or Feel Objects, Tools, or Controls'
# need: [(question, True if a high answer means less of the need)]
NEEDS = {
    'new': [('Importance of Repeating Same Tasks', True)],
    'hands': [(HANDS, False), ('Spend Time Sitting', True)],
    'pace': [('Time Pressure', False)],
    'quiet': [('Contact With Others', True)],
    'own': [('Freedom to Make Decisions', False), ('Determine Tasks, Priorities and Goals', False)],
}


def ratings(path):
    wanted = {q for parts in NEEDS.values() for q, _ in parts}
    scores = collections.defaultdict(dict)
    with open(path, encoding='utf8', newline='') as f:
        rows = csv.DictReader(f, delimiter=',' if path.endswith('.csv') else '\t')
        for r in rows:
            if r['Scale ID'] == 'CX' and r['Element Name'] in wanted:
                scores[r['Element Name']][r['O*NET-SOC Code']] = float(r['Data Value'])
    if set(scores) != wanted:
        sys.exit(f'Questions missing from the file: {sorted(wanted - set(scores))}')
    ranked = {q: sorted(v.values()) for q, v in scores.items()}

    def percentile(q, code):
        s, v = ranked[q], scores[q][code]
        return 100 * (bisect.bisect_left(s, v) + bisect.bisect_right(s, v)) / 2 / len(s)

    complete = set.intersection(*(set(v) for v in scores.values()))
    return {code: {need: round(sum(100 - percentile(q, code) if low else percentile(q, code) for q, low in parts) / len(parts))
                   for need, parts in NEEDS.items()} for code in sorted(complete)}


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    result = ratings(sys.argv[1])
    for code in sys.argv[2:] or result:
        print(json.dumps({'onet': code, 'rate': result.get(code)}))
