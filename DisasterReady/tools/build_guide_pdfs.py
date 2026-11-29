#!/usr/bin/env python3
"""
Step 2 of 2: builds the illustrated PDF safety guides into frontend/public/guides/.
    node tools/export-guide-assets.mjs
    pip install reportlab cairosvg
    python3 tools/build_guide_pdfs.py
"""
import json, os, sys
import cairosvg
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (BaseDocTemplate, Flowable, Frame, Image, KeepTogether, PageBreak, PageTemplate,
                                Paragraph, Spacer, Table, TableStyle)

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BUILD = os.path.join(ROOT, 'tools/.build')
OUT = os.path.join(ROOT, 'frontend/public/guides')
os.makedirs(OUT, exist_ok=True)
os.makedirs(os.path.join(BUILD, 'png'), exist_ok=True)
data = json.load(open(os.path.join(BUILD, 'guides.json')))

OCEAN, OCEAN_L, CREAM = colors.HexColor('#69B7D8'), colors.HexColor('#DDF3FA'), colors.HexColor('#FFF7E9')
SUN, SUN_L, LEAF, LEAF_L = colors.HexColor('#FFD66B'), colors.HexColor('#FFF1C7'), colors.HexColor('#A8D68D'), colors.HexColor('#E6F4DC')
CORAL_L, ROSE, ROSE_L, ROSE_D = colors.HexColor('#FDE6DB'), colors.HexColor('#E97878'), colors.HexColor('#FDE4E4'), colors.HexColor('#B03636')
INK, INK_SOFT = colors.HexColor('#344054'), colors.HexColor('#5B6577')

def style(name, **kw):
    base = dict(fontName='Helvetica', fontSize=10.5, leading=14.5, textColor=INK, alignment=TA_LEFT)
    base.update(kw)
    return ParagraphStyle(name, **base)

BODY = style('body')
SMALL = style('small', fontSize=9, leading=12, textColor=INK_SOFT)
H1 = style('h1', fontName='Helvetica-Bold', fontSize=26, leading=30)
H2 = style('h2', fontName='Helvetica-Bold', fontSize=15, leading=19, spaceBefore=10, spaceAfter=5)
H3 = style('h3', fontName='Helvetica-Bold', fontSize=11.5, leading=15, spaceAfter=2)
BULLET = style('bullet', leftIndent=12, bulletIndent=2, spaceAfter=2)
STEP = style('step', fontSize=11, leading=15)

def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def png(name, width_px):
    dst = os.path.join(BUILD, 'png', f'{name}.png')
    cairosvg.svg2png(url=os.path.join(BUILD, 'svg', f'{name}.svg'), write_to=dst, output_width=width_px)
    return dst

class Box(Flowable):
    """A small empty checkbox."""
    def __init__(self, size=11): super().__init__(); self.size = size; self.width = size; self.height = size
    def draw(self):
        self.canv.setStrokeColor(INK); self.canv.setLineWidth(1.4); self.canv.roundRect(0, 0, self.size, self.size, 2)

def bullets(items):
    return [Paragraph(esc(i), BULLET, bulletText='\u2022') for i in items]

def card(flowables, bg, border=None, pad=8):
    t = Table([[flowables]], colWidths=[174 * mm])
    t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), bg), ('BOX', (0, 0), (-1, -1), 1.2, border or INK_SOFT),
                           ('ROUNDEDCORNERS', [8, 8, 8, 8]), ('LEFTPADDING', (0, 0), (-1, -1), pad + 2), ('RIGHTPADDING', (0, 0), (-1, -1), pad + 2),
                           ('TOPPADDING', (0, 0), (-1, -1), pad), ('BOTTOMPADDING', (0, 0), (-1, -1), pad)]))
    return t

def columns(left, right, widths=(85 * mm, 85 * mm)):
    t = Table([[left, right]], colWidths=list(widths))
    t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LEFTPADDING', (0, 0), (-1, -1), 0), ('RIGHTPADDING', (0, 0), (-1, -1), 6)]))
    return t

def make_doc(path, title):
    def page(canv, doc):
        canv.saveState()
        canv.setFillColor(OCEAN); canv.rect(0, A4[1] - 12 * mm, A4[0], 12 * mm, stroke=0, fill=1)
        canv.setFillColor(INK); canv.setFont('Helvetica-Bold', 10); canv.drawString(18 * mm, A4[1] - 8 * mm, 'DisasterReady')
        canv.setFont('Helvetica', 9); canv.drawRightString(A4[0] - 18 * mm, A4[1] - 8 * mm, 'Be Aware. Be Prepared. Stay Safe.')
        canv.setFillColor(INK_SOFT); canv.setFont('Helvetica', 8)
        canv.drawString(18 * mm, 10 * mm, 'Educational guide. It does not replace emergency services or official instructions. In an emergency call 112.')
        canv.drawRightString(A4[0] - 18 * mm, 10 * mm, f'Page {doc.page}')
        canv.restoreState()
    doc = BaseDocTemplate(path, pagesize=A4, title=title, author='DisasterReady', subject='Disaster safety guide',
                          leftMargin=18 * mm, rightMargin=18 * mm, topMargin=20 * mm, bottomMargin=18 * mm)
    doc.addPageTemplates([PageTemplate(id='p', frames=[Frame(18 * mm, 18 * mm, A4[0] - 36 * mm, A4[1] - 38 * mm, id='f')], onPage=page)])
    return doc

