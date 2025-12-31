import os
from PIL import Image

# List of logos to trim
logos = [
    "Logo Mottec - Alta definição.png",
    "Logo stellantis.png",
    "Logo fiat.png",
    "Logo Jeep.png",
    "Logo Peugeot.png",
    "Logo citroen.png",
    "Logo ram.png",
    "Logo Chrysler.png",
    "Logo Dodge.png",
    "Logo DS.png"
]

assets_dir = r"d:/OneDrive/Área de Trabalho/PROJETOS EM ANDAMENTO 2024/07 - MOTTEC/assets"

print("Starting logo trim process...")

for logo_name in logos:
    file_path = os.path.join(assets_dir, logo_name)
    
    if not os.path.exists(file_path):
        print(f"Skipping {logo_name}: File not found.")
        continue
        
    try:
        img = Image.open(file_path)
        img = img.convert("RGBA")
        
        # Get the bounding box of the non-zero alpha region
        bbox = img.getbbox()
        
        if bbox:
            # Crop the image to the bounding box
            cropped_img = img.crop(bbox)
            
            # Save it back, overwriting the original
            cropped_img.save(file_path)
            print(f"Trimmed {logo_name}: Original size {img.size} -> New size {cropped_img.size}")
        else:
            print(f"Skipping {logo_name}: Empty or fully transparent image.")
            
    except Exception as e:
        print(f"Error processing {logo_name}: {e}")

print("Done.")
