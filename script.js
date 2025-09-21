// QuickSoum Guide JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth animations and interactions
    const card = document.querySelector('.quicksoum-card');
    
    // Add a subtle pulse effect on logo hover
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Add loading state handling for logo
    if (logo) {
        logo.addEventListener('error', function() {
            // If logo fails to load, hide it gracefully
            this.style.display = 'none';
            console.log('Logo could not be loaded from: assets/Images/logo.png');
        });
        
        logo.addEventListener('load', function() {
            console.log('QuickSoum logo loaded successfully');
        });
    }
    
    // Add click effect to card
    if (card) {
        card.addEventListener('click', function(e) {
            // Don't trigger ripple if clicking on buttons
            if (e.target.closest('.download-btn')) {
                return;
            }
            
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(193, 144, 42, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
            
            this.style.position = 'relative';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    }
    
    // Add functionality to download buttons
    const pdfBtn = document.querySelector('.pdf-btn');
    const demoBtn = document.querySelector('.demo-btn');
    
    if (pdfBtn) {
        pdfBtn.addEventListener('click', function() {
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Check if PDF exists and download
            const pdfPath = 'assets/PDF/QuickSoum-Guide.pdf';
            downloadFile(pdfPath, 'QuickSoum-Support.pdf');
        });
    }
    
    if (demoBtn) {
        demoBtn.addEventListener('click', function() {
            // Add visual feedback
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Check if demo video exists and download
            const demoPath = 'assets/VIDEO/QuickSoum-Demo.mp4';
            downloadFile(demoPath, 'QuickSoum-Demo.mp4');
        });
    }
    
    // Function to handle file downloads
    function downloadFile(filePath, fileName) {
        const link = document.createElement('a');
        link.href = filePath;
        link.download = fileName;
        link.style.display = 'none';
        
        // Check if file exists
        fetch(filePath, { method: 'HEAD' })
            .then(response => {
                if (response.ok) {
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                } else {
                    showNotification('Fichier non trouvé: ' + fileName, 'error');
                }
            })
            .catch(error => {
                showNotification('Erreur lors du téléchargement: ' + fileName, 'error');
                console.error('Download error:', error);
            });
    }
    
    // Function to show notifications
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#dc3545' : '#C1902A'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 1000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
});

// Add ripple animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
