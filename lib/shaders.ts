export const vertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  
  void main() {
    vUv = uv;
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;
  varying vec3 vPosition;
  
  void main() {
    vec2 uv = vUv;
    
    // Animated noise pattern
    float noise = sin(uv.x * 10.0 + uTime) * sin(uv.y * 10.0 + uTime) * 0.5 + 0.5;
    
    // Gradient background
    vec3 color1 = vec3(0.1, 0.1, 0.2);
    vec3 color2 = vec3(0.2, 0.1, 0.3);
    vec3 color = mix(color1, color2, noise);
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

export const createShaderMaterial = (uniforms: Record<string, { value: any }>) => ({
  vertexShader,
  fragmentShader,
  uniforms: {
    uTime: { value: 0 },
    uResolution: {
      value: typeof window !== "undefined"
        ? [window.innerWidth, window.innerHeight]
        : [1920, 1080],
    },
    ...uniforms,
  },
});

export const waveShader = {
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vPosition;
    uniform float uTime;
    
    void main() {
      vUv = uv;
      vec3 pos = position;
      pos.z += sin(pos.x * 2.0 + uTime) * 0.1;
      vPosition = pos;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    varying vec3 vPosition;
    uniform float uTime;
    
    void main() {
      vec2 uv = vUv;
      float wave = sin(uv.x * 10.0 + uTime * 2.0) * 0.5 + 0.5;
      vec3 color = vec3(0.2, 0.3, 0.5) * wave;
      gl_FragColor = vec4(color, 1.0);
    }
  `,
};

