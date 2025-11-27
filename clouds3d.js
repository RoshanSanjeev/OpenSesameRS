// Three.js 3D Cloud Renderer
class Cloud3D {
    constructor(canvasId, questionNumber) {
        this.canvas = document.getElementById(canvasId);
        this.questionNumber = questionNumber;
        this.container = this.canvas.parentElement;

        // Force transparent background immediately
        this.canvas.style.backgroundColor = 'transparent';
        this.canvas.style.background = 'transparent';

        // Don't render until everything is ready
        this.isReady = false;

        this.init();
        this.createCloud();

        // NOW set the size after everything is ready
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.clear();

        // Mark as ready BEFORE starting animation
        this.isReady = true;

        // Start animation loop first
        this.animate();
        this.setupInteraction();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        // Ensure scene background is completely transparent
        this.scene.background = null;

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            45,
            this.canvas.clientWidth / this.canvas.clientHeight,
            0.1,
            1000
        );
        this.camera.position.z = 15;

        // Renderer with full transparency
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true,
            premultipliedAlpha: false,
            preserveDrawingBuffer: true
        });

        // CRITICAL: Set clear color with full transparency
        this.renderer.setClearColor(0x000000, 0);
        this.renderer.autoClear = true;

        // Ensure canvas stays transparent
        this.canvas.style.background = 'transparent';
        this.canvas.style.backgroundColor = 'transparent';

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);

        const backLight = new THREE.DirectionalLight(0xe97451, 0.2);
        backLight.position.set(-5, -3, -5);
        this.scene.add(backLight);
    }

    createCloud() {
        this.cloudGroup = new THREE.Group();

        // Create fluffy cloud using multiple spheres
        const spherePositions = [
            // Base layer (large spheres)
            { x: 0, y: 0, z: 0, scale: 1.8 },
            { x: -1.5, y: 0, z: 0.3, scale: 1.4 },
            { x: 1.5, y: 0, z: 0.3, scale: 1.4 },

            // Top layer (creating puffs)
            { x: -0.8, y: 1.2, z: 0.2, scale: 1.3 },
            { x: 0.8, y: 1.2, z: 0.2, scale: 1.3 },
            { x: 0, y: 1.5, z: 0, scale: 1.1 },

            // Extra puffs for fluffiness
            { x: -2.2, y: 0.3, z: 0.5, scale: 1.0 },
            { x: 2.2, y: 0.3, z: 0.5, scale: 1.0 },
            { x: -1.2, y: 0.8, z: -0.3, scale: 0.9 },
            { x: 1.2, y: 0.8, z: -0.3, scale: 0.9 },

            // Bottom fill
            { x: -0.5, y: -0.6, z: 0.2, scale: 1.0 },
            { x: 0.5, y: -0.6, z: 0.2, scale: 1.0 }
        ];

        // Material for cloud - soft white with slight transparency
        const cloudMaterial = new THREE.MeshPhongMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.95,
            shininess: 5,
            flatShading: false
        });

        // Create each sphere
        spherePositions.forEach(pos => {
            const geometry = new THREE.SphereGeometry(1, 16, 16);
            const sphere = new THREE.Mesh(geometry, cloudMaterial);

            sphere.position.set(pos.x, pos.y, pos.z);
            sphere.scale.setScalar(pos.scale);

            this.cloudGroup.add(sphere);
        });

        // Scale the entire cloud group
        this.cloudGroup.scale.setScalar(1.2);

        this.scene.add(this.cloudGroup);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Only render if ready (cloud is created)
        if (!this.isReady || !this.cloudGroup) {
            return;
        }

        // Static cloud - no animations
        // Just render the scene as-is
        this.renderer.render(this.scene, this.camera);
    }

    setupInteraction() {
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };

        this.container.addEventListener('mouseenter', () => {
            // Slight tilt on hover
            this.cloudGroup.rotation.x = 0.1;
        });

        this.container.addEventListener('mouseleave', () => {
            // Return to normal
            this.cloudGroup.rotation.x = 0;
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                const deltaX = e.clientX - previousMousePosition.x;
                const deltaY = e.clientY - previousMousePosition.y;

                this.cloudGroup.rotation.y += deltaX * 0.01;
                this.cloudGroup.rotation.x += deltaY * 0.01;

                previousMousePosition = { x: e.clientX, y: e.clientY };
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            const width = this.canvas.clientWidth;
            const height = this.canvas.clientHeight;

            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(width, height);
        });
    }
}

// Initialize clouds when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create three 3D clouds
    const cloud1 = new Cloud3D('cloudCanvas1', 1);
    const cloud2 = new Cloud3D('cloudCanvas2', 2);
    const cloud3 = new Cloud3D('cloudCanvas3', 3);

    // Store references for potential use
    window.clouds3D = { cloud1, cloud2, cloud3 };

    // Add click handlers to cloud containers
    const cloudContainers = document.querySelectorAll('.cloud-container');
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('closeBtn');

    cloudContainers.forEach(container => {
        container.addEventListener('click', function() {
            const questionNum = this.getAttribute('data-question');
            openModal(questionNum);
        });
    });

    function openModal(questionNum) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Scroll to the relevant answer card
        setTimeout(() => {
            const targetCard = document.querySelector(`.answer-card[data-question="${questionNum}"]`);
            if (targetCard) {
                targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 300);
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
