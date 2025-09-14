 // Function to create geometric shapes
        function createGeometricShapes() {
            const container = document.getElementById('geometricContainer');
            
            // Clear existing shapes
            container.innerHTML = '';
            
            // Define colors
            const colors = ['#a7f3d0', '#34d399', '#059669', '#047857'];
            const shapes = [];
            
            // Create triangular and parallelogram patterns
            for (let i = 0; i < 200; i++) {
                const shape = document.createElement('div');
                const isTriangle = Math.random() > 0.5;
                const colorIndex = Math.floor(Math.random() * colors.length);
                const color = colors[colorIndex];
                
                if (isTriangle) {
                    // Create triangle
                    shape.style.width = '0';
                    shape.style.height = '0';
                    const size = Math.random() * 20 + 10;
                    shape.style.borderLeft = `${size}px solid transparent`;
                    shape.style.borderRight = `${size}px solid transparent`;
                    shape.style.borderBottom = `${size * 1.732}px solid ${color}`;
                } else {
                    // Create parallelogram
                    const size = Math.random() * 30 + 15;
                    shape.style.width = `${size}px`;
                    shape.style.height = `${size}px`;
                    shape.style.backgroundColor = color;
                    shape.style.transform = `skew(${Math.random() * 40 - 20}deg) rotate(${Math.random() * 360}deg)`;
                }
                
                // Position randomly
                shape.style.position = 'absolute';
                shape.style.left = `${Math.random() * 100}%`;
                shape.style.top = `${Math.random() * 100}%`;
                shape.style.opacity = Math.random() * 0.8 + 0.2;
                
                // Add animation with random delay
                shape.style.animation = `float ${4 + Math.random() * 4}s ease-in-out ${Math.random() * 2}s infinite`;
                
                container.appendChild(shape);
                shapes.push(shape);
            }
            
            // Create the main "S" shape structure
            createSShape(container);
        }
        
        function createSShape(container) {
            // Create a more defined S-like structure with larger shapes
            const sShapeData = [
                // Top curve
                {x: 70, y: 10, size: 40, color: '#047857'},
                {x: 65, y: 15, size: 35, color: '#059669'},
                {x: 60, y: 20, size: 30, color: '#34d399'},
                {x: 55, y: 25, size: 35, color: '#a7f3d0'},
                
                // Middle section
                {x: 50, y: 35, size: 40, color: '#047857'},
                {x: 45, y: 40, size: 35, color: '#059669'},
                {x: 40, y: 45, size: 30, color: '#34d399'},
                {x: 45, y: 50, size: 35, color: '#a7f3d0'},
                {x: 50, y: 55, size: 40, color: '#047857'},
                
                // Bottom curve
                {x: 55, y: 65, size: 35, color: '#059669'},
                {x: 60, y: 70, size: 30, color: '#34d399'},
                {x: 65, y: 75, size: 35, color: '#a7f3d0'},
                {x: 70, y: 80, size: 40, color: '#047857'},
            ];
            
            sShapeData.forEach((data, index) => {
                const shape = document.createElement('div');
                shape.style.position = 'absolute';
                shape.style.left = `${data.x}%`;
                shape.style.top = `${data.y}%`;
                shape.style.width = `${data.size}px`;
                shape.style.height = `${data.size}px`;
                shape.style.backgroundColor = data.color;
                shape.style.transform = `skew(15deg) rotate(${index * 5}deg)`;
                shape.style.animation = `float ${3 + Math.random() * 2}s ease-in-out ${index * 0.1}s infinite`;
                shape.style.zIndex = '10';
                
                container.appendChild(shape);
            });
        }
        
        // Initialize shapes when page loads
        document.addEventListener('DOMContentLoaded', function() {
            createGeometricShapes();
        });
        
        // Add some interactivity
        document.addEventListener('mousemove', function(e) {
            const shapes = document.querySelectorAll('#geometricContainer > div');
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            shapes.forEach((shape, index) => {
                if (index % 5 === 0) { // Only affect every 5th shape for performance
                    const currentTransform = shape.style.transform;
                    const additionalRotation = (mouseX - 0.5) * 10;
                    const additionalSkew = (mouseY - 0.5) * 5;
                    
                    if (currentTransform.includes('skew')) {
                        shape.style.transform = currentTransform + ` rotate(${additionalRotation}deg)`;
                    }
                }
            });
        });