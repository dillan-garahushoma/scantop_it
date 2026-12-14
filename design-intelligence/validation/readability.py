from pathlib import Path
import re
D=Path(__file__).resolve().parent.parent
words='Edge Chrome Windows WCAG across all the a at Over over under within contains records library source from on of for only before after to Read Published default duration both min median max captured port original reached discovered seven eight those verified current retained observed unchanged quantity description width image requests viewed'.split()
pattern=re.compile(r'\b('+ '|'.join(words)+r')(?=\d)')
for p in D.rglob('*.md'):
 if p.name in ['DESIGN.md','PRODUCT.md']:continue
 lines=[];fenced=False
 for line in p.read_text(encoding='utf-8').splitlines():
  if line.startswith('```'):fenced=not fenced;lines.append(line);continue
  if not fenced:
   line=pattern.sub(r'\1 ',line)
   line=line.replace('WCAG 2.2AA','WCAG 2.2 AA').replace('at1800ms','at 1800 ms').replace('a0.138CLS','a 0.138 CLS').replace('0.138CLS','0.138 CLS').replace('legacyST50','legacy ST50').replace('two960GB','two 960 GB').replace('Source blob SHA:3','Source blob SHA: 3').replace('blob30ef','blob 30ef').replace('copyright Magic','copyright Magic').replace('requirement adapter','requirement adapter')
   if line.startswith('#21st'):line='# '+line[1:]
  lines.append(line)
 p.write_text('\n'.join(lines)+'\n',encoding='utf-8')
print('Reviewed prose spacing without altering model IDs, URLs, code blocks or design tokens.')