def group_cards(groups, bg, border, heading=None):
    """Cards for each group. If a heading is given it stays on the same page as the first card."""
    out = []
    for i, g in enumerate(groups):
        parts = [card([Paragraph(esc(g['title']), H3)] + bullets(g['items']), bg, border), Spacer(1, 4 * mm)]
        if i == 0 and heading is not None:
            parts.insert(0, heading)
        out.append(KeepTogether(parts))
    return out

def build_disaster(d):
    c = data['content'][d['slug']]
    u = c['understand']
    story = []
    art = png(f"disaster-{d['slug']}", 640)
    head = Table([[[Paragraph(esc(d['name']), H1), Spacer(1, 2 * mm), Paragraph(esc(d['summary']), style('lead', fontSize=12, leading=16, textColor=INK_SOFT))],
                   Image(art, width=62 * mm, height=46.5 * mm)]], colWidths=[108 * mm, 66 * mm])
    head.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('LEFTPADDING', (0, 0), (-1, -1), 0)]))
    story += [head, Spacer(1, 5 * mm)]
    story.append(card([Paragraph('MOST IMPORTANT', style('k', fontName='Helvetica-Bold', fontSize=8.5, textColor=ROSE_D)),
                       Paragraph(esc(c['keyMessage']), style('kk', fontName='Helvetica-Bold', fontSize=13, leading=17))], ROSE_L, ROSE_D))
    story += [Paragraph('1. Understanding it', H2),
              columns([Paragraph('What is it?', H3), Paragraph(esc(u['what']), BODY)], [Paragraph('Why does it happen?', H3), Paragraph(esc(u['why']), BODY)]),
              Spacer(1, 3 * mm),
              columns([Paragraph('What causes it?', H3)] + bullets(u['causes']), [Paragraph('What are its effects?', H3)] + bullets(u['effects'])),
              Spacer(1, 3 * mm),
              KeepTogether([Paragraph('Where in India?', H3)] + bullets(u['areas']) + [Paragraph('General information. Ask your state or district authority about your own area.', SMALL)])]

    w = c['warning']
    story += [Paragraph('2. Warning signs', H2), Paragraph(esc(w['note']), BODY), Spacer(1, 2 * mm)] + bullets(w['signs'])

    story += group_cards(c['before'], OCEAN_L, OCEAN, heading=Paragraph('3. Before it happens', H2))

    story += [PageBreak(), Paragraph('4. During: what to do', H2)]
    for i, s in enumerate(c['during'], 1):
        label = 'MOST IMPORTANT  ' if s.get('key') else ''
        cell = Paragraph((f'<font name="Helvetica-Bold" size="8" color="#7A5A08">{label}</font>' if label else '') + esc(s['text']), STEP)
        t = Table([[Paragraph(f'<b>{i}</b>', style('n', fontSize=12, alignment=1)), cell]], colWidths=[10 * mm, 164 * mm])
        t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), SUN_L if s.get('key') else CREAM), ('BOX', (0, 0), (-1, -1), 1, INK_SOFT),
                               ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('TOPPADDING', (0, 0), (-1, -1), 5), ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
                               ('BACKGROUND', (0, 0), (0, 0), SUN)]))
        story += [KeepTogether([t, Spacer(1, 2 * mm)])]
    if c.get('extra') in ('dch', 'sdr'):
        s = c['extra']
        names = ['drop', 'cover', 'hold'] if s == 'dch' else ['stop', 'drop', 'roll']
        label = 'Drop, Cover and Hold On' if s == 'dch' else 'Stop, Drop and Roll'
        cells = [[Image(png(f'{s}-{n}', 480), width=54 * mm, height=40.5 * mm) for n in names], [Paragraph(f'<b>{i + 1}. {n.upper() if n != "hold" else "HOLD ON"}</b>', style('gs', alignment=1)) for i, n in enumerate(names)]]
        t = Table(cells, colWidths=[58 * mm] * 3)
        t.setStyle(TableStyle([('ALIGN', (0, 0), (-1, -1), 'CENTER'), ('LEFTPADDING', (0, 0), (-1, -1), 0)]))
        story += [Spacer(1, 3 * mm), KeepTogether([Paragraph(label, H3), t])]

    story += group_cards(c['after'], LEAF_L, LEAF, heading=Paragraph('5. After it is over', H2))
    story += [KeepTogether([Paragraph('6. Things you should NEVER do', H2),
                            card([Paragraph(f'<font color="#B03636"><b>X</b></font>&nbsp;&nbsp;{esc(n)}', style('nv', spaceAfter=3, leftIndent=14, firstLineIndent=-14)) for n in c['never']], ROSE_L, ROSE_D)]),
              Spacer(1, 4 * mm)]

    rows = [[Box(), Paragraph(esc(i), BODY)] for i in c['checklist']]
    t = Table(rows, colWidths=[9 * mm, 160 * mm])
    t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('TOPPADDING', (0, 0), (-1, -1), 3), ('BOTTOMPADDING', (0, 0), (-1, -1), 3), ('LEFTPADDING', (0, 0), (-1, -1), 4)]))
    story += [KeepTogether([Paragraph('7. My emergency checklist', H2), t]), Spacer(1, 5 * mm)]
    story += [card([Paragraph('Read more from official sources', H3),
                    Paragraph('NDMA: ndma.gov.in  |  Sachet (official alerts): sachet.ndma.gov.in  |  IMD: mausam.imd.gov.in  |  NIDM: nidm.gov.in  |  112: 112.gov.in', SMALL),
                    Paragraph('This guide uses simple, general safety advice for learning. It is not an official emergency order. In a real emergency call 112 and follow your local authorities.', SMALL)], CREAM, INK_SOFT)]
    build(os.path.join(OUT, f"{d['slug']}.pdf"), f"{d['name']}: DisasterReady safety guide", story)

