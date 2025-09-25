'use client';
import { useEffect, useRef } from 'react';
import { Application } from '@splinetool/runtime';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const app = new Application(canvasRef.current!);
    app.load('/scene.splinecode'); // Make sure this file exists in /public
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100vw', height: '100vh', display: 'block' }} />;
}
//original code 
// import Spline from '@splinetool/react-spline/next';
// export default function Home() {
//   return (
// 	<main>
// 	  <Spline
// 		scene="scene.splinecode"
// 		wasmPath="/"
// 	  />
// 	</main>
//   );
// }
