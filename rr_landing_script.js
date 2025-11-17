document.addEventListener('DOMContentLoaded', () => {
    const heroCanvas = document.getElementById('hero-canvas');
    if (!heroCanvas) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas: heroCanvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 2);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1, 100);
    pointLight.position.set(0, 0, 10);
    scene.add(pointLight);

    let logo; // Declare logo here

    // Central glowing object
    const fontLoader = new THREE.FontLoader();
    fontLoader.load('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/fonts/helvetiker_regular.typeface.json', function (font) {
        const textGeometry = new THREE.TextGeometry('RR', {
            font: font,
            size: 1.5,
            height: 0.2,
            curveSegments: 12,
            bevelEnabled: true,
            bevelThickness: 0.03,
            bevelSize: 0.02,
            bevelOffset: 0,
            bevelSegments: 5
        });
        textGeometry.center();

        const logoMaterial = new THREE.MeshStandardMaterial({
            color: 0xFFD700,
            emissive: 0xFFD700,
            emissiveIntensity: 0.5,
            metalness: 1,
            roughness: 0.4
        });

        logo = new THREE.Mesh(textGeometry, logoMaterial); // Assign here
        scene.add(logo);
    });

    // Surrounding network rings
    const rings = new THREE.Group();
    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x00BFFF,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });

    for (let i = 0; i < 5; i++) {
        const ringGeometry = new THREE.TorusGeometry(2 + i * 0.3, 0.02, 16, 100);
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = Math.random() * Math.PI;
        ring.rotation.y = Math.random() * Math.PI;
        rings.add(ring);
    }
    scene.add(rings);

    // Floating particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 5000;
    const posArray = new Float32Array(particlesCnt * 3);

    for (let i = 0; i < particlesCnt * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: 0x00BFFF
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);

        if (logo) {
            logo.rotation.x += 0.001;
            logo.rotation.y += 0.001;
        }

        rings.rotation.y += 0.002;
        rings.rotation.x -= 0.001;

        particlesMesh.rotation.y += 0.0005;

        renderer.render(scene, camera);
    }

    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Scroll animations
    const sections = document.querySelectorAll('.content-section');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Testimonial slider
    const slider = document.querySelector('.testimonial-slider');
    const testimonials = document.querySelectorAll('.testimonial-card');
    let currentIndex = 0;

    function showNextTestimonial() {
        testimonials[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % testimonials.length;
        testimonials[currentIndex].classList.add('active');
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    setInterval(showNextTestimonial, 5000);

    // 3D Service Cards
    function initServiceCard3D(canvasId, modelType) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        const pointLight = new THREE.PointLight(0xffffff, 0.5);
        pointLight.position.set(2, 2, 2);
        scene.add(pointLight);

        let model;
        const material = new THREE.MeshStandardMaterial({ color: 0x00BFFF, metalness: 0.8, roughness: 0.2 });

        if (modelType === 'shield') {
            const shieldShape = new THREE.Shape();
            shieldShape.moveTo(0, 1.5);
            shieldShape.bezierCurveTo(0.5, 1.3, 1, 0.5, 1, 0);
            shieldShape.lineTo(1, -1);
            shieldShape.lineTo(0, -1.5);
            shieldShape.lineTo(-1, -1);
            shieldShape.lineTo(-1, 0);
            shieldShape.bezierCurveTo(-1, 0.5, -0.5, 1.3, 0, 1.5);
            const extrudeSettings = { depth: 0.2, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1 };
            const geometry = new THREE.ExtrudeGeometry(shieldShape, extrudeSettings);
            model = new THREE.Mesh(geometry, material);
        } else if (modelType === 'wifi') {
            model = new THREE.Group();
            for (let i = 0; i < 3; i++) {
                const torus = new THREE.Mesh(new THREE.TorusGeometry(0.5 + i * 0.3, 0.05, 16, 100), material);
                torus.rotation.x = -Math.PI / 2;
                model.add(torus);
            }
        } else {
            const lockBody = new THREE.Mesh(new THREE.BoxGeometry(1, 0.8, 0.3), material);
            const lockShackle = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.1, 16, 100, Math.PI), material);
            lockShackle.position.y = 0.4;
            model = new THREE.Group();
            model.add(lockBody);
            model.add(lockShackle);
        }
        scene.add(model);

        function animate() {
            requestAnimationFrame(animate);
            model.rotation.x += 0.01;
            model.rotation.y += 0.01;
            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        });
    }

    initServiceCard3D('service-canvas-1', 'shield');
    initServiceCard3D('service-canvas-2', 'wifi');
    initServiceCard3D('service-canvas-3', 'lock');

    // 3D "Why Us" Icons
    function initWhyUsIcon3D(canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
        camera.position.z = 3;

        const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);

        const light = new THREE.PointLight(0xffffff, 1, 100);
        light.position.set(0, 0, 5);
        scene.add(light);

        const checkmarkShape = new THREE.Shape();
        checkmarkShape.moveTo(-0.8, -0.2);
        checkmarkShape.lineTo(-0.3, -0.7);
        checkmarkShape.lineTo(0.7, 0.7);
        checkmarkShape.lineTo(0.6, 0.8);
        checkmarkShape.lineTo(-0.3, -0.6);
        checkmarkShape.lineTo(-0.9, 0);
        checkmarkShape.lineTo(-0.8, -0.2);

        const extrudeSettings = { depth: 0.2, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1 };
        const geometry = new THREE.ExtrudeGeometry(checkmarkShape, extrudeSettings);
        const material = new THREE.MeshStandardMaterial({ color: 0x00BFFF, metalness: 0.8, roughness: 0.2 });
        const checkmark = new THREE.Mesh(geometry, material);
        scene.add(checkmark);

        function animate() {
            requestAnimationFrame(animate);
            checkmark.rotation.y += 0.02;
            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        });
    }

    initWhyUsIcon3D('why-us-canvas-1');
    initWhyUsIcon3D('why-us-canvas-2');
    initWhyUsIcon3D('why-us-canvas-3');
});
