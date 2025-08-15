class ImageResizer {
    constructor() {
        this.originalImage = null;
        this.currentImage = null;
        this.canvas = document.getElementById('previewCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.originalWidth = 0;
        this.originalHeight = 0;
        this.isProcessing = false;
        
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // File upload
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => fileInput.click());
        uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
        uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        fileInput.addEventListener('change', this.handleFileSelect.bind(this));

        // Controls
        document.getElementById('resizeBtn').addEventListener('click', this.resizeImage.bind(this));
        document.getElementById('saveBtn').addEventListener('click', this.saveImage.bind(this));
        document.getElementById('resetBtn').addEventListener('click', this.resetImage.bind(this));
        document.getElementById('removeBackground').addEventListener('click', this.removeBackground.bind(this));

        // Aspect ratio maintenance
        const widthInput = document.getElementById('width');
        const heightInput = document.getElementById('height');
        const maintainAspect = document.getElementById('maintainAspect');

        widthInput.addEventListener('input', () => {
            if (maintainAspect.checked && this.originalWidth && this.originalHeight) {
                const ratio = this.originalHeight / this.originalWidth;
                heightInput.value = Math.round(widthInput.value * ratio);
            }
        });

        heightInput.addEventListener('input', () => {
            if (maintainAspect.checked && this.originalWidth && this.originalHeight) {
                const ratio = this.originalWidth / this.originalHeight;
                widthInput.value = Math.round(heightInput.value * ratio);
            }
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        document.getElementById('uploadArea').classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        document.getElementById('uploadArea').classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        document.getElementById('uploadArea').classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.loadImage(files[0]);
        }
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.loadImage(file);
        }
    }

    loadImage(file) {
        if (!file.type.startsWith('image/')) {
            this.showNotification('Please select a valid image file.', 'error');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                this.originalImage = img;
                this.currentImage = img;
                this.originalWidth = img.width;
                this.originalHeight = img.height;
                
                this.displayImage();
                this.showControls();
                this.updateImageInfo();
                
                // Set default values
                document.getElementById('width').value = img.width;
                document.getElementById('height').value = img.height;
                
                this.showNotification('Image loaded successfully!', 'success');
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    displayImage() {
        if (!this.currentImage) return;

        const maxWidth = 600;
        const maxHeight = 400;
        
        let displayWidth = this.currentImage.width;
        let displayHeight = this.currentImage.height;

        // Scale down if too large for preview
        if (displayWidth > maxWidth || displayHeight > maxHeight) {
            const ratio = Math.min(maxWidth / displayWidth, maxHeight / displayHeight);
            displayWidth *= ratio;
            displayHeight *= ratio;
        }

        this.canvas.width = displayWidth;
        this.canvas.height = displayHeight;

        // Clear canvas
        this.ctx.clearRect(0, 0, displayWidth, displayHeight);
        
        // Draw image
        this.ctx.drawImage(this.currentImage, 0, 0, displayWidth, displayHeight);
    }

    showControls() {
        document.getElementById('controlsSection').style.display = 'block';
        document.getElementById('previewSection').style.display = 'block';
    }

    updateImageInfo() {
        if (!this.currentImage) return;

        const info = document.getElementById('imageInfo');
        const fileSize = this.getFileSize();
        info.innerHTML = `
            <strong>Current Size:</strong> ${this.currentImage.width} × ${this.currentImage.height} pixels<br>
            <strong>Original Size:</strong> ${this.originalWidth} × ${this.originalHeight} pixels<br>
            <strong>File Size:</strong> ${fileSize}
        `;
    }

    getFileSize() {
        // This is an approximation since we don't have the actual file size
        const pixels = this.currentImage.width * this.currentImage.height;
        const bytes = pixels * 4; // 4 bytes per pixel (RGBA)
        
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    async resizeImage() {
        if (!this.currentImage || this.isProcessing) return;

        const width = parseInt(document.getElementById('width').value);
        const height = parseInt(document.getElementById('height').value);

        if (!width && !height) {
            this.showNotification('Please enter at least one dimension.', 'error');
            return;
        }

        this.isProcessing = true;
        this.showNotification('Resizing image...', 'info');

        try {
            const resizedImage = await this.createResizedImage(width, height);
            this.currentImage = resizedImage;
            this.displayImage();
            this.updateImageInfo();
            this.showNotification('Image resized successfully!', 'success');
        } catch (error) {
            this.showNotification('Error resizing image: ' + error.message, 'error');
        } finally {
            this.isProcessing = false;
        }
    }

    createResizedImage(targetWidth, targetHeight) {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // Calculate dimensions
            let finalWidth = targetWidth;
            let finalHeight = targetHeight;

            if (!targetWidth && targetHeight) {
                // Only height specified
                const ratio = this.currentImage.width / this.currentImage.height;
                finalWidth = Math.round(targetHeight * ratio);
            } else if (targetWidth && !targetHeight) {
                // Only width specified
                const ratio = this.currentImage.height / this.currentImage.width;
                finalHeight = Math.round(targetWidth * ratio);
            }

            canvas.width = finalWidth;
            canvas.height = finalHeight;

            // Use high-quality image smoothing
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';

            ctx.drawImage(this.currentImage, 0, 0, finalWidth, finalHeight);

            const img = new Image();
            img.onload = () => resolve(img);
            img.src = canvas.toDataURL('image/png');
        });
    }

    async removeBackground() {
        if (!this.currentImage || this.isProcessing) return;

        this.isProcessing = true;
        const removeBtn = document.getElementById('removeBackground');
        const progressBar = document.getElementById('progressBar');
        const progressFill = document.getElementById('progressFill');

        removeBtn.disabled = true;
        progressBar.style.display = 'block';

        try {
            this.showNotification('Removing background... This may take a moment.', 'info');

            // Simulate progress
            let progress = 0;
            const progressInterval = setInterval(() => {
                progress += Math.random() * 20;
                if (progress > 90) progress = 90;
                progressFill.style.width = progress + '%';
            }, 200);

            // Use a simple background removal technique
            const processedImage = await this.simpleBackgroundRemoval();
            
            clearInterval(progressInterval);
            progressFill.style.width = '100%';

            this.currentImage = processedImage;
            this.displayImage();
            this.updateImageInfo();
            
            setTimeout(() => {
                progressBar.style.display = 'none';
                progressFill.style.width = '0%';
            }, 1000);

            this.showNotification('Background removed successfully!', 'success');
        } catch (error) {
            this.showNotification('Error removing background: ' + error.message, 'error');
        } finally {
            this.isProcessing = false;
            removeBtn.disabled = false;
        }
    }

    simpleBackgroundRemoval() {
        return new Promise((resolve) => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            canvas.width = this.currentImage.width;
            canvas.height = this.currentImage.height;

            ctx.drawImage(this.currentImage, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            // Simple edge detection and background removal
            // This is a basic implementation - for production, consider using AI services
            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];

                // Simple threshold-based background removal
                // Remove very light or very dark pixels (likely background)
                const brightness = (r + g + b) / 3;
                const isEdge = this.isEdgePixel(data, i, canvas.width, canvas.height);

                if (brightness > 240 || brightness < 20 || !isEdge) {
                    data[i + 3] = 0; // Make transparent
                }
            }

            ctx.putImageData(imageData, 0, 0);

            const img = new Image();
            img.onload = () => resolve(img);
            img.src = canvas.toDataURL('image/png');
        });
    }

    isEdgePixel(data, index, width, height) {
        const x = (index / 4) % width;
        const y = Math.floor((index / 4) / width);

        // Check if pixel is near edges or has significant color variation
        if (x < 10 || x > width - 10 || y < 10 || y > height - 10) {
            return true;
        }

        // Check for color variation in surrounding pixels
        const neighbors = [
            index - 4, index + 4, // vertical
            index - width * 4, index + width * 4 // horizontal
        ];

        const currentR = data[index];
        const currentG = data[index + 1];
        const currentB = data[index + 2];

        for (const neighborIndex of neighbors) {
            if (neighborIndex >= 0 && neighborIndex < data.length) {
                const neighborR = data[neighborIndex];
                const neighborG = data[neighborIndex + 1];
                const neighborB = data[neighborIndex + 2];

                const diff = Math.abs(currentR - neighborR) + 
                           Math.abs(currentG - neighborG) + 
                           Math.abs(currentB - neighborB);

                if (diff > 50) {
                    return true;
                }
            }
        }

        return false;
    }

    saveImage() {
        if (!this.currentImage) {
            this.showNotification('No image to save.', 'error');
            return;
        }

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        canvas.width = this.currentImage.width;
        canvas.height = this.currentImage.height;

        ctx.drawImage(this.currentImage, 0, 0);

        // Create download link
        const link = document.createElement('a');
        link.download = `resized_image_${Date.now()}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        this.showNotification('Image saved successfully!', 'success');
    }

    resetImage() {
        if (!this.originalImage) return;

        this.currentImage = this.originalImage;
        this.displayImage();
        this.updateImageInfo();

        // Reset form values
        document.getElementById('width').value = this.originalWidth;
        document.getElementById('height').value = this.originalHeight;

        this.showNotification('Image reset to original.', 'info');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '600',
            zIndex: '1000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '300px',
            wordWrap: 'break-word'
        });

        // Set background color based on type
        const colors = {
            success: '#4CAF50',
            error: '#f44336',
            info: '#2196F3',
            warning: '#ff9800'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ImageResizer();
});
