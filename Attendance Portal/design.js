document.addEventListener('DOMContentLoaded', function() {
            const tabs = document.querySelectorAll('.tab');
            
            tabs.forEach(tab => {
                tab.addEventListener('click', function() {
                    
                    tabs.forEach(t => t.classList.remove('active'));
                    
                    
                    this.classList.add('active');
                    
                    
                });
            });
            
            
            const scannerPlaceholder = document.querySelector('.scanner-placeholder');
            scannerPlaceholder.addEventListener('click', function() {
                alert('Scanner activated! In a real application, this would open a camera view for scanning QR codes.');
            });
        });