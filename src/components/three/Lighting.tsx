export function Lighting() {
  return (
    <>
      <hemisphereLight args={["#FFF5EA", "#CFC3B6", 1.0]} />
      <ambientLight intensity={0.4} color="#FFF1E6" />
      {/* Soft cinematic key light */}
      <directionalLight
        position={[3.1, 5.0, 4.2]}
        intensity={1.68}
        color="#FFF5E8"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-2}
        shadow-bias={-0.0004}
      />
      {/* Gentle sage bounce fill */}
      <directionalLight position={[-4.0, 2.0, 2.4]} intensity={0.55} color="#DFE2D8" />
      {/* Warm peach rim light to separate dark wavy hair and shoulders */}
      <directionalLight position={[-2.0, 3.8, -3.8]} intensity={1.05} color="#F2D7C6" />
    </>
  );
}
