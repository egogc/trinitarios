from PIL import Image
import os

carpeta = "fotos"
for archivo in os.listdir(carpeta):
    if archivo.lower().endswith(('.jpg', '.jpeg')):
        ruta = os.path.join(carpeta, archivo)
        img = Image.open(ruta)
        
        max_ancho = 4096
        if img.width > max_ancho:
            alto = int(img.height * max_ancho / img.width)
            img = img.resize((max_ancho, alto), Image.LANCZOS)
        
        img.save(ruta, "JPEG", quality=85, optimize=True)
        print(f"{archivo} optimizada: {os.path.getsize(ruta) // 1024} KB")

print("¡Listo!")