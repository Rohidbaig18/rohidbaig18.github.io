"""Turns raw captures into light web images."""
from PIL import Image; import glob,os
A='../assets/'
for f in glob.glob('scr/*.png'):
    n=os.path.basename(f)[:-4]; i=Image.open(f).convert('RGB'); w=1440 if i.width>i.height else 560; i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(A+f'shots/{n}.webp',quality=80,method=5)
for f in glob.glob('boards/*.png'):
    n=os.path.basename(f)[:-4]; i=Image.open(f).convert('RGB'); w=1600 if i.width>1500 else 800; i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save(A+f'art/{n}.webp',quality=82,method=5)
for f in glob.glob('../../src/assets/images/projects/*.webp'):
    i=Image.open(f).convert('RGB'); i.thumbnail((800,2000)); i.crop((0,0,i.width,min(i.height,round(i.width*.625)))).save(A+'shots/th-'+os.path.basename(f),quality=78,method=5)
