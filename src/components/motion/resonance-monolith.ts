export type ViewMode = "sculpture" | "elevation";

type Mesh = { vbo: WebGLBuffer; nbo: WebGLBuffer; ibo: WebGLBuffer; count: number };
type Draw = {
  mesh: Mesh;
  color: [number, number, number];
  spec: number;
  shiny: number;
  m: Float32Array;
};

const VS = `#version 300 es
in vec3 aPos; in vec3 aNrm;
uniform mat4 uMVP; uniform mat4 uModel;
out vec3 vN; out vec3 vP;
void main(){
  vec4 wp = uModel * vec4(aPos,1.0);
  vP = wp.xyz;
  vN = mat3(uModel) * aNrm;
  gl_Position = uMVP * vec4(aPos,1.0);
}`;

const FS = `#version 300 es
precision highp float;
in vec3 vN; in vec3 vP;
uniform vec3 uColor; uniform vec3 uEye; uniform float uSpec; uniform float uShiny; uniform float uAlpha;
out vec4 o;
void main(){
  vec3 n = normalize(vN);
  vec3 v = normalize(uEye - vP);
  vec3 key = normalize(vec3(0.52,0.78,0.46));
  vec3 rim = normalize(vec3(-0.62,0.28,-0.48));
  vec3 fill = normalize(vec3(-0.34,-0.12,0.72));
  float ndl = max(dot(n,key),0.0);
  float rdf = max(dot(n,rim),0.0);
  float fdf = max(dot(n,fill),0.0);
  vec3 h = normalize(key+v);
  float spec = pow(max(dot(n,h),0.0), uShiny) * uSpec;
  vec3 col = uColor * (0.22 + 0.78*ndl + 0.22*fdf) + vec3(0.78,0.32,0.18)*rdf*0.28 + vec3(1.0,0.93,0.82)*spec;
  o = vec4(col, uAlpha);
}`;

const ident = () => new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);

function mul(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16);
  for (let c=0;c<4;c++) for (let r=0;r<4;r++) {
    o[c*4+r] = a[r]*b[c*4] + a[4+r]*b[c*4+1] + a[8+r]*b[c*4+2] + a[12+r]*b[c*4+3];
  }
  return o;
}

function perspective(fovy: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovy/2), nf = 1/(near-far);
  return new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)*nf,-1, 0,0,2*far*near*nf,0]);
}

function lookAt(ex:number,ey:number,ez:number, tx:number,ty:number,tz:number) {
  let zx=ex-tx, zy=ey-ty, zz=ez-tz;
  const zl=Math.hypot(zx,zy,zz)||1; zx/=zl; zy/=zl; zz/=zl;
  let xx=zz, xy=0, xz=-zx;
  const xl=Math.hypot(xx,xy,xz)||1; xx/=xl; xy/=xl; xz/=xl;
  const yx=zy*xz-zz*xy, yy=zz*xx-zx*xz, yz=zx*xy-zy*xx;
  return new Float32Array([xx,yx,zx,0, xy,yy,zy,0, xz,yz,zz,0, -(xx*ex+xy*ey+xz*ez), -(yx*ex+yy*ey+yz*ez), -(zx*ex+zy*ey+zz*ez), 1]);
}

function trs(px:number,py:number,pz:number, rx:number,ry:number,rz:number, sx=1,sy=1,sz=1) {
  const cx=Math.cos(rx), sxn=Math.sin(rx), cy=Math.cos(ry), syn=Math.sin(ry), cz=Math.cos(rz), szn=Math.sin(rz);
  const r00=cy*cz, r01=sxn*syn*cz-cx*szn, r02=cx*syn*cz+sxn*szn;
  const r10=cy*szn, r11=sxn*syn*szn+cx*cz, r12=cx*syn*szn-sxn*cz;
  const r20=-syn, r21=sxn*cy, r22=cx*cy;
  return new Float32Array([r00*sx,r10*sx,r20*sx,0, r01*sy,r11*sy,r21*sy,0, r02*sz,r12*sz,r22*sz,0, px,py,pz,1]);
}

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src); gl.compileShader(s);
  return s;
}

function upload(gl: WebGL2RenderingContext, pos: number[], nrm: number[], idx: number[]): Mesh {
  const vbo = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, vbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
  const nbo = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, nbo); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(nrm), gl.STATIC_DRAW);
  const ibo = gl.createBuffer()!; gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  return { vbo, nbo, ibo, count: idx.length };
}

