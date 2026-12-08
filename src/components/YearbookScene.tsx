'use client';

import React, { useEffect, useState, useRef, Suspense } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { useGLTF, useProgress } from '@react-three/drei';
import { Six_Caps } from 'next/font/google';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// পাতলা স্ট্রোকের আলট্রা-টল ও সরু ফন্ট (Thin + Ultra Tall + Tight Spacing)
const ultraThinTallFont = Six_Caps({
  weight: '400',
  subsets: ['latin'],
});

function extractCameraData(obj: THREE.Object3D | undefined) {
  if (!obj) return null;
  obj.updateWorldMatrix(true, true);

  const pos = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  obj.getWorldPosition(pos);
  obj.getWorldQuaternion(quat);

  let fov = 45;
  obj.traverse((child) => {
    if (child instanceof THREE.PerspectiveCamera) {
      fov = child.fov;
    }
  });

  return { pos, quat, fov };
}

function LoaderOverlay() {
  const { progress, active } = useProgress();
  if (!active && progress === 100) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06070a] text-white transition-opacity duration-500">
      <p
        className={`${ultraThinTallFont.className} text-5xl sm:text-6xl tracking-[0.06em] text-[#8f1d1d] mb-3 scale-y-125`}
      >
        SROTOSHOURJO&apos;27
      </p>
      <div className="w-56 h-0.5 bg-neutral-900 overflow-hidden rounded-full">
        <div
          className="h-full bg-[#8f1d1d] transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
        {Math.round(progress)}%
      </p>
    </div>
  );
}

interface SceneContentProps {
  heroTitleRef: React.RefObject<HTMLDivElement | null>;
}

