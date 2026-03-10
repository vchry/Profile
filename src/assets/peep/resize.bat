@echo off
for %%f in (*.jpg *.jpeg *.png *.webp) do (
    magick "%%f" -resize x500 "%%f"
)
echo Done resizing images to 500px height!
pause
