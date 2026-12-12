// Load a .glb model. In the web (browser) build the models are packed as base64 inside .json files
// (window.GLB_JSON = true, set by that build's index.html); window.GLB_ALIAS can point a heavy model at a lighter one.
export function loadGLB(loader, url, onLoad, onProgress, onError) {
  if (!window.GLB_JSON) return loader.load(url, onLoad, onProgress, onError);
  const m = url.match(/([^/]+)\.glb$/); const name = (window.GLB_ALIAS && window.GLB_ALIAS[m[1]]) || m[1];
  fetch(url.replace(/[^/]+\.glb$/, name + '.json')).then((r) => { if (!r.ok) throw new Error(r.status + ' ' + url); return r.json(); }).then((j) => {
    const bin = atob(j.b64); const buf = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    loader.parse(buf.buffer, '', onLoad, onError);
  }).catch((e) => onError && onError(e));
}
