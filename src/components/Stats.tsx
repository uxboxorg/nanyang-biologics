import * as React from "react";
import { motion, useSpring, useTransform, animate } from "motion/react";
import * as THREE from "three";

function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = React.useState(0);
  const ref = React.useRef(null);
  const isInView = React.useRef(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView.current) {
          isInView.current = true;
          animate(0, value, {
            duration: 2,
            ease: "easeOut",
            onUpdate: (latest) => setDisplayValue(latest),
          });
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{displayValue.toFixed(1)}{suffix}</span>;
}

export function MoleculeCanvas() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const updateSize = () => {
      const parent = canvasRef.current?.parentElement;
      if (parent) {
        renderer.setSize(parent.clientWidth, parent.clientHeight);
        camera.aspect = parent.clientWidth / parent.clientHeight;
        camera.updateProjectionMatrix();
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    const tiltGroup = new THREE.Group();
    tiltGroup.rotation.z = -Math.PI / 3.2;
    tiltGroup.rotation.x = 0.25;
    scene.add(tiltGroup);

    const group = new THREE.Group();
    tiltGroup.add(group);

    const neuralTeal = new THREE.Color("#648CA6");
    const biologicalPulse = new THREE.Color("#F2C7B5");
    const rungColor = new THREE.Color("#b8c9d6");

    const turns = 2.1;
    const pointsCount = 52;
    const helixRadius = 1.05;
    const helixHeight = 4.6;

    const strandMatA = new THREE.MeshPhysicalMaterial({
      color: neuralTeal,
      metalness: 0.15,
      roughness: 0.35,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
    });
    const strandMatB = new THREE.MeshPhysicalMaterial({
      color: biologicalPulse,
      metalness: 0.15,
      roughness: 0.35,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
    });
    const atomGeo = new THREE.SphereGeometry(0.14, 28, 28);

    const posA: THREE.Vector3[] = [];
    const posB: THREE.Vector3[] = [];
    for (let i = 0; i < pointsCount; i++) {
      const t = i / (pointsCount - 1);
      const angle = t * Math.PI * 2 * turns;
      const y = (t - 0.5) * helixHeight;
      const a = new THREE.Vector3(Math.cos(angle) * helixRadius, y, Math.sin(angle) * helixRadius);
      const b = new THREE.Vector3(Math.cos(angle + Math.PI) * helixRadius, y, Math.sin(angle + Math.PI) * helixRadius);
      posA.push(a);
      posB.push(b);

      const atomA = new THREE.Mesh(atomGeo, strandMatA);
      atomA.position.copy(a);
      group.add(atomA);

      const atomB = new THREE.Mesh(atomGeo, strandMatB);
      atomB.position.copy(b);
      group.add(atomB);
    }

    const curveA = new THREE.CatmullRomCurve3(posA);
    const curveB = new THREE.CatmullRomCurve3(posB);
    const tubeA = new THREE.Mesh(
      new THREE.TubeGeometry(curveA, 200, 0.035, 10, false),
      new THREE.MeshBasicMaterial({ color: neuralTeal, transparent: true, opacity: 0.55 })
    );
    const tubeB = new THREE.Mesh(
      new THREE.TubeGeometry(curveB, 200, 0.035, 10, false),
      new THREE.MeshBasicMaterial({ color: biologicalPulse, transparent: true, opacity: 0.55 })
    );
    group.add(tubeA);
    group.add(tubeB);

    const rungMat = new THREE.MeshBasicMaterial({ color: rungColor, transparent: true, opacity: 0.5 });
    const rungGeo = new THREE.CylinderGeometry(0.025, 0.025, 1, 8);
    for (let i = 2; i < pointsCount - 2; i += 3) {
      const a = posA[i];
      const b = posB[i];
      const dir = new THREE.Vector3().subVectors(b, a);
      const len = dir.length();
      const rung = new THREE.Mesh(rungGeo, rungMat);
      rung.scale.set(1, len, 1);
      rung.position.copy(a).add(dir.clone().multiplyScalar(0.5));
      rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      group.add(rung);
    }

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf2c7b5, 1.1);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const fill = new THREE.HemisphereLight(0xffffff, 0x4a6478, 0.6);
    scene.add(fill);

    camera.position.set(0, 0, 8);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        group.rotation.y = t * 0.28;
        group.rotation.x = Math.sin(t * 0.18) * 0.12;
      } else {
        group.rotation.y = 0.4;
        group.rotation.x = 0.1;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateSize);
      renderer.dispose();
      atomGeo.dispose();
      rungGeo.dispose();
      strandMatA.dispose();
      strandMatB.dispose();
      rungMat.dispose();
      tubeA.geometry.dispose();
      tubeB.geometry.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 45%, rgba(100,140,166,0.18) 0%, rgba(242,199,181,0.05) 45%, rgba(225,233,240,0) 75%)",
        }}
      />
      <canvas ref={canvasRef} className="relative w-full h-full block" />
    </div>
  );
}

