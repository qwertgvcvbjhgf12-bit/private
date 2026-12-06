/*global Ultraviolet*/
// Works on a project page like https://user.github.io/repo/ as well as a root domain.
const __base = new URL('./', self.location).pathname;
self.__uv$config = {
  prefix: __base + 'service/',
  encodeUrl: Ultraviolet.codec.xor.encode,
  decodeUrl: Ultraviolet.codec.xor.decode,
  handler: __base + 'uv/uv.handler.js',
  client: __base + 'uv/uv.client.js',
  bundle: __base + 'uv/uv.bundle.js',
  config: __base + 'uv.config.js',
  sw: __base + 'uv/uv.sw.js',
};
