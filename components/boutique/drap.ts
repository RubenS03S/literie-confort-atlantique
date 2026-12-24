// Un drap de satin balaie l'écran entre deux univers. WebGL pur, 3 Ko : il se crée à la demande et s'efface après.
const FS = `precision highp float;varying vec2 v;uniform float L,ar,t;uniform vec3 c;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float f(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.3;a*=.5;}return s;}
float H(vec2 q){float w=n(vec2(q.x*.9+3.,q.y*.75)+t*.18)+.45*n(vec2(q.x*2.1,q.y*1.3+5.)-t*.1);float g=q.x*5.6+w*5.2+q.y*.9;float a=1.-abs(sin(g*.5));a=a*a*.9+sin(g*1.7+w*3.)*.16+(1.-abs(sin(g*1.35+w*4.+1.7)))*.18;return a*.15;}
void main(){vec2 p=vec2(v.x*ar,v.y);float A=.42;vec2 q=vec2(dot(p,vec2(cos(A),sin(A))),dot(p,vec2(-sin(A),cos(A))));float M=ar*cos(A)+sin(A);q.x/=M;float l=L-q.x;
float e1=l+(f(vec2(q.y*2.1,t*.5))-.5)*.42+sin(q.y*5.+t*2.)*.035;float W=1.62;float e2=W-l+(f(vec2(q.y*1.7+9.,t*.4))-.5)*.42;
float a=smoothstep(0.,.012,e1)*smoothstep(0.,.012,e2);if(a<.003)discard;
vec2 s=vec2((q.x-L)*M,q.y);float d=.012;float x=H(s);vec3 N=normalize(vec3((x-H(s+vec2(d,0.)))/d,(x-H(s+vec2(0.,d)))/d,1.));
float ed=min(e1,e2);N.xy+=normalize(vec2(e1<e2?1.:-1.,.2))*exp(-ed*16.)*1.1;N=normalize(N);
vec3 Lg=normalize(vec3(-.55,.6,.62)),V=vec3(0,0,1),R=normalize(Lg+V);float df=dot(N,Lg)*.5+.5;float sp=pow(max(dot(N,R),0.),34.)*.85+pow(max(dot(N,R),0.),7.)*.3;
vec3 col=c*(.30+.95*df*df)+mix(vec3(1.),c,.25)*sp*.62;col*=.82+.18*smoothstep(-.10,.10,x);col*=1.-.35*exp(-ed*26.);
gl_FragColor=vec4(pow(col,vec3(.92))*a,a);}`;
const lisse = (x: number) => x * x * (3 - 2 * x);

/** Passe le drap ; `milieu` est appelé quand l'écran est entièrement couvert. */
export function passerDrap(boite: HTMLElement, couleur: [number, number, number], milieu: () => void, duree = 620): Promise<void> {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    milieu();
    return Promise.resolve();
  }
  const cv = document.createElement("canvas");
  cv.className = "drap";
  cv.ariaHidden = "true";
  const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) {
    milieu();
    return Promise.resolve();
  }
  const r = boite.getBoundingClientRect(),
    k = Math.min(1.5, devicePixelRatio || 1, Math.sqrt(1.4e6 / (r.width * r.height)));
  cv.width = r.width * k;
  cv.height = r.height * k;
  boite.append(cv);
  const sh = (t: number, s: string) => {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      return o;
    },
    pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}"));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
    cv.remove();
    milieu();
    return Promise.resolve();
  }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(pr, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(pr, "a"), 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(pr, n);
  gl.viewport(0, 0, cv.width, cv.height);
  gl.uniform1f(u("ar"), cv.width / cv.height);
  gl.uniform3f(u("c"), ...couleur);
  const uL = u("L"),
    uT = u("t");
  return new Promise((fin) => {
    const t0 = performance.now();
    let fait = false;
    const pas = (t: number) => {
      const x = Math.min(1, (t - t0) / duree);
      gl.uniform1f(uL, -0.3 + 3.2 * (0.7 * x + 0.3 * lisse(x)));
      gl.uniform1f(uT, x * 0.9);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!fait && x >= 0.5) {
        fait = true;
        milieu();
      }
      if (x < 1) requestAnimationFrame(pas);
      else {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        cv.remove();
        fin();
      }
    };
    requestAnimationFrame(pas);
  });
}
