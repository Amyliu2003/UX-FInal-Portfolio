from PIL import Image

# Open the image
img = Image.open("/home/ubuntu/portfolio-showcase/client/public/images/headspace-new-assets.png")

# Get dimensions
width, height = img.size

# Split into two equal halves (left and right)
midpoint = width // 2

# Crop left half (Home Feed)
left_img = img.crop((0, 0, midpoint, height))
left_img.save("/home/ubuntu/portfolio-showcase/client/public/images/headspace-home-feed-new.png")

# Crop right half (Feature Intro)
right_img = img.crop((midpoint, 0, width, height))
right_img.save("/home/ubuntu/portfolio-showcase/client/public/images/headspace-feature-intro-new.png")

print("Images split successfully!")
