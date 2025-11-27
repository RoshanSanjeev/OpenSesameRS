// Three.js 3D Student Character - Mii Style
class Student3D {
    constructor() {
        this.canvas = document.getElementById('studentCanvas');

        // Force transparent immediately
        this.canvas.style.backgroundColor = 'transparent';
        this.canvas.style.background = 'transparent';

        this.init();
        this.createStudent();

        // Set size AFTER everything is ready
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.clear();

        this.animate();
        this.setupMouseTracking();
    }

    init() {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = null;

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            45,
            this.canvas.clientWidth / this.canvas.clientHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 0, 10);

        // Renderer with full transparency
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            alpha: true,
            antialias: true,
            premultipliedAlpha: false,
            preserveDrawingBuffer: true
        });

        this.renderer.setClearColor(0x000000, 0);
        this.renderer.autoClear = true;

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6);
        directionalLight.position.set(5, 5, 5);
        this.scene.add(directionalLight);

        const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
        fillLight.position.set(-3, 2, 3);
        this.scene.add(fillLight);
    }

    createStudent() {
        this.studentGroup = new THREE.Group();

        // Create 3D eyeballs that track cursor
        const eyeWhiteMaterial = new THREE.MeshPhongMaterial({
            color: 0xffffff,
            shininess: 30
        });

        const irisMaterial = new THREE.MeshPhongMaterial({
            color: 0x4169e1, // Blue iris
            shininess: 50
        });

        const pupilMaterial = new THREE.MeshBasicMaterial({
            color: 0x000000
        });

        // Left eye group
        this.leftEyeGroup = new THREE.Group();

        // Left eye white
        const leftEyeWhite = new THREE.SphereGeometry(0.3, 32, 32);
        const leftWhiteMesh = new THREE.Mesh(leftEyeWhite, eyeWhiteMaterial);
        this.leftEyeGroup.add(leftWhiteMesh);

        // Left iris
        const leftIrisGeometry = new THREE.SphereGeometry(0.18, 32, 32);
        this.leftIris = new THREE.Mesh(leftIrisGeometry, irisMaterial);
        this.leftIris.position.z = 0.2;
        this.leftEyeGroup.add(this.leftIris);

        // Left pupil
        const leftPupilGeometry = new THREE.SphereGeometry(0.1, 32, 32);
        this.leftPupil = new THREE.Mesh(leftPupilGeometry, pupilMaterial);
        this.leftPupil.position.z = 0.28;
        this.leftEyeGroup.add(this.leftPupil);

        this.leftEyeGroup.position.set(-0.8, 0, 2);
        this.studentGroup.add(this.leftEyeGroup);

        // Right eye group
        this.rightEyeGroup = new THREE.Group();

        // Right eye white
        const rightEyeWhite = new THREE.SphereGeometry(0.3, 32, 32);
        const rightWhiteMesh = new THREE.Mesh(rightEyeWhite, eyeWhiteMaterial);
        this.rightEyeGroup.add(rightWhiteMesh);

        // Right iris
        const rightIrisGeometry = new THREE.SphereGeometry(0.18, 32, 32);
        this.rightIris = new THREE.Mesh(rightIrisGeometry, irisMaterial);
        this.rightIris.position.z = 0.2;
        this.rightEyeGroup.add(this.rightIris);

        // Right pupil
        const rightPupilGeometry = new THREE.SphereGeometry(0.1, 32, 32);
        this.rightPupil = new THREE.Mesh(rightPupilGeometry, pupilMaterial);
        this.rightPupil.position.z = 0.28;
        this.rightEyeGroup.add(this.rightPupil);

        this.rightEyeGroup.position.set(0.8, 0, 2);
        this.studentGroup.add(this.rightEyeGroup);

        // Position the eye group
        this.studentGroup.position.set(0, 0, 0);
        this.scene.add(this.studentGroup);
    }

    setupMouseTracking() {
        this.mouseX = 0;
        this.mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Eye tracking - make eyes follow mouse cursor
        const maxRotation = 0.4;

        if (this.leftIris && this.leftPupil) {
            const targetRotationY = this.mouseX * maxRotation;
            const targetRotationX = -this.mouseY * maxRotation;

            // Smooth eye movement
            this.leftEyeGroup.rotation.y += (targetRotationY - this.leftEyeGroup.rotation.y) * 0.1;
            this.leftEyeGroup.rotation.x += (targetRotationX - this.leftEyeGroup.rotation.x) * 0.1;
        }

        if (this.rightIris && this.rightPupil) {
            const targetRotationY = this.mouseX * maxRotation;
            const targetRotationX = -this.mouseY * maxRotation;

            // Smooth eye movement
            this.rightEyeGroup.rotation.y += (targetRotationY - this.rightEyeGroup.rotation.y) * 0.1;
            this.rightEyeGroup.rotation.x += (targetRotationX - this.rightEyeGroup.rotation.x) * 0.1;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize student when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const student = new Student3D();
    window.student3D = student;
});
