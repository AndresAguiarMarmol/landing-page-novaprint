import os
import shutil
import re

IMG_DIR = os.path.join(os.path.dirname(__file__), '..', 'assets', 'img')

# Mapeo de nombres limpios a prueba de Safari/iOS/GitHub Pages
name_map = {
    "Polera Amarilla Mono.jpeg": "polera-amarilla-mono.jpeg",
    "Polera Amarilla Sol.jpeg": "polera-amarilla-sol.jpeg",
    "Polera Amarilla Tigre.jpeg": "polera-amarilla-tigre.jpeg",
    "Polera Blanca Capibara.jpeg": "polera-blanca-capibara.jpeg",
    "Polera Blanca Tigrito.jpeg": "polera-blanca-tigrito.jpeg",
    "Polera Naranja Oso Hormiguero.jpeg": "polera-naranja-oso-hormiguero.jpeg",
    "Polera Naranja Tucan.jpeg": "polera-naranja-tucan.jpeg",
    "Polera Roja Elefante.jpeg": "polera-roja-elefante.jpeg",
    "Polera Roja Gorilla.jpeg": "polera-roja-gorilla.jpeg",
    "Polera Verde Manzana.jpeg": "polera-verde-manzana.jpeg",
    "Polera Verde Tigre.jpeg": "polera-verde-tigre.jpeg",
    "Poleras Verdes Navideñas.jpeg": "poleras-verdes-navidenas.jpeg",
    "WhatsApp Image 2025-12-10 at 09.33.40.jpeg": "promo-navidad-dtf.jpeg",
    "WhatsApp Image 2026-02-06 at 16.48.14.jpeg": "polera-veneka-58-vinilo.jpeg",
    "WhatsApp Image 2026-11-05 at 11.16.03 (1).jpeg": "polera-oversize-flo.jpeg",
    "WhatsApp Image 2026-11-16 at 13.22.58.jpeg": "polera-kinder-gatitos.jpeg",
    "WhatsApp Image 2026-11-16 at 13.43.45.jpeg": "polera-kinder-2026.jpeg",
    "WhatsApp Image 2026-11-19 at 11.01.34.jpeg": "pack-familiar-navidad-blanco.jpeg",
    "WhatsApp Image 2026-11-19 at 11.01.35.jpeg": "pack-familiar-navidad-negro.jpeg",
}

print("Copiando y normalizando nombres de archivo...")
for orig, clean in name_map.items():
    orig_path = os.path.join(IMG_DIR, orig)
    clean_path = os.path.join(IMG_DIR, clean)
    if os.path.exists(orig_path):
        shutil.copy2(orig_path, clean_path)
        print(f"  {orig} -> {clean}")

print("Archivos copiados con éxito.")
