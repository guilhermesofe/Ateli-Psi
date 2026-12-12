import openpyxl, csv, sys, os, re
src, outdir, prefix = sys.argv[1:4]
os.makedirs(outdir, exist_ok=True)
wb = openpyxl.load_workbook(src, read_only=True, data_only=True)
for ws in wb.worksheets:
    rows=[[("" if c is None else c) for c in r] for r in ws.iter_rows(values_only=True)]
    while rows and not any(str(x).strip() for x in rows[-1]): rows.pop()
    w=max((max((i+1 for i,x in enumerate(r) if str(x).strip()),default=0) for r in rows),default=0)
    name=re.sub(r'[^\w-]+','-',ws.title.lower()).strip('-')
    p=os.path.join(outdir,f'{prefix}-{name}.csv')
    with open(p,'w',newline='',encoding='utf-8') as f: csv.writer(f).writerows([r[:w] for r in rows])
    print(p,len(rows),w)
