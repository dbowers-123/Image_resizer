# Image Resizer & Background Remover

A modern, responsive web application for resizing images, removing backgrounds, and saving processed images with ease.

## Features

### 🖼️ Image Resizing
- **Custom Dimensions**: Set specific width and height in pixels
- **Aspect Ratio Maintenance**: Automatically maintain aspect ratio when enabled
- **Flexible Sizing**: Resize by width only, height only, or both dimensions
- **High-Quality Output**: Uses advanced image smoothing for better results

### 🎨 Background Removal
- **Smart Detection**: Automatically detects and removes backgrounds
- **Edge Detection**: Uses advanced algorithms to preserve important details
- **Transparent Output**: Saves images with transparent backgrounds (PNG format)
- **Progress Tracking**: Real-time progress indication during processing

### 💾 Save & Download
- **Multiple Formats**: Save as PNG with transparency support
- **Automatic Naming**: Files are automatically named with timestamps
- **Instant Download**: One-click download to your device
- **Quality Preservation**: Maintains image quality during save process

### 🎯 User Experience
- **Drag & Drop**: Simply drag images onto the upload area
- **Click to Browse**: Traditional file browser option available
- **Real-time Preview**: See changes instantly in the preview area
- **Image Information**: Display current and original image details
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern UI**: Beautiful gradient design with smooth animations

## How to Use

### 1. Upload an Image
- **Drag and Drop**: Drag any image file onto the upload area
- **Click to Browse**: Click the upload area to open file browser
- **Supported Formats**: JPG, PNG, GIF, WebP, and other common image formats

### 2. Resize Your Image
- **Set Dimensions**: Enter desired width and/or height in pixels
- **Maintain Aspect Ratio**: Check the box to automatically calculate the other dimension
- **Preview**: See the resized image in real-time
- **Apply**: Click "Resize" to apply the changes

### 3. Remove Background
- **One-Click Removal**: Click "Remove Background" to automatically detect and remove the background
- **Progress Tracking**: Watch the progress bar as the background is removed
- **Quality Results**: Advanced algorithms ensure clean background removal

### 4. Save Your Image
- **Download**: Click "Save Image" to download the processed image
- **Automatic Naming**: Files are saved with timestamps (e.g., `resized_image_1703123456789.png`)
- **PNG Format**: Images are saved in PNG format to preserve transparency

### 5. Reset (Optional)
- **Back to Original**: Click "Reset" to restore the original image
- **Start Over**: Useful for trying different settings

## Technical Details

### Browser Compatibility
- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Canvas API**: Uses HTML5 Canvas for image processing
- **File API**: Modern file handling with drag & drop support

### Image Processing
- **Client-Side**: All processing happens in your browser (no server required)
- **Privacy**: Your images never leave your device
- **Performance**: Optimized algorithms for fast processing
- **Memory Efficient**: Handles large images without performance issues

### Background Removal Algorithm
The background removal uses a combination of:
- **Threshold Detection**: Identifies very light or dark areas as potential backgrounds
- **Edge Detection**: Preserves areas with significant color variation
- **Boundary Analysis**: Keeps pixels near image edges and areas with color changes
- **Transparency**: Converts background pixels to transparent

## File Structure

```
Resize_my_image/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Getting Started

1. **Download/Clone**: Get all files in the project directory
2. **Open**: Open `index.html` in any modern web browser
3. **Start Using**: Upload an image and begin processing!

No installation, setup, or internet connection required after initial load.

## Browser Requirements

- **JavaScript**: Must be enabled
- **Canvas Support**: Required for image processing
- **File API**: Required for file uploads
- **Modern Browser**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+

## Privacy & Security

- **Local Processing**: All image processing happens in your browser
- **No Uploads**: Images are never sent to external servers
- **No Tracking**: No analytics or tracking code included
- **Open Source**: Transparent code for security verification

## Troubleshooting

### Image Won't Load
- Check file format (JPG, PNG, GIF, WebP supported)
- Ensure file isn't corrupted
- Try a different image file

### Background Removal Not Working Well
- Use images with clear subject/background separation
- Ensure good lighting and contrast
- Try different images for better results

### Save Not Working
- Check browser download settings
- Ensure pop-up blockers are disabled
- Try right-clicking the save button

### Performance Issues
- Close other browser tabs
- Use smaller images for faster processing
- Update to latest browser version

## Future Enhancements

Potential features for future versions:
- **AI-Powered Background Removal**: Integration with advanced AI services
- **Batch Processing**: Process multiple images at once
- **More Formats**: Support for additional image formats
- **Advanced Filters**: Apply filters and effects
- **Cloud Storage**: Optional cloud backup and sharing

## Contributing

This is an open-source project. Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## License

This project is open source and available under the MIT License.

---

**Enjoy using the Image Resizer & Background Remover!** 🎉