function SceneContent({ heroTitleRef }: SceneContentProps) {
  const { scene, animations } = useGLTF('/models/notebook-final.glb');
  const { camera } = useThree();

  useEffect(() => {
    const addedObjects: THREE.Object3D[] = [];
    const windowBounds = new THREE.Box3();
    let foundWindow = false;
    let deskPos = new THREE.Vector3(0, 1, 0);

    // ১. অরিজিনাল লাইট সেটআপ
    scene.traverse((child) => {
      const name = child.name.toLowerCase();

      if (child instanceof THREE.Light) {
        child.intensity = child.intensity * 0.045;
        if (
          child instanceof THREE.SpotLight ||
          child instanceof THREE.PointLight ||
          child instanceof THREE.DirectionalLight
        ) {
          child.castShadow = true;
          child.shadow.bias = -0.0005;
        }
      }

      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;

        if (name.includes('page')) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          mats.forEach((m) => {
            if (m) m.side = THREE.DoubleSide;
          });
        }

        if (
          name.includes('curtain') ||
          name.includes('window') ||
          name.includes('radiator')
        ) {
          windowBounds.expandByObject(child);
          foundWindow = true;
        }

        if (name.includes('glass') || name.includes('window_pane')) {
          child.castShadow = false;
          if (child.material instanceof THREE.MeshStandardMaterial) {
            child.material.emissive = new THREE.Color('#2a5298');
            child.material.emissiveIntensity = 1.05;
          }
        }

        if (name.includes('lamp') || name.includes('binder')) {
          const box = new THREE.Box3().setFromObject(child);
          box.getCenter(deskPos);
        }
      }
    });

    // ২. মুনলাইট সেটআপ
    const winCenter = new THREE.Vector3();
    if (foundWindow && !windowBounds.isEmpty()) {
      windowBounds.getCenter(winCenter);
    } else {
      winCenter.set(2.5, 1.8, -1.5);
    }

    const inwardDir = deskPos.clone().sub(winCenter).normalize();
    const insideWindowPos = winCenter.clone().add(inwardDir.clone().multiplyScalar(0.8));

    const curtainMoonLight = new THREE.PointLight('#4d88ff', 24, 14, 1.3);
    curtainMoonLight.position.copy(insideWindowPos).add(new THREE.Vector3(0, 0.4, 0));

    const moonBeam = new THREE.SpotLight('#5c94ff', 85, 35, Math.PI / 2.3, 0.85, 1.1);
    moonBeam.position.copy(insideWindowPos).add(new THREE.Vector3(0, 0.8, 0));

    const beamTarget = new THREE.Object3D();
    beamTarget.position.copy(deskPos).add(new THREE.Vector3(0, -0.5, 0));
    moonBeam.target = beamTarget;

    const nightDirectional = new THREE.DirectionalLight('#3b6fd9', 0.85);
    nightDirectional.position.copy(insideWindowPos).add(new THREE.Vector3(0, 2, 0));
    nightDirectional.target = beamTarget;

    scene.add(curtainMoonLight, moonBeam, beamTarget, nightDirectional);
    addedObjects.push(curtainMoonLight, moonBeam, beamTarget, nightDirectional);

    // ৩. ক্যামেরা ডেটা বের করা
    const camStartData = extractCameraData(scene.getObjectByName('Cam_Start'));
    const camMidData = extractCameraData(scene.getObjectByName('Cam_Mid'));
    const camTopDownData = extractCameraData(scene.getObjectByName('Cam_TopDown'));

    if (camStartData) {
      camera.position.copy(camStartData.pos);
      camera.quaternion.copy(camStartData.quat);
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.fov = camStartData.fov;
        camera.near = 0.05;
        camera.far = 5000;
        camera.updateProjectionMatrix();
      }
    }

    // ৪. Blender Shape Key অ্যানিমেশন সেটআপ
    const mixer = new THREE.AnimationMixer(scene);
    let maxDuration = 0;

    animations.forEach((clip) => {
      const action = mixer.clipAction(clip);
      action.play();
      if (clip.duration > maxDuration) {
        maxDuration = clip.duration;
      }
    });

    mixer.setTime(0);

    // ৫. GSAP Master Scroll Timeline
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#scroll-container',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });

      // হিরো টাইটেল অ্যানিমেশন: মাঝখান থেকে উপরের দিকে উঠে মিলিয়ে যাবে
      if (heroTitleRef.current) {
        tl.to(
          heroTitleRef.current,
          {
            y: '-48vh',
            scale: 0.72,
            opacity: 0,
            duration: 1.8,
            ease: 'power2.inOut',
          },
          0
        );
      }

      const animateCameraTo = (
        target: ReturnType<typeof extractCameraData>,
        duration: number,
        position?: number | string
      ) => {
        if (!target) return;

        const startQuat = new THREE.Quaternion();
        let startFov = 45;
        const proxy = { t: 0 };

        tl.to(
          camera.position,
          {
            x: target.pos.x,
            y: target.pos.y,
            z: target.pos.z,
            duration,
            ease: 'power2.inOut',
          },
          position
        ).to(
          proxy,
          {
            t: 1,
            duration,
            ease: 'power2.inOut',
            onStart: () => {
              startQuat.copy(camera.quaternion);
              if (camera instanceof THREE.PerspectiveCamera) {
                startFov = camera.fov;
              }
            },
            onUpdate: () => {
              camera.quaternion.slerpQuaternions(startQuat, target.quat, proxy.t);
              if (camera instanceof THREE.PerspectiveCamera) {
                camera.fov = THREE.MathUtils.lerp(startFov, target.fov, proxy.t);
                camera.updateProjectionMatrix();
              }
            },
          },
          '<'
        );
      };

      if (camMidData) animateCameraTo(camMidData, 2, 0);
      if (camTopDownData) animateCameraTo(camTopDownData, 2);

      if (maxDuration > 0) {
        const animProxy = { time: 0 };
        const safeEndTime = Math.max(0, maxDuration - 0.04);

        tl.to(animProxy, {
          time: safeEndTime,
          duration: 14,
          ease: 'none',
          onUpdate: () => {
            mixer.setTime(animProxy.time);
          },
        });
      }
    });

    return () => {
      ctx.revert();
      mixer.stopAllAction();
      addedObjects.forEach((obj) => scene.remove(obj));
    };
  }, [scene, animations, camera, heroTitleRef]);

  return (
    <>
      <color attach="background" args={['#030610']} />
      <hemisphereLight args={['#3a66bd', '#06080f', 0.3]} />
      <primitive object={scene} />
    </>
  );
}

export default function YearbookScene() {
  const [mounted, setMounted] = useState(false);
  const heroTitleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-screen bg-[#030610]" />;

  return (
    <div id="scroll-container" className="relative w-full h-[1200vh] bg-[#030610]">
      <LoaderOverlay />

      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <Canvas
          shadows
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 0.95,
          }}
        >
          <Suspense fallback={null}>
            <SceneContent heroTitleRef={heroTitleRef} />
          </Suspense>
        </Canvas>

        {/* পাতলা স্ট্রোক, লম্বাটে ও টাইট স্পেসিং ডার্ক রেড টাইপোগ্রাফি */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 sm:px-6">
          <div
            ref={heroTitleRef}
            className="relative flex items-center justify-center text-center select-none will-change-transform"
          >
            <h1
              className={`${ultraThinTallFont.className} font-normal uppercase leading-[0.78] tracking-[-0.015em] bg-gradient-to-b from-[#a32222] via-[#7f1616] to-[#4a0909] bg-clip-text text-transparent drop-shadow-[0_14px_32px_rgba(0,0,0,0.92)] text-[clamp(4.6rem,18.5vw,15.5rem)] scale-y-[1.62]`}
            >
              SROTOSHOURJO&apos;27
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}

useGLTF.preload('/models/notebook-final.glb');