function boxMesh(gl: WebGL2RenderingContext) {
  const p:number[]=[], n:number[]=[], i:number[]=[];
  const faces = [
    [0,0,1, 1,0,0, 0,1,0], [0,0,-1, -1,0,0, 0,1,0],
    [0,1,0, 1,0,0, 0,0,-1], [0,-1,0, 1,0,0, 0,0,1],
    [1,0,0, 0,0,-1, 0,1,0], [-1,0,0, 0,0,1, 0,1,0],
  ];
  faces.forEach((f, fi) => {
    const [nx,ny,nz, ux,uy,uz, vx,vy,vz] = f;
    const b = fi*4;
    for (const [su,sv] of [[-1,-1],[1,-1],[1,1],[-1,1]] as const) {
      p.push((nx+ux*su+vx*sv)*0.5, (ny+uy*su+vy*sv)*0.5, (nz+uz*su+vz*sv)*0.5);
      n.push(nx,ny,nz);
    }
    i.push(b,b+1,b+2, b,b+2,b+3);
  });
  return upload(gl, p, n, i);
}

function torusMesh(gl: WebGL2RenderingContext, R: number, r: number, rad=56, tub=18) {
  const p:number[]=[], n:number[]=[], i:number[]=[];
  for (let y=0;y<=rad;y++) {
    const u=y/rad*Math.PI*2, cu=Math.cos(u), su=Math.sin(u);
    for (let x=0;x<=tub;x++) {
      const v=x/tub*Math.PI*2, cv=Math.cos(v), sv=Math.sin(v);
      p.push((R+r*cv)*cu, r*sv, (R+r*cv)*su);
      n.push(cv*cu, sv, cv*su);
    }
  }
  for (let y=0;y<rad;y++) for (let x=0;x<tub;x++) {
    const a=y*(tub+1)+x, b=a+tub+1;
    i.push(a,b,a+1, b,b+1,a+1);
  }
  return upload(gl, p, n, i);
}

function sphereMesh(gl: WebGL2RenderingContext, rad=18, tub=12) {
  const p:number[]=[], n:number[]=[], i:number[]=[];
  for (let y=0;y<=tub;y++) {
    const v=y/tub*Math.PI, sv=Math.sin(v), cv=Math.cos(v);
    for (let x=0;x<=rad;x++) {
      const u=x/rad*Math.PI*2, nx=Math.cos(u)*sv, ny=cv, nz=Math.sin(u)*sv;
      p.push(nx,ny,nz); n.push(nx,ny,nz);
    }
  }
  for (let y=0;y<tub;y++) for (let x=0;x<rad;x++) {
    const a=y*(rad+1)+x, b=a+rad+1;
    i.push(a,b,a+1, b,b+1,a+1);
  }
  return upload(gl, p, n, i);
}

