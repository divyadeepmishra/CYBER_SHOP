import Spline from '@splinetool/react-spline';

export default function SplineBackground() {
  return (
    <div className="fixed inset-0 z-0 w-full h-full pointer-events-none">
       {/*
          TODO: Replace the scene URL below with your own Spline scene URL.
          can export your scene from Spline (https://spline.design/) -> Export -> Code -> React
       */}
      <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />

      {/* Overlay to ensure text remains readable if the 3D scene is too bright */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />
    </div>
  );
}
