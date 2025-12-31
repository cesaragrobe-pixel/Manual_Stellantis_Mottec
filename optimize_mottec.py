
import os
from PIL import Image

def optimize_images(directory):
    print(f"Starting optimization in {directory}...")
    
    # Supported extensions
    extensions = ['.jpg', '.jpeg', '.png']
    
    # Files to process
    files = [f for f in os.listdir(directory) if any(f.lower().endswith(ext) for ext in extensions)]
    
    count = 0
    saved_space = 0
    
    for filename in files:
        filepath = os.path.join(directory, filename)
        file_size = os.path.getsize(filepath)
        
        try:
            with Image.open(filepath) as img:
                # Convert to RGB if needed (mostly for PNGs with transparency kept, but for webp it handles it)
                # Actually WebP handles RGBA nicely.
                
                # Resize logic: 
                # If width > 1920, resize to 1920 width, keeping aspect ratio
                max_width = 1920
                if img.width > max_width:
                    ratio = max_width / img.width
                    new_height = int(img.height * ratio)
                    img = img.resize((max_width, new_height), Image.Resampling.LANCZOS)
                
                # New filename
                filename_no_ext = os.path.splitext(filename)[0]
                new_filename = f"{filename_no_ext}.webp"
                new_filepath = os.path.join(directory, new_filename)
                
                # Save as WebP
                # quality=80 is usually a concise sweet spot
                img.save(new_filepath, 'webp', quality=80, optimize=True)
                
                new_size = os.path.getsize(new_filepath)
                saved = file_size - new_size
                
                print(f"Converted {filename} ({file_size/1024:.1f}KB) -> {new_filename} ({new_size/1024:.1f}KB)")
                
                if saved > 0:
                    saved_space += saved
                count += 1
                
    print(f"\nOptimization Complete!")
    print(f"Processed {count} images.")
    print(f"Total space saved: {saved_space/1024/1024:.2f} MB")

if __name__ == "__main__":
    assets_dir = os.path.join(os.getcwd(), 'assets')
    if os.path.exists(assets_dir):
        optimize_images(assets_dir)
    else:
        print(f"Directory not found: {assets_dir}")
