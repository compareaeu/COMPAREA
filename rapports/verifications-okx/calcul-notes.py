# Calcul exact (décimal) des scores du tableau de la méthodologie avec les poids du site, et calcul demandé pour OKX.
import re, html, sys
from decimal import Decimal as D
POIDS = [D('0.20'), D('0.18'), D('0.18'), D('0.15'), D('0.10'), D('0.10'), D('0.09')]
CRIT = ['Régulation', 'Sécurité', 'Frais', 'Expérience utilisateur', 'Support FR', 'Offre', 'Dépôt et retrait']
s = open(sys.argv[1], encoding='utf-8').read()
i = s.index('<table class="notes-table">'); t = s[i:s.index('</table>', i)]
# poids lus dans l'en-tête du tableau
lus = [D(x) / 100 for x in re.findall(r'<th title="[^"]*\((\d+)%\)"', t)]
print('Poids lus dans l\'en-tête du tableau :', ', '.join(f'{int(p*100)} %' for p in lus), '| somme', sum(lus) * 100, '%')
assert lus == POIDS, lus
print('Score recalculé pour chaque ligne du tableau (notes lues dans les cellules) :')
for m in re.finditer(r'<tr[^>]*>\s*<td[^>]*>(.*?)</td>(.*?)<td class="score-final"[^>]*>([^<]*)</td>', t, re.S):
    nom = re.sub(r'<[^>]+>', '', m[1]).strip(); notes = [int(x) for x in re.findall(r'note-cell[^>]*>(\d+)</td>', m[2])]
    calc = sum(D(n) * p for n, p in zip(notes, POIDS))
    print(f'  {nom:<15} notes {notes} -> {calc} | écrit {m[3]} | {"identique" if D(m[3]) == calc else "ÉCART"}')
def detail(notes):
    termes = [f'{n}×{str(p).replace(".", ",")}' for n, p in zip(notes, POIDS)]
    valeurs = [D(n) * p for n, p in zip(notes, POIDS)]
    return ' + '.join(termes) + ' = ' + ' + '.join(str(v).replace('.', ',') for v in valeurs) + ' = ' + str(sum(valeurs)).replace('.', ',')
print('\nOKX avant (Support FR 2) :', detail([8, 7, 6, 5, 2, 9, 5]))
print('OKX après (Support FR 4) :', detail([8, 7, 6, 5, 4, 9, 5]))
