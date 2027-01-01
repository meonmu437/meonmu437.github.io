// 포스터가 저절로 타들어 가는 연출. 화면에 들어오면 시작하고, 낮/밤 토글으로 되돌릴 수 있다.
(() => {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DURATION = 5200;

  const VERT = 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}';
  const FRAG = `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform float p,t;
    float h(vec2 q){q=fract(q*vec2(123.34,345.45));q+=dot(q,q+34.345);return fract(q.x*q.y);}
    float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fbm(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(q);q=q*2.03+7.1;a*=.5;}return s;}
    void main(){
      vec2 q=vec2(v.x,v.y*1.46);
      // 오른쪽 아래 모서리에서 시작해 번진다
      float d=length(q-vec2(1.05,-.05))/1.85+(fbm(q*3.4)-.5)*.62+(fbm(q*15.)-.5)*.13;
      float e=d-mix(-.35,1.4,p);
      vec3 paper=texture2D(A,v).rgb,under=texture2D(B,v).rgb;
      float flick=.72+.5*n(vec2(q.x*9.+t*1.7,q.y*9.-t*3.1));
      paper=mix(paper,paper*vec3(.62,.4,.22),smoothstep(.17,.03,e));
      paper=mix(paper,vec3(.055,.035,.03),smoothstep(.055,.012,e));
      under*=mix(.22,1.,smoothstep(0.,-.2,e));
      under+=vec3(1.,.34,.07)*.55*smoothstep(-.13,0.,e)*flick;
      vec3 c=mix(under,paper,smoothstep(-.003,.003,e));
      float rim=smoothstep(.02,0.,abs(e));
      c+=vec3(1.5,.62,.16)*rim*flick;
      // 탄 자리 위로 날리는 불티
      vec2 g=vec2(q.x*24.+sin(q.y*7.+t)*.7,q.y*17.-t*3.4);vec2 id=floor(g);
      float s=step(.965,h(id))*smoothstep(.17,.02,length(fract(g)-.5));
      c+=vec3(1.,.5,.14)*s*smoothstep(-.42,-.02,e)*step(e,0.)*1.3;
      gl_FragColor=vec4(c,1.);
    }`;

  function makeBurner(box) {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl', { alpha: false, preserveDrawingBuffer: true });
    if (!gl) return null;
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const prog = gl.createProgram();
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const texture = (img, unit, name) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.uniform1i(gl.getUniformLocation(prog, name), unit);
    };
    try { // 파일을 직접 열면(file://) 이미지를 읽지 못하므로 겹침 전환으로 넘어간다
      texture(box.querySelector('.before'), 0, 'A');
      texture(box.querySelector('.after'), 1, 'B');
    } catch (error) { return null; }
    const uP = gl.getUniformLocation(prog, 'p');
    const uT = gl.getUniformLocation(prog, 't');
    return {
      canvas,
      draw(p, t) {
        const w = Math.min(900, Math.round(box.clientWidth * Math.min(devicePixelRatio || 1, 2)));
        const height = Math.round(w * 1216 / 832);
        if (canvas.width !== w || canvas.height !== height) { canvas.width = w; canvas.height = height; gl.viewport(0, 0, w, height); }
        gl.uniform1f(uP, p); gl.uniform1f(uT, t);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  }

  const posters = [...document.querySelectorAll('[data-burn]')].map((box) => ({ box, name: box.dataset.burn, progress: 0, target: 0, frame: 0, burner: undefined }));

  async function burnTo(poster, target) {
    if (poster.target === target) return;
    poster.target = target;
    const { box } = poster;
    if (poster.burner === undefined && !calm) {
      const images = [...box.querySelectorAll('img')];
      images.forEach((img) => { img.loading = 'eager'; });
      try { await Promise.all(images.map((img) => img.decode())); poster.burner = makeBurner(box); } catch (error) { poster.burner = null; }
    }
    if (!poster.burner) { box.classList.toggle('burnt', poster.target === 1); poster.progress = poster.target; return; }
    if (poster.frame) return; // 이미 타는 중이면 방향만 바꾼다
    box.append(poster.burner.canvas);
    box.classList.add('burn-on');
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(50, now - last); last = now;
      const goal = poster.target;
      poster.progress += (goal ? dt / DURATION : -dt / 1300);
      poster.progress = Math.max(0, Math.min(1, poster.progress));
      poster.burner.draw(poster.progress, now / 1000 % 1000);
      if (poster.progress !== goal) { poster.frame = requestAnimationFrame(step); return; }
      poster.frame = 0;
      box.classList.toggle('burnt', goal === 1);
      requestAnimationFrame(() => { if (!poster.frame) { poster.burner.canvas.remove(); box.classList.remove('burn-on'); } });
    };
    poster.frame = requestAnimationFrame(step);
  }

  const toggle = document.querySelector('.shift');
  function setMode(mode) {
    root.dataset.mode = mode;
    document.querySelector('meta[name=theme-color]').content = mode === 'night' ? '#141816' : '#a9b8ae';
    toggle.setAttribute('aria-checked', String(mode === 'night'));
  }

  let manual = false;
  toggle.addEventListener('click', () => {
    manual = true;
    const mode = root.dataset.mode === 'night' ? 'day' : 'night';
    setMode(mode);
    posters.forEach((p) => burnTo(p, mode === 'night' ? 1 : 0));
  });

  const watch = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    watch.unobserve(entry.target);
    const poster = posters.find((p) => p.box === entry.target);
    if (!poster) { entry.target.classList.add('seen-now'); if (entry.target.matches('.lock')) ring(); return; }
    setTimeout(() => {
      if (manual) return;
      burnTo(poster, 1);
      if (poster.name === 'hero') setTimeout(() => { if (!manual) { setMode('night'); posters.forEach((p) => burnTo(p, 1)); } }, calm ? 0 : 2300);
    }, 1500); // 원래 포스터를 읽을 시간
  }), { threshold: 0.35 });
  posters.filter((p) => p.name === 'hero').forEach((p) => watch.observe(p.box));
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    el.querySelectorAll('.lines li').forEach((li, i) => li.style.setProperty('--i', i));
  });
  // 마지막 알림까지 뜨면 아래 내용을 보인다. 그 전에 인트로를 지나쳐 내려가면 바로 보인다
  const intro = document.getElementById('intro');
  const tell = () => { root.classList.add('told'); removeEventListener('scroll', passed); };
  const passed = () => { if (intro.getBoundingClientRect().bottom < innerHeight * 0.5) tell(); };
  addEventListener('scroll', passed, { passive: true });
  passed();
  setTimeout(tell, 12000);

  // 잠금 화면: 알림이 0.9초마다 아래에 뜨면서 먼저 온 알림을 밀어 올린다
  function ring() {
    const list = intro.querySelector('.alerts');
    const items = [...list.children];
    if (calm) { items.forEach((li) => li.classList.add('in')); list.scrollTop = list.scrollHeight; tell(); return; }
    let k = 0;
    const next = () => {
      const li = items[k];
      const before = k ? items[k - 1].getBoundingClientRect().top : 0;
      li.classList.add('in');
      list.scrollTop = list.scrollHeight;
      const push = k ? before - items[k - 1].getBoundingClientRect().top : 0; // 반올림 없이 실제로 밀린 만큼
      const move = { duration: 480, easing: 'cubic-bezier(.2, .8, .25, 1)' };
      items.slice(0, k).forEach((old) => old.animate([{ transform: `translateY(${push}px)` }, { transform: 'none' }], move));
      li.animate([{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], move);
      k += 1;
      if (k < items.length) setTimeout(next, k === items.length - 1 ? 1200 : 900);
      else setTimeout(tell, 700);
    };
    setTimeout(next, 500);
  }

  // 글꼴이 늦게 바뀌면 알림 위치가 튀므로, 글꼴을 받은 뒤에 시작한다(최대 1.5초)
  const text = document.querySelector('.lock').textContent;
  const fonts = ['400 16px "IBM Plex Sans KR"', '500 16px "IBM Plex Sans KR"', '700 16px "IBM Plex Sans KR"', '400 16px Anton'].map((f) => document.fonts.load(f, text));
  Promise.race([Promise.allSettled(fonts), new Promise((done) => setTimeout(done, 1500))])
    .then(() => document.querySelectorAll('[data-reveal]').forEach((el) => watch.observe(el)));
})();
