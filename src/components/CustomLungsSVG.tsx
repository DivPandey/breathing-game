/**
 * Custom Lungs SVG Component
 * 
 * Instructions:
 * 1. Replace the paths below with your custom lung SVG paths
 * 2. Make sure your lung paths have IDs: "left-lung" and "right-lung"
 * 3. The paths will automatically get:
 *    - Gradient fill animation (url(#lungGradient))
 *    - Scale animation (expand/contract)
 *    - Glow effect during hold phase
 * 
 * Example structure:
 * - Left lung path should have id="left-lung"
 * - Right lung path should have id="right-lung"
 * - You can add other elements (trachea, etc.) without IDs
 */

import { motion } from 'framer-motion';

interface CustomLungsSVGProps {
  phase: 'inhale' | 'hold' | 'exhale' | 'idle';
  fillProgress: number;
  glowOpacity: number;
}

export const CustomLungsSVG = ({ phase, glowOpacity }: CustomLungsSVGProps) => {
  return (
    <>
      {/* Replace these paths with your custom lung SVG */}
      
      {/* Left Lung - MUST have id="left-lung" */}
      <motion.path
        id="left-lung"
        d="M 180 120 C 150 130 130 160 125 200 C 120 240 130 280 145 320 C 160 360 170 400 175 430 C 178 450 175 465 170 475 C 165 480 160 478 155 470 C 150 460 145 440 140 420 C 135 380 130 340 125 300 C 120 260 115 220 120 180 C 130 140 150 120 180 120 Z"
        fill="url(#lungGradient)"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2.5"
        opacity={glowOpacity}
        filter={phase === 'hold' ? 'url(#glow)' : 'none'}
        transition={{ duration: 0.3 }}
      />
      
      {/* Right Lung - MUST have id="right-lung" */}
      <motion.path
        id="right-lung"
        d="M 332 120 C 362 130 382 160 387 200 C 392 240 382 280 367 320 C 352 360 342 400 337 430 C 334 450 337 465 342 475 C 347 480 352 478 357 470 C 362 460 367 440 372 420 C 377 380 382 340 387 300 C 392 260 397 220 392 180 C 382 140 362 120 332 120 Z"
        fill="url(#lungGradient)"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2.5"
        opacity={glowOpacity}
        filter={phase === 'hold' ? 'url(#glow)' : 'none'}
        transition={{ duration: 0.3 }}
      />
      
      {/* Other elements (trachea, etc.) - no ID needed */}
      <motion.path
        d="M 240 80 L 272 80 L 272 120 L 240 120 Z"
        fill="rgba(255, 255, 255, 0.2)"
        stroke="rgba(255, 255, 255, 0.4)"
        strokeWidth="2"
      />
    </>
  );
};