function drawStudioFallback(canvas: HTMLCanvasElement, stage: HTMLElement, viewMode: ViewMode, rotY: number, rotX: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = stage.clientWidth || 540;
  const h = stage.clientHeight || 500;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const cx = w * 0.5, cy = h * 0.5, scale = Math.min(w, h) / 500;
  ctx.save();
  ctx.translate(cx + 18 * scale, cy + 168 * scale);
  ctx.fillStyle = "rgba(6, 5, 4, 0.72)";
  ctx.beginPath(); ctx.ellipse(0, 0, 148 * scale, 32 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  const yaw = rotY, pitch = viewMode === "elevation" ? 0.04 : rotX;
  const rings = [
    { rx: 185, ry: 72, rot: -0.24, color: "#9E3C1D", lw: 10 },
    { rx: 146, ry: 56, rot: 0.18, color: "#B84A27", lw: 12 },
    { rx: 112, ry: 44, rot: -0.14, color: "#B89365", lw: 4 },
  ];
  const strokeRings = (front: boolean) => {
    rings.forEach((r) => {
      ctx.save();
      ctx.translate(cx, cy - 8 * scale);
      ctx.rotate(r.rot * (viewMode === "elevation" ? 0.35 : 1) + yaw * 0.15);
      ctx.strokeStyle = front && r.color === "#9E3C1D" ? "#D97753" : r.color;
      ctx.lineWidth = r.lw * scale;
      ctx.beginPath();
      ctx.ellipse(0, 0, r.rx * scale, r.ry * (viewMode === "elevation" ? 0.42 : 1) * scale, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });
  };
  strokeRings(false);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "#DCD3C7";
  ctx.beginPath(); ctx.moveTo(-125 * scale, 78 * scale); ctx.lineTo(-22 * scale, 118 * scale); ctx.lineTo(-22 * scale, -112 * scale); ctx.lineTo(-125 * scale, -72 * scale); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ECE5DB";
  ctx.beginPath(); ctx.moveTo(28 * scale, 96 * scale); ctx.lineTo(132 * scale, 52 * scale); ctx.lineTo(132 * scale, -108 * scale); ctx.lineTo(28 * scale, -142 * scale); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.12 + pitch * 0.25);
  const monoGrad = ctx.createLinearGradient(-46 * scale, -160 * scale, 46 * scale, 150 * scale);
  monoGrad.addColorStop(0, "#3A332D"); monoGrad.addColorStop(0.5, "#231F1C"); monoGrad.addColorStop(1, "#161412");
  ctx.fillStyle = monoGrad;
  ctx.beginPath(); ctx.moveTo(-42 * scale, -158 * scale); ctx.lineTo(8 * scale, -176 * scale); ctx.lineTo(8 * scale, 152 * scale); ctx.lineTo(-42 * scale, 134 * scale); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#2E2823";
  ctx.beginPath(); ctx.moveTo(8 * scale, -176 * scale); ctx.lineTo(54 * scale, -148 * scale); ctx.lineTo(54 * scale, 130 * scale); ctx.lineTo(8 * scale, 152 * scale); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#C9A172";
  ctx.fillRect(4 * scale, -164 * scale, 6 * scale, 304 * scale);
  ctx.restore();
  strokeRings(true);
}

export function mountResonanceMonolith(canvas: HTMLCanvasElement, stage: HTMLElement, getView: () => ViewMode) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let targetRotY = -0.38, targetRotX = 0.16, currentRotY = targetRotY, currentRotX = targetRotX;
  let targetCamY = 1.35, currentCamY = targetCamY;
  let pointerTiltX = 0, pointerTiltY = 0, isDragging = false, lastX = 0, lastY = 0, frame = 0, t = 0;
  let disposed = false;

  const applyPreset = () => {
    if (getView() === "elevation") { targetRotY = 0.04; targetRotX = 0.02; targetCamY = 0.15; }
    else { targetRotY = -0.38; targetRotX = 0.16; targetCamY = 1.35; }
  };

  const onPointerDown = (e: PointerEvent) => { isDragging = true; lastX = e.clientX; lastY = e.clientY; stage.setPointerCapture(e.pointerId); };
  const onPointerMove = (e: PointerEvent) => {
    const rect = stage.getBoundingClientRect();
    if (isDragging) {
      targetRotY += (e.clientX - lastX) * 0.008;
      targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX; lastY = e.clientY;
    } else if (!reduced) {
      pointerTiltX = (((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.08;
      pointerTiltY = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.12;
    }
  };
  const endDrag = () => { isDragging = false; };
  const onLeave = () => { isDragging = false; pointerTiltX = 0; pointerTiltY = 0; };
  stage.addEventListener("pointerdown", onPointerDown);
  stage.addEventListener("pointermove", onPointerMove);
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", onLeave);

  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: false, powerPreference: "high-performance" });
  if (!gl) {
    const paint = () => drawStudioFallback(canvas, stage, getView(), currentRotY, currentRotX);
    const tick = () => {
      if (disposed) return;
      applyPreset();
      if (!reduced && !isDragging && getView() === "sculpture") targetRotY += 0.0014;
      currentRotY += (targetRotY + pointerTiltY - currentRotY) * 0.08;
      currentRotX += (targetRotX + pointerTiltX - currentRotX) * 0.08;
      paint();
      frame = requestAnimationFrame(tick);
    };
    paint();
    frame = requestAnimationFrame(tick);
    const onResize = () => paint();
    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", endDrag);
      stage.removeEventListener("pointercancel", endDrag);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }

  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog); gl.useProgram(prog);
  const loc = {
    pos: gl.getAttribLocation(prog, "aPos"), nrm: gl.getAttribLocation(prog, "aNrm"),
    mvp: gl.getUniformLocation(prog, "uMVP"), model: gl.getUniformLocation(prog, "uModel"),
    color: gl.getUniformLocation(prog, "uColor"), eye: gl.getUniformLocation(prog, "uEye"),
    spec: gl.getUniformLocation(prog, "uSpec"), shiny: gl.getUniformLocation(prog, "uShiny"), alpha: gl.getUniformLocation(prog, "uAlpha"),
  };
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const box = boxMesh(gl);
  const outer = torusMesh(gl, 2.22, 0.115);
  const mid = torusMesh(gl, 1.74, 0.085);
  const band = torusMesh(gl, 2.02, 0.032);
  const collar = torusMesh(gl, 1.24, 0.036);
  const ball = sphereMesh(gl);

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = stage.clientWidth || 540, h = stage.clientHeight || 500;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener("resize", resize);

  const drawMesh = (mesh: Mesh, model: Float32Array, vp: Float32Array, color: [number,number,number], spec: number, shiny: number, alpha=1) => {
    gl.uniformMatrix4fv(loc.model, false, model);
    gl.uniformMatrix4fv(loc.mvp, false, mul(vp, model));
    gl.uniform3fv(loc.color, color);
    gl.uniform1f(loc.spec, spec);
    gl.uniform1f(loc.shiny, shiny);
    gl.uniform1f(loc.alpha, alpha);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vbo); gl.enableVertexAttribArray(loc.pos); gl.vertexAttribPointer(loc.pos, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.nbo); gl.enableVertexAttribArray(loc.nrm); gl.vertexAttribPointer(loc.nrm, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.ibo);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  };

  const render = () => {
    applyPreset();
    if (!reduced) {
      t += 0.004;
      if (!isDragging && getView() === "sculpture") targetRotY += 0.0014;
    }
    currentRotY += (targetRotY + pointerTiltY - currentRotY) * 0.08;
    currentRotX += (targetRotX + pointerTiltX - currentRotX) * 0.08;
    currentCamY += (targetCamY - currentCamY) * 0.08;

    const aspect = canvas.width / Math.max(1, canvas.height);
    const view = lookAt(0, currentCamY, 9.6, 0, 0.08, 0);
    const proj = perspective(34 * Math.PI/180, aspect, 0.1, 100);
    const vp = mul(proj, view);
    gl.uniform3f(loc.eye, 0, currentCamY, 9.6);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const root = mul(trs(0, 0.08, 0, currentRotX, currentRotY, 0), ident());
    const draws: Draw[] = [];
    const add = (mesh: Mesh, local: Float32Array, color: [number,number,number], spec: number, shiny: number) => {
      draws.push({ mesh, color, spec, shiny, m: mul(root, local) });
    };

    const mono = mul(trs(0,0,0, 0, 0.28, -0.11), ident());
    add(box, mul(mono, trs(0,0,0, 0,0,0, 0.92,3.85,0.56)), [0.10,0.09,0.08], 0.42, 48);
    add(box, mul(mono, trs(0.24,1.48,0.04, 0,0,0, 0.62,0.68,0.62)), [0.62,0.22,0.09], 0.12, 18);
    add(box, mul(mono, trs(0.18,0,0.02, 0,0,0, 0.08,3.92,0.62)), [0.78,0.60,0.39], 0.85, 72);
    add(box, trs(-1.12,-0.22,-0.34, 0,0.36,0, 1.55,2.55,0.16), [0.89,0.85,0.80], 0.06, 10);
    add(box, trs(1.18,0.32,-0.28, 0,-0.42,0, 1.32,2.15,0.14), [0.79,0.75,0.69], 0.05, 10);
    add(box, trs(-0.08,-1.24,0.16, 0,0.22,0, 2.65,0.11,0.92), [0.89,0.85,0.80], 0.06, 10);

    const ringZ1 = reduced ? -0.18 : -0.18 + Math.sin(t) * 0.04;
    const ringZ2 = reduced ? 0.24 : 0.24 - Math.cos(t * 0.85) * 0.04;
    add(outer, trs(0,0,0, Math.PI*0.41, 0.26, ringZ1), [0.62,0.22,0.09], 0.14, 20);
    add(mid, trs(0,0,0, Math.PI*0.56, -0.32, ringZ2), [0.75,0.31,0.17], 0.16, 22);
    add(band, trs(0,0,0, Math.PI*0.34, -0.18, 0.12), [0.78,0.60,0.39], 0.88, 80);
    add(collar, trs(0,-0.32,0, Math.PI*0.48, 0.08, -0.06), [0.78,0.60,0.39], 0.88, 80);
    add(ball, trs(1.78,0.88,0.64, 0,0,0, 0.13,0.13,0.13), [0.62,0.22,0.09], 0.18, 24);
    add(ball, trs(-1.68,-0.62,0.78, 0,0,0, 0.095,0.095,0.095), [0.89,0.85,0.80], 0.08, 12);

    gl.depthMask(false);
    drawMesh(box, mul(root, trs(0.12,-2.28,0.1, 0,0,0, 3.4,0.02,1.7)), vp, [0.03,0.025,0.02], 0, 1, 0.42);
    gl.depthMask(true);
    draws.forEach((d) => drawMesh(d.mesh, d.m, vp, d.color, d.spec, d.shiny));
    if (!disposed) frame = requestAnimationFrame(render);
  };

  render();

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    stage.removeEventListener("pointerdown", onPointerDown);
    stage.removeEventListener("pointermove", onPointerMove);
    stage.removeEventListener("pointerup", endDrag);
    stage.removeEventListener("pointercancel", endDrag);
    stage.removeEventListener("pointerleave", onLeave);
  };
}
