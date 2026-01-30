// Dropdown functionality
          const dropdown = document.getElementById('navigationDropdown');
        const dropdownTrigger = dropdown.querySelector('.dropdown-trigger');
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');
        const dropdownItems = dropdown.querySelectorAll('.dropdown-item');
        const currentPageDisplay = document.querySelector('.current-page');

        dropdownTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });

        // Handle dropdown item selection
        dropdownItems.forEach(item => {
            item.addEventListener('click', (e) => {
                
                // Remove active class from all items
                dropdownItems.forEach(i => i.classList.remove('active'));
                
                // Add active class to clicked item
                item.classList.add('active');
                
                // Update current page display
                const pageName = item.textContent;
                currentPageDisplay.textContent = pageName;
                
                // Update page icon based on selection
                const icons = {
                    'Dashboard': '📊',
                    'Products': '📦',
                    'Inventory': '📋',
                    'Sales': '💰',
                    'Customers': '👥',
                    'Suppliers': '🏭',
                    'Reports': '📈',
                    'Settings': '⚙️',
                    'Team': '👨‍💼'
                };
                
                currentPageDisplay.style.setProperty('--icon', `"${icons[pageName] || '📊'}"`);
                
                // Close dropdown
                dropdown.classList.remove('active');
            });
        });

        // Enhanced search functionality
        const searchInput = document.querySelector('.search-input');
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            if (searchTerm.length > 2) {
                // Here you would typically filter results
                console.log('Searching for:', searchTerm);
            }
        });

        // Add some nice animations on load
        window.addEventListener('load', () => {
            const cards = document.querySelectorAll('.card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    card.style.transition = 'all 0.6s ease';
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                }, index * 100);
            });
        });
