'use client';
import { useEffect, useRef } from 'react';
import { Application } from '@splinetool/runtime';

export default function SplineCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const app = new Application(canvasRef.current!);
    app.load('/scene.splinecode');
  }, []);

  return <canvas ref={canvasRef} />;
}