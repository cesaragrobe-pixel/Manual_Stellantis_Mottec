import os
from PIL import Image

ASSETS_DIR = r"d:/OneDrive/Área de Trabalho/PROJETOS EM ANDAMENTO 2024/07 - MOTTEC/assets"
MAX_WIDTH_FULL = 1920
MAX_WIDTH_SMALL = 800
QUALITY = 80

def get_file_size_kb(filepath):
    return os.path.getsize(filepath) / 1024

def optimize_images():
    print(f"{'Image':<40} | {'Old Size':<10} | {'New Size':<10} | {'Reduction':<10}")
    print("-" * 80)
    
    total_saved = 0
    
    for root, dirs, files in os.walk(ASSETS_DIR):
        for file in files:
            if file.lower().endswith(('.webp', '.jpg', '.png', '.jpeg')):
                filepath = os.path.join(root, file)
                
                try:
                    with Image.open(filepath) as img:
                        old_size = get_file_size_kb(filepath)
                        
                        # Logic for resizing
                        width, height = img.size
                        new_width = width
                        new_height = height
                        
                        # Determine max width based on filename or context (simplistic approach first)
                        # Assume everything can be at most 1920px, unless it's clearly a logo or icon?
                        # Let's stick to a safe Global Max of 1920 for now to avoid breaking layout.
                        if width > MAX_WIDTH_FULL:
                            ratio = MAX_WIDTH_FULL / width
                            new_width = MAX_WIDTH_FULL
                            new_height = int(height * ratio)
                            img = img.resize((new_width, new_height), Image.Resampling.LANCZOS)
                        
                        # Save specifically as WebP if it's already WebP, or just optimize in place
                        # The user wants to reduce sizes.
                        # We will overwrite the file with optimized settings.
                        
                        # Buffer to check size before saving? No, just save to temp and compare.
                        
                        if file.lower().endswith('.webp'):
                            img.save(filepath, 'WEBP', quality=QUALITY, method=6)
                        elif file.lower().endswith(('.jpg', '.jpeg')):
                             img.save(filepath, 'JPEG', quality=QUALITY, optimize=True)
                        elif file.lower().endswith('.png'):
                             # PNG optimization is different, maybe convert to WebP?
                             # For now, just optimize PNG
                             img.save(filepath, 'PNG', optimize=True)

                        new_size = get_file_size_kb(filepath)
                        saved = old_size - new_size
                        total_saved += saved
                        
                        print(f"{file:<40} | {old_size:.1f}KB      | {new_size:.1f}KB      | {saved:.1f}KB")
                        
                except Exception as e:
                    print(f"Error processing {file}: {e}")

    print("-" * 80)
    print(f"Total Space Saved: {total_saved/1024:.2f} MB")

if __name__ == "__main__":
    # Ensure Pillow is installed
    try:
        import PIL
        optimize_images()
    except ImportError:
        print("Pillow library not found. Please install it with 'pip install Pillow'")
