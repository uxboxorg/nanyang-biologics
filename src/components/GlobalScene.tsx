import * as React from "react";
import * as THREE from "three";

export function GlobalScene() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;

    /* SCENE */
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xE1E9F0, 15, 80);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 22;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    /* PARTICLE TEXTURE (Glass Ball Style) */
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 64;
    glowCanvas.height = 64;
    const ctx = glowCanvas.getContext("2d");
    if (ctx) {
      // Main sphere body with a "glassy" gradient
      const gradient = ctx.createRadialGradient(24, 24, 4, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255,255,255,1)");   // Specular highlight
      gradient.addColorStop(0.3, "rgba(255,255,255,0.6)"); // Mid-tone
      gradient.addColorStop(0.9, "rgba(255,255,255,0.2)"); // Edge transparency
      gradient.addColorStop(1, "rgba(255,255,255,0)");     // Outer edge
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(32, 32, 30, 0, Math.PI * 2);
      ctx.fill();

      // Subtle rim light for definition
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(32, 32, 29, 0, Math.PI * 2);
      ctx.stroke();
    }
    const glowTexture = new THREE.CanvasTexture(glowCanvas);

    /* HELIX PARAMETERS */
    const radius = 5.5; // Larger radius to fill space
    const height = 60;  // Taller helix
    const turns = 10;   // Slightly fewer turns for better visibility at larger scale
    const points = 300; // More points for the taller height

    /* MATERIAL */
    const atomMaterial = new THREE.PointsMaterial({
      size: 0.55, // Slightly larger for better detail
      map: glowTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending, // Normal blending for better "solid" feel
      vertexColors: true,
      opacity: 0.9
    });

    function createStrand(offset: number) {
      const positions = new Float32Array(points * 3);
      const colors = new Float32Array(points * 3);

      for (let i = 0; i < points; i++) {
        const t = i / (points - 1);
        const angle = t * Math.PI * 2 * turns + offset;

        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = (t * height) - height / 2;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        const color = new THREE.Color(offset === 0 ? "#648CA6" : "#F2C7B5");
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      return new THREE.Points(geo, atomMaterial);
    }

    const strandA = createStrand(0);
    const strandB = createStrand(Math.PI);

    scene.add(strandA);
    scene.add(strandB);

    /* BASE PAIRS */
    const bondMaterial = new THREE.LineBasicMaterial({
      color: 0xbfd4df,
      opacity: 0.5,
      transparent: true
    });

    const bonds = new THREE.Group();

    for (let i = 0; i < points; i += 8) {
      const t = i / (points - 1);
      const angle = t * Math.PI * 2 * turns;
      const y = (t * height) - height / 2;

      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;

      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;

      const p1 = new THREE.Vector3(x1, y, z1);
      const p2 = new THREE.Vector3(x2, y, z2);

      const geo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
      const line = new THREE.Line(geo, bondMaterial);
      bonds.add(line);
    }

    scene.add(bonds);

    /* AMBIENT PARTICLES */
    const starGeo = new THREE.BufferGeometry();
    const starCount = 400;
    const starPos = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 100;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 100;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }

    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.12,
      color: "#c7d6df",
      transparent: true,
      opacity: 0.5
    });

    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    /* MOUSE INTERACTION */
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 6;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 3;
    };

    /* SCROLL ZOOM */
    let scrollProgress = 0;

    const handleScroll = () => {
      scrollProgress = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    /* ANIMATION */
    let time = 0;
    let frameId: number;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      time += 0.003;

      /* rotation */
      const rotationSpeed = 0.002 + scrollProgress * 0.01;
      strandA.rotation.y += rotationSpeed;
      strandB.rotation.y += rotationSpeed;
      bonds.rotation.y += rotationSpeed;
      
      // Reset other rotations to keep it spinning only around its vertical axis
      strandA.rotation.x = 0;
      strandB.rotation.x = 0;
      bonds.rotation.x = 0;
      
      strandA.rotation.z = 0;
      strandB.rotation.z = 0;
      bonds.rotation.z = 0;

      /* floating */
      const float = Math.sin(time) * 0.7;
      strandA.position.y = float;
      strandB.position.y = float;
      bonds.position.y = float;

      /* camera zoom */
      camera.position.z = 22 - scrollProgress * 16; // Reverting to zoomed-in position

      /* mouse parallax & right-side positioning */
      const xOffset = -8 * (1 - scrollProgress); // Reverting to previous offset
      camera.position.x += (xOffset + mouseX - camera.position.x) * 0.03;
      camera.position.y += (-mouseY - camera.position.y) * 0.03;

      camera.lookAt(0, 0, 0);

      /* blur simulation via fog */
      const fog = scene.fog as THREE.Fog;
      fog.near = 10 + scrollProgress * 10;
      fog.far = 60 - scrollProgress * 20;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" 
    />
  );
}
