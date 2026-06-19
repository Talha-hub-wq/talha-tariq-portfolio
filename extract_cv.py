from pdfplumber import open as pdf_open

pdf_path = r'c:\Users\Convo\OneDrive\Desktop\New folder\TALHA_TARIQ_FlowCV_Resume_2026-06-17.pdf'
pdf = pdf_open(pdf_path)
for page in pdf.pages:
    print(page.extract_text())
    print("\n" + "="*80 + "\n")
