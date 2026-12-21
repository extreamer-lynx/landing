// Two independent WebGL scenes. Neither requires access to the background image.
(() => {
  const motion = document.querySelector("#motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const buttons = [...document.querySelectorAll(".discipline button")];
  let moving = !reduced.matches,
    shape = 0;
  const scenes = [];
  const skyVertex = `
 attribute vec2 position;
 varying vec2 uv;
 void main(){
   gl_Position=vec4(position,0.,1.);
   uv=vec2(position.x*.5+.5,.5-position.y*.5);
 }`;
  const skyFragment = `
 precision highp float;
 varying vec2 uv;
 uniform float time;
 uniform vec2 mouse;
 float hash(vec2 p){
   vec3 p3=fract(vec3(p.xyx)*.1031);
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
 }
 float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);
   f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
 }
 float band(float x,float a,float b){
   return smoothstep(a,a+.003,x)*(1.-smoothstep(b-.003,b,x));
 }
 void main(){
   // Coordinates in the original panorama keep the lights inside the window at every width.
   vec2 st=vec2(.42,.05)+uv*vec2(.48,.61);
   vec2 p=(st-vec2(.664,.440))*vec2(2.19858,1.);
   float pane=band(st.x,.431,.606)+band(st.x,.616,.756)+band(st.x,.763,.883);
   float horizon=.416-.095*smoothstep(.724,.80,st.x)-.22*smoothstep(.845,.885,st.x);
   float sky=pane*band(st.y,.063,horizon);
   vec2 grid=p*vec2(75.,75.);
   float seed=hash(floor(grid));
   float stars=step(.91,seed)*(.68+.32*sin(seed*645.+time*2.))*(1.-smoothstep(.015,.11,length(fract(grid)-.5)));
   vec3 glow=stars*vec3(.75,.90,1.);
   // Ribbons of light, drawn behind the window mullions.
   for(int i=0;i<3;i++){
     float f=float(i);
     float a=p.x+.055*mouse.x+f*.052;
     float y=p.y+.232+.072*sin(a*9.+time*.23)+.026*sin(a*18.-time*.35)+f*.033+mouse.y*.035;
     float ray=noise(vec2(a*130.+time*.6,f+time*.34));
     float curtain=exp(-abs(y)*19.)*(.38+ray*.62)+.35*exp(-abs(y)*180.);
     glow+=mix(vec3(.05,.97,.95),vec3(.65,.32,1.),.5+.5*sin(a*8.+time*.3))*curtain*.46;
   }
   float phase=fract(time*.105+.16);
   vec2 streak=p-vec2(.51-phase*2.,-.364+phase*.79);
   float trail=exp(-abs(streak.y+streak.x*.395)*680.)*band(streak.x,-.004,.22)*exp(-streak.x*12.);
   glow+=vec3(.74,.9,1.)*trail;
   glow*=sky*(1.-smoothstep(.805,.882,st.x))*(1.-smoothstep(horizon-.065,horizon,st.y));
   float alpha=clamp(max(max(glow.r,glow.g),glow.b),0.,1.);
   gl_FragColor=vec4(min(glow,vec3(1.)),alpha);
 }`;
  const cloudVertex = `
 precision highp float;
 attribute vec3 startPoint,endPoint;
 uniform float time, blend, size, dark;
 uniform vec2 aspect, mouse;
 varying vec3 color;
 varying float opacity;
 mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 void main(){
   vec3 p=mix(startPoint,endPoint,blend);
   p.xz=rotate(time*.22+mouse.x*.85+.42)*p.xz;
   p.yz=rotate(-.34+sin(time*.37)*.2+mouse.y*.8)*p.yz;
   float scale=3.8/(4.-p.z);
   gl_Position=vec4(p.xy*scale*aspect,0.,1.);
   gl_PointSize=size*(1.3+p.z*.8);
   float u=smoothstep(-.72,.75,p.y+.4*p.x+.12*sin(p.z*6.+time));
   color=mix(vec3(.32,.68,1.),vec3(1.,.45,.18),u);
   color=mix(color,vec3(1.,.92,.7),smoothstep(.3,.9,p.z));
   color*=.55+.45*dark;
   opacity=.64+p.z*.42;
 }`;
  const cloudFragment = `
 precision mediump float;
 varying vec3 color;
 varying float opacity;
 void main(){
   float a=(1.-smoothstep(.15,.5,length(gl_PointCoord-.5)))*opacity;
   gl_FragColor=vec4(color*a,a);
 }`;

  // Sample a torus knot, a stack of rings, a rippled sheet, a sphere and a coil.
  function geometry(index) {
    const points = [];
    const tau = Math.PI * 2,
      { sin, cos } = Math;
    for (let i = 0; i < 176; i++)
      for (let j = 0; j < 56; j++) {
        const u = (i / 176) * tau,
          v = (j / 56) * tau;
        const tube = 0.132 * cos(v),
          height = 0.132 * sin(v);
        if (index === 0) {
          const r = 0.52 + 0.23 * cos(3 * u) + tube;
          points.push(
            r * cos(2 * u),
            r * sin(2 * u),
            0.31 * sin(3 * u) + height,
          );
        } else if (index === 1) {
          const r = 0.59 + 0.1 * cos(v * 3);
          points.push(
            r * cos(u),
            0.38 * (Math.floor((3 * j) / 56) - 1) + 0.13 * sin(3 * v),
            r * sin(u),
          );
        } else if (index === 2) {
          points.push(
            (u / Math.PI - 1) * 0.68,
            (v / Math.PI - 1) * 0.68,
            0.22 * sin(u * 1.6 + v) * cos(v * 0.9),
          );
        } else if (index === 3) {
          const a = v / 2,
            r = 0.73 + 0.06 * sin(6 * u + v * 4);
          points.push(r * cos(u) * sin(a), r * cos(a), r * sin(u) * sin(a));
        } else {
          const a = u * 2.1 + Math.PI * (j % 2),
            r = 0.44 + 0.076 * cos(2 * v);
          points.push(
            r * cos(a),
            0.225 * (u - Math.PI) + 0.09 * sin(2 * v),
            r * sin(a),
          );
        }
      }
    return new Float32Array(points);
  }
  function build(canvas, cloud) {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      depth: false,
      antialias: false,
      premultipliedAlpha: true,
    });
    if (!gl) return null;
    const program = gl.createProgram();
    function compile(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    compile(gl.VERTEX_SHADER, cloud ? cloudVertex : skyVertex);
    compile(gl.FRAGMENT_SHADER, cloud ? cloudFragment : skyFragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const loc = (name) => gl.getUniformLocation(program, name);
    const uniforms = Object.fromEntries(
      ["mouse", "time", "size", "dark", "blend", "aspect"].map((name) => [
        name,
        loc(name),
      ]),
    );
    function attribute(name, dim) {
      const id = gl.getAttribLocation(program, name),
        buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(id);
      gl.vertexAttribPointer(id, dim, gl.FLOAT, false, 0, 0);
      return (data) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      };
    }
    let shapeId = shape,
      from,
      to,
      setStart,
      setEnd,
      progress = 1;
    if (cloud) {
      from = to = geometry(shape);
      setStart = attribute("startPoint", 3);
      setEnd = attribute("endPoint", 3);
      setStart(from);
      setEnd(to);
      gl.enable(gl.BLEND);
    } else attribute("position", 2)(new Float32Array([-1, -1, 3, -1, -1, 3]));
    let x = 0,
      y = 0,
      px = 0,
      py = 0,
      t = 0;
    const area = cloud ? canvas : document.querySelector(".opening");
    area.addEventListener("pointermove", (e) => {
      const box = area.getBoundingClientRect();
      px = (e.clientX - box.left) / box.width - 0.5;
      py = (e.clientY - box.top) / box.height - 0.5;
    });
    area.addEventListener("pointerleave", () => {
      px = py = 0;
    });
    let dirty = true;
    const resize = new ResizeObserver(() => {
      dirty = true;
      refresh();
    });
    resize.observe(canvas);
    return {
      canvas,
      visible: false,
      draw(dt) {
        if (gl.isContextLost()) return;
        if (dirty) {
          const ratio = Math.min(
            window.devicePixelRatio,
            1.6,
            (cloud ? 1000 : 1120) / canvas.clientWidth,
          );
          canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
          canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
          gl.viewport(0, 0, canvas.width, canvas.height);
          dirty = false;
        }
        t += dt;
        x += (px - x) * Math.min(1, dt * 6);
        y += (py - y) * Math.min(1, dt * 6);
        gl.uniform1f(uniforms.time, t);
        gl.uniform2f(uniforms.mouse, x, y);
        if (cloud) {
          const dark = document.documentElement.classList.contains("dark");
          gl.blendFunc(gl.ONE, dark ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
          gl.clear(gl.COLOR_BUFFER_BIT);
          if (shapeId !== shape) {
            const mix = progress * progress * (3 - 2 * progress);
            from = from.map((v, i) => v + (to[i] - v) * mix);
            to = geometry(shape);
            setStart(from);
            setEnd(to);
            shapeId = shape;
            progress = 0;
          }
          progress = moving ? Math.min(1, progress + dt * 1.35) : 1;
          gl.uniform1f(
            uniforms.blend,
            progress * progress * (3 - 2 * progress),
          );
          gl.uniform1f(uniforms.size, Math.max(1.3, canvas.width / 249));
          gl.uniform1f(uniforms.dark, +dark);
          gl.uniform2f(
            uniforms.aspect,
            Math.min(1, canvas.height / canvas.width),
            Math.min(1, canvas.width / canvas.height),
          );
          gl.drawArrays(gl.POINTS, 0, from.length / 3);
        } else {
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
      },
    };
  }
  let frame = 0,
    last = 0;
  function refresh() {
    if (frame || document.hidden || !scenes.some((s) => s.visible)) return;
    frame = requestAnimationFrame(render);
  }
  function render(now) {
    frame = 0;
    if (moving && now - last < 32) {
      refresh();
      return;
    }
    const dt = moving ? Math.min(0.07, (now - last) / 1000) : 0;
    last = now;
    for (const scene of scenes) if (scene.visible) scene.draw(dt);
    if (moving) refresh();
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const scene = scenes.find((s) => s.canvas === entry.target);
      if (scene) scene.visible = entry.isIntersecting;
    }
    refresh();
  });
  function setMotion(value) {
    moving = value;
    document.documentElement.classList.toggle("paused", !moving);
    motion.setAttribute("aria-pressed", moving);
    refresh();
  }
  motion.onclick = () => setMotion(!moving);
  reduced.addEventListener("change", () => setMotion(!reduced.matches));
  document.addEventListener("visibilitychange", refresh);
  document.querySelector("#theme").addEventListener("click", refresh);
  // The sticky stage stays in normal document flow. Wheel, keyboard and touch
  // all use the same scroll position, including when returning from below.
  const work = document.querySelector("#work");
  const stage = work.querySelector(".work-stage");
  const meter = work.querySelector(".work-meter i");
  const panels = buttons.map((button) =>
    document.getElementById(button.getAttribute("aria-controls")),
  );
  const number = (value) => String(value).padStart(2, "0");
  const lastStep = buttons.length - 1;
  work.querySelector("#total-steps").textContent = number(buttons.length);
  work.style.setProperty("--steps", lastStep);
  function selectStep(index) {
    if (shape === index) return;
    shape = index;
    buttons.forEach((item, j) => {
      item.setAttribute("aria-expanded", index === j);
      panels[j].hidden = index !== j;
    });
    work.querySelector("#current-step").textContent = number(index + 1);
    refresh();
  }
  let travel = 0,
    overhang = 0,
    scrollFrame = 0;
  function followScroll() {
    scrollFrame = 0;
    const offset = -work.getBoundingClientRect().top - overhang;
    const progress = Math.max(0, Math.min(1, offset / travel));
    selectStep(Math.round(progress * lastStep));
    meter.style.transform = "scaleX(" + progress + ")";
  }
  function measureWork() {
    // Allow tall copy to scroll into view before pinning on short screens.
    overhang = Math.max(0, stage.offsetHeight - window.innerHeight);
    stage.style.top = -overhang + "px";
    travel = Math.max(1, work.clientHeight - stage.offsetHeight);
    followScroll();
  }
  function queueScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(followScroll);
  }
  buttons.forEach((button, i) => {
    button.onclick = () => {
      const top = window.scrollY + work.getBoundingClientRect().top;
      // Move directly to this stop so a click never flashes intermediate panels.
      window.scrollTo({
        top: top + overhang + (travel * i) / lastStep,
        behavior: "instant",
      });
      followScroll();
    };
  });
  const layout = new ResizeObserver(measureWork);
  layout.observe(work);
  layout.observe(stage);
  window.addEventListener("resize", measureWork);
  window.addEventListener("scroll", queueScroll, { passive: true });
  window.addEventListener("pageshow", measureWork);
  measureWork();
  for (const id of ["sky", "cloud"]) {
    const canvas = document.getElementById(id);
    let scene;
    try {
      scene = build(canvas, id === "cloud");
    } catch (error) {
      console.warn(error);
    }
    if (!scene) {
      document.documentElement.classList.add("no-" + id);
      continue;
    }
    scenes.push(scene);
    observer.observe(canvas);
    canvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      scene.visible = false;
    });
    canvas.addEventListener("webglcontextrestored", () => {
      const restored = build(canvas, id === "cloud");
      Object.assign(scene, restored, { visible: true });
      refresh();
    });
  }
  motion.hidden = !scenes.length;
  setMotion(moving);
})();
