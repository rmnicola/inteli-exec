"""Gera os materiais da skill de exemplo para o Copilot.

- variacao-custo-industrial.zip: o SKILL.md na raiz do ZIP, como o Copilot pede.
- custos-industriais-nov-2026.xlsx: planilha fictícia para testar a skill.

Todos os nomes e valores são fictícios. Rode: python3 ambev/skill-copilot/gerar.py
"""
import zipfile
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Font
from openpyxl.utils import get_column_letter

AQUI = Path(__file__).parent

# fabrica, pacote, unidade, volume_orcado, preco_orcado, volume_realizado, preco_realizado
LINHAS = [
    ("Fábrica Litoral", "Energia elétrica", "MWh", 4200, 610.00, 4310, 622.00),
    ("Fábrica Litoral", "Malte", "t", 2100, 2850.00, 2290, 2845.00),
    ("Fábrica Litoral", "Latas", "mil un.", 52000, 410.00, 54800, 398.00),
    ("Fábrica Litoral", "Manutenção", "OS", 380, 1900.00, 455, 2140.00),
    ("Fábrica Litoral", "Frete primário", "viagem", 1650, 1450.00, 1710, 1462.00),
    ("Fábrica Sertão", "Energia elétrica", "MWh", 2600, 590.00, 2580, 702.00),
    ("Fábrica Sertão", "Malte", "t", 1300, 2850.00, 1270, 2860.00),
    ("Fábrica Sertão", "Latas", "mil un.", 31000, 410.00, 30400, 412.00),
    ("Fábrica Sertão", "Manutenção", "OS", 240, 1900.00, 236, 1880.00),
    ("Fábrica Sertão", "Frete primário", "viagem", 980, 1520.00, 1010, 1515.00),
    ("Fábrica Agreste", "Energia elétrica", "MWh", 1900, 600.00, 1880, 605.00),
    ("Fábrica Agreste", "Malte", "t", 950, 2850.00, 940, 2855.00),
    ("Fábrica Agreste", "Latas", "mil un.", 22500, 410.00, 22100, 409.00),
    ("Fábrica Agreste", "Manutenção", "OS", 170, 1900.00, 168, 1910.00),
    ("Fábrica Agreste", "Frete primário", "viagem", 720, 1500.00, 735, 1790.00),
]
COLUNAS = ["fabrica", "pacote", "unidade", "volume_orcado", "preco_orcado", "volume_realizado", "preco_realizado"]


def planilha():
    wb = Workbook()
    ws = wb.active
    ws.title = "nov-2026"
    ws.append(COLUNAS)
    for c in ws[1]:
        c.font = Font(bold=True)
    for linha in LINHAS:
        ws.append(linha)
    for i, largura in enumerate([18, 18, 10, 15, 14, 17, 16], 1):
        ws.column_dimensions[get_column_letter(i)].width = largura
    for linha in ws.iter_rows(min_row=2):
        for c in linha[3:]:
            c.number_format = "#,##0.00" if c.column in (5, 7) else "#,##0"
    wb.save(AQUI / "custos-industriais-nov-2026.xlsx")


def pacote():
    with zipfile.ZipFile(AQUI / "variacao-custo-industrial.zip", "w", zipfile.ZIP_DEFLATED) as z:
        z.write(AQUI / "SKILL.md", "SKILL.md")


def gabarito():
    """Imprime os desvios relevantes (acima de 5% e de R$ 50 mil), para conferir o que o Copilot responder."""
    for f, p, _, vo, po, vr, pr in LINHAS:
        orc, real = vo * po, vr * pr
        var = real - orc
        ev, ep = (vr - vo) * po, (pr - po) * vr
        if abs(var) > 50_000 and abs(var) / orc > 0.05:
            print(f"{f:16} {p:17} var {var:>12,.2f} ({var / orc:+.1%})  preço {ep:>12,.2f}  volume {ev:>12,.2f}")


if __name__ == "__main__":
    planilha()
    pacote()
    gabarito()
