#!/usr/bin/env python3
# Maakt het gratis Excel-sjabloon bij het blog "Recepten in Excel" (tools/site-blog-excel.mjs): per taal een bestand met een
# ingevuld voorbeeld en een leeg blad, assets/blog/recept-sjabloon-<taal>.xlsx. De cellen horen bij de uitleg in het blog:
# B2 opbrengst, B3 gewenst, B4 factor, ingrediënten vanaf rij 7 (B hoeveelheid, D prijs, E kosten, F nodig).
# Draaien: python3 tools/blog-excel-sjabloon.py   (nodig: openpyxl en LibreOffice)
import os
import shutil
import subprocess
import tempfile
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'blog')
T = {
    'nl': ('Voorbeeld', 'Leeg recept', 'Tomatensoep', 'Naam van het recept', 'Opbrengst (porties)', 'Gewenst (porties)', 'Factor',
           ['Ingrediënt', 'Hoeveelheid', 'Eenheid', 'Prijs per eenheid', 'Kosten', 'Nodig'], 'Totaal', 'Per portie', 'Bereiding', 'Allergenen',
           ['Tomaten', 'Uien', 'Room', 'Boter'], ['Fruit de uien glazig in de boter.', 'Voeg de tomaten toe en laat 30 minuten zacht koken.', 'Pureer, zeef en maak af met de room.'], 'Melk',
           'Vul de witte vakken in. De gele vakken rekenen zelf. Prijzen zonder btw.'),
    'en': ('Example', 'Blank recipe', 'Tomato soup', 'Recipe name', 'Yield (portions)', 'Wanted (portions)', 'Factor',
           ['Ingredient', 'Quantity', 'Unit', 'Price per unit', 'Cost', 'Needed'], 'Total', 'Per portion', 'Method', 'Allergens',
           ['Tomatoes', 'Onions', 'Cream', 'Butter'], ['Soften the onions in the butter.', 'Add the tomatoes and simmer for 30 minutes.', 'Blend, sieve and finish with the cream.'], 'Milk',
           'Fill in the white cells. The yellow cells calculate themselves. Prices excluding VAT.'),
    'de': ('Beispiel', 'Leere Rezeptur', 'Tomatensuppe', 'Name der Rezeptur', 'Ausbeute (Portionen)', 'Gewünscht (Portionen)', 'Faktor',
           ['Zutat', 'Menge', 'Einheit', 'Preis pro Einheit', 'Kosten', 'Benötigt'], 'Summe', 'Pro Portion', 'Zubereitung', 'Allergene',
           ['Tomaten', 'Zwiebeln', 'Sahne', 'Butter'], ['Zwiebeln in der Butter glasig dünsten.', 'Tomaten zugeben und 30 Minuten sanft köcheln.', 'Pürieren, passieren und mit der Sahne abrunden.'], 'Milch',
           'Weiße Felder ausfüllen. Gelbe Felder rechnen selbst. Preise ohne MwSt.'),
    'es': ('Ejemplo', 'Receta en blanco', 'Sopa de tomate', 'Nombre de la receta', 'Rendimiento (raciones)', 'Deseado (raciones)', 'Factor',
           ['Ingrediente', 'Cantidad', 'Unidad', 'Precio por unidad', 'Coste', 'Necesario'], 'Total', 'Por ración', 'Elaboración', 'Alérgenos',
           ['Tomate', 'Cebolla', 'Nata', 'Mantequilla'], ['Pocha la cebolla en la mantequilla.', 'Añade el tomate y cuece 30 minutos a fuego suave.', 'Tritura, cuela y termina con la nata.'], 'Leche',
           'Rellena las casillas blancas. Las amarillas se calculan solas. Precios sin IVA.'),
    'fr': ('Exemple', 'Fiche vierge', 'Soupe de tomates', 'Nom de la recette', 'Rendement (portions)', 'Voulu (portions)', 'Facteur',
           ['Ingrédient', 'Quantité', 'Unité', 'Prix par unité', 'Coût', 'Nécessaire'], 'Total', 'Par portion', 'Préparation', 'Allergènes',
           ['Tomates', 'Oignons', 'Crème', 'Beurre'], ['Fais suer les oignons dans le beurre.', 'Ajoute les tomates et laisse mijoter 30 minutes.', 'Mixe, passe et termine avec la crème.'], 'Lait',
           'Remplis les cases blanches. Les cases jaunes se calculent seules. Prix hors TVA.'),
}
KEYS = ['example', 'blank', 'dish', 'name', 'yield', 'wanted', 'factor', 'cols', 'total', 'portion', 'method', 'allergens', 'items', 'steps', 'milk', 'note']
T = {lang: dict(zip(KEYS, t)) for lang, t in T.items()}
QTY = [(1.5, 'kg', 2.10), (0.2, 'kg', 1.10), (0.25, 'l', 4.30), (0.05, 'kg', 6.40)]
GOLD = PatternFill('solid', fgColor='F3ECDD')
CALC = PatternFill('solid', fgColor='FFF7DC')
line = Side(style='thin', color='CCCCCC')
BOX = Border(left=line, right=line, top=line, bottom=line)
EURO = '€ #,##0.00'


