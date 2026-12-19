"""Read only the response tabs of the team's own Google Sheets XLSX export."""
import sys, io, datetime, json, zipfile
import openpyxl

def read(data):
    if len(data) > 12 * 1024**2:
        raise ValueError("Dosya çok büyük")
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        if len(archive.infolist()) > 1000 or sum(f.file_size for f in archive.infolist()) > 64*1024**2:
            raise ValueError("Beklenmeyen arşiv")
    book = openpyxl.load_workbook(io.BytesIO(data), read_only=True, data_only=True, keep_links=False)
    out = {}
    try:
        for sheet in book:
            if not (sheet.title in ('on-test','son-test','geri-bildirim') or sheet.title.startswith(('Form Yanıtları ', 'Form Responses '))):
                continue
            if (sheet.max_column or 0) > 64 or (sheet.max_row or 0) > 50001:
                raise ValueError("Beklenmeyen boyut")
            out[sheet.title] = [[c.isoformat(timespec="milliseconds") if isinstance(c,datetime.datetime) else c for c in row]
                                for row in sheet.values if any(c is not None for c in row)]
        return out
    finally:
        book.close()

if __name__ == '__main__':
    print(json.dumps(read(sys.stdin.buffer.read()),ensure_ascii=True))
