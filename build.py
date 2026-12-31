"""Optional: python3 build.py  ->  sabipadi.html (the whole site in one file)."""
import pathlib, re
root = pathlib.Path(__file__).parent
html = (root/'index.html').read_text()
html = re.sub(r'<link rel="stylesheet" href="(.+?)">', lambda m: '<style>\n'+(root/m[1]).read_text()+'</style>', html)
html = re.sub(r'<script src="(.+?)"></script>', lambda m: '<script>\n'+(root/m[1]).read_text()+'</script>', html)
(root/'sabipadi.html').write_text(html)