def sheet(ws, t, filled):
    ws.sheet_view.showGridLines = False
    for col, w in zip('ABCDEF', (30, 14, 11, 18, 13, 13)):
        ws.column_dimensions[col].width = w
    ws['A1'] = t['dish'] if filled else t['name']
    ws['A1'].font = Font(name='Calibri', size=18, bold=True)
    for r, (label, val) in enumerate(((t['yield'], 10), (t['wanted'], 25 if filled else 10), (t['factor'], '=IF(B2>0,B3/B2,0)')), 2):
        ws.cell(r, 1, label).font = Font(name='Calibri', bold=True)
        c = ws.cell(r, 2, val)
        c.border = BOX
        c.number_format = '0.00' if r == 4 else '0'
        if r == 4:
            c.fill = CALC
    ws['C2'] = t['note']
    ws['C2'].font = Font(name='Calibri', italic=True, color='777777', size=9)
    ws.merge_cells('C2:F4')
    ws['C2'].alignment = Alignment(wrap_text=True, vertical='top', indent=1)
    for c, h in enumerate(t['cols'], 1):
        x = ws.cell(6, c, h)
        x.font = Font(name='Calibri', bold=True)
        x.fill = GOLD
        x.border = BOX
    for i in range(20):
        r = 7 + i
        if filled and i < len(QTY):
            q, u, p = QTY[i]
            ws.cell(r, 1, t['items'][i])
            ws.cell(r, 2, q)
            ws.cell(r, 3, u)
            ws.cell(r, 4, p)
        ws.cell(r, 5, f'=IF(B{r}="","",B{r}*D{r})')
        ws.cell(r, 6, f'=IF(B{r}="","",B{r}*$B$4)')
        for c in range(1, 7):
            x = ws.cell(r, c)
            x.border = BOX
            if c in (4, 5):
                x.number_format = EURO
            if c == 6:
                x.number_format = 'General'
            if c in (5, 6):
                x.fill = CALC
    for r, label, f in ((27, t['total'], '=SUM(E7:E26)'), (28, t['portion'], '=IF(B2>0,E27/B2,0)')):
        ws.cell(r, 1, label).font = Font(name='Calibri', bold=True)
        c = ws.cell(r, 5, f)
        c.font = Font(name='Calibri', bold=True)
        c.number_format = EURO
        c.fill = CALC
        c.border = BOX
    ws.cell(30, 1, t['allergens']).font = Font(name='Calibri', bold=True)
    if filled:
        ws.cell(30, 2, t['milk'])
    ws.cell(32, 1, t['method']).font = Font(name='Calibri', bold=True)
    for i in range(8):
        ws.cell(33 + i, 1, f'{i + 1}. {t['steps'][i]}' if filled and i < len(t['steps']) else None)
        ws.merge_cells(start_row=33 + i, start_column=1, end_row=33 + i, end_column=6)
    ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.page_setup.fitToWidth = ws.page_setup.fitToHeight = 1
    ws.sheet_properties.pageSetUpPr.fitToPage = True


for lang, t in T.items():
    wb = Workbook()
    ws = wb.active
    ws.title = t['example']
    sheet(ws, t, True)
    sheet(wb.create_sheet(t['blank']), t, False)
    wb.properties.creator = 'Savour'
    wb.properties.title = t['dish']
    wb.save(os.path.join(OUT, f'recept-sjabloon-{lang}.xlsx'))
# LibreOffice rekent de formules vast uit: anders staan er lege vakken in een voorbeeldweergave of op de telefoon.
with tempfile.TemporaryDirectory() as tmp:
    files = [os.path.join(OUT, f'recept-sjabloon-{lang}.xlsx') for lang in T]
    subprocess.run(['soffice', '--headless', '--convert-to', 'xlsx', '--outdir', tmp, *files], check=True, stdout=subprocess.DEVNULL)
    for f in files:
        shutil.copy(os.path.join(tmp, os.path.basename(f)), f)
print('5 sjablonen geschreven naar assets/blog/')