export function DataVizCanvas() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    if (!canvasRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const updateSize = () => {
      const parent = canvasRef.current?.parentElement;
      if (parent) {
        renderer.setSize(parent.clientWidth, parent.clientHeight);
        camera.aspect = parent.clientWidth / parent.clientHeight;
        camera.updateProjectionMatrix();
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    const group = new THREE.Group();
    scene.add(group);

    const teal = new THREE.Color("#648CA6");
    const pulse = new THREE.Color("#F2C7B5");

    const layers = [3, 5, 5, 2];
    const layerSpacing = 1.75;
    const nodeSpacingY = 0.85;
    const totalW = (layers.length - 1) * layerSpacing;

    type Node = { pos: THREE.Vector3; mesh: THREE.Mesh };
    const nodesPerLayer: Node[][] = [];

    const nodeGeo = new THREE.SphereGeometry(0.11, 28, 28);
    const hiddenMat = new THREE.MeshPhysicalMaterial({
      color: teal,
      metalness: 0.1,
      roughness: 0.3,
      clearcoat: 0.7,
      emissive: teal,
      emissiveIntensity: 0.12,
    });
    const outputMat = new THREE.MeshPhysicalMaterial({
      color: pulse,
      metalness: 0.15,
      roughness: 0.3,
      clearcoat: 0.7,
      emissive: pulse,
      emissiveIntensity: 0.25,
    });

    layers.forEach((count, li) => {
      const nodes: Node[] = [];
      const x = li * layerSpacing - totalW / 2;
      const startY = -((count - 1) * nodeSpacingY) / 2;
      for (let ni = 0; ni < count; ni++) {
        const y = startY + ni * nodeSpacingY;
        const mat = li === layers.length - 1 ? outputMat : hiddenMat;
        const mesh = new THREE.Mesh(nodeGeo, mat);
        mesh.position.set(x, y, 0);
        group.add(mesh);
        nodes.push({ pos: mesh.position.clone(), mesh });
      }
      nodesPerLayer.push(nodes);
    });

    type Conn = { curve: THREE.CubicBezierCurve3; line: THREE.Line };
    const conns: Conn[] = [];
    for (let li = 0; li < nodesPerLayer.length - 1; li++) {
      const A = nodesPerLayer[li];
      const B = nodesPerLayer[li + 1];
      for (const a of A) {
        for (const b of B) {
          const c1 = new THREE.Vector3(a.pos.x + layerSpacing * 0.45, a.pos.y, 0);
          const c2 = new THREE.Vector3(b.pos.x - layerSpacing * 0.45, b.pos.y, 0);
          const curve = new THREE.CubicBezierCurve3(a.pos.clone(), c1, c2, b.pos.clone());
          const points = curve.getPoints(28);
          const geo = new THREE.BufferGeometry().setFromPoints(points);
          const mat = new THREE.LineBasicMaterial({
            color: teal,
            transparent: true,
            opacity: 0.16,
          });
          const line = new THREE.Line(geo, mat);
          group.add(line);
          conns.push({ curve, line });
        }
      }
    }

    const pulseCount = 14;
    const pulseGeo = new THREE.SphereGeometry(0.07, 14, 14);
    const pulseMat = new THREE.MeshBasicMaterial({ color: pulse, transparent: true, opacity: 0.95 });
    type Pulse = { mesh: THREE.Mesh; connIdx: number; t: number; speed: number };
    const pulses: Pulse[] = [];
    for (let i = 0; i < pulseCount; i++) {
      const mesh = new THREE.Mesh(pulseGeo, pulseMat);
      group.add(mesh);
      pulses.push({
        mesh,
        connIdx: Math.floor(Math.random() * conns.length),
        t: Math.random(),
        speed: 0.14 + Math.random() * 0.22,
      });
    }

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    const rim = new THREE.DirectionalLight(0xf2c7b5, 0.9);
    rim.position.set(-4, -1, -3);
    scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x4a6478, 0.55));

    camera.position.set(0, 0, 6);

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        group.rotation.y = Math.sin(t * 0.25) * 0.35;
        group.rotation.x = Math.cos(t * 0.18) * 0.08;

        for (const p of pulses) {
          p.t += p.speed * 0.012;
          if (p.t >= 1) {
            p.t = 0;
            p.connIdx = Math.floor(Math.random() * conns.length);
          }
          const pos = conns[p.connIdx].curve.getPoint(p.t);
          p.mesh.position.copy(pos);
          const s = Math.sin(p.t * Math.PI) * 1.1 + 0.35;
          p.mesh.scale.setScalar(s);
        }

        nodesPerLayer.forEach((layer, li) => {
          layer.forEach((n, ni) => {
            const s = 1 + Math.sin(t * 1.6 + li * 0.8 + ni * 0.5) * 0.08;
            n.mesh.scale.setScalar(s);
          });
        });
      } else {
        group.rotation.y = 0.15;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", updateSize);
      renderer.dispose();
      nodeGeo.dispose();
      pulseGeo.dispose();
      hiddenMat.dispose();
      outputMat.dispose();
      pulseMat.dispose();
      conns.forEach((c) => {
        c.line.geometry.dispose();
        (c.line.material as THREE.Material).dispose();
      });
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(70% 60% at 50% 50%, rgba(100,140,166,0.15) 0%, rgba(242,199,181,0.06) 50%, rgba(225,233,240,0) 80%)",
        }}
      />
      <canvas ref={canvasRef} className="relative w-full h-full block" />
    </div>
  );
}

