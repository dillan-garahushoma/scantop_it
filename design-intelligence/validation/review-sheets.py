from pathlib import Path
from PIL import Image,ImageDraw
D=Path(__file__).resolve().parent
ids=['home-a','home-b','catalogue','monitor','server','workplace','exploded','process','services','support','contact','enquiry','managed','typography','review']
for width in [1440,768,390,375,320]:
    sheet=Image.new('RGB',(420*3,330*5),'#e9edef');draw=ImageDraw.Draw(sheet)
    for i,id in enumerate(ids):
        p=D/'captures'/f'{id}-{width}-viewport.jpg'
        if not p.exists():continue
        with Image.open(p) as im:
            im.thumbnail((410,300));sheet.paste(im,((i%3)*420,(i//3)*330+25))
        draw.text(((i%3)*420+5,(i//3)*330+5),f'{id} {width}',fill='#23272c')
    sheet.save(D/f'review-sheet-{width}.jpg',quality=90)
# Document matched before/after first view, using actual baseline captures from document top.
for w in [1440,390]:
    with Image.open(D/'baseline'/f'home-{w}.jpg') as a,Image.open(D/'captures'/f'home-a-{w}-viewport.jpg') as b:
        h=900 if w==1440 else 844;a=a.crop((0,0,w,h));b=b.crop((0,0,w,h));sheet=Image.new('RGB',(w*2,h+35),'white');sheet.paste(a,(0,35));sheet.paste(b,(w,35));draw=ImageDraw.Draw(sheet);draw.text((20,10),'Baseline',fill='#23272c');draw.text((w+20,10),'Campaign A experiment',fill='#23272c');sheet.save(D/f'baseline-versus-lab-{w}.jpg',quality=88)
print('Five viewport review sheets and two before/after comparisons created.')
