# Agent Design & Engineering Standards: Awwwards-Level 3D & Modern UI

This workspace is dedicated to building visually stunning, modern, interactive web experiences with an Awwwards-level design standard. All AI agents, engineers, and contributors working in this repository must adhere to the following principles and implementation guidelines:

---

## 1. Visual Aesthetics & Styling (Dark-Mode-First Glassmorphism)
- **Dark-Mode-First Foundation:** Deep obsidian/slate backdrops (`bg-zinc-950` or `bg-slate-950`) paired with subtle radial spotlight gradients and ambient glows (`radial-gradient(circle at center, rgba(..., 0.15), transparent 70%)`).
- **Modern Glassmorphism:**
  - High-blur backdrops: `backdrop-blur-xl` or `backdrop-blur-2xl`.
  - Crisp, translucent borders: subtle `border border-white/10` or `border-white/[0.08]`.
  - Layered surface depth: Translucent card surfaces (`bg-white/[0.03]` to `bg-white/[0.08]`), inner highlight borders (`inset 0 1px 0 0 rgba(255, 255, 255, 0.1)`), and diffused multi-layer drop shadows.
- **Typography & Layout:** Clean neo-grotesque or geometric sans typography, generous white-space, micro-typography with tracked uppercase section labels, and high contrast accents.

---

## 2. Interactive 3D WebGL Scenes (`@react-three/fiber` & `@react-three/drei`)
- **Declarative Three.js Architecture:** Build reusable 3D components using `@react-three/fiber` and `@react-three/drei`.
- **Key Visual Techniques:**
  - Floating & Dynamic Motion: Use `<Float speed={...} rotationIntensity={...} floatIntensity={...}>` for organic, zero-gravity object hovering.
  - Premium Materials: Leverage `<MeshTransmissionMaterial>` for refractive glass, acrylic, and diamond/gem dispersion effects.
  - Realistic Lighting & Ambience: Leverage `<Environment preset="..." />` alongside balanced studio lighting (`ambientLight`, `directionalLight`, `pointLight`).
  - Precise Framing: Control scene depth and field-of-view via `<PerspectiveCamera makeDefault fov={45} position={[0, 0, 5]} />`.
- **Performance & Responsiveness:**
  - **Lazy Loading & Fallbacks:** Always wrap 3D elements inside React `<Suspense fallback={<Loader />}>`.
  - **DPI Optimization:** Always configure `<Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>` to avoid GPU bottlenecks on high-density Retina/4K displays.
  - **Lifecycle Management:** Clean up textures, geometries, and materials on unmount.

---

## 3. Motion, Physics & Micro-Interactions (`framer-motion` & `gsap`)
- **60fps Fluid Motion:**
  - Use `framer-motion` for declarative layout transitions, smooth entrance animations, modal transitions, and interactive 3D tilt cards (leveraging `useMotionValue`, `useSpring`, and `useTransform`).
  - Use `gsap` (with `ScrollTrigger` and timeline sequences) for complex choreographed timelines, pinned scroll sections, and kinetic text reveals.
- **Tangible Micro-Interactions:**
  - Magnetic buttons, cursor trails, smooth hover scaling (`whileHover={{ scale: 1.02 }}`, `whileTap={{ scale: 0.98 }}`), and spring physics configurations (damping: 20-30, stiffness: 200-300).
  - Avoid jarring sudden step transitions; respect `prefers-reduced-motion`.

---

## 4. Code Standards & Utility Stack
- **Styling Utility:** Combine Tailwind classes reliably using `clsx` and `tailwind-merge` (`cn()` utility helper).
- **Icons:** Use `lucide-react` with consistent stroke widths (1.5px to 2px).
- **Maintainability:** Keep 3D scene code modularized in a dedicated `components/canvas/` or `components/3d/` folder, separating canvas containers, scenes, materials, and HUD/UI overlays.