def build(path, title, story):
    make_doc(path, title).build(story)
    print('wrote', os.path.relpath(path, ROOT), f'({os.path.getsize(path) // 1024} KB)')

def build_kit():
    story = [Paragraph('Emergency Kit Checklist', H1), Spacer(1, 2 * mm),
             Paragraph('Tick each item when it is packed. Check your kit every six months and replace anything old. Make it fit your family: count everyone, add medicines and health needs, plan for pets, and think about local risks.', BODY), Spacer(1, 5 * mm)]
    rows = []
    for k in data['kit']:
        rows.append([Box(13), Image(png(f"kit-{k['id']}", 192), width=11 * mm, height=11 * mm),
                     [Paragraph(f"<b>{esc(k['name'])}</b>", BODY), Paragraph(esc(k['why']), SMALL)]])
    t = Table(rows, colWidths=[10 * mm, 16 * mm, 148 * mm])
    t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('LINEBELOW', (0, 0), (-1, -1), 0.6, colors.HexColor('#E2D9C5')),
                           ('TOPPADDING', (0, 0), (-1, -1), 2), ('BOTTOMPADDING', (0, 0), (-1, -1), 2)]))
    story += [t, Spacer(1, 6 * mm), card([Paragraph('Emergency number: 112', style('e', fontName='Helvetica-Bold', fontSize=14)),
                                          Paragraph('Write your family contacts and meeting point here:', BODY), Spacer(1, 10 * mm)], OCEAN_L, OCEAN)]
    build(os.path.join(OUT, 'emergency-kit-checklist.pdf'), 'Emergency Kit Checklist: DisasterReady', story)

def build_safety():
    story = [Paragraph('Before, During and After', H1), Spacer(1, 2 * mm),
             Paragraph('General safety rules that help in any emergency. For specific steps, read the guide for each disaster.', BODY), Spacer(1, 5 * mm)]
    tones = {'before': (OCEAN_L, OCEAN), 'during': (CORAL_L, colors.HexColor('#F49B75')), 'after': (LEAF_L, LEAF)}
    for s in data['stages']:
        bg, border = tones[s['id']]
        art = Image(png(f"stage-{s['id']}", 400), width=40 * mm, height=30 * mm)
        pts = [Paragraph(f"<b>{esc(t)}.</b> {esc(d)}", BULLET, bulletText='\u2022') for t, d in s['points']]
        t = Table([[art, [Paragraph(esc(s['title']), H2), Paragraph(esc(s['intro']), BODY)]]], colWidths=[44 * mm, 130 * mm])
        t.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('LEFTPADDING', (0, 0), (-1, -1), 0)]))
        story += [KeepTogether([card([t] + pts, bg, border), Spacer(1, 5 * mm)])]
    build(os.path.join(OUT, 'before-during-after.pdf'), 'Before, During and After: DisasterReady', story)

if __name__ == '__main__':
    if not os.path.exists(os.path.join(BUILD, 'guides.json')):
        sys.exit('Run  node tools/export-guide-assets.mjs  first.')
    for d in data['disasters']:
        build_disaster(d)
    build_kit()
    build_safety()
