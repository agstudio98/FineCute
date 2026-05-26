import { Injectable, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as THREE from 'three';

@Injectable({
  providedIn: 'root'
})
export class ThreeBackgroundService implements OnDestroy {
  private renderer?: THREE.WebGLRenderer;
  private scene?: THREE.Scene;
  private camera?: THREE.PerspectiveCamera;
  private animationId?: number;
  private particles?: THREE.Points;
  private platformId = inject(PLATFORM_ID);
  
  private mouseX = 0;
  private mouseY = 0;
  private targetX = 0;
  private targetY = 0;
  private windowHalfX = 0;
  private windowHalfY = 0;

  init(container: HTMLElement) {
    if (!isPlatformBrowser(this.platformId)) return;

    this.windowHalfX = window.innerWidth / 2;
    this.windowHalfY = window.innerHeight / 2;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x000000, 0.001);

    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 3000);
    this.camera.position.z = 1000;

    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Clear container before adding
    while(container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(this.renderer.domElement);

    // Create elegant particles
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const sizes = [];

    for (let i = 0; i < 2000; i++) {
      const x = (Math.random() - 0.5) * 2000;
      const y = (Math.random() - 0.5) * 2000;
      const z = (Math.random() - 0.5) * 2000;
      vertices.push(x, y, z);
      sizes.push(Math.random() * 2);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));

    // Custom shader for glowing soft particles
    const material = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0x8b4513) },
        time: { value: 0.0 }
      },
      vertexShader: `
        attribute float size;
        varying vec3 vPosition;
        uniform float time;
        void main() {
          vPosition = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z) * (1.0 + sin(time + position.x)*0.5);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float alpha = (0.5 - dist) * 2.0;
          gl_FragColor = vec4(color, alpha * 0.4);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);

    const animate = () => {
      this.animationId = requestAnimationFrame(animate);
      
      this.targetX = this.mouseX * 0.5;
      this.targetY = this.mouseY * 0.5;

      if (this.camera) {
        this.camera.position.x += (this.targetX - this.camera.position.x) * 0.05;
        this.camera.position.y += (-this.targetY - this.camera.position.y) * 0.05;
        this.camera.lookAt(this.scene!.position);
      }

      if (this.particles) {
        const time = Date.now() * 0.00005;
        this.particles.rotation.y = time * 0.5;
        this.particles.rotation.x = time * 0.2;
        (this.particles.material as THREE.ShaderMaterial).uniforms['time'].value = time * 20.0;
      }
      
      this.renderer?.render(this.scene!, this.camera!);
    };

    animate();

    window.addEventListener('resize', this.onResize);
    document.addEventListener('mousemove', this.onMouseMove);
  }

  updateColor(colorHex: number) {
    if (this.particles) {
        const color = new THREE.Color(colorHex);
        (this.particles.material as THREE.ShaderMaterial).uniforms['color'].value = color;
    }
  }

  private onMouseMove = (event: MouseEvent) => {
    this.mouseX = event.clientX - this.windowHalfX;
    this.mouseY = event.clientY - this.windowHalfY;
  };

  private onResize = () => {
    if (isPlatformBrowser(this.platformId) && this.camera && this.renderer) {
      this.windowHalfX = window.innerWidth / 2;
      this.windowHalfY = window.innerHeight / 2;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
  };

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      if (this.animationId) {
        cancelAnimationFrame(this.animationId);
      }
      window.removeEventListener('resize', this.onResize);
      document.removeEventListener('mousemove', this.onMouseMove);
    }
    this.renderer?.dispose();
  }
}