export function Stats() {
  return (
    <section id="stats" className="py-20 lg:py-[120px] border-t border-deep-proton/10 bg-liquid-glass/30 relative overflow-hidden" aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">Platform performance</h2>
      <div className="max-w-[1600px] mx-auto px-6 sm:px-[6vw]">
        {/* Animated Horizontal Divider */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute top-20 lg:top-[120px] left-0 h-[1px] bg-gradient-to-r from-transparent via-neural-teal/30 to-transparent z-0"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-0 relative z-10">
          {/* Left Column - AI-First */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="py-10 lg:pr-16 border-b lg:border-b-0 lg:border-r border-deep-proton/10"
          >
            <div className="font-serif text-[clamp(3rem,5vw,5rem)] text-[#486a85] leading-none mb-2">
              <CountUp value={27} suffix="%" />
            </div>
            <div className="text-xl font-medium mb-8 text-deep-proton">Increased Accuracy</div>
            <p className="text-base leading-relaxed text-deep-proton/70 mb-8">
              Before lab work starts, our proprietary AI model simulates outcomes to select the strongest candidates without costly trial-and-error. After experiments begin, it absorbs data and sharpens its predictions.
            </p>
            <div className="w-full h-[300px] glass-panel mb-8 overflow-hidden relative">
              <MoleculeCanvas />
            </div>
            <div className="text-sm italic text-deep-proton/50 mb-8">
              Source: IEEE Journal of Biomedical and Health Informatics
            </div>
            <ul className="space-y-3">
              {["Over 9 leading prediction models", "Simulated outcomes", "Data-driven sharpening"].map((item, i) => (
                <li key={i} className="relative pl-5 text-deep-proton/80 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-biological-pulse before:rounded-full">
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column - Disruptive */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="py-10 lg:pl-16"
          >
            <div className="font-serif text-[clamp(3rem,5vw,5rem)] text-[#486a85] leading-none mb-2">
              <CountUp value={68.2} suffix="%" />
            </div>
            <div className="text-xl font-medium mb-8 text-deep-proton">Faster Drug Discovery</div>
            <p className="text-base leading-relaxed text-deep-proton/70 mb-8">
              Bypass traditional R&D bottlenecks using AI to streamline the transition from screening to drug candidate optimization. Rapidly develop therapeutics and science-backed nutraceuticals while slashing costs and risks.
            </p>
            <div className="w-full h-[300px] glass-panel mb-8 overflow-hidden relative">
              <DataVizCanvas />
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-white/60 rounded-xl border border-white/70">
                <p className="text-[0.7rem] font-bold text-[#3d5a6f] uppercase tracking-[0.15em] mb-2">Example Breakthrough</p>
                <p className="text-base text-deep-proton leading-relaxed">NB-A002 targeting ILF2, a previously undruggable target.</p>
              </div>
              <ul className="space-y-3">
                {["Faster candidate optimization", "Reduced research costs", "Lower experimental risk"].map((item, i) => (
                  <li key={i} className="relative pl-5 text-deep-proton/80 before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-biological-pulse before:rounded-full">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
