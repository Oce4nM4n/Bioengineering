import re, sys, os, glob
from xml.etree import ElementTree as ET
NS={'a':'http://schemas.openxmlformats.org/drawingml/2006/main'}
def slides(base):
    d=os.path.join(base,'ppt','slides')
    files=sorted(glob.glob(os.path.join(d,'slide*.xml')), key=lambda p:int(re.search(r'slide(\d+)',p).group(1)))
    out=[]
    for f in files:
        n=int(re.search(r'slide(\d+)',f).group(1))
        tree=ET.parse(f); root=tree.getroot()
        lines=[]
        for sp in root.iter('{http://schemas.openxmlformats.org/presentationml/2006/main}sp'):
            for para in sp.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}p'):
                t=''.join(x.text or '' for x in para.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}t'))
                if t.strip(): lines.append(t.strip())
        out.append((n,'\n'.join(lines)))
    return out
for base in sys.argv[1:]:
    name=os.path.basename(base)
    print('#'*70); print('##',name); print('#'*70)
    for n,txt in slides(base):
        print(f'\n=== SLIDE {n} ===')
        print(txt if txt.strip() else '(no extractable text - image/graphic slide)')
