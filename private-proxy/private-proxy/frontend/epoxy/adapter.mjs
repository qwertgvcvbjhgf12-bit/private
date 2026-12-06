// Wraps whichever epoxy transport build is in ./index.mjs so it works with bare-mux 2,
// whether that build wants headers as an object or as [key, value] pairs.
import Base from "./index.mjs?v=3";

const toPairs = (h) =>
  Array.isArray(h) ? h : h instanceof Headers ? [...h.entries()] :
  Object.entries(h || {}).flatMap(([k, v]) => (Array.isArray(v) ? v.map((x) => [k, x]) : [[k, v]]));

const toObject = (h) => {
  if (!Array.isArray(h)) return h;
  const o = {};
  for (const [k, v] of h) {
    if (k in o) o[k] = [].concat(o[k], v); else o[k] = v;
  }
  return o;
};

export default class EpoxyAdapter extends Base {
  async request(remote, method, body, headers, signal) {
    let res;
    try {
      res = await super.request(remote, method, body, toObject(headers), signal);
    } catch (e) {
      if (!(e instanceof TypeError) || !/iterable/.test(String(e))) throw e;
      res = await super.request(remote, method, body, toPairs(headers), signal);
    }
    return { ...res, headers: toObject(res.headers) };
  }

  connect(url, protocols, requestHeaders, ...rest) {
    try {
      return super.connect(url, protocols, requestHeaders, ...rest);
    } catch (e) {
      if (!(e instanceof TypeError) || !/iterable/.test(String(e))) throw e;
      return super.connect(url, protocols, toPairs(requestHeaders), ...rest);
    }
  }
}
