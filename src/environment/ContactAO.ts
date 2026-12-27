import {
  DepthTexture, HalfFloatType, Matrix4, NoBlending, ShaderMaterial, Vector2,
  WebGLRenderTarget, type WebGLRenderer, type Scene, type PerspectiveCamera,
} from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// 复用主场景深度，采样半径以米计。透明背景仍由页面绘制。
export class ContactAO {
  private size = new Vector2();
  private target = new WebGLRenderTarget(1, 1, {
    type: HalfFloatType, depthTexture: new DepthTexture(1, 1), samples: 4,
  });
  private material = new ShaderMaterial({
    blending: NoBlending, depthTest: false, depthWrite: false,
    uniforms: {
      beauty: { value: this.target.texture }, depths: { value: this.target.depthTexture },
      inverseProjection: { value: new Matrix4() }, resolution: { value: this.size },
    },
    vertexShader: `
      varying vec2 coord;
      void main(){ coord=uv; gl_Position=vec4(position.xy,0.,1.); }
    `,
    fragmentShader: `
      varying vec2 coord;
      uniform sampler2D beauty, depths;
      uniform mat4 inverseProjection;
      uniform vec2 resolution;
      vec3 reconstruct(vec2 p,float d){
        vec4 v=inverseProjection*vec4(p*2.-1.,d*2.-1.,1.);
        return v.xyz/v.w;
      }
      vec3 sampleView(vec2 p){ return reconstruct(p,texture2D(depths,p).r); }
      vec3 tangent(vec3 p,vec2 stepUV){
        vec3 a=sampleView(coord+stepUV)-p, b=p-sampleView(coord-stepUV);
        return abs(a.z)<abs(b.z)?a:b;
      }
      float occlusion(float depth){
        vec3 p=reconstruct(coord,depth);
        vec3 dx=tangent(p,vec2(1./resolution.x,0.));
        vec3 dy=tangent(p,vec2(0.,1./resolution.y));
        vec3 normal=cross(dx,dy);
        if(dot(normal,normal)<1.e-15) return 0.;
        normal=normalize(normal);
        float scale=-resolution.y/(2.*p.z*inverseProjection[1][1]);
        float radius=clamp(0.62*scale,5.,110.);
        float sum=0.;
        for(int i=0;i<28;i++){
          float f=(float(i)+0.5)/28.;
          float angle=float(i)*2.399963;
          vec2 delta=round(vec2(cos(angle),sin(angle))*(1.+radius*f*f));
          vec3 v=sampleView(coord+delta/resolution)-p;
          float dist=max(length(v),0.0001);
          sum+=max(0.,(dot(normal,v)-0.0025)/dist-0.055)*(1.-smoothstep(0.09,0.68,dist));
        }
        return min(0.68,3.05*sum/28.);
      }
      void main(){
        vec4 c=texture2D(beauty,coord);
        float depth=texture2D(depths,coord).r;
        if(depth<1.) c.rgb*=1.-occlusion(depth);
        gl_FragColor=vec4(c.rgb/max(c.a,0.001),c.a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb*=c.a;
      }
    `,
  });
  private quad = new FullScreenQuad(this.material);

  render(renderer: WebGLRenderer, scene: Scene, camera: PerspectiveCamera): void {
    renderer.getDrawingBufferSize(this.size);
    this.target.setSize(this.size.x, this.size.y);
    this.material.uniforms.inverseProjection.value.copy(camera.projectionMatrixInverse);
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.info.autoReset = false;
    this.quad.render(renderer);
    renderer.info.autoReset = true;
  }

  dispose(): void {
    this.target.dispose();
    this.material.dispose();
    this.quad.dispose();
  }
}
