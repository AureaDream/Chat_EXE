import { app as Ge, BrowserWindow as oo, ipcMain as re, dialog as Wi } from "electron";
import Ee from "path";
import Z from "fs";
import Se from "util";
import pe, { Readable as ls } from "stream";
import gi from "http";
import yi from "https";
import Wa, { fileURLToPath as us } from "url";
import so from "crypto";
import co from "http2";
import xs from "assert";
import po from "tty";
import ds from "os";
import Ae from "zlib";
import { EventEmitter as fs } from "events";
var en = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Ga(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var ia = { exports: {} };
function ms(a) {
  throw new Error('Could not dynamically require "' + a + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var ta = { exports: {} }, vs = ta.exports, Gi;
function V() {
  return Gi || (Gi = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e();
    })(vs, function() {
      var i = i || (function(e, t) {
        var r;
        if (typeof window < "u" && window.crypto && (r = window.crypto), typeof self < "u" && self.crypto && (r = self.crypto), typeof globalThis < "u" && globalThis.crypto && (r = globalThis.crypto), !r && typeof window < "u" && window.msCrypto && (r = window.msCrypto), !r && typeof en < "u" && en.crypto && (r = en.crypto), !r && typeof ms == "function")
          try {
            r = require("crypto");
          } catch {
          }
        var c = function() {
          if (r) {
            if (typeof r.getRandomValues == "function")
              try {
                return r.getRandomValues(new Uint32Array(1))[0];
              } catch {
              }
            if (typeof r.randomBytes == "function")
              try {
                return r.randomBytes(4).readInt32LE();
              } catch {
              }
          }
          throw new Error("Native crypto module could not be used to get secure random number.");
        }, l = Object.create || /* @__PURE__ */ (function() {
          function h() {
          }
          return function(g) {
            var y;
            return h.prototype = g, y = new h(), h.prototype = null, y;
          };
        })(), m = {}, s = m.lib = {}, o = s.Base = /* @__PURE__ */ (function() {
          return {
            /**
             * Creates a new object that inherits from this object.
             *
             * @param {Object} overrides Properties to copy into the new object.
             *
             * @return {Object} The new object.
             *
             * @static
             *
             * @example
             *
             *     var MyType = CryptoJS.lib.Base.extend({
             *         field: 'value',
             *
             *         method: function () {
             *         }
             *     });
             */
            extend: function(h) {
              var g = l(this);
              return h && g.mixIn(h), (!g.hasOwnProperty("init") || this.init === g.init) && (g.init = function() {
                g.$super.init.apply(this, arguments);
              }), g.init.prototype = g, g.$super = this, g;
            },
            /**
             * Extends this object and runs the init method.
             * Arguments to create() will be passed to init().
             *
             * @return {Object} The new object.
             *
             * @static
             *
             * @example
             *
             *     var instance = MyType.create();
             */
            create: function() {
              var h = this.extend();
              return h.init.apply(h, arguments), h;
            },
            /**
             * Initializes a newly created object.
             * Override this method to add some logic when your objects are created.
             *
             * @example
             *
             *     var MyType = CryptoJS.lib.Base.extend({
             *         init: function () {
             *             // ...
             *         }
             *     });
             */
            init: function() {
            },
            /**
             * Copies properties into this object.
             *
             * @param {Object} properties The properties to mix in.
             *
             * @example
             *
             *     MyType.mixIn({
             *         field: 'value'
             *     });
             */
            mixIn: function(h) {
              for (var g in h)
                h.hasOwnProperty(g) && (this[g] = h[g]);
              h.hasOwnProperty("toString") && (this.toString = h.toString);
            },
            /**
             * Creates a copy of this object.
             *
             * @return {Object} The clone.
             *
             * @example
             *
             *     var clone = instance.clone();
             */
            clone: function() {
              return this.init.prototype.extend(this);
            }
          };
        })(), f = s.WordArray = o.extend({
          /**
           * Initializes a newly created word array.
           *
           * @param {Array} words (Optional) An array of 32-bit words.
           * @param {number} sigBytes (Optional) The number of significant bytes in the words.
           *
           * @example
           *
           *     var wordArray = CryptoJS.lib.WordArray.create();
           *     var wordArray = CryptoJS.lib.WordArray.create([0x00010203, 0x04050607]);
           *     var wordArray = CryptoJS.lib.WordArray.create([0x00010203, 0x04050607], 6);
           */
          init: function(h, g) {
            h = this.words = h || [], g != t ? this.sigBytes = g : this.sigBytes = h.length * 4;
          },
          /**
           * Converts this word array to a string.
           *
           * @param {Encoder} encoder (Optional) The encoding strategy to use. Default: CryptoJS.enc.Hex
           *
           * @return {string} The stringified word array.
           *
           * @example
           *
           *     var string = wordArray + '';
           *     var string = wordArray.toString();
           *     var string = wordArray.toString(CryptoJS.enc.Utf8);
           */
          toString: function(h) {
            return (h || v).stringify(this);
          },
          /**
           * Concatenates a word array to this word array.
           *
           * @param {WordArray} wordArray The word array to append.
           *
           * @return {WordArray} This word array.
           *
           * @example
           *
           *     wordArray1.concat(wordArray2);
           */
          concat: function(h) {
            var g = this.words, y = h.words, B = this.sigBytes, E = h.sigBytes;
            if (this.clamp(), B % 4)
              for (var C = 0; C < E; C++) {
                var k = y[C >>> 2] >>> 24 - C % 4 * 8 & 255;
                g[B + C >>> 2] |= k << 24 - (B + C) % 4 * 8;
              }
            else
              for (var z = 0; z < E; z += 4)
                g[B + z >>> 2] = y[z >>> 2];
            return this.sigBytes += E, this;
          },
          /**
           * Removes insignificant bits.
           *
           * @example
           *
           *     wordArray.clamp();
           */
          clamp: function() {
            var h = this.words, g = this.sigBytes;
            h[g >>> 2] &= 4294967295 << 32 - g % 4 * 8, h.length = e.ceil(g / 4);
          },
          /**
           * Creates a copy of this word array.
           *
           * @return {WordArray} The clone.
           *
           * @example
           *
           *     var clone = wordArray.clone();
           */
          clone: function() {
            var h = o.clone.call(this);
            return h.words = this.words.slice(0), h;
          },
          /**
           * Creates a word array filled with random bytes.
           *
           * @param {number} nBytes The number of random bytes to generate.
           *
           * @return {WordArray} The random word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.lib.WordArray.random(16);
           */
          random: function(h) {
            for (var g = [], y = 0; y < h; y += 4)
              g.push(c());
            return new f.init(g, h);
          }
        }), p = m.enc = {}, v = p.Hex = {
          /**
           * Converts a word array to a hex string.
           *
           * @param {WordArray} wordArray The word array.
           *
           * @return {string} The hex string.
           *
           * @static
           *
           * @example
           *
           *     var hexString = CryptoJS.enc.Hex.stringify(wordArray);
           */
          stringify: function(h) {
            for (var g = h.words, y = h.sigBytes, B = [], E = 0; E < y; E++) {
              var C = g[E >>> 2] >>> 24 - E % 4 * 8 & 255;
              B.push((C >>> 4).toString(16)), B.push((C & 15).toString(16));
            }
            return B.join("");
          },
          /**
           * Converts a hex string to a word array.
           *
           * @param {string} hexStr The hex string.
           *
           * @return {WordArray} The word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.enc.Hex.parse(hexString);
           */
          parse: function(h) {
            for (var g = h.length, y = [], B = 0; B < g; B += 2)
              y[B >>> 3] |= parseInt(h.substr(B, 2), 16) << 24 - B % 8 * 4;
            return new f.init(y, g / 2);
          }
        }, u = p.Latin1 = {
          /**
           * Converts a word array to a Latin1 string.
           *
           * @param {WordArray} wordArray The word array.
           *
           * @return {string} The Latin1 string.
           *
           * @static
           *
           * @example
           *
           *     var latin1String = CryptoJS.enc.Latin1.stringify(wordArray);
           */
          stringify: function(h) {
            for (var g = h.words, y = h.sigBytes, B = [], E = 0; E < y; E++) {
              var C = g[E >>> 2] >>> 24 - E % 4 * 8 & 255;
              B.push(String.fromCharCode(C));
            }
            return B.join("");
          },
          /**
           * Converts a Latin1 string to a word array.
           *
           * @param {string} latin1Str The Latin1 string.
           *
           * @return {WordArray} The word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.enc.Latin1.parse(latin1String);
           */
          parse: function(h) {
            for (var g = h.length, y = [], B = 0; B < g; B++)
              y[B >>> 2] |= (h.charCodeAt(B) & 255) << 24 - B % 4 * 8;
            return new f.init(y, g);
          }
        }, d = p.Utf8 = {
          /**
           * Converts a word array to a UTF-8 string.
           *
           * @param {WordArray} wordArray The word array.
           *
           * @return {string} The UTF-8 string.
           *
           * @static
           *
           * @example
           *
           *     var utf8String = CryptoJS.enc.Utf8.stringify(wordArray);
           */
          stringify: function(h) {
            try {
              return decodeURIComponent(escape(u.stringify(h)));
            } catch {
              throw new Error("Malformed UTF-8 data");
            }
          },
          /**
           * Converts a UTF-8 string to a word array.
           *
           * @param {string} utf8Str The UTF-8 string.
           *
           * @return {WordArray} The word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.enc.Utf8.parse(utf8String);
           */
          parse: function(h) {
            return u.parse(unescape(encodeURIComponent(h)));
          }
        }, x = s.BufferedBlockAlgorithm = o.extend({
          /**
           * Resets this block algorithm's data buffer to its initial state.
           *
           * @example
           *
           *     bufferedBlockAlgorithm.reset();
           */
          reset: function() {
            this._data = new f.init(), this._nDataBytes = 0;
          },
          /**
           * Adds new data to this block algorithm's buffer.
           *
           * @param {WordArray|string} data The data to append. Strings are converted to a WordArray using UTF-8.
           *
           * @example
           *
           *     bufferedBlockAlgorithm._append('data');
           *     bufferedBlockAlgorithm._append(wordArray);
           */
          _append: function(h) {
            typeof h == "string" && (h = d.parse(h)), this._data.concat(h), this._nDataBytes += h.sigBytes;
          },
          /**
           * Processes available data blocks.
           *
           * This method invokes _doProcessBlock(offset), which must be implemented by a concrete subtype.
           *
           * @param {boolean} doFlush Whether all blocks and partial blocks should be processed.
           *
           * @return {WordArray} The processed data.
           *
           * @example
           *
           *     var processedData = bufferedBlockAlgorithm._process();
           *     var processedData = bufferedBlockAlgorithm._process(!!'flush');
           */
          _process: function(h) {
            var g, y = this._data, B = y.words, E = y.sigBytes, C = this.blockSize, k = C * 4, z = E / k;
            h ? z = e.ceil(z) : z = e.max((z | 0) - this._minBufferSize, 0);
            var A = z * C, D = e.min(A * 4, E);
            if (A) {
              for (var j = 0; j < A; j += C)
                this._doProcessBlock(B, j);
              g = B.splice(0, A), y.sigBytes -= D;
            }
            return new f.init(g, D);
          },
          /**
           * Creates a copy of this object.
           *
           * @return {Object} The clone.
           *
           * @example
           *
           *     var clone = bufferedBlockAlgorithm.clone();
           */
          clone: function() {
            var h = o.clone.call(this);
            return h._data = this._data.clone(), h;
          },
          _minBufferSize: 0
        });
        s.Hasher = x.extend({
          /**
           * Configuration options.
           */
          cfg: o.extend(),
          /**
           * Initializes a newly created hasher.
           *
           * @param {Object} cfg (Optional) The configuration options to use for this hash computation.
           *
           * @example
           *
           *     var hasher = CryptoJS.algo.SHA256.create();
           */
          init: function(h) {
            this.cfg = this.cfg.extend(h), this.reset();
          },
          /**
           * Resets this hasher to its initial state.
           *
           * @example
           *
           *     hasher.reset();
           */
          reset: function() {
            x.reset.call(this), this._doReset();
          },
          /**
           * Updates this hasher with a message.
           *
           * @param {WordArray|string} messageUpdate The message to append.
           *
           * @return {Hasher} This hasher.
           *
           * @example
           *
           *     hasher.update('message');
           *     hasher.update(wordArray);
           */
          update: function(h) {
            return this._append(h), this._process(), this;
          },
          /**
           * Finalizes the hash computation.
           * Note that the finalize operation is effectively a destructive, read-once operation.
           *
           * @param {WordArray|string} messageUpdate (Optional) A final message update.
           *
           * @return {WordArray} The hash.
           *
           * @example
           *
           *     var hash = hasher.finalize();
           *     var hash = hasher.finalize('message');
           *     var hash = hasher.finalize(wordArray);
           */
          finalize: function(h) {
            h && this._append(h);
            var g = this._doFinalize();
            return g;
          },
          blockSize: 16,
          /**
           * Creates a shortcut function to a hasher's object interface.
           *
           * @param {Hasher} hasher The hasher to create a helper for.
           *
           * @return {Function} The shortcut function.
           *
           * @static
           *
           * @example
           *
           *     var SHA256 = CryptoJS.lib.Hasher._createHelper(CryptoJS.algo.SHA256);
           */
          _createHelper: function(h) {
            return function(g, y) {
              return new h.init(y).finalize(g);
            };
          },
          /**
           * Creates a shortcut function to the HMAC's object interface.
           *
           * @param {Hasher} hasher The hasher to use in this HMAC helper.
           *
           * @return {Function} The shortcut function.
           *
           * @static
           *
           * @example
           *
           *     var HmacSHA256 = CryptoJS.lib.Hasher._createHmacHelper(CryptoJS.algo.SHA256);
           */
          _createHmacHelper: function(h) {
            return function(g, y) {
              return new b.HMAC.init(h, y).finalize(g);
            };
          }
        });
        var b = m.algo = {};
        return m;
      })(Math);
      return i;
    });
  })(ta)), ta.exports;
}
var ra = { exports: {} }, hs = ra.exports, Ki;
function Ka() {
  return Ki || (Ki = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(hs, function(i) {
      return (function(e) {
        var t = i, r = t.lib, c = r.Base, l = r.WordArray, m = t.x64 = {};
        m.Word = c.extend({
          /**
           * Initializes a newly created 64-bit word.
           *
           * @param {number} high The high 32 bits.
           * @param {number} low The low 32 bits.
           *
           * @example
           *
           *     var x64Word = CryptoJS.x64.Word.create(0x00010203, 0x04050607);
           */
          init: function(s, o) {
            this.high = s, this.low = o;
          }
          /**
           * Bitwise NOTs this word.
           *
           * @return {X64Word} A new x64-Word object after negating.
           *
           * @example
           *
           *     var negated = x64Word.not();
           */
          // not: function () {
          // var high = ~this.high;
          // var low = ~this.low;
          // return X64Word.create(high, low);
          // },
          /**
           * Bitwise ANDs this word with the passed word.
           *
           * @param {X64Word} word The x64-Word to AND with this word.
           *
           * @return {X64Word} A new x64-Word object after ANDing.
           *
           * @example
           *
           *     var anded = x64Word.and(anotherX64Word);
           */
          // and: function (word) {
          // var high = this.high & word.high;
          // var low = this.low & word.low;
          // return X64Word.create(high, low);
          // },
          /**
           * Bitwise ORs this word with the passed word.
           *
           * @param {X64Word} word The x64-Word to OR with this word.
           *
           * @return {X64Word} A new x64-Word object after ORing.
           *
           * @example
           *
           *     var ored = x64Word.or(anotherX64Word);
           */
          // or: function (word) {
          // var high = this.high | word.high;
          // var low = this.low | word.low;
          // return X64Word.create(high, low);
          // },
          /**
           * Bitwise XORs this word with the passed word.
           *
           * @param {X64Word} word The x64-Word to XOR with this word.
           *
           * @return {X64Word} A new x64-Word object after XORing.
           *
           * @example
           *
           *     var xored = x64Word.xor(anotherX64Word);
           */
          // xor: function (word) {
          // var high = this.high ^ word.high;
          // var low = this.low ^ word.low;
          // return X64Word.create(high, low);
          // },
          /**
           * Shifts this word n bits to the left.
           *
           * @param {number} n The number of bits to shift.
           *
           * @return {X64Word} A new x64-Word object after shifting.
           *
           * @example
           *
           *     var shifted = x64Word.shiftL(25);
           */
          // shiftL: function (n) {
          // if (n < 32) {
          // var high = (this.high << n) | (this.low >>> (32 - n));
          // var low = this.low << n;
          // } else {
          // var high = this.low << (n - 32);
          // var low = 0;
          // }
          // return X64Word.create(high, low);
          // },
          /**
           * Shifts this word n bits to the right.
           *
           * @param {number} n The number of bits to shift.
           *
           * @return {X64Word} A new x64-Word object after shifting.
           *
           * @example
           *
           *     var shifted = x64Word.shiftR(7);
           */
          // shiftR: function (n) {
          // if (n < 32) {
          // var low = (this.low >>> n) | (this.high << (32 - n));
          // var high = this.high >>> n;
          // } else {
          // var low = this.high >>> (n - 32);
          // var high = 0;
          // }
          // return X64Word.create(high, low);
          // },
          /**
           * Rotates this word n bits to the left.
           *
           * @param {number} n The number of bits to rotate.
           *
           * @return {X64Word} A new x64-Word object after rotating.
           *
           * @example
           *
           *     var rotated = x64Word.rotL(25);
           */
          // rotL: function (n) {
          // return this.shiftL(n).or(this.shiftR(64 - n));
          // },
          /**
           * Rotates this word n bits to the right.
           *
           * @param {number} n The number of bits to rotate.
           *
           * @return {X64Word} A new x64-Word object after rotating.
           *
           * @example
           *
           *     var rotated = x64Word.rotR(7);
           */
          // rotR: function (n) {
          // return this.shiftR(n).or(this.shiftL(64 - n));
          // },
          /**
           * Adds this word with the passed word.
           *
           * @param {X64Word} word The x64-Word to add with this word.
           *
           * @return {X64Word} A new x64-Word object after adding.
           *
           * @example
           *
           *     var added = x64Word.add(anotherX64Word);
           */
          // add: function (word) {
          // var low = (this.low + word.low) | 0;
          // var carry = (low >>> 0) < (this.low >>> 0) ? 1 : 0;
          // var high = (this.high + word.high + carry) | 0;
          // return X64Word.create(high, low);
          // }
        }), m.WordArray = c.extend({
          /**
           * Initializes a newly created word array.
           *
           * @param {Array} words (Optional) An array of CryptoJS.x64.Word objects.
           * @param {number} sigBytes (Optional) The number of significant bytes in the words.
           *
           * @example
           *
           *     var wordArray = CryptoJS.x64.WordArray.create();
           *
           *     var wordArray = CryptoJS.x64.WordArray.create([
           *         CryptoJS.x64.Word.create(0x00010203, 0x04050607),
           *         CryptoJS.x64.Word.create(0x18191a1b, 0x1c1d1e1f)
           *     ]);
           *
           *     var wordArray = CryptoJS.x64.WordArray.create([
           *         CryptoJS.x64.Word.create(0x00010203, 0x04050607),
           *         CryptoJS.x64.Word.create(0x18191a1b, 0x1c1d1e1f)
           *     ], 10);
           */
          init: function(s, o) {
            s = this.words = s || [], o != e ? this.sigBytes = o : this.sigBytes = s.length * 8;
          },
          /**
           * Converts this 64-bit word array to a 32-bit word array.
           *
           * @return {CryptoJS.lib.WordArray} This word array's data as a 32-bit word array.
           *
           * @example
           *
           *     var x32WordArray = x64WordArray.toX32();
           */
          toX32: function() {
            for (var s = this.words, o = s.length, f = [], p = 0; p < o; p++) {
              var v = s[p];
              f.push(v.high), f.push(v.low);
            }
            return l.create(f, this.sigBytes);
          },
          /**
           * Creates a copy of this word array.
           *
           * @return {X64WordArray} The clone.
           *
           * @example
           *
           *     var clone = x64WordArray.clone();
           */
          clone: function() {
            for (var s = c.clone.call(this), o = s.words = this.words.slice(0), f = o.length, p = 0; p < f; p++)
              o[p] = o[p].clone();
            return s;
          }
        });
      })(), i;
    });
  })(ra)), ra.exports;
}
var oa = { exports: {} }, bs = oa.exports, Vi;
function gs() {
  return Vi || (Vi = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(bs, function(i) {
      return (function() {
        if (typeof ArrayBuffer == "function") {
          var e = i, t = e.lib, r = t.WordArray, c = r.init, l = r.init = function(m) {
            if (m instanceof ArrayBuffer && (m = new Uint8Array(m)), (m instanceof Int8Array || typeof Uint8ClampedArray < "u" && m instanceof Uint8ClampedArray || m instanceof Int16Array || m instanceof Uint16Array || m instanceof Int32Array || m instanceof Uint32Array || m instanceof Float32Array || m instanceof Float64Array) && (m = new Uint8Array(m.buffer, m.byteOffset, m.byteLength)), m instanceof Uint8Array) {
              for (var s = m.byteLength, o = [], f = 0; f < s; f++)
                o[f >>> 2] |= m[f] << 24 - f % 4 * 8;
              c.call(this, o, s);
            } else
              c.apply(this, arguments);
          };
          l.prototype = r;
        }
      })(), i.lib.WordArray;
    });
  })(oa)), oa.exports;
}
var sa = { exports: {} }, ys = sa.exports, Xi;
function Es() {
  return Xi || (Xi = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(ys, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.WordArray, c = e.enc;
        c.Utf16 = c.Utf16BE = {
          /**
           * Converts a word array to a UTF-16 BE string.
           *
           * @param {WordArray} wordArray The word array.
           *
           * @return {string} The UTF-16 BE string.
           *
           * @static
           *
           * @example
           *
           *     var utf16String = CryptoJS.enc.Utf16.stringify(wordArray);
           */
          stringify: function(m) {
            for (var s = m.words, o = m.sigBytes, f = [], p = 0; p < o; p += 2) {
              var v = s[p >>> 2] >>> 16 - p % 4 * 8 & 65535;
              f.push(String.fromCharCode(v));
            }
            return f.join("");
          },
          /**
           * Converts a UTF-16 BE string to a word array.
           *
           * @param {string} utf16Str The UTF-16 BE string.
           *
           * @return {WordArray} The word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.enc.Utf16.parse(utf16String);
           */
          parse: function(m) {
            for (var s = m.length, o = [], f = 0; f < s; f++)
              o[f >>> 1] |= m.charCodeAt(f) << 16 - f % 2 * 16;
            return r.create(o, s * 2);
          }
        }, c.Utf16LE = {
          /**
           * Converts a word array to a UTF-16 LE string.
           *
           * @param {WordArray} wordArray The word array.
           *
           * @return {string} The UTF-16 LE string.
           *
           * @static
           *
           * @example
           *
           *     var utf16Str = CryptoJS.enc.Utf16LE.stringify(wordArray);
           */
          stringify: function(m) {
            for (var s = m.words, o = m.sigBytes, f = [], p = 0; p < o; p += 2) {
              var v = l(s[p >>> 2] >>> 16 - p % 4 * 8 & 65535);
              f.push(String.fromCharCode(v));
            }
            return f.join("");
          },
          /**
           * Converts a UTF-16 LE string to a word array.
           *
           * @param {string} utf16Str The UTF-16 LE string.
           *
           * @return {WordArray} The word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.enc.Utf16LE.parse(utf16Str);
           */
          parse: function(m) {
            for (var s = m.length, o = [], f = 0; f < s; f++)
              o[f >>> 1] |= l(m.charCodeAt(f) << 16 - f % 2 * 16);
            return r.create(o, s * 2);
          }
        };
        function l(m) {
          return m << 8 & 4278255360 | m >>> 8 & 16711935;
        }
      })(), i.enc.Utf16;
    });
  })(sa)), sa.exports;
}
var ca = { exports: {} }, Cs = ca.exports, Yi;
function je() {
  return Yi || (Yi = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(Cs, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.WordArray, c = e.enc;
        c.Base64 = {
          /**
           * Converts a word array to a Base64 string.
           *
           * @param {WordArray} wordArray The word array.
           *
           * @return {string} The Base64 string.
           *
           * @static
           *
           * @example
           *
           *     var base64String = CryptoJS.enc.Base64.stringify(wordArray);
           */
          stringify: function(m) {
            var s = m.words, o = m.sigBytes, f = this._map;
            m.clamp();
            for (var p = [], v = 0; v < o; v += 3)
              for (var u = s[v >>> 2] >>> 24 - v % 4 * 8 & 255, d = s[v + 1 >>> 2] >>> 24 - (v + 1) % 4 * 8 & 255, x = s[v + 2 >>> 2] >>> 24 - (v + 2) % 4 * 8 & 255, b = u << 16 | d << 8 | x, h = 0; h < 4 && v + h * 0.75 < o; h++)
                p.push(f.charAt(b >>> 6 * (3 - h) & 63));
            var g = f.charAt(64);
            if (g)
              for (; p.length % 4; )
                p.push(g);
            return p.join("");
          },
          /**
           * Converts a Base64 string to a word array.
           *
           * @param {string} base64Str The Base64 string.
           *
           * @return {WordArray} The word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.enc.Base64.parse(base64String);
           */
          parse: function(m) {
            var s = m.length, o = this._map, f = this._reverseMap;
            if (!f) {
              f = this._reverseMap = [];
              for (var p = 0; p < o.length; p++)
                f[o.charCodeAt(p)] = p;
            }
            var v = o.charAt(64);
            if (v) {
              var u = m.indexOf(v);
              u !== -1 && (s = u);
            }
            return l(m, s, f);
          },
          _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="
        };
        function l(m, s, o) {
          for (var f = [], p = 0, v = 0; v < s; v++)
            if (v % 4) {
              var u = o[m.charCodeAt(v - 1)] << v % 4 * 2, d = o[m.charCodeAt(v)] >>> 6 - v % 4 * 2, x = u | d;
              f[p >>> 2] |= x << 24 - p % 4 * 8, p++;
            }
          return r.create(f, p);
        }
      })(), i.enc.Base64;
    });
  })(ca)), ca.exports;
}
var pa = { exports: {} }, ws = pa.exports, Ji;
function As() {
  return Ji || (Ji = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(ws, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.WordArray, c = e.enc;
        c.Base64url = {
          /**
           * Converts a word array to a Base64url string.
           *
           * @param {WordArray} wordArray The word array.
           *
           * @param {boolean} urlSafe Whether to use url safe
           *
           * @return {string} The Base64url string.
           *
           * @static
           *
           * @example
           *
           *     var base64String = CryptoJS.enc.Base64url.stringify(wordArray);
           */
          stringify: function(m, s) {
            s === void 0 && (s = !0);
            var o = m.words, f = m.sigBytes, p = s ? this._safe_map : this._map;
            m.clamp();
            for (var v = [], u = 0; u < f; u += 3)
              for (var d = o[u >>> 2] >>> 24 - u % 4 * 8 & 255, x = o[u + 1 >>> 2] >>> 24 - (u + 1) % 4 * 8 & 255, b = o[u + 2 >>> 2] >>> 24 - (u + 2) % 4 * 8 & 255, h = d << 16 | x << 8 | b, g = 0; g < 4 && u + g * 0.75 < f; g++)
                v.push(p.charAt(h >>> 6 * (3 - g) & 63));
            var y = p.charAt(64);
            if (y)
              for (; v.length % 4; )
                v.push(y);
            return v.join("");
          },
          /**
           * Converts a Base64url string to a word array.
           *
           * @param {string} base64Str The Base64url string.
           *
           * @param {boolean} urlSafe Whether to use url safe
           *
           * @return {WordArray} The word array.
           *
           * @static
           *
           * @example
           *
           *     var wordArray = CryptoJS.enc.Base64url.parse(base64String);
           */
          parse: function(m, s) {
            s === void 0 && (s = !0);
            var o = m.length, f = s ? this._safe_map : this._map, p = this._reverseMap;
            if (!p) {
              p = this._reverseMap = [];
              for (var v = 0; v < f.length; v++)
                p[f.charCodeAt(v)] = v;
            }
            var u = f.charAt(64);
            if (u) {
              var d = m.indexOf(u);
              d !== -1 && (o = d);
            }
            return l(m, o, p);
          },
          _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
          _safe_map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_"
        };
        function l(m, s, o) {
          for (var f = [], p = 0, v = 0; v < s; v++)
            if (v % 4) {
              var u = o[m.charCodeAt(v - 1)] << v % 4 * 2, d = o[m.charCodeAt(v)] >>> 6 - v % 4 * 2, x = u | d;
              f[p >>> 2] |= x << 24 - p % 4 * 8, p++;
            }
          return r.create(f, p);
        }
      })(), i.enc.Base64url;
    });
  })(pa)), pa.exports;
}
var la = { exports: {} }, Bs = la.exports, Zi;
function Te() {
  return Zi || (Zi = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(Bs, function(i) {
      return (function(e) {
        var t = i, r = t.lib, c = r.WordArray, l = r.Hasher, m = t.algo, s = [];
        (function() {
          for (var d = 0; d < 64; d++)
            s[d] = e.abs(e.sin(d + 1)) * 4294967296 | 0;
        })();
        var o = m.MD5 = l.extend({
          _doReset: function() {
            this._hash = new c.init([
              1732584193,
              4023233417,
              2562383102,
              271733878
            ]);
          },
          _doProcessBlock: function(d, x) {
            for (var b = 0; b < 16; b++) {
              var h = x + b, g = d[h];
              d[h] = (g << 8 | g >>> 24) & 16711935 | (g << 24 | g >>> 8) & 4278255360;
            }
            var y = this._hash.words, B = d[x + 0], E = d[x + 1], C = d[x + 2], k = d[x + 3], z = d[x + 4], A = d[x + 5], D = d[x + 6], j = d[x + 7], T = d[x + 8], N = d[x + 9], $ = d[x + 10], _ = d[x + 11], P = d[x + 12], O = d[x + 13], H = d[x + 14], L = d[x + 15], w = y[0], R = y[1], q = y[2], S = y[3];
            w = f(w, R, q, S, B, 7, s[0]), S = f(S, w, R, q, E, 12, s[1]), q = f(q, S, w, R, C, 17, s[2]), R = f(R, q, S, w, k, 22, s[3]), w = f(w, R, q, S, z, 7, s[4]), S = f(S, w, R, q, A, 12, s[5]), q = f(q, S, w, R, D, 17, s[6]), R = f(R, q, S, w, j, 22, s[7]), w = f(w, R, q, S, T, 7, s[8]), S = f(S, w, R, q, N, 12, s[9]), q = f(q, S, w, R, $, 17, s[10]), R = f(R, q, S, w, _, 22, s[11]), w = f(w, R, q, S, P, 7, s[12]), S = f(S, w, R, q, O, 12, s[13]), q = f(q, S, w, R, H, 17, s[14]), R = f(R, q, S, w, L, 22, s[15]), w = p(w, R, q, S, E, 5, s[16]), S = p(S, w, R, q, D, 9, s[17]), q = p(q, S, w, R, _, 14, s[18]), R = p(R, q, S, w, B, 20, s[19]), w = p(w, R, q, S, A, 5, s[20]), S = p(S, w, R, q, $, 9, s[21]), q = p(q, S, w, R, L, 14, s[22]), R = p(R, q, S, w, z, 20, s[23]), w = p(w, R, q, S, N, 5, s[24]), S = p(S, w, R, q, H, 9, s[25]), q = p(q, S, w, R, k, 14, s[26]), R = p(R, q, S, w, T, 20, s[27]), w = p(w, R, q, S, O, 5, s[28]), S = p(S, w, R, q, C, 9, s[29]), q = p(q, S, w, R, j, 14, s[30]), R = p(R, q, S, w, P, 20, s[31]), w = v(w, R, q, S, A, 4, s[32]), S = v(S, w, R, q, T, 11, s[33]), q = v(q, S, w, R, _, 16, s[34]), R = v(R, q, S, w, H, 23, s[35]), w = v(w, R, q, S, E, 4, s[36]), S = v(S, w, R, q, z, 11, s[37]), q = v(q, S, w, R, j, 16, s[38]), R = v(R, q, S, w, $, 23, s[39]), w = v(w, R, q, S, O, 4, s[40]), S = v(S, w, R, q, B, 11, s[41]), q = v(q, S, w, R, k, 16, s[42]), R = v(R, q, S, w, D, 23, s[43]), w = v(w, R, q, S, N, 4, s[44]), S = v(S, w, R, q, P, 11, s[45]), q = v(q, S, w, R, L, 16, s[46]), R = v(R, q, S, w, C, 23, s[47]), w = u(w, R, q, S, B, 6, s[48]), S = u(S, w, R, q, j, 10, s[49]), q = u(q, S, w, R, H, 15, s[50]), R = u(R, q, S, w, A, 21, s[51]), w = u(w, R, q, S, P, 6, s[52]), S = u(S, w, R, q, k, 10, s[53]), q = u(q, S, w, R, $, 15, s[54]), R = u(R, q, S, w, E, 21, s[55]), w = u(w, R, q, S, T, 6, s[56]), S = u(S, w, R, q, L, 10, s[57]), q = u(q, S, w, R, D, 15, s[58]), R = u(R, q, S, w, O, 21, s[59]), w = u(w, R, q, S, z, 6, s[60]), S = u(S, w, R, q, _, 10, s[61]), q = u(q, S, w, R, C, 15, s[62]), R = u(R, q, S, w, N, 21, s[63]), y[0] = y[0] + w | 0, y[1] = y[1] + R | 0, y[2] = y[2] + q | 0, y[3] = y[3] + S | 0;
          },
          _doFinalize: function() {
            var d = this._data, x = d.words, b = this._nDataBytes * 8, h = d.sigBytes * 8;
            x[h >>> 5] |= 128 << 24 - h % 32;
            var g = e.floor(b / 4294967296), y = b;
            x[(h + 64 >>> 9 << 4) + 15] = (g << 8 | g >>> 24) & 16711935 | (g << 24 | g >>> 8) & 4278255360, x[(h + 64 >>> 9 << 4) + 14] = (y << 8 | y >>> 24) & 16711935 | (y << 24 | y >>> 8) & 4278255360, d.sigBytes = (x.length + 1) * 4, this._process();
            for (var B = this._hash, E = B.words, C = 0; C < 4; C++) {
              var k = E[C];
              E[C] = (k << 8 | k >>> 24) & 16711935 | (k << 24 | k >>> 8) & 4278255360;
            }
            return B;
          },
          clone: function() {
            var d = l.clone.call(this);
            return d._hash = this._hash.clone(), d;
          }
        });
        function f(d, x, b, h, g, y, B) {
          var E = d + (x & b | ~x & h) + g + B;
          return (E << y | E >>> 32 - y) + x;
        }
        function p(d, x, b, h, g, y, B) {
          var E = d + (x & h | b & ~h) + g + B;
          return (E << y | E >>> 32 - y) + x;
        }
        function v(d, x, b, h, g, y, B) {
          var E = d + (x ^ b ^ h) + g + B;
          return (E << y | E >>> 32 - y) + x;
        }
        function u(d, x, b, h, g, y, B) {
          var E = d + (b ^ (x | ~h)) + g + B;
          return (E << y | E >>> 32 - y) + x;
        }
        t.MD5 = l._createHelper(o), t.HmacMD5 = l._createHmacHelper(o);
      })(Math), i.MD5;
    });
  })(la)), la.exports;
}
var ua = { exports: {} }, Fs = ua.exports, Qi;
function lo() {
  return Qi || (Qi = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(Fs, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.WordArray, c = t.Hasher, l = e.algo, m = [], s = l.SHA1 = c.extend({
          _doReset: function() {
            this._hash = new r.init([
              1732584193,
              4023233417,
              2562383102,
              271733878,
              3285377520
            ]);
          },
          _doProcessBlock: function(o, f) {
            for (var p = this._hash.words, v = p[0], u = p[1], d = p[2], x = p[3], b = p[4], h = 0; h < 80; h++) {
              if (h < 16)
                m[h] = o[f + h] | 0;
              else {
                var g = m[h - 3] ^ m[h - 8] ^ m[h - 14] ^ m[h - 16];
                m[h] = g << 1 | g >>> 31;
              }
              var y = (v << 5 | v >>> 27) + b + m[h];
              h < 20 ? y += (u & d | ~u & x) + 1518500249 : h < 40 ? y += (u ^ d ^ x) + 1859775393 : h < 60 ? y += (u & d | u & x | d & x) - 1894007588 : y += (u ^ d ^ x) - 899497514, b = x, x = d, d = u << 30 | u >>> 2, u = v, v = y;
            }
            p[0] = p[0] + v | 0, p[1] = p[1] + u | 0, p[2] = p[2] + d | 0, p[3] = p[3] + x | 0, p[4] = p[4] + b | 0;
          },
          _doFinalize: function() {
            var o = this._data, f = o.words, p = this._nDataBytes * 8, v = o.sigBytes * 8;
            return f[v >>> 5] |= 128 << 24 - v % 32, f[(v + 64 >>> 9 << 4) + 14] = Math.floor(p / 4294967296), f[(v + 64 >>> 9 << 4) + 15] = p, o.sigBytes = f.length * 4, this._process(), this._hash;
          },
          clone: function() {
            var o = c.clone.call(this);
            return o._hash = this._hash.clone(), o;
          }
        });
        e.SHA1 = c._createHelper(s), e.HmacSHA1 = c._createHmacHelper(s);
      })(), i.SHA1;
    });
  })(ua)), ua.exports;
}
var xa = { exports: {} }, _s = xa.exports, et;
function Ei() {
  return et || (et = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(_s, function(i) {
      return (function(e) {
        var t = i, r = t.lib, c = r.WordArray, l = r.Hasher, m = t.algo, s = [], o = [];
        (function() {
          function v(b) {
            for (var h = e.sqrt(b), g = 2; g <= h; g++)
              if (!(b % g))
                return !1;
            return !0;
          }
          function u(b) {
            return (b - (b | 0)) * 4294967296 | 0;
          }
          for (var d = 2, x = 0; x < 64; )
            v(d) && (x < 8 && (s[x] = u(e.pow(d, 1 / 2))), o[x] = u(e.pow(d, 1 / 3)), x++), d++;
        })();
        var f = [], p = m.SHA256 = l.extend({
          _doReset: function() {
            this._hash = new c.init(s.slice(0));
          },
          _doProcessBlock: function(v, u) {
            for (var d = this._hash.words, x = d[0], b = d[1], h = d[2], g = d[3], y = d[4], B = d[5], E = d[6], C = d[7], k = 0; k < 64; k++) {
              if (k < 16)
                f[k] = v[u + k] | 0;
              else {
                var z = f[k - 15], A = (z << 25 | z >>> 7) ^ (z << 14 | z >>> 18) ^ z >>> 3, D = f[k - 2], j = (D << 15 | D >>> 17) ^ (D << 13 | D >>> 19) ^ D >>> 10;
                f[k] = A + f[k - 7] + j + f[k - 16];
              }
              var T = y & B ^ ~y & E, N = x & b ^ x & h ^ b & h, $ = (x << 30 | x >>> 2) ^ (x << 19 | x >>> 13) ^ (x << 10 | x >>> 22), _ = (y << 26 | y >>> 6) ^ (y << 21 | y >>> 11) ^ (y << 7 | y >>> 25), P = C + _ + T + o[k] + f[k], O = $ + N;
              C = E, E = B, B = y, y = g + P | 0, g = h, h = b, b = x, x = P + O | 0;
            }
            d[0] = d[0] + x | 0, d[1] = d[1] + b | 0, d[2] = d[2] + h | 0, d[3] = d[3] + g | 0, d[4] = d[4] + y | 0, d[5] = d[5] + B | 0, d[6] = d[6] + E | 0, d[7] = d[7] + C | 0;
          },
          _doFinalize: function() {
            var v = this._data, u = v.words, d = this._nDataBytes * 8, x = v.sigBytes * 8;
            return u[x >>> 5] |= 128 << 24 - x % 32, u[(x + 64 >>> 9 << 4) + 14] = e.floor(d / 4294967296), u[(x + 64 >>> 9 << 4) + 15] = d, v.sigBytes = u.length * 4, this._process(), this._hash;
          },
          clone: function() {
            var v = l.clone.call(this);
            return v._hash = this._hash.clone(), v;
          }
        });
        t.SHA256 = l._createHelper(p), t.HmacSHA256 = l._createHmacHelper(p);
      })(Math), i.SHA256;
    });
  })(xa)), xa.exports;
}
var da = { exports: {} }, Ds = da.exports, at;
function ks() {
  return at || (at = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), Ei());
    })(Ds, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.WordArray, c = e.algo, l = c.SHA256, m = c.SHA224 = l.extend({
          _doReset: function() {
            this._hash = new r.init([
              3238371032,
              914150663,
              812702999,
              4144912697,
              4290775857,
              1750603025,
              1694076839,
              3204075428
            ]);
          },
          _doFinalize: function() {
            var s = l._doFinalize.call(this);
            return s.sigBytes -= 4, s;
          }
        });
        e.SHA224 = l._createHelper(m), e.HmacSHA224 = l._createHmacHelper(m);
      })(), i.SHA224;
    });
  })(da)), da.exports;
}
var fa = { exports: {} }, Rs = fa.exports, nt;
function uo() {
  return nt || (nt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), Ka());
    })(Rs, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.Hasher, c = e.x64, l = c.Word, m = c.WordArray, s = e.algo;
        function o() {
          return l.create.apply(l, arguments);
        }
        var f = [
          o(1116352408, 3609767458),
          o(1899447441, 602891725),
          o(3049323471, 3964484399),
          o(3921009573, 2173295548),
          o(961987163, 4081628472),
          o(1508970993, 3053834265),
          o(2453635748, 2937671579),
          o(2870763221, 3664609560),
          o(3624381080, 2734883394),
          o(310598401, 1164996542),
          o(607225278, 1323610764),
          o(1426881987, 3590304994),
          o(1925078388, 4068182383),
          o(2162078206, 991336113),
          o(2614888103, 633803317),
          o(3248222580, 3479774868),
          o(3835390401, 2666613458),
          o(4022224774, 944711139),
          o(264347078, 2341262773),
          o(604807628, 2007800933),
          o(770255983, 1495990901),
          o(1249150122, 1856431235),
          o(1555081692, 3175218132),
          o(1996064986, 2198950837),
          o(2554220882, 3999719339),
          o(2821834349, 766784016),
          o(2952996808, 2566594879),
          o(3210313671, 3203337956),
          o(3336571891, 1034457026),
          o(3584528711, 2466948901),
          o(113926993, 3758326383),
          o(338241895, 168717936),
          o(666307205, 1188179964),
          o(773529912, 1546045734),
          o(1294757372, 1522805485),
          o(1396182291, 2643833823),
          o(1695183700, 2343527390),
          o(1986661051, 1014477480),
          o(2177026350, 1206759142),
          o(2456956037, 344077627),
          o(2730485921, 1290863460),
          o(2820302411, 3158454273),
          o(3259730800, 3505952657),
          o(3345764771, 106217008),
          o(3516065817, 3606008344),
          o(3600352804, 1432725776),
          o(4094571909, 1467031594),
          o(275423344, 851169720),
          o(430227734, 3100823752),
          o(506948616, 1363258195),
          o(659060556, 3750685593),
          o(883997877, 3785050280),
          o(958139571, 3318307427),
          o(1322822218, 3812723403),
          o(1537002063, 2003034995),
          o(1747873779, 3602036899),
          o(1955562222, 1575990012),
          o(2024104815, 1125592928),
          o(2227730452, 2716904306),
          o(2361852424, 442776044),
          o(2428436474, 593698344),
          o(2756734187, 3733110249),
          o(3204031479, 2999351573),
          o(3329325298, 3815920427),
          o(3391569614, 3928383900),
          o(3515267271, 566280711),
          o(3940187606, 3454069534),
          o(4118630271, 4000239992),
          o(116418474, 1914138554),
          o(174292421, 2731055270),
          o(289380356, 3203993006),
          o(460393269, 320620315),
          o(685471733, 587496836),
          o(852142971, 1086792851),
          o(1017036298, 365543100),
          o(1126000580, 2618297676),
          o(1288033470, 3409855158),
          o(1501505948, 4234509866),
          o(1607167915, 987167468),
          o(1816402316, 1246189591)
        ], p = [];
        (function() {
          for (var u = 0; u < 80; u++)
            p[u] = o();
        })();
        var v = s.SHA512 = r.extend({
          _doReset: function() {
            this._hash = new m.init([
              new l.init(1779033703, 4089235720),
              new l.init(3144134277, 2227873595),
              new l.init(1013904242, 4271175723),
              new l.init(2773480762, 1595750129),
              new l.init(1359893119, 2917565137),
              new l.init(2600822924, 725511199),
              new l.init(528734635, 4215389547),
              new l.init(1541459225, 327033209)
            ]);
          },
          _doProcessBlock: function(u, d) {
            for (var x = this._hash.words, b = x[0], h = x[1], g = x[2], y = x[3], B = x[4], E = x[5], C = x[6], k = x[7], z = b.high, A = b.low, D = h.high, j = h.low, T = g.high, N = g.low, $ = y.high, _ = y.low, P = B.high, O = B.low, H = E.high, L = E.low, w = C.high, R = C.low, q = k.high, S = k.low, M = z, I = A, K = D, W = j, ne = T, G = N, ie = $, Y = _, X = P, J = O, fe = H, te = L, be = w, ge = R, Ce = q, me = S, ee = 0; ee < 80; ee++) {
              var se, ue, ye = p[ee];
              if (ee < 16)
                ue = ye.high = u[d + ee * 2] | 0, se = ye.low = u[d + ee * 2 + 1] | 0;
              else {
                var Ti = p[ee - 15], Oe = Ti.high, Ne = Ti.low, Jo = (Oe >>> 1 | Ne << 31) ^ (Oe >>> 8 | Ne << 24) ^ Oe >>> 7, Oi = (Ne >>> 1 | Oe << 31) ^ (Ne >>> 8 | Oe << 24) ^ (Ne >>> 7 | Oe << 25), qi = p[ee - 2], qe = qi.high, He = qi.low, Zo = (qe >>> 19 | He << 13) ^ (qe << 3 | He >>> 29) ^ qe >>> 6, Pi = (He >>> 19 | qe << 13) ^ (He << 3 | qe >>> 29) ^ (He >>> 6 | qe << 26), zi = p[ee - 7], Qo = zi.high, es = zi.low, Li = p[ee - 16], as = Li.high, Ui = Li.low;
                se = Oi + es, ue = Jo + Qo + (se >>> 0 < Oi >>> 0 ? 1 : 0), se = se + Pi, ue = ue + Zo + (se >>> 0 < Pi >>> 0 ? 1 : 0), se = se + Ui, ue = ue + as + (se >>> 0 < Ui >>> 0 ? 1 : 0), ye.high = ue, ye.low = se;
              }
              var ns = X & fe ^ ~X & be, Ni = J & te ^ ~J & ge, is = M & K ^ M & ne ^ K & ne, ts = I & W ^ I & G ^ W & G, rs = (M >>> 28 | I << 4) ^ (M << 30 | I >>> 2) ^ (M << 25 | I >>> 7), Hi = (I >>> 28 | M << 4) ^ (I << 30 | M >>> 2) ^ (I << 25 | M >>> 7), os = (X >>> 14 | J << 18) ^ (X >>> 18 | J << 14) ^ (X << 23 | J >>> 9), ss = (J >>> 14 | X << 18) ^ (J >>> 18 | X << 14) ^ (J << 23 | X >>> 9), Ii = f[ee], cs = Ii.high, $i = Ii.low, xe = me + ss, we = Ce + os + (xe >>> 0 < me >>> 0 ? 1 : 0), xe = xe + Ni, we = we + ns + (xe >>> 0 < Ni >>> 0 ? 1 : 0), xe = xe + $i, we = we + cs + (xe >>> 0 < $i >>> 0 ? 1 : 0), xe = xe + se, we = we + ue + (xe >>> 0 < se >>> 0 ? 1 : 0), Mi = Hi + ts, ps = rs + is + (Mi >>> 0 < Hi >>> 0 ? 1 : 0);
              Ce = be, me = ge, be = fe, ge = te, fe = X, te = J, J = Y + xe | 0, X = ie + we + (J >>> 0 < Y >>> 0 ? 1 : 0) | 0, ie = ne, Y = G, ne = K, G = W, K = M, W = I, I = xe + Mi | 0, M = we + ps + (I >>> 0 < xe >>> 0 ? 1 : 0) | 0;
            }
            A = b.low = A + I, b.high = z + M + (A >>> 0 < I >>> 0 ? 1 : 0), j = h.low = j + W, h.high = D + K + (j >>> 0 < W >>> 0 ? 1 : 0), N = g.low = N + G, g.high = T + ne + (N >>> 0 < G >>> 0 ? 1 : 0), _ = y.low = _ + Y, y.high = $ + ie + (_ >>> 0 < Y >>> 0 ? 1 : 0), O = B.low = O + J, B.high = P + X + (O >>> 0 < J >>> 0 ? 1 : 0), L = E.low = L + te, E.high = H + fe + (L >>> 0 < te >>> 0 ? 1 : 0), R = C.low = R + ge, C.high = w + be + (R >>> 0 < ge >>> 0 ? 1 : 0), S = k.low = S + me, k.high = q + Ce + (S >>> 0 < me >>> 0 ? 1 : 0);
          },
          _doFinalize: function() {
            var u = this._data, d = u.words, x = this._nDataBytes * 8, b = u.sigBytes * 8;
            d[b >>> 5] |= 128 << 24 - b % 32, d[(b + 128 >>> 10 << 5) + 30] = Math.floor(x / 4294967296), d[(b + 128 >>> 10 << 5) + 31] = x, u.sigBytes = d.length * 4, this._process();
            var h = this._hash.toX32();
            return h;
          },
          clone: function() {
            var u = r.clone.call(this);
            return u._hash = this._hash.clone(), u;
          },
          blockSize: 1024 / 32
        });
        e.SHA512 = r._createHelper(v), e.HmacSHA512 = r._createHmacHelper(v);
      })(), i.SHA512;
    });
  })(fa)), fa.exports;
}
var ma = { exports: {} }, Ss = ma.exports, it;
function js() {
  return it || (it = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), Ka(), uo());
    })(Ss, function(i) {
      return (function() {
        var e = i, t = e.x64, r = t.Word, c = t.WordArray, l = e.algo, m = l.SHA512, s = l.SHA384 = m.extend({
          _doReset: function() {
            this._hash = new c.init([
              new r.init(3418070365, 3238371032),
              new r.init(1654270250, 914150663),
              new r.init(2438529370, 812702999),
              new r.init(355462360, 4144912697),
              new r.init(1731405415, 4290775857),
              new r.init(2394180231, 1750603025),
              new r.init(3675008525, 1694076839),
              new r.init(1203062813, 3204075428)
            ]);
          },
          _doFinalize: function() {
            var o = m._doFinalize.call(this);
            return o.sigBytes -= 16, o;
          }
        });
        e.SHA384 = m._createHelper(s), e.HmacSHA384 = m._createHmacHelper(s);
      })(), i.SHA384;
    });
  })(ma)), ma.exports;
}
var va = { exports: {} }, Ts = va.exports, tt;
function Os() {
  return tt || (tt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), Ka());
    })(Ts, function(i) {
      return (function(e) {
        var t = i, r = t.lib, c = r.WordArray, l = r.Hasher, m = t.x64, s = m.Word, o = t.algo, f = [], p = [], v = [];
        (function() {
          for (var x = 1, b = 0, h = 0; h < 24; h++) {
            f[x + 5 * b] = (h + 1) * (h + 2) / 2 % 64;
            var g = b % 5, y = (2 * x + 3 * b) % 5;
            x = g, b = y;
          }
          for (var x = 0; x < 5; x++)
            for (var b = 0; b < 5; b++)
              p[x + 5 * b] = b + (2 * x + 3 * b) % 5 * 5;
          for (var B = 1, E = 0; E < 24; E++) {
            for (var C = 0, k = 0, z = 0; z < 7; z++) {
              if (B & 1) {
                var A = (1 << z) - 1;
                A < 32 ? k ^= 1 << A : C ^= 1 << A - 32;
              }
              B & 128 ? B = B << 1 ^ 113 : B <<= 1;
            }
            v[E] = s.create(C, k);
          }
        })();
        var u = [];
        (function() {
          for (var x = 0; x < 25; x++)
            u[x] = s.create();
        })();
        var d = o.SHA3 = l.extend({
          /**
           * Configuration options.
           *
           * @property {number} outputLength
           *   The desired number of bits in the output hash.
           *   Only values permitted are: 224, 256, 384, 512.
           *   Default: 512
           */
          cfg: l.cfg.extend({
            outputLength: 512
          }),
          _doReset: function() {
            for (var x = this._state = [], b = 0; b < 25; b++)
              x[b] = new s.init();
            this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32;
          },
          _doProcessBlock: function(x, b) {
            for (var h = this._state, g = this.blockSize / 2, y = 0; y < g; y++) {
              var B = x[b + 2 * y], E = x[b + 2 * y + 1];
              B = (B << 8 | B >>> 24) & 16711935 | (B << 24 | B >>> 8) & 4278255360, E = (E << 8 | E >>> 24) & 16711935 | (E << 24 | E >>> 8) & 4278255360;
              var C = h[y];
              C.high ^= E, C.low ^= B;
            }
            for (var k = 0; k < 24; k++) {
              for (var z = 0; z < 5; z++) {
                for (var A = 0, D = 0, j = 0; j < 5; j++) {
                  var C = h[z + 5 * j];
                  A ^= C.high, D ^= C.low;
                }
                var T = u[z];
                T.high = A, T.low = D;
              }
              for (var z = 0; z < 5; z++)
                for (var N = u[(z + 4) % 5], $ = u[(z + 1) % 5], _ = $.high, P = $.low, A = N.high ^ (_ << 1 | P >>> 31), D = N.low ^ (P << 1 | _ >>> 31), j = 0; j < 5; j++) {
                  var C = h[z + 5 * j];
                  C.high ^= A, C.low ^= D;
                }
              for (var O = 1; O < 25; O++) {
                var A, D, C = h[O], H = C.high, L = C.low, w = f[O];
                w < 32 ? (A = H << w | L >>> 32 - w, D = L << w | H >>> 32 - w) : (A = L << w - 32 | H >>> 64 - w, D = H << w - 32 | L >>> 64 - w);
                var R = u[p[O]];
                R.high = A, R.low = D;
              }
              var q = u[0], S = h[0];
              q.high = S.high, q.low = S.low;
              for (var z = 0; z < 5; z++)
                for (var j = 0; j < 5; j++) {
                  var O = z + 5 * j, C = h[O], M = u[O], I = u[(z + 1) % 5 + 5 * j], K = u[(z + 2) % 5 + 5 * j];
                  C.high = M.high ^ ~I.high & K.high, C.low = M.low ^ ~I.low & K.low;
                }
              var C = h[0], W = v[k];
              C.high ^= W.high, C.low ^= W.low;
            }
          },
          _doFinalize: function() {
            var x = this._data, b = x.words;
            this._nDataBytes * 8;
            var h = x.sigBytes * 8, g = this.blockSize * 32;
            b[h >>> 5] |= 1 << 24 - h % 32, b[(e.ceil((h + 1) / g) * g >>> 5) - 1] |= 128, x.sigBytes = b.length * 4, this._process();
            for (var y = this._state, B = this.cfg.outputLength / 8, E = B / 8, C = [], k = 0; k < E; k++) {
              var z = y[k], A = z.high, D = z.low;
              A = (A << 8 | A >>> 24) & 16711935 | (A << 24 | A >>> 8) & 4278255360, D = (D << 8 | D >>> 24) & 16711935 | (D << 24 | D >>> 8) & 4278255360, C.push(D), C.push(A);
            }
            return new c.init(C, B);
          },
          clone: function() {
            for (var x = l.clone.call(this), b = x._state = this._state.slice(0), h = 0; h < 25; h++)
              b[h] = b[h].clone();
            return x;
          }
        });
        t.SHA3 = l._createHelper(d), t.HmacSHA3 = l._createHmacHelper(d);
      })(Math), i.SHA3;
    });
  })(va)), va.exports;
}
var ha = { exports: {} }, qs = ha.exports, rt;
function Ps() {
  return rt || (rt = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(qs, function(i) {
      return (function(e) {
        var t = i, r = t.lib, c = r.WordArray, l = r.Hasher, m = t.algo, s = c.create([
          0,
          1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          7,
          4,
          13,
          1,
          10,
          6,
          15,
          3,
          12,
          0,
          9,
          5,
          2,
          14,
          11,
          8,
          3,
          10,
          14,
          4,
          9,
          15,
          8,
          1,
          2,
          7,
          0,
          6,
          13,
          11,
          5,
          12,
          1,
          9,
          11,
          10,
          0,
          8,
          12,
          4,
          13,
          3,
          7,
          15,
          14,
          5,
          6,
          2,
          4,
          0,
          5,
          9,
          7,
          12,
          2,
          10,
          14,
          1,
          3,
          8,
          11,
          6,
          15,
          13
        ]), o = c.create([
          5,
          14,
          7,
          0,
          9,
          2,
          11,
          4,
          13,
          6,
          15,
          8,
          1,
          10,
          3,
          12,
          6,
          11,
          3,
          7,
          0,
          13,
          5,
          10,
          14,
          15,
          8,
          12,
          4,
          9,
          1,
          2,
          15,
          5,
          1,
          3,
          7,
          14,
          6,
          9,
          11,
          8,
          12,
          2,
          10,
          0,
          4,
          13,
          8,
          6,
          4,
          1,
          3,
          11,
          15,
          0,
          5,
          12,
          2,
          13,
          9,
          7,
          10,
          14,
          12,
          15,
          10,
          4,
          1,
          5,
          8,
          7,
          6,
          2,
          13,
          14,
          0,
          3,
          9,
          11
        ]), f = c.create([
          11,
          14,
          15,
          12,
          5,
          8,
          7,
          9,
          11,
          13,
          14,
          15,
          6,
          7,
          9,
          8,
          7,
          6,
          8,
          13,
          11,
          9,
          7,
          15,
          7,
          12,
          15,
          9,
          11,
          7,
          13,
          12,
          11,
          13,
          6,
          7,
          14,
          9,
          13,
          15,
          14,
          8,
          13,
          6,
          5,
          12,
          7,
          5,
          11,
          12,
          14,
          15,
          14,
          15,
          9,
          8,
          9,
          14,
          5,
          6,
          8,
          6,
          5,
          12,
          9,
          15,
          5,
          11,
          6,
          8,
          13,
          12,
          5,
          12,
          13,
          14,
          11,
          8,
          5,
          6
        ]), p = c.create([
          8,
          9,
          9,
          11,
          13,
          15,
          15,
          5,
          7,
          7,
          8,
          11,
          14,
          14,
          12,
          6,
          9,
          13,
          15,
          7,
          12,
          8,
          9,
          11,
          7,
          7,
          12,
          7,
          6,
          15,
          13,
          11,
          9,
          7,
          15,
          11,
          8,
          6,
          6,
          14,
          12,
          13,
          5,
          14,
          13,
          13,
          7,
          5,
          15,
          5,
          8,
          11,
          14,
          14,
          6,
          14,
          6,
          9,
          12,
          9,
          12,
          5,
          15,
          8,
          8,
          5,
          12,
          9,
          12,
          5,
          14,
          6,
          8,
          13,
          6,
          5,
          15,
          13,
          11,
          11
        ]), v = c.create([0, 1518500249, 1859775393, 2400959708, 2840853838]), u = c.create([1352829926, 1548603684, 1836072691, 2053994217, 0]), d = m.RIPEMD160 = l.extend({
          _doReset: function() {
            this._hash = c.create([1732584193, 4023233417, 2562383102, 271733878, 3285377520]);
          },
          _doProcessBlock: function(E, C) {
            for (var k = 0; k < 16; k++) {
              var z = C + k, A = E[z];
              E[z] = (A << 8 | A >>> 24) & 16711935 | (A << 24 | A >>> 8) & 4278255360;
            }
            var D = this._hash.words, j = v.words, T = u.words, N = s.words, $ = o.words, _ = f.words, P = p.words, O, H, L, w, R, q, S, M, I, K;
            q = O = D[0], S = H = D[1], M = L = D[2], I = w = D[3], K = R = D[4];
            for (var W, k = 0; k < 80; k += 1)
              W = O + E[C + N[k]] | 0, k < 16 ? W += x(H, L, w) + j[0] : k < 32 ? W += b(H, L, w) + j[1] : k < 48 ? W += h(H, L, w) + j[2] : k < 64 ? W += g(H, L, w) + j[3] : W += y(H, L, w) + j[4], W = W | 0, W = B(W, _[k]), W = W + R | 0, O = R, R = w, w = B(L, 10), L = H, H = W, W = q + E[C + $[k]] | 0, k < 16 ? W += y(S, M, I) + T[0] : k < 32 ? W += g(S, M, I) + T[1] : k < 48 ? W += h(S, M, I) + T[2] : k < 64 ? W += b(S, M, I) + T[3] : W += x(S, M, I) + T[4], W = W | 0, W = B(W, P[k]), W = W + K | 0, q = K, K = I, I = B(M, 10), M = S, S = W;
            W = D[1] + L + I | 0, D[1] = D[2] + w + K | 0, D[2] = D[3] + R + q | 0, D[3] = D[4] + O + S | 0, D[4] = D[0] + H + M | 0, D[0] = W;
          },
          _doFinalize: function() {
            var E = this._data, C = E.words, k = this._nDataBytes * 8, z = E.sigBytes * 8;
            C[z >>> 5] |= 128 << 24 - z % 32, C[(z + 64 >>> 9 << 4) + 14] = (k << 8 | k >>> 24) & 16711935 | (k << 24 | k >>> 8) & 4278255360, E.sigBytes = (C.length + 1) * 4, this._process();
            for (var A = this._hash, D = A.words, j = 0; j < 5; j++) {
              var T = D[j];
              D[j] = (T << 8 | T >>> 24) & 16711935 | (T << 24 | T >>> 8) & 4278255360;
            }
            return A;
          },
          clone: function() {
            var E = l.clone.call(this);
            return E._hash = this._hash.clone(), E;
          }
        });
        function x(E, C, k) {
          return E ^ C ^ k;
        }
        function b(E, C, k) {
          return E & C | ~E & k;
        }
        function h(E, C, k) {
          return (E | ~C) ^ k;
        }
        function g(E, C, k) {
          return E & k | C & ~k;
        }
        function y(E, C, k) {
          return E ^ (C | ~k);
        }
        function B(E, C) {
          return E << C | E >>> 32 - C;
        }
        t.RIPEMD160 = l._createHelper(d), t.HmacRIPEMD160 = l._createHmacHelper(d);
      })(), i.RIPEMD160;
    });
  })(ha)), ha.exports;
}
var ba = { exports: {} }, zs = ba.exports, ot;
function Ci() {
  return ot || (ot = 1, (function(a, n) {
    (function(i, e) {
      a.exports = e(V());
    })(zs, function(i) {
      (function() {
        var e = i, t = e.lib, r = t.Base, c = e.enc, l = c.Utf8, m = e.algo;
        m.HMAC = r.extend({
          /**
           * Initializes a newly created HMAC.
           *
           * @param {Hasher} hasher The hash algorithm to use.
           * @param {WordArray|string} key The secret key.
           *
           * @example
           *
           *     var hmacHasher = CryptoJS.algo.HMAC.create(CryptoJS.algo.SHA256, key);
           */
          init: function(s, o) {
            s = this._hasher = new s.init(), typeof o == "string" && (o = l.parse(o));
            var f = s.blockSize, p = f * 4;
            o.sigBytes > p && (o = s.finalize(o)), o.clamp();
            for (var v = this._oKey = o.clone(), u = this._iKey = o.clone(), d = v.words, x = u.words, b = 0; b < f; b++)
              d[b] ^= 1549556828, x[b] ^= 909522486;
            v.sigBytes = u.sigBytes = p, this.reset();
          },
          /**
           * Resets this HMAC to its initial state.
           *
           * @example
           *
           *     hmacHasher.reset();
           */
          reset: function() {
            var s = this._hasher;
            s.reset(), s.update(this._iKey);
          },
          /**
           * Updates this HMAC with a message.
           *
           * @param {WordArray|string} messageUpdate The message to append.
           *
           * @return {HMAC} This HMAC instance.
           *
           * @example
           *
           *     hmacHasher.update('message');
           *     hmacHasher.update(wordArray);
           */
          update: function(s) {
            return this._hasher.update(s), this;
          },
          /**
           * Finalizes the HMAC computation.
           * Note that the finalize operation is effectively a destructive, read-once operation.
           *
           * @param {WordArray|string} messageUpdate (Optional) A final message update.
           *
           * @return {WordArray} The HMAC.
           *
           * @example
           *
           *     var hmac = hmacHasher.finalize();
           *     var hmac = hmacHasher.finalize('message');
           *     var hmac = hmacHasher.finalize(wordArray);
           */
          finalize: function(s) {
            var o = this._hasher, f = o.finalize(s);
            o.reset();
            var p = o.finalize(this._oKey.clone().concat(f));
            return p;
          }
        });
      })();
    });
  })(ba)), ba.exports;
}
var ga = { exports: {} }, Ls = ga.exports, st;
function Us() {
  return st || (st = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), Ei(), Ci());
    })(Ls, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.Base, c = t.WordArray, l = e.algo, m = l.SHA256, s = l.HMAC, o = l.PBKDF2 = r.extend({
          /**
           * Configuration options.
           *
           * @property {number} keySize The key size in words to generate. Default: 4 (128 bits)
           * @property {Hasher} hasher The hasher to use. Default: SHA256
           * @property {number} iterations The number of iterations to perform. Default: 250000
           */
          cfg: r.extend({
            keySize: 128 / 32,
            hasher: m,
            iterations: 25e4
          }),
          /**
           * Initializes a newly created key derivation function.
           *
           * @param {Object} cfg (Optional) The configuration options to use for the derivation.
           *
           * @example
           *
           *     var kdf = CryptoJS.algo.PBKDF2.create();
           *     var kdf = CryptoJS.algo.PBKDF2.create({ keySize: 8 });
           *     var kdf = CryptoJS.algo.PBKDF2.create({ keySize: 8, iterations: 1000 });
           */
          init: function(f) {
            this.cfg = this.cfg.extend(f);
          },
          /**
           * Computes the Password-Based Key Derivation Function 2.
           *
           * @param {WordArray|string} password The password.
           * @param {WordArray|string} salt A salt.
           *
           * @return {WordArray} The derived key.
           *
           * @example
           *
           *     var key = kdf.compute(password, salt);
           */
          compute: function(f, p) {
            for (var v = this.cfg, u = s.create(v.hasher, f), d = c.create(), x = c.create([1]), b = d.words, h = x.words, g = v.keySize, y = v.iterations; b.length < g; ) {
              var B = u.update(p).finalize(x);
              u.reset();
              for (var E = B.words, C = E.length, k = B, z = 1; z < y; z++) {
                k = u.finalize(k), u.reset();
                for (var A = k.words, D = 0; D < C; D++)
                  E[D] ^= A[D];
              }
              d.concat(B), h[0]++;
            }
            return d.sigBytes = g * 4, d;
          }
        });
        e.PBKDF2 = function(f, p, v) {
          return o.create(v).compute(f, p);
        };
      })(), i.PBKDF2;
    });
  })(ga)), ga.exports;
}
var ya = { exports: {} }, Ns = ya.exports, ct;
function Be() {
  return ct || (ct = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), lo(), Ci());
    })(Ns, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.Base, c = t.WordArray, l = e.algo, m = l.MD5, s = l.EvpKDF = r.extend({
          /**
           * Configuration options.
           *
           * @property {number} keySize The key size in words to generate. Default: 4 (128 bits)
           * @property {Hasher} hasher The hash algorithm to use. Default: MD5
           * @property {number} iterations The number of iterations to perform. Default: 1
           */
          cfg: r.extend({
            keySize: 128 / 32,
            hasher: m,
            iterations: 1
          }),
          /**
           * Initializes a newly created key derivation function.
           *
           * @param {Object} cfg (Optional) The configuration options to use for the derivation.
           *
           * @example
           *
           *     var kdf = CryptoJS.algo.EvpKDF.create();
           *     var kdf = CryptoJS.algo.EvpKDF.create({ keySize: 8 });
           *     var kdf = CryptoJS.algo.EvpKDF.create({ keySize: 8, iterations: 1000 });
           */
          init: function(o) {
            this.cfg = this.cfg.extend(o);
          },
          /**
           * Derives a key from a password.
           *
           * @param {WordArray|string} password The password.
           * @param {WordArray|string} salt A salt.
           *
           * @return {WordArray} The derived key.
           *
           * @example
           *
           *     var key = kdf.compute(password, salt);
           */
          compute: function(o, f) {
            for (var p, v = this.cfg, u = v.hasher.create(), d = c.create(), x = d.words, b = v.keySize, h = v.iterations; x.length < b; ) {
              p && u.update(p), p = u.update(o).finalize(f), u.reset();
              for (var g = 1; g < h; g++)
                p = u.finalize(p), u.reset();
              d.concat(p);
            }
            return d.sigBytes = b * 4, d;
          }
        });
        e.EvpKDF = function(o, f, p) {
          return s.create(p).compute(o, f);
        };
      })(), i.EvpKDF;
    });
  })(ya)), ya.exports;
}
var Ea = { exports: {} }, Hs = Ea.exports, pt;
function oe() {
  return pt || (pt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), Be());
    })(Hs, function(i) {
      i.lib.Cipher || (function(e) {
        var t = i, r = t.lib, c = r.Base, l = r.WordArray, m = r.BufferedBlockAlgorithm, s = t.enc;
        s.Utf8;
        var o = s.Base64, f = t.algo, p = f.EvpKDF, v = r.Cipher = m.extend({
          /**
           * Configuration options.
           *
           * @property {WordArray} iv The IV to use for this operation.
           */
          cfg: c.extend(),
          /**
           * Creates this cipher in encryption mode.
           *
           * @param {WordArray} key The key.
           * @param {Object} cfg (Optional) The configuration options to use for this operation.
           *
           * @return {Cipher} A cipher instance.
           *
           * @static
           *
           * @example
           *
           *     var cipher = CryptoJS.algo.AES.createEncryptor(keyWordArray, { iv: ivWordArray });
           */
          createEncryptor: function(A, D) {
            return this.create(this._ENC_XFORM_MODE, A, D);
          },
          /**
           * Creates this cipher in decryption mode.
           *
           * @param {WordArray} key The key.
           * @param {Object} cfg (Optional) The configuration options to use for this operation.
           *
           * @return {Cipher} A cipher instance.
           *
           * @static
           *
           * @example
           *
           *     var cipher = CryptoJS.algo.AES.createDecryptor(keyWordArray, { iv: ivWordArray });
           */
          createDecryptor: function(A, D) {
            return this.create(this._DEC_XFORM_MODE, A, D);
          },
          /**
           * Initializes a newly created cipher.
           *
           * @param {number} xformMode Either the encryption or decryption transormation mode constant.
           * @param {WordArray} key The key.
           * @param {Object} cfg (Optional) The configuration options to use for this operation.
           *
           * @example
           *
           *     var cipher = CryptoJS.algo.AES.create(CryptoJS.algo.AES._ENC_XFORM_MODE, keyWordArray, { iv: ivWordArray });
           */
          init: function(A, D, j) {
            this.cfg = this.cfg.extend(j), this._xformMode = A, this._key = D, this.reset();
          },
          /**
           * Resets this cipher to its initial state.
           *
           * @example
           *
           *     cipher.reset();
           */
          reset: function() {
            m.reset.call(this), this._doReset();
          },
          /**
           * Adds data to be encrypted or decrypted.
           *
           * @param {WordArray|string} dataUpdate The data to encrypt or decrypt.
           *
           * @return {WordArray} The data after processing.
           *
           * @example
           *
           *     var encrypted = cipher.process('data');
           *     var encrypted = cipher.process(wordArray);
           */
          process: function(A) {
            return this._append(A), this._process();
          },
          /**
           * Finalizes the encryption or decryption process.
           * Note that the finalize operation is effectively a destructive, read-once operation.
           *
           * @param {WordArray|string} dataUpdate The final data to encrypt or decrypt.
           *
           * @return {WordArray} The data after final processing.
           *
           * @example
           *
           *     var encrypted = cipher.finalize();
           *     var encrypted = cipher.finalize('data');
           *     var encrypted = cipher.finalize(wordArray);
           */
          finalize: function(A) {
            A && this._append(A);
            var D = this._doFinalize();
            return D;
          },
          keySize: 128 / 32,
          ivSize: 128 / 32,
          _ENC_XFORM_MODE: 1,
          _DEC_XFORM_MODE: 2,
          /**
           * Creates shortcut functions to a cipher's object interface.
           *
           * @param {Cipher} cipher The cipher to create a helper for.
           *
           * @return {Object} An object with encrypt and decrypt shortcut functions.
           *
           * @static
           *
           * @example
           *
           *     var AES = CryptoJS.lib.Cipher._createHelper(CryptoJS.algo.AES);
           */
          _createHelper: /* @__PURE__ */ (function() {
            function A(D) {
              return typeof D == "string" ? z : E;
            }
            return function(D) {
              return {
                encrypt: function(j, T, N) {
                  return A(T).encrypt(D, j, T, N);
                },
                decrypt: function(j, T, N) {
                  return A(T).decrypt(D, j, T, N);
                }
              };
            };
          })()
        });
        r.StreamCipher = v.extend({
          _doFinalize: function() {
            var A = this._process(!0);
            return A;
          },
          blockSize: 1
        });
        var u = t.mode = {}, d = r.BlockCipherMode = c.extend({
          /**
           * Creates this mode for encryption.
           *
           * @param {Cipher} cipher A block cipher instance.
           * @param {Array} iv The IV words.
           *
           * @static
           *
           * @example
           *
           *     var mode = CryptoJS.mode.CBC.createEncryptor(cipher, iv.words);
           */
          createEncryptor: function(A, D) {
            return this.Encryptor.create(A, D);
          },
          /**
           * Creates this mode for decryption.
           *
           * @param {Cipher} cipher A block cipher instance.
           * @param {Array} iv The IV words.
           *
           * @static
           *
           * @example
           *
           *     var mode = CryptoJS.mode.CBC.createDecryptor(cipher, iv.words);
           */
          createDecryptor: function(A, D) {
            return this.Decryptor.create(A, D);
          },
          /**
           * Initializes a newly created mode.
           *
           * @param {Cipher} cipher A block cipher instance.
           * @param {Array} iv The IV words.
           *
           * @example
           *
           *     var mode = CryptoJS.mode.CBC.Encryptor.create(cipher, iv.words);
           */
          init: function(A, D) {
            this._cipher = A, this._iv = D;
          }
        }), x = u.CBC = (function() {
          var A = d.extend();
          A.Encryptor = A.extend({
            /**
             * Processes the data block at offset.
             *
             * @param {Array} words The data words to operate on.
             * @param {number} offset The offset where the block starts.
             *
             * @example
             *
             *     mode.processBlock(data.words, offset);
             */
            processBlock: function(j, T) {
              var N = this._cipher, $ = N.blockSize;
              D.call(this, j, T, $), N.encryptBlock(j, T), this._prevBlock = j.slice(T, T + $);
            }
          }), A.Decryptor = A.extend({
            /**
             * Processes the data block at offset.
             *
             * @param {Array} words The data words to operate on.
             * @param {number} offset The offset where the block starts.
             *
             * @example
             *
             *     mode.processBlock(data.words, offset);
             */
            processBlock: function(j, T) {
              var N = this._cipher, $ = N.blockSize, _ = j.slice(T, T + $);
              N.decryptBlock(j, T), D.call(this, j, T, $), this._prevBlock = _;
            }
          });
          function D(j, T, N) {
            var $, _ = this._iv;
            _ ? ($ = _, this._iv = e) : $ = this._prevBlock;
            for (var P = 0; P < N; P++)
              j[T + P] ^= $[P];
          }
          return A;
        })(), b = t.pad = {}, h = b.Pkcs7 = {
          /**
           * Pads data using the algorithm defined in PKCS #5/7.
           *
           * @param {WordArray} data The data to pad.
           * @param {number} blockSize The multiple that the data should be padded to.
           *
           * @static
           *
           * @example
           *
           *     CryptoJS.pad.Pkcs7.pad(wordArray, 4);
           */
          pad: function(A, D) {
            for (var j = D * 4, T = j - A.sigBytes % j, N = T << 24 | T << 16 | T << 8 | T, $ = [], _ = 0; _ < T; _ += 4)
              $.push(N);
            var P = l.create($, T);
            A.concat(P);
          },
          /**
           * Unpads data that had been padded using the algorithm defined in PKCS #5/7.
           *
           * @param {WordArray} data The data to unpad.
           *
           * @static
           *
           * @example
           *
           *     CryptoJS.pad.Pkcs7.unpad(wordArray);
           */
          unpad: function(A) {
            var D = A.words[A.sigBytes - 1 >>> 2] & 255;
            A.sigBytes -= D;
          }
        };
        r.BlockCipher = v.extend({
          /**
           * Configuration options.
           *
           * @property {Mode} mode The block mode to use. Default: CBC
           * @property {Padding} padding The padding strategy to use. Default: Pkcs7
           */
          cfg: v.cfg.extend({
            mode: x,
            padding: h
          }),
          reset: function() {
            var A;
            v.reset.call(this);
            var D = this.cfg, j = D.iv, T = D.mode;
            this._xformMode == this._ENC_XFORM_MODE ? A = T.createEncryptor : (A = T.createDecryptor, this._minBufferSize = 1), this._mode && this._mode.__creator == A ? this._mode.init(this, j && j.words) : (this._mode = A.call(T, this, j && j.words), this._mode.__creator = A);
          },
          _doProcessBlock: function(A, D) {
            this._mode.processBlock(A, D);
          },
          _doFinalize: function() {
            var A, D = this.cfg.padding;
            return this._xformMode == this._ENC_XFORM_MODE ? (D.pad(this._data, this.blockSize), A = this._process(!0)) : (A = this._process(!0), D.unpad(A)), A;
          },
          blockSize: 128 / 32
        });
        var g = r.CipherParams = c.extend({
          /**
           * Initializes a newly created cipher params object.
           *
           * @param {Object} cipherParams An object with any of the possible cipher parameters.
           *
           * @example
           *
           *     var cipherParams = CryptoJS.lib.CipherParams.create({
           *         ciphertext: ciphertextWordArray,
           *         key: keyWordArray,
           *         iv: ivWordArray,
           *         salt: saltWordArray,
           *         algorithm: CryptoJS.algo.AES,
           *         mode: CryptoJS.mode.CBC,
           *         padding: CryptoJS.pad.PKCS7,
           *         blockSize: 4,
           *         formatter: CryptoJS.format.OpenSSL
           *     });
           */
          init: function(A) {
            this.mixIn(A);
          },
          /**
           * Converts this cipher params object to a string.
           *
           * @param {Format} formatter (Optional) The formatting strategy to use.
           *
           * @return {string} The stringified cipher params.
           *
           * @throws Error If neither the formatter nor the default formatter is set.
           *
           * @example
           *
           *     var string = cipherParams + '';
           *     var string = cipherParams.toString();
           *     var string = cipherParams.toString(CryptoJS.format.OpenSSL);
           */
          toString: function(A) {
            return (A || this.formatter).stringify(this);
          }
        }), y = t.format = {}, B = y.OpenSSL = {
          /**
           * Converts a cipher params object to an OpenSSL-compatible string.
           *
           * @param {CipherParams} cipherParams The cipher params object.
           *
           * @return {string} The OpenSSL-compatible string.
           *
           * @static
           *
           * @example
           *
           *     var openSSLString = CryptoJS.format.OpenSSL.stringify(cipherParams);
           */
          stringify: function(A) {
            var D, j = A.ciphertext, T = A.salt;
            return T ? D = l.create([1398893684, 1701076831]).concat(T).concat(j) : D = j, D.toString(o);
          },
          /**
           * Converts an OpenSSL-compatible string to a cipher params object.
           *
           * @param {string} openSSLStr The OpenSSL-compatible string.
           *
           * @return {CipherParams} The cipher params object.
           *
           * @static
           *
           * @example
           *
           *     var cipherParams = CryptoJS.format.OpenSSL.parse(openSSLString);
           */
          parse: function(A) {
            var D, j = o.parse(A), T = j.words;
            return T[0] == 1398893684 && T[1] == 1701076831 && (D = l.create(T.slice(2, 4)), T.splice(0, 4), j.sigBytes -= 16), g.create({ ciphertext: j, salt: D });
          }
        }, E = r.SerializableCipher = c.extend({
          /**
           * Configuration options.
           *
           * @property {Formatter} format The formatting strategy to convert cipher param objects to and from a string. Default: OpenSSL
           */
          cfg: c.extend({
            format: B
          }),
          /**
           * Encrypts a message.
           *
           * @param {Cipher} cipher The cipher algorithm to use.
           * @param {WordArray|string} message The message to encrypt.
           * @param {WordArray} key The key.
           * @param {Object} cfg (Optional) The configuration options to use for this operation.
           *
           * @return {CipherParams} A cipher params object.
           *
           * @static
           *
           * @example
           *
           *     var ciphertextParams = CryptoJS.lib.SerializableCipher.encrypt(CryptoJS.algo.AES, message, key);
           *     var ciphertextParams = CryptoJS.lib.SerializableCipher.encrypt(CryptoJS.algo.AES, message, key, { iv: iv });
           *     var ciphertextParams = CryptoJS.lib.SerializableCipher.encrypt(CryptoJS.algo.AES, message, key, { iv: iv, format: CryptoJS.format.OpenSSL });
           */
          encrypt: function(A, D, j, T) {
            T = this.cfg.extend(T);
            var N = A.createEncryptor(j, T), $ = N.finalize(D), _ = N.cfg;
            return g.create({
              ciphertext: $,
              key: j,
              iv: _.iv,
              algorithm: A,
              mode: _.mode,
              padding: _.padding,
              blockSize: A.blockSize,
              formatter: T.format
            });
          },
          /**
           * Decrypts serialized ciphertext.
           *
           * @param {Cipher} cipher The cipher algorithm to use.
           * @param {CipherParams|string} ciphertext The ciphertext to decrypt.
           * @param {WordArray} key The key.
           * @param {Object} cfg (Optional) The configuration options to use for this operation.
           *
           * @return {WordArray} The plaintext.
           *
           * @static
           *
           * @example
           *
           *     var plaintext = CryptoJS.lib.SerializableCipher.decrypt(CryptoJS.algo.AES, formattedCiphertext, key, { iv: iv, format: CryptoJS.format.OpenSSL });
           *     var plaintext = CryptoJS.lib.SerializableCipher.decrypt(CryptoJS.algo.AES, ciphertextParams, key, { iv: iv, format: CryptoJS.format.OpenSSL });
           */
          decrypt: function(A, D, j, T) {
            T = this.cfg.extend(T), D = this._parse(D, T.format);
            var N = A.createDecryptor(j, T).finalize(D.ciphertext);
            return N;
          },
          /**
           * Converts serialized ciphertext to CipherParams,
           * else assumed CipherParams already and returns ciphertext unchanged.
           *
           * @param {CipherParams|string} ciphertext The ciphertext.
           * @param {Formatter} format The formatting strategy to use to parse serialized ciphertext.
           *
           * @return {CipherParams} The unserialized ciphertext.
           *
           * @static
           *
           * @example
           *
           *     var ciphertextParams = CryptoJS.lib.SerializableCipher._parse(ciphertextStringOrParams, format);
           */
          _parse: function(A, D) {
            return typeof A == "string" ? D.parse(A, this) : A;
          }
        }), C = t.kdf = {}, k = C.OpenSSL = {
          /**
           * Derives a key and IV from a password.
           *
           * @param {string} password The password to derive from.
           * @param {number} keySize The size in words of the key to generate.
           * @param {number} ivSize The size in words of the IV to generate.
           * @param {WordArray|string} salt (Optional) A 64-bit salt to use. If omitted, a salt will be generated randomly.
           *
           * @return {CipherParams} A cipher params object with the key, IV, and salt.
           *
           * @static
           *
           * @example
           *
           *     var derivedParams = CryptoJS.kdf.OpenSSL.execute('Password', 256/32, 128/32);
           *     var derivedParams = CryptoJS.kdf.OpenSSL.execute('Password', 256/32, 128/32, 'saltsalt');
           */
          execute: function(A, D, j, T, N) {
            if (T || (T = l.random(64 / 8)), N)
              var $ = p.create({ keySize: D + j, hasher: N }).compute(A, T);
            else
              var $ = p.create({ keySize: D + j }).compute(A, T);
            var _ = l.create($.words.slice(D), j * 4);
            return $.sigBytes = D * 4, g.create({ key: $, iv: _, salt: T });
          }
        }, z = r.PasswordBasedCipher = E.extend({
          /**
           * Configuration options.
           *
           * @property {KDF} kdf The key derivation function to use to generate a key and IV from a password. Default: OpenSSL
           */
          cfg: E.cfg.extend({
            kdf: k
          }),
          /**
           * Encrypts a message using a password.
           *
           * @param {Cipher} cipher The cipher algorithm to use.
           * @param {WordArray|string} message The message to encrypt.
           * @param {string} password The password.
           * @param {Object} cfg (Optional) The configuration options to use for this operation.
           *
           * @return {CipherParams} A cipher params object.
           *
           * @static
           *
           * @example
           *
           *     var ciphertextParams = CryptoJS.lib.PasswordBasedCipher.encrypt(CryptoJS.algo.AES, message, 'password');
           *     var ciphertextParams = CryptoJS.lib.PasswordBasedCipher.encrypt(CryptoJS.algo.AES, message, 'password', { format: CryptoJS.format.OpenSSL });
           */
          encrypt: function(A, D, j, T) {
            T = this.cfg.extend(T);
            var N = T.kdf.execute(j, A.keySize, A.ivSize, T.salt, T.hasher);
            T.iv = N.iv;
            var $ = E.encrypt.call(this, A, D, N.key, T);
            return $.mixIn(N), $;
          },
          /**
           * Decrypts serialized ciphertext using a password.
           *
           * @param {Cipher} cipher The cipher algorithm to use.
           * @param {CipherParams|string} ciphertext The ciphertext to decrypt.
           * @param {string} password The password.
           * @param {Object} cfg (Optional) The configuration options to use for this operation.
           *
           * @return {WordArray} The plaintext.
           *
           * @static
           *
           * @example
           *
           *     var plaintext = CryptoJS.lib.PasswordBasedCipher.decrypt(CryptoJS.algo.AES, formattedCiphertext, 'password', { format: CryptoJS.format.OpenSSL });
           *     var plaintext = CryptoJS.lib.PasswordBasedCipher.decrypt(CryptoJS.algo.AES, ciphertextParams, 'password', { format: CryptoJS.format.OpenSSL });
           */
          decrypt: function(A, D, j, T) {
            T = this.cfg.extend(T), D = this._parse(D, T.format);
            var N = T.kdf.execute(j, A.keySize, A.ivSize, D.salt, T.hasher);
            T.iv = N.iv;
            var $ = E.decrypt.call(this, A, D, N.key, T);
            return $;
          }
        });
      })();
    });
  })(Ea)), Ea.exports;
}
var Ca = { exports: {} }, Is = Ca.exports, lt;
function $s() {
  return lt || (lt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(Is, function(i) {
      return i.mode.CFB = (function() {
        var e = i.lib.BlockCipherMode.extend();
        e.Encryptor = e.extend({
          processBlock: function(r, c) {
            var l = this._cipher, m = l.blockSize;
            t.call(this, r, c, m, l), this._prevBlock = r.slice(c, c + m);
          }
        }), e.Decryptor = e.extend({
          processBlock: function(r, c) {
            var l = this._cipher, m = l.blockSize, s = r.slice(c, c + m);
            t.call(this, r, c, m, l), this._prevBlock = s;
          }
        });
        function t(r, c, l, m) {
          var s, o = this._iv;
          o ? (s = o.slice(0), this._iv = void 0) : s = this._prevBlock, m.encryptBlock(s, 0);
          for (var f = 0; f < l; f++)
            r[c + f] ^= s[f];
        }
        return e;
      })(), i.mode.CFB;
    });
  })(Ca)), Ca.exports;
}
var wa = { exports: {} }, Ms = wa.exports, ut;
function Ws() {
  return ut || (ut = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(Ms, function(i) {
      return i.mode.CTR = (function() {
        var e = i.lib.BlockCipherMode.extend(), t = e.Encryptor = e.extend({
          processBlock: function(r, c) {
            var l = this._cipher, m = l.blockSize, s = this._iv, o = this._counter;
            s && (o = this._counter = s.slice(0), this._iv = void 0);
            var f = o.slice(0);
            l.encryptBlock(f, 0), o[m - 1] = o[m - 1] + 1 | 0;
            for (var p = 0; p < m; p++)
              r[c + p] ^= f[p];
          }
        });
        return e.Decryptor = t, e;
      })(), i.mode.CTR;
    });
  })(wa)), wa.exports;
}
var Aa = { exports: {} }, Gs = Aa.exports, xt;
function Ks() {
  return xt || (xt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(Gs, function(i) {
      return i.mode.CTRGladman = (function() {
        var e = i.lib.BlockCipherMode.extend();
        function t(l) {
          if ((l >> 24 & 255) === 255) {
            var m = l >> 16 & 255, s = l >> 8 & 255, o = l & 255;
            m === 255 ? (m = 0, s === 255 ? (s = 0, o === 255 ? o = 0 : ++o) : ++s) : ++m, l = 0, l += m << 16, l += s << 8, l += o;
          } else
            l += 1 << 24;
          return l;
        }
        function r(l) {
          return (l[0] = t(l[0])) === 0 && (l[1] = t(l[1])), l;
        }
        var c = e.Encryptor = e.extend({
          processBlock: function(l, m) {
            var s = this._cipher, o = s.blockSize, f = this._iv, p = this._counter;
            f && (p = this._counter = f.slice(0), this._iv = void 0), r(p);
            var v = p.slice(0);
            s.encryptBlock(v, 0);
            for (var u = 0; u < o; u++)
              l[m + u] ^= v[u];
          }
        });
        return e.Decryptor = c, e;
      })(), i.mode.CTRGladman;
    });
  })(Aa)), Aa.exports;
}
var Ba = { exports: {} }, Vs = Ba.exports, dt;
function Xs() {
  return dt || (dt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(Vs, function(i) {
      return i.mode.OFB = (function() {
        var e = i.lib.BlockCipherMode.extend(), t = e.Encryptor = e.extend({
          processBlock: function(r, c) {
            var l = this._cipher, m = l.blockSize, s = this._iv, o = this._keystream;
            s && (o = this._keystream = s.slice(0), this._iv = void 0), l.encryptBlock(o, 0);
            for (var f = 0; f < m; f++)
              r[c + f] ^= o[f];
          }
        });
        return e.Decryptor = t, e;
      })(), i.mode.OFB;
    });
  })(Ba)), Ba.exports;
}
var Fa = { exports: {} }, Ys = Fa.exports, ft;
function Js() {
  return ft || (ft = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(Ys, function(i) {
      return i.mode.ECB = (function() {
        var e = i.lib.BlockCipherMode.extend();
        return e.Encryptor = e.extend({
          processBlock: function(t, r) {
            this._cipher.encryptBlock(t, r);
          }
        }), e.Decryptor = e.extend({
          processBlock: function(t, r) {
            this._cipher.decryptBlock(t, r);
          }
        }), e;
      })(), i.mode.ECB;
    });
  })(Fa)), Fa.exports;
}
var _a = { exports: {} }, Zs = _a.exports, mt;
function Qs() {
  return mt || (mt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(Zs, function(i) {
      return i.pad.AnsiX923 = {
        pad: function(e, t) {
          var r = e.sigBytes, c = t * 4, l = c - r % c, m = r + l - 1;
          e.clamp(), e.words[m >>> 2] |= l << 24 - m % 4 * 8, e.sigBytes += l;
        },
        unpad: function(e) {
          var t = e.words[e.sigBytes - 1 >>> 2] & 255;
          e.sigBytes -= t;
        }
      }, i.pad.Ansix923;
    });
  })(_a)), _a.exports;
}
var Da = { exports: {} }, ec = Da.exports, vt;
function ac() {
  return vt || (vt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(ec, function(i) {
      return i.pad.Iso10126 = {
        pad: function(e, t) {
          var r = t * 4, c = r - e.sigBytes % r;
          e.concat(i.lib.WordArray.random(c - 1)).concat(i.lib.WordArray.create([c << 24], 1));
        },
        unpad: function(e) {
          var t = e.words[e.sigBytes - 1 >>> 2] & 255;
          e.sigBytes -= t;
        }
      }, i.pad.Iso10126;
    });
  })(Da)), Da.exports;
}
var ka = { exports: {} }, nc = ka.exports, ht;
function ic() {
  return ht || (ht = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(nc, function(i) {
      return i.pad.Iso97971 = {
        pad: function(e, t) {
          e.concat(i.lib.WordArray.create([2147483648], 1)), i.pad.ZeroPadding.pad(e, t);
        },
        unpad: function(e) {
          i.pad.ZeroPadding.unpad(e), e.sigBytes--;
        }
      }, i.pad.Iso97971;
    });
  })(ka)), ka.exports;
}
var Ra = { exports: {} }, tc = Ra.exports, bt;
function rc() {
  return bt || (bt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(tc, function(i) {
      return i.pad.ZeroPadding = {
        pad: function(e, t) {
          var r = t * 4;
          e.clamp(), e.sigBytes += r - (e.sigBytes % r || r);
        },
        unpad: function(e) {
          for (var t = e.words, r = e.sigBytes - 1, r = e.sigBytes - 1; r >= 0; r--)
            if (t[r >>> 2] >>> 24 - r % 4 * 8 & 255) {
              e.sigBytes = r + 1;
              break;
            }
        }
      }, i.pad.ZeroPadding;
    });
  })(Ra)), Ra.exports;
}
var Sa = { exports: {} }, oc = Sa.exports, gt;
function sc() {
  return gt || (gt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(oc, function(i) {
      return i.pad.NoPadding = {
        pad: function() {
        },
        unpad: function() {
        }
      }, i.pad.NoPadding;
    });
  })(Sa)), Sa.exports;
}
var ja = { exports: {} }, cc = ja.exports, yt;
function pc() {
  return yt || (yt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), oe());
    })(cc, function(i) {
      return (function(e) {
        var t = i, r = t.lib, c = r.CipherParams, l = t.enc, m = l.Hex, s = t.format;
        s.Hex = {
          /**
           * Converts the ciphertext of a cipher params object to a hexadecimally encoded string.
           *
           * @param {CipherParams} cipherParams The cipher params object.
           *
           * @return {string} The hexadecimally encoded string.
           *
           * @static
           *
           * @example
           *
           *     var hexString = CryptoJS.format.Hex.stringify(cipherParams);
           */
          stringify: function(o) {
            return o.ciphertext.toString(m);
          },
          /**
           * Converts a hexadecimally encoded ciphertext string to a cipher params object.
           *
           * @param {string} input The hexadecimally encoded string.
           *
           * @return {CipherParams} The cipher params object.
           *
           * @static
           *
           * @example
           *
           *     var cipherParams = CryptoJS.format.Hex.parse(hexString);
           */
          parse: function(o) {
            var f = m.parse(o);
            return c.create({ ciphertext: f });
          }
        };
      })(), i.format.Hex;
    });
  })(ja)), ja.exports;
}
var Ta = { exports: {} }, lc = Ta.exports, Et;
function uc() {
  return Et || (Et = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), je(), Te(), Be(), oe());
    })(lc, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.BlockCipher, c = e.algo, l = [], m = [], s = [], o = [], f = [], p = [], v = [], u = [], d = [], x = [];
        (function() {
          for (var g = [], y = 0; y < 256; y++)
            y < 128 ? g[y] = y << 1 : g[y] = y << 1 ^ 283;
          for (var B = 0, E = 0, y = 0; y < 256; y++) {
            var C = E ^ E << 1 ^ E << 2 ^ E << 3 ^ E << 4;
            C = C >>> 8 ^ C & 255 ^ 99, l[B] = C, m[C] = B;
            var k = g[B], z = g[k], A = g[z], D = g[C] * 257 ^ C * 16843008;
            s[B] = D << 24 | D >>> 8, o[B] = D << 16 | D >>> 16, f[B] = D << 8 | D >>> 24, p[B] = D;
            var D = A * 16843009 ^ z * 65537 ^ k * 257 ^ B * 16843008;
            v[C] = D << 24 | D >>> 8, u[C] = D << 16 | D >>> 16, d[C] = D << 8 | D >>> 24, x[C] = D, B ? (B = k ^ g[g[g[A ^ k]]], E ^= g[g[E]]) : B = E = 1;
          }
        })();
        var b = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54], h = c.AES = r.extend({
          _doReset: function() {
            var g;
            if (!(this._nRounds && this._keyPriorReset === this._key)) {
              for (var y = this._keyPriorReset = this._key, B = y.words, E = y.sigBytes / 4, C = this._nRounds = E + 6, k = (C + 1) * 4, z = this._keySchedule = [], A = 0; A < k; A++)
                A < E ? z[A] = B[A] : (g = z[A - 1], A % E ? E > 6 && A % E == 4 && (g = l[g >>> 24] << 24 | l[g >>> 16 & 255] << 16 | l[g >>> 8 & 255] << 8 | l[g & 255]) : (g = g << 8 | g >>> 24, g = l[g >>> 24] << 24 | l[g >>> 16 & 255] << 16 | l[g >>> 8 & 255] << 8 | l[g & 255], g ^= b[A / E | 0] << 24), z[A] = z[A - E] ^ g);
              for (var D = this._invKeySchedule = [], j = 0; j < k; j++) {
                var A = k - j;
                if (j % 4)
                  var g = z[A];
                else
                  var g = z[A - 4];
                j < 4 || A <= 4 ? D[j] = g : D[j] = v[l[g >>> 24]] ^ u[l[g >>> 16 & 255]] ^ d[l[g >>> 8 & 255]] ^ x[l[g & 255]];
              }
            }
          },
          encryptBlock: function(g, y) {
            this._doCryptBlock(g, y, this._keySchedule, s, o, f, p, l);
          },
          decryptBlock: function(g, y) {
            var B = g[y + 1];
            g[y + 1] = g[y + 3], g[y + 3] = B, this._doCryptBlock(g, y, this._invKeySchedule, v, u, d, x, m);
            var B = g[y + 1];
            g[y + 1] = g[y + 3], g[y + 3] = B;
          },
          _doCryptBlock: function(g, y, B, E, C, k, z, A) {
            for (var D = this._nRounds, j = g[y] ^ B[0], T = g[y + 1] ^ B[1], N = g[y + 2] ^ B[2], $ = g[y + 3] ^ B[3], _ = 4, P = 1; P < D; P++) {
              var O = E[j >>> 24] ^ C[T >>> 16 & 255] ^ k[N >>> 8 & 255] ^ z[$ & 255] ^ B[_++], H = E[T >>> 24] ^ C[N >>> 16 & 255] ^ k[$ >>> 8 & 255] ^ z[j & 255] ^ B[_++], L = E[N >>> 24] ^ C[$ >>> 16 & 255] ^ k[j >>> 8 & 255] ^ z[T & 255] ^ B[_++], w = E[$ >>> 24] ^ C[j >>> 16 & 255] ^ k[T >>> 8 & 255] ^ z[N & 255] ^ B[_++];
              j = O, T = H, N = L, $ = w;
            }
            var O = (A[j >>> 24] << 24 | A[T >>> 16 & 255] << 16 | A[N >>> 8 & 255] << 8 | A[$ & 255]) ^ B[_++], H = (A[T >>> 24] << 24 | A[N >>> 16 & 255] << 16 | A[$ >>> 8 & 255] << 8 | A[j & 255]) ^ B[_++], L = (A[N >>> 24] << 24 | A[$ >>> 16 & 255] << 16 | A[j >>> 8 & 255] << 8 | A[T & 255]) ^ B[_++], w = (A[$ >>> 24] << 24 | A[j >>> 16 & 255] << 16 | A[T >>> 8 & 255] << 8 | A[N & 255]) ^ B[_++];
            g[y] = O, g[y + 1] = H, g[y + 2] = L, g[y + 3] = w;
          },
          keySize: 256 / 32
        });
        e.AES = r._createHelper(h);
      })(), i.AES;
    });
  })(Ta)), Ta.exports;
}
var Oa = { exports: {} }, xc = Oa.exports, Ct;
function dc() {
  return Ct || (Ct = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), je(), Te(), Be(), oe());
    })(xc, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.WordArray, c = t.BlockCipher, l = e.algo, m = [
          57,
          49,
          41,
          33,
          25,
          17,
          9,
          1,
          58,
          50,
          42,
          34,
          26,
          18,
          10,
          2,
          59,
          51,
          43,
          35,
          27,
          19,
          11,
          3,
          60,
          52,
          44,
          36,
          63,
          55,
          47,
          39,
          31,
          23,
          15,
          7,
          62,
          54,
          46,
          38,
          30,
          22,
          14,
          6,
          61,
          53,
          45,
          37,
          29,
          21,
          13,
          5,
          28,
          20,
          12,
          4
        ], s = [
          14,
          17,
          11,
          24,
          1,
          5,
          3,
          28,
          15,
          6,
          21,
          10,
          23,
          19,
          12,
          4,
          26,
          8,
          16,
          7,
          27,
          20,
          13,
          2,
          41,
          52,
          31,
          37,
          47,
          55,
          30,
          40,
          51,
          45,
          33,
          48,
          44,
          49,
          39,
          56,
          34,
          53,
          46,
          42,
          50,
          36,
          29,
          32
        ], o = [1, 2, 4, 6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 25, 27, 28], f = [
          {
            0: 8421888,
            268435456: 32768,
            536870912: 8421378,
            805306368: 2,
            1073741824: 512,
            1342177280: 8421890,
            1610612736: 8389122,
            1879048192: 8388608,
            2147483648: 514,
            2415919104: 8389120,
            2684354560: 33280,
            2952790016: 8421376,
            3221225472: 32770,
            3489660928: 8388610,
            3758096384: 0,
            4026531840: 33282,
            134217728: 0,
            402653184: 8421890,
            671088640: 33282,
            939524096: 32768,
            1207959552: 8421888,
            1476395008: 512,
            1744830464: 8421378,
            2013265920: 2,
            2281701376: 8389120,
            2550136832: 33280,
            2818572288: 8421376,
            3087007744: 8389122,
            3355443200: 8388610,
            3623878656: 32770,
            3892314112: 514,
            4160749568: 8388608,
            1: 32768,
            268435457: 2,
            536870913: 8421888,
            805306369: 8388608,
            1073741825: 8421378,
            1342177281: 33280,
            1610612737: 512,
            1879048193: 8389122,
            2147483649: 8421890,
            2415919105: 8421376,
            2684354561: 8388610,
            2952790017: 33282,
            3221225473: 514,
            3489660929: 8389120,
            3758096385: 32770,
            4026531841: 0,
            134217729: 8421890,
            402653185: 8421376,
            671088641: 8388608,
            939524097: 512,
            1207959553: 32768,
            1476395009: 8388610,
            1744830465: 2,
            2013265921: 33282,
            2281701377: 32770,
            2550136833: 8389122,
            2818572289: 514,
            3087007745: 8421888,
            3355443201: 8389120,
            3623878657: 0,
            3892314113: 33280,
            4160749569: 8421378
          },
          {
            0: 1074282512,
            16777216: 16384,
            33554432: 524288,
            50331648: 1074266128,
            67108864: 1073741840,
            83886080: 1074282496,
            100663296: 1073758208,
            117440512: 16,
            134217728: 540672,
            150994944: 1073758224,
            167772160: 1073741824,
            184549376: 540688,
            201326592: 524304,
            218103808: 0,
            234881024: 16400,
            251658240: 1074266112,
            8388608: 1073758208,
            25165824: 540688,
            41943040: 16,
            58720256: 1073758224,
            75497472: 1074282512,
            92274688: 1073741824,
            109051904: 524288,
            125829120: 1074266128,
            142606336: 524304,
            159383552: 0,
            176160768: 16384,
            192937984: 1074266112,
            209715200: 1073741840,
            226492416: 540672,
            243269632: 1074282496,
            260046848: 16400,
            268435456: 0,
            285212672: 1074266128,
            301989888: 1073758224,
            318767104: 1074282496,
            335544320: 1074266112,
            352321536: 16,
            369098752: 540688,
            385875968: 16384,
            402653184: 16400,
            419430400: 524288,
            436207616: 524304,
            452984832: 1073741840,
            469762048: 540672,
            486539264: 1073758208,
            503316480: 1073741824,
            520093696: 1074282512,
            276824064: 540688,
            293601280: 524288,
            310378496: 1074266112,
            327155712: 16384,
            343932928: 1073758208,
            360710144: 1074282512,
            377487360: 16,
            394264576: 1073741824,
            411041792: 1074282496,
            427819008: 1073741840,
            444596224: 1073758224,
            461373440: 524304,
            478150656: 0,
            494927872: 16400,
            511705088: 1074266128,
            528482304: 540672
          },
          {
            0: 260,
            1048576: 0,
            2097152: 67109120,
            3145728: 65796,
            4194304: 65540,
            5242880: 67108868,
            6291456: 67174660,
            7340032: 67174400,
            8388608: 67108864,
            9437184: 67174656,
            10485760: 65792,
            11534336: 67174404,
            12582912: 67109124,
            13631488: 65536,
            14680064: 4,
            15728640: 256,
            524288: 67174656,
            1572864: 67174404,
            2621440: 0,
            3670016: 67109120,
            4718592: 67108868,
            5767168: 65536,
            6815744: 65540,
            7864320: 260,
            8912896: 4,
            9961472: 256,
            11010048: 67174400,
            12058624: 65796,
            13107200: 65792,
            14155776: 67109124,
            15204352: 67174660,
            16252928: 67108864,
            16777216: 67174656,
            17825792: 65540,
            18874368: 65536,
            19922944: 67109120,
            20971520: 256,
            22020096: 67174660,
            23068672: 67108868,
            24117248: 0,
            25165824: 67109124,
            26214400: 67108864,
            27262976: 4,
            28311552: 65792,
            29360128: 67174400,
            30408704: 260,
            31457280: 65796,
            32505856: 67174404,
            17301504: 67108864,
            18350080: 260,
            19398656: 67174656,
            20447232: 0,
            21495808: 65540,
            22544384: 67109120,
            23592960: 256,
            24641536: 67174404,
            25690112: 65536,
            26738688: 67174660,
            27787264: 65796,
            28835840: 67108868,
            29884416: 67109124,
            30932992: 67174400,
            31981568: 4,
            33030144: 65792
          },
          {
            0: 2151682048,
            65536: 2147487808,
            131072: 4198464,
            196608: 2151677952,
            262144: 0,
            327680: 4198400,
            393216: 2147483712,
            458752: 4194368,
            524288: 2147483648,
            589824: 4194304,
            655360: 64,
            720896: 2147487744,
            786432: 2151678016,
            851968: 4160,
            917504: 4096,
            983040: 2151682112,
            32768: 2147487808,
            98304: 64,
            163840: 2151678016,
            229376: 2147487744,
            294912: 4198400,
            360448: 2151682112,
            425984: 0,
            491520: 2151677952,
            557056: 4096,
            622592: 2151682048,
            688128: 4194304,
            753664: 4160,
            819200: 2147483648,
            884736: 4194368,
            950272: 4198464,
            1015808: 2147483712,
            1048576: 4194368,
            1114112: 4198400,
            1179648: 2147483712,
            1245184: 0,
            1310720: 4160,
            1376256: 2151678016,
            1441792: 2151682048,
            1507328: 2147487808,
            1572864: 2151682112,
            1638400: 2147483648,
            1703936: 2151677952,
            1769472: 4198464,
            1835008: 2147487744,
            1900544: 4194304,
            1966080: 64,
            2031616: 4096,
            1081344: 2151677952,
            1146880: 2151682112,
            1212416: 0,
            1277952: 4198400,
            1343488: 4194368,
            1409024: 2147483648,
            1474560: 2147487808,
            1540096: 64,
            1605632: 2147483712,
            1671168: 4096,
            1736704: 2147487744,
            1802240: 2151678016,
            1867776: 4160,
            1933312: 2151682048,
            1998848: 4194304,
            2064384: 4198464
          },
          {
            0: 128,
            4096: 17039360,
            8192: 262144,
            12288: 536870912,
            16384: 537133184,
            20480: 16777344,
            24576: 553648256,
            28672: 262272,
            32768: 16777216,
            36864: 537133056,
            40960: 536871040,
            45056: 553910400,
            49152: 553910272,
            53248: 0,
            57344: 17039488,
            61440: 553648128,
            2048: 17039488,
            6144: 553648256,
            10240: 128,
            14336: 17039360,
            18432: 262144,
            22528: 537133184,
            26624: 553910272,
            30720: 536870912,
            34816: 537133056,
            38912: 0,
            43008: 553910400,
            47104: 16777344,
            51200: 536871040,
            55296: 553648128,
            59392: 16777216,
            63488: 262272,
            65536: 262144,
            69632: 128,
            73728: 536870912,
            77824: 553648256,
            81920: 16777344,
            86016: 553910272,
            90112: 537133184,
            94208: 16777216,
            98304: 553910400,
            102400: 553648128,
            106496: 17039360,
            110592: 537133056,
            114688: 262272,
            118784: 536871040,
            122880: 0,
            126976: 17039488,
            67584: 553648256,
            71680: 16777216,
            75776: 17039360,
            79872: 537133184,
            83968: 536870912,
            88064: 17039488,
            92160: 128,
            96256: 553910272,
            100352: 262272,
            104448: 553910400,
            108544: 0,
            112640: 553648128,
            116736: 16777344,
            120832: 262144,
            124928: 537133056,
            129024: 536871040
          },
          {
            0: 268435464,
            256: 8192,
            512: 270532608,
            768: 270540808,
            1024: 268443648,
            1280: 2097152,
            1536: 2097160,
            1792: 268435456,
            2048: 0,
            2304: 268443656,
            2560: 2105344,
            2816: 8,
            3072: 270532616,
            3328: 2105352,
            3584: 8200,
            3840: 270540800,
            128: 270532608,
            384: 270540808,
            640: 8,
            896: 2097152,
            1152: 2105352,
            1408: 268435464,
            1664: 268443648,
            1920: 8200,
            2176: 2097160,
            2432: 8192,
            2688: 268443656,
            2944: 270532616,
            3200: 0,
            3456: 270540800,
            3712: 2105344,
            3968: 268435456,
            4096: 268443648,
            4352: 270532616,
            4608: 270540808,
            4864: 8200,
            5120: 2097152,
            5376: 268435456,
            5632: 268435464,
            5888: 2105344,
            6144: 2105352,
            6400: 0,
            6656: 8,
            6912: 270532608,
            7168: 8192,
            7424: 268443656,
            7680: 270540800,
            7936: 2097160,
            4224: 8,
            4480: 2105344,
            4736: 2097152,
            4992: 268435464,
            5248: 268443648,
            5504: 8200,
            5760: 270540808,
            6016: 270532608,
            6272: 270540800,
            6528: 270532616,
            6784: 8192,
            7040: 2105352,
            7296: 2097160,
            7552: 0,
            7808: 268435456,
            8064: 268443656
          },
          {
            0: 1048576,
            16: 33555457,
            32: 1024,
            48: 1049601,
            64: 34604033,
            80: 0,
            96: 1,
            112: 34603009,
            128: 33555456,
            144: 1048577,
            160: 33554433,
            176: 34604032,
            192: 34603008,
            208: 1025,
            224: 1049600,
            240: 33554432,
            8: 34603009,
            24: 0,
            40: 33555457,
            56: 34604032,
            72: 1048576,
            88: 33554433,
            104: 33554432,
            120: 1025,
            136: 1049601,
            152: 33555456,
            168: 34603008,
            184: 1048577,
            200: 1024,
            216: 34604033,
            232: 1,
            248: 1049600,
            256: 33554432,
            272: 1048576,
            288: 33555457,
            304: 34603009,
            320: 1048577,
            336: 33555456,
            352: 34604032,
            368: 1049601,
            384: 1025,
            400: 34604033,
            416: 1049600,
            432: 1,
            448: 0,
            464: 34603008,
            480: 33554433,
            496: 1024,
            264: 1049600,
            280: 33555457,
            296: 34603009,
            312: 1,
            328: 33554432,
            344: 1048576,
            360: 1025,
            376: 34604032,
            392: 33554433,
            408: 34603008,
            424: 0,
            440: 34604033,
            456: 1049601,
            472: 1024,
            488: 33555456,
            504: 1048577
          },
          {
            0: 134219808,
            1: 131072,
            2: 134217728,
            3: 32,
            4: 131104,
            5: 134350880,
            6: 134350848,
            7: 2048,
            8: 134348800,
            9: 134219776,
            10: 133120,
            11: 134348832,
            12: 2080,
            13: 0,
            14: 134217760,
            15: 133152,
            2147483648: 2048,
            2147483649: 134350880,
            2147483650: 134219808,
            2147483651: 134217728,
            2147483652: 134348800,
            2147483653: 133120,
            2147483654: 133152,
            2147483655: 32,
            2147483656: 134217760,
            2147483657: 2080,
            2147483658: 131104,
            2147483659: 134350848,
            2147483660: 0,
            2147483661: 134348832,
            2147483662: 134219776,
            2147483663: 131072,
            16: 133152,
            17: 134350848,
            18: 32,
            19: 2048,
            20: 134219776,
            21: 134217760,
            22: 134348832,
            23: 131072,
            24: 0,
            25: 131104,
            26: 134348800,
            27: 134219808,
            28: 134350880,
            29: 133120,
            30: 2080,
            31: 134217728,
            2147483664: 131072,
            2147483665: 2048,
            2147483666: 134348832,
            2147483667: 133152,
            2147483668: 32,
            2147483669: 134348800,
            2147483670: 134217728,
            2147483671: 134219808,
            2147483672: 134350880,
            2147483673: 134217760,
            2147483674: 134219776,
            2147483675: 0,
            2147483676: 133120,
            2147483677: 2080,
            2147483678: 131104,
            2147483679: 134350848
          }
        ], p = [
          4160749569,
          528482304,
          33030144,
          2064384,
          129024,
          8064,
          504,
          2147483679
        ], v = l.DES = c.extend({
          _doReset: function() {
            for (var b = this._key, h = b.words, g = [], y = 0; y < 56; y++) {
              var B = m[y] - 1;
              g[y] = h[B >>> 5] >>> 31 - B % 32 & 1;
            }
            for (var E = this._subKeys = [], C = 0; C < 16; C++) {
              for (var k = E[C] = [], z = o[C], y = 0; y < 24; y++)
                k[y / 6 | 0] |= g[(s[y] - 1 + z) % 28] << 31 - y % 6, k[4 + (y / 6 | 0)] |= g[28 + (s[y + 24] - 1 + z) % 28] << 31 - y % 6;
              k[0] = k[0] << 1 | k[0] >>> 31;
              for (var y = 1; y < 7; y++)
                k[y] = k[y] >>> (y - 1) * 4 + 3;
              k[7] = k[7] << 5 | k[7] >>> 27;
            }
            for (var A = this._invSubKeys = [], y = 0; y < 16; y++)
              A[y] = E[15 - y];
          },
          encryptBlock: function(b, h) {
            this._doCryptBlock(b, h, this._subKeys);
          },
          decryptBlock: function(b, h) {
            this._doCryptBlock(b, h, this._invSubKeys);
          },
          _doCryptBlock: function(b, h, g) {
            this._lBlock = b[h], this._rBlock = b[h + 1], u.call(this, 4, 252645135), u.call(this, 16, 65535), d.call(this, 2, 858993459), d.call(this, 8, 16711935), u.call(this, 1, 1431655765);
            for (var y = 0; y < 16; y++) {
              for (var B = g[y], E = this._lBlock, C = this._rBlock, k = 0, z = 0; z < 8; z++)
                k |= f[z][((C ^ B[z]) & p[z]) >>> 0];
              this._lBlock = C, this._rBlock = E ^ k;
            }
            var A = this._lBlock;
            this._lBlock = this._rBlock, this._rBlock = A, u.call(this, 1, 1431655765), d.call(this, 8, 16711935), d.call(this, 2, 858993459), u.call(this, 16, 65535), u.call(this, 4, 252645135), b[h] = this._lBlock, b[h + 1] = this._rBlock;
          },
          keySize: 64 / 32,
          ivSize: 64 / 32,
          blockSize: 64 / 32
        });
        function u(b, h) {
          var g = (this._lBlock >>> b ^ this._rBlock) & h;
          this._rBlock ^= g, this._lBlock ^= g << b;
        }
        function d(b, h) {
          var g = (this._rBlock >>> b ^ this._lBlock) & h;
          this._lBlock ^= g, this._rBlock ^= g << b;
        }
        e.DES = c._createHelper(v);
        var x = l.TripleDES = c.extend({
          _doReset: function() {
            var b = this._key, h = b.words;
            if (h.length !== 2 && h.length !== 4 && h.length < 6)
              throw new Error("Invalid key length - 3DES requires the key length to be 64, 128, 192 or >192.");
            var g = h.slice(0, 2), y = h.length < 4 ? h.slice(0, 2) : h.slice(2, 4), B = h.length < 6 ? h.slice(0, 2) : h.slice(4, 6);
            this._des1 = v.createEncryptor(r.create(g)), this._des2 = v.createEncryptor(r.create(y)), this._des3 = v.createEncryptor(r.create(B));
          },
          encryptBlock: function(b, h) {
            this._des1.encryptBlock(b, h), this._des2.decryptBlock(b, h), this._des3.encryptBlock(b, h);
          },
          decryptBlock: function(b, h) {
            this._des3.decryptBlock(b, h), this._des2.encryptBlock(b, h), this._des1.decryptBlock(b, h);
          },
          keySize: 192 / 32,
          ivSize: 64 / 32,
          blockSize: 64 / 32
        });
        e.TripleDES = c._createHelper(x);
      })(), i.TripleDES;
    });
  })(Oa)), Oa.exports;
}
var qa = { exports: {} }, fc = qa.exports, wt;
function mc() {
  return wt || (wt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), je(), Te(), Be(), oe());
    })(fc, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.StreamCipher, c = e.algo, l = c.RC4 = r.extend({
          _doReset: function() {
            for (var o = this._key, f = o.words, p = o.sigBytes, v = this._S = [], u = 0; u < 256; u++)
              v[u] = u;
            for (var u = 0, d = 0; u < 256; u++) {
              var x = u % p, b = f[x >>> 2] >>> 24 - x % 4 * 8 & 255;
              d = (d + v[u] + b) % 256;
              var h = v[u];
              v[u] = v[d], v[d] = h;
            }
            this._i = this._j = 0;
          },
          _doProcessBlock: function(o, f) {
            o[f] ^= m.call(this);
          },
          keySize: 256 / 32,
          ivSize: 0
        });
        function m() {
          for (var o = this._S, f = this._i, p = this._j, v = 0, u = 0; u < 4; u++) {
            f = (f + 1) % 256, p = (p + o[f]) % 256;
            var d = o[f];
            o[f] = o[p], o[p] = d, v |= o[(o[f] + o[p]) % 256] << 24 - u * 8;
          }
          return this._i = f, this._j = p, v;
        }
        e.RC4 = r._createHelper(l);
        var s = c.RC4Drop = l.extend({
          /**
           * Configuration options.
           *
           * @property {number} drop The number of keystream words to drop. Default 192
           */
          cfg: l.cfg.extend({
            drop: 192
          }),
          _doReset: function() {
            l._doReset.call(this);
            for (var o = this.cfg.drop; o > 0; o--)
              m.call(this);
          }
        });
        e.RC4Drop = r._createHelper(s);
      })(), i.RC4;
    });
  })(qa)), qa.exports;
}
var Pa = { exports: {} }, vc = Pa.exports, At;
function hc() {
  return At || (At = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), je(), Te(), Be(), oe());
    })(vc, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.StreamCipher, c = e.algo, l = [], m = [], s = [], o = c.Rabbit = r.extend({
          _doReset: function() {
            for (var p = this._key.words, v = this.cfg.iv, u = 0; u < 4; u++)
              p[u] = (p[u] << 8 | p[u] >>> 24) & 16711935 | (p[u] << 24 | p[u] >>> 8) & 4278255360;
            var d = this._X = [
              p[0],
              p[3] << 16 | p[2] >>> 16,
              p[1],
              p[0] << 16 | p[3] >>> 16,
              p[2],
              p[1] << 16 | p[0] >>> 16,
              p[3],
              p[2] << 16 | p[1] >>> 16
            ], x = this._C = [
              p[2] << 16 | p[2] >>> 16,
              p[0] & 4294901760 | p[1] & 65535,
              p[3] << 16 | p[3] >>> 16,
              p[1] & 4294901760 | p[2] & 65535,
              p[0] << 16 | p[0] >>> 16,
              p[2] & 4294901760 | p[3] & 65535,
              p[1] << 16 | p[1] >>> 16,
              p[3] & 4294901760 | p[0] & 65535
            ];
            this._b = 0;
            for (var u = 0; u < 4; u++)
              f.call(this);
            for (var u = 0; u < 8; u++)
              x[u] ^= d[u + 4 & 7];
            if (v) {
              var b = v.words, h = b[0], g = b[1], y = (h << 8 | h >>> 24) & 16711935 | (h << 24 | h >>> 8) & 4278255360, B = (g << 8 | g >>> 24) & 16711935 | (g << 24 | g >>> 8) & 4278255360, E = y >>> 16 | B & 4294901760, C = B << 16 | y & 65535;
              x[0] ^= y, x[1] ^= E, x[2] ^= B, x[3] ^= C, x[4] ^= y, x[5] ^= E, x[6] ^= B, x[7] ^= C;
              for (var u = 0; u < 4; u++)
                f.call(this);
            }
          },
          _doProcessBlock: function(p, v) {
            var u = this._X;
            f.call(this), l[0] = u[0] ^ u[5] >>> 16 ^ u[3] << 16, l[1] = u[2] ^ u[7] >>> 16 ^ u[5] << 16, l[2] = u[4] ^ u[1] >>> 16 ^ u[7] << 16, l[3] = u[6] ^ u[3] >>> 16 ^ u[1] << 16;
            for (var d = 0; d < 4; d++)
              l[d] = (l[d] << 8 | l[d] >>> 24) & 16711935 | (l[d] << 24 | l[d] >>> 8) & 4278255360, p[v + d] ^= l[d];
          },
          blockSize: 128 / 32,
          ivSize: 64 / 32
        });
        function f() {
          for (var p = this._X, v = this._C, u = 0; u < 8; u++)
            m[u] = v[u];
          v[0] = v[0] + 1295307597 + this._b | 0, v[1] = v[1] + 3545052371 + (v[0] >>> 0 < m[0] >>> 0 ? 1 : 0) | 0, v[2] = v[2] + 886263092 + (v[1] >>> 0 < m[1] >>> 0 ? 1 : 0) | 0, v[3] = v[3] + 1295307597 + (v[2] >>> 0 < m[2] >>> 0 ? 1 : 0) | 0, v[4] = v[4] + 3545052371 + (v[3] >>> 0 < m[3] >>> 0 ? 1 : 0) | 0, v[5] = v[5] + 886263092 + (v[4] >>> 0 < m[4] >>> 0 ? 1 : 0) | 0, v[6] = v[6] + 1295307597 + (v[5] >>> 0 < m[5] >>> 0 ? 1 : 0) | 0, v[7] = v[7] + 3545052371 + (v[6] >>> 0 < m[6] >>> 0 ? 1 : 0) | 0, this._b = v[7] >>> 0 < m[7] >>> 0 ? 1 : 0;
          for (var u = 0; u < 8; u++) {
            var d = p[u] + v[u], x = d & 65535, b = d >>> 16, h = ((x * x >>> 17) + x * b >>> 15) + b * b, g = ((d & 4294901760) * d | 0) + ((d & 65535) * d | 0);
            s[u] = h ^ g;
          }
          p[0] = s[0] + (s[7] << 16 | s[7] >>> 16) + (s[6] << 16 | s[6] >>> 16) | 0, p[1] = s[1] + (s[0] << 8 | s[0] >>> 24) + s[7] | 0, p[2] = s[2] + (s[1] << 16 | s[1] >>> 16) + (s[0] << 16 | s[0] >>> 16) | 0, p[3] = s[3] + (s[2] << 8 | s[2] >>> 24) + s[1] | 0, p[4] = s[4] + (s[3] << 16 | s[3] >>> 16) + (s[2] << 16 | s[2] >>> 16) | 0, p[5] = s[5] + (s[4] << 8 | s[4] >>> 24) + s[3] | 0, p[6] = s[6] + (s[5] << 16 | s[5] >>> 16) + (s[4] << 16 | s[4] >>> 16) | 0, p[7] = s[7] + (s[6] << 8 | s[6] >>> 24) + s[5] | 0;
        }
        e.Rabbit = r._createHelper(o);
      })(), i.Rabbit;
    });
  })(Pa)), Pa.exports;
}
var za = { exports: {} }, bc = za.exports, Bt;
function gc() {
  return Bt || (Bt = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), je(), Te(), Be(), oe());
    })(bc, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.StreamCipher, c = e.algo, l = [], m = [], s = [], o = c.RabbitLegacy = r.extend({
          _doReset: function() {
            var p = this._key.words, v = this.cfg.iv, u = this._X = [
              p[0],
              p[3] << 16 | p[2] >>> 16,
              p[1],
              p[0] << 16 | p[3] >>> 16,
              p[2],
              p[1] << 16 | p[0] >>> 16,
              p[3],
              p[2] << 16 | p[1] >>> 16
            ], d = this._C = [
              p[2] << 16 | p[2] >>> 16,
              p[0] & 4294901760 | p[1] & 65535,
              p[3] << 16 | p[3] >>> 16,
              p[1] & 4294901760 | p[2] & 65535,
              p[0] << 16 | p[0] >>> 16,
              p[2] & 4294901760 | p[3] & 65535,
              p[1] << 16 | p[1] >>> 16,
              p[3] & 4294901760 | p[0] & 65535
            ];
            this._b = 0;
            for (var x = 0; x < 4; x++)
              f.call(this);
            for (var x = 0; x < 8; x++)
              d[x] ^= u[x + 4 & 7];
            if (v) {
              var b = v.words, h = b[0], g = b[1], y = (h << 8 | h >>> 24) & 16711935 | (h << 24 | h >>> 8) & 4278255360, B = (g << 8 | g >>> 24) & 16711935 | (g << 24 | g >>> 8) & 4278255360, E = y >>> 16 | B & 4294901760, C = B << 16 | y & 65535;
              d[0] ^= y, d[1] ^= E, d[2] ^= B, d[3] ^= C, d[4] ^= y, d[5] ^= E, d[6] ^= B, d[7] ^= C;
              for (var x = 0; x < 4; x++)
                f.call(this);
            }
          },
          _doProcessBlock: function(p, v) {
            var u = this._X;
            f.call(this), l[0] = u[0] ^ u[5] >>> 16 ^ u[3] << 16, l[1] = u[2] ^ u[7] >>> 16 ^ u[5] << 16, l[2] = u[4] ^ u[1] >>> 16 ^ u[7] << 16, l[3] = u[6] ^ u[3] >>> 16 ^ u[1] << 16;
            for (var d = 0; d < 4; d++)
              l[d] = (l[d] << 8 | l[d] >>> 24) & 16711935 | (l[d] << 24 | l[d] >>> 8) & 4278255360, p[v + d] ^= l[d];
          },
          blockSize: 128 / 32,
          ivSize: 64 / 32
        });
        function f() {
          for (var p = this._X, v = this._C, u = 0; u < 8; u++)
            m[u] = v[u];
          v[0] = v[0] + 1295307597 + this._b | 0, v[1] = v[1] + 3545052371 + (v[0] >>> 0 < m[0] >>> 0 ? 1 : 0) | 0, v[2] = v[2] + 886263092 + (v[1] >>> 0 < m[1] >>> 0 ? 1 : 0) | 0, v[3] = v[3] + 1295307597 + (v[2] >>> 0 < m[2] >>> 0 ? 1 : 0) | 0, v[4] = v[4] + 3545052371 + (v[3] >>> 0 < m[3] >>> 0 ? 1 : 0) | 0, v[5] = v[5] + 886263092 + (v[4] >>> 0 < m[4] >>> 0 ? 1 : 0) | 0, v[6] = v[6] + 1295307597 + (v[5] >>> 0 < m[5] >>> 0 ? 1 : 0) | 0, v[7] = v[7] + 3545052371 + (v[6] >>> 0 < m[6] >>> 0 ? 1 : 0) | 0, this._b = v[7] >>> 0 < m[7] >>> 0 ? 1 : 0;
          for (var u = 0; u < 8; u++) {
            var d = p[u] + v[u], x = d & 65535, b = d >>> 16, h = ((x * x >>> 17) + x * b >>> 15) + b * b, g = ((d & 4294901760) * d | 0) + ((d & 65535) * d | 0);
            s[u] = h ^ g;
          }
          p[0] = s[0] + (s[7] << 16 | s[7] >>> 16) + (s[6] << 16 | s[6] >>> 16) | 0, p[1] = s[1] + (s[0] << 8 | s[0] >>> 24) + s[7] | 0, p[2] = s[2] + (s[1] << 16 | s[1] >>> 16) + (s[0] << 16 | s[0] >>> 16) | 0, p[3] = s[3] + (s[2] << 8 | s[2] >>> 24) + s[1] | 0, p[4] = s[4] + (s[3] << 16 | s[3] >>> 16) + (s[2] << 16 | s[2] >>> 16) | 0, p[5] = s[5] + (s[4] << 8 | s[4] >>> 24) + s[3] | 0, p[6] = s[6] + (s[5] << 16 | s[5] >>> 16) + (s[4] << 16 | s[4] >>> 16) | 0, p[7] = s[7] + (s[6] << 8 | s[6] >>> 24) + s[5] | 0;
        }
        e.RabbitLegacy = r._createHelper(o);
      })(), i.RabbitLegacy;
    });
  })(za)), za.exports;
}
var La = { exports: {} }, yc = La.exports, Ft;
function Ec() {
  return Ft || (Ft = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), je(), Te(), Be(), oe());
    })(yc, function(i) {
      return (function() {
        var e = i, t = e.lib, r = t.BlockCipher, c = e.algo;
        const l = 16, m = [
          608135816,
          2242054355,
          320440878,
          57701188,
          2752067618,
          698298832,
          137296536,
          3964562569,
          1160258022,
          953160567,
          3193202383,
          887688300,
          3232508343,
          3380367581,
          1065670069,
          3041331479,
          2450970073,
          2306472731
        ], s = [
          [
            3509652390,
            2564797868,
            805139163,
            3491422135,
            3101798381,
            1780907670,
            3128725573,
            4046225305,
            614570311,
            3012652279,
            134345442,
            2240740374,
            1667834072,
            1901547113,
            2757295779,
            4103290238,
            227898511,
            1921955416,
            1904987480,
            2182433518,
            2069144605,
            3260701109,
            2620446009,
            720527379,
            3318853667,
            677414384,
            3393288472,
            3101374703,
            2390351024,
            1614419982,
            1822297739,
            2954791486,
            3608508353,
            3174124327,
            2024746970,
            1432378464,
            3864339955,
            2857741204,
            1464375394,
            1676153920,
            1439316330,
            715854006,
            3033291828,
            289532110,
            2706671279,
            2087905683,
            3018724369,
            1668267050,
            732546397,
            1947742710,
            3462151702,
            2609353502,
            2950085171,
            1814351708,
            2050118529,
            680887927,
            999245976,
            1800124847,
            3300911131,
            1713906067,
            1641548236,
            4213287313,
            1216130144,
            1575780402,
            4018429277,
            3917837745,
            3693486850,
            3949271944,
            596196993,
            3549867205,
            258830323,
            2213823033,
            772490370,
            2760122372,
            1774776394,
            2652871518,
            566650946,
            4142492826,
            1728879713,
            2882767088,
            1783734482,
            3629395816,
            2517608232,
            2874225571,
            1861159788,
            326777828,
            3124490320,
            2130389656,
            2716951837,
            967770486,
            1724537150,
            2185432712,
            2364442137,
            1164943284,
            2105845187,
            998989502,
            3765401048,
            2244026483,
            1075463327,
            1455516326,
            1322494562,
            910128902,
            469688178,
            1117454909,
            936433444,
            3490320968,
            3675253459,
            1240580251,
            122909385,
            2157517691,
            634681816,
            4142456567,
            3825094682,
            3061402683,
            2540495037,
            79693498,
            3249098678,
            1084186820,
            1583128258,
            426386531,
            1761308591,
            1047286709,
            322548459,
            995290223,
            1845252383,
            2603652396,
            3431023940,
            2942221577,
            3202600964,
            3727903485,
            1712269319,
            422464435,
            3234572375,
            1170764815,
            3523960633,
            3117677531,
            1434042557,
            442511882,
            3600875718,
            1076654713,
            1738483198,
            4213154764,
            2393238008,
            3677496056,
            1014306527,
            4251020053,
            793779912,
            2902807211,
            842905082,
            4246964064,
            1395751752,
            1040244610,
            2656851899,
            3396308128,
            445077038,
            3742853595,
            3577915638,
            679411651,
            2892444358,
            2354009459,
            1767581616,
            3150600392,
            3791627101,
            3102740896,
            284835224,
            4246832056,
            1258075500,
            768725851,
            2589189241,
            3069724005,
            3532540348,
            1274779536,
            3789419226,
            2764799539,
            1660621633,
            3471099624,
            4011903706,
            913787905,
            3497959166,
            737222580,
            2514213453,
            2928710040,
            3937242737,
            1804850592,
            3499020752,
            2949064160,
            2386320175,
            2390070455,
            2415321851,
            4061277028,
            2290661394,
            2416832540,
            1336762016,
            1754252060,
            3520065937,
            3014181293,
            791618072,
            3188594551,
            3933548030,
            2332172193,
            3852520463,
            3043980520,
            413987798,
            3465142937,
            3030929376,
            4245938359,
            2093235073,
            3534596313,
            375366246,
            2157278981,
            2479649556,
            555357303,
            3870105701,
            2008414854,
            3344188149,
            4221384143,
            3956125452,
            2067696032,
            3594591187,
            2921233993,
            2428461,
            544322398,
            577241275,
            1471733935,
            610547355,
            4027169054,
            1432588573,
            1507829418,
            2025931657,
            3646575487,
            545086370,
            48609733,
            2200306550,
            1653985193,
            298326376,
            1316178497,
            3007786442,
            2064951626,
            458293330,
            2589141269,
            3591329599,
            3164325604,
            727753846,
            2179363840,
            146436021,
            1461446943,
            4069977195,
            705550613,
            3059967265,
            3887724982,
            4281599278,
            3313849956,
            1404054877,
            2845806497,
            146425753,
            1854211946
          ],
          [
            1266315497,
            3048417604,
            3681880366,
            3289982499,
            290971e4,
            1235738493,
            2632868024,
            2414719590,
            3970600049,
            1771706367,
            1449415276,
            3266420449,
            422970021,
            1963543593,
            2690192192,
            3826793022,
            1062508698,
            1531092325,
            1804592342,
            2583117782,
            2714934279,
            4024971509,
            1294809318,
            4028980673,
            1289560198,
            2221992742,
            1669523910,
            35572830,
            157838143,
            1052438473,
            1016535060,
            1802137761,
            1753167236,
            1386275462,
            3080475397,
            2857371447,
            1040679964,
            2145300060,
            2390574316,
            1461121720,
            2956646967,
            4031777805,
            4028374788,
            33600511,
            2920084762,
            1018524850,
            629373528,
            3691585981,
            3515945977,
            2091462646,
            2486323059,
            586499841,
            988145025,
            935516892,
            3367335476,
            2599673255,
            2839830854,
            265290510,
            3972581182,
            2759138881,
            3795373465,
            1005194799,
            847297441,
            406762289,
            1314163512,
            1332590856,
            1866599683,
            4127851711,
            750260880,
            613907577,
            1450815602,
            3165620655,
            3734664991,
            3650291728,
            3012275730,
            3704569646,
            1427272223,
            778793252,
            1343938022,
            2676280711,
            2052605720,
            1946737175,
            3164576444,
            3914038668,
            3967478842,
            3682934266,
            1661551462,
            3294938066,
            4011595847,
            840292616,
            3712170807,
            616741398,
            312560963,
            711312465,
            1351876610,
            322626781,
            1910503582,
            271666773,
            2175563734,
            1594956187,
            70604529,
            3617834859,
            1007753275,
            1495573769,
            4069517037,
            2549218298,
            2663038764,
            504708206,
            2263041392,
            3941167025,
            2249088522,
            1514023603,
            1998579484,
            1312622330,
            694541497,
            2582060303,
            2151582166,
            1382467621,
            776784248,
            2618340202,
            3323268794,
            2497899128,
            2784771155,
            503983604,
            4076293799,
            907881277,
            423175695,
            432175456,
            1378068232,
            4145222326,
            3954048622,
            3938656102,
            3820766613,
            2793130115,
            2977904593,
            26017576,
            3274890735,
            3194772133,
            1700274565,
            1756076034,
            4006520079,
            3677328699,
            720338349,
            1533947780,
            354530856,
            688349552,
            3973924725,
            1637815568,
            332179504,
            3949051286,
            53804574,
            2852348879,
            3044236432,
            1282449977,
            3583942155,
            3416972820,
            4006381244,
            1617046695,
            2628476075,
            3002303598,
            1686838959,
            431878346,
            2686675385,
            1700445008,
            1080580658,
            1009431731,
            832498133,
            3223435511,
            2605976345,
            2271191193,
            2516031870,
            1648197032,
            4164389018,
            2548247927,
            300782431,
            375919233,
            238389289,
            3353747414,
            2531188641,
            2019080857,
            1475708069,
            455242339,
            2609103871,
            448939670,
            3451063019,
            1395535956,
            2413381860,
            1841049896,
            1491858159,
            885456874,
            4264095073,
            4001119347,
            1565136089,
            3898914787,
            1108368660,
            540939232,
            1173283510,
            2745871338,
            3681308437,
            4207628240,
            3343053890,
            4016749493,
            1699691293,
            1103962373,
            3625875870,
            2256883143,
            3830138730,
            1031889488,
            3479347698,
            1535977030,
            4236805024,
            3251091107,
            2132092099,
            1774941330,
            1199868427,
            1452454533,
            157007616,
            2904115357,
            342012276,
            595725824,
            1480756522,
            206960106,
            497939518,
            591360097,
            863170706,
            2375253569,
            3596610801,
            1814182875,
            2094937945,
            3421402208,
            1082520231,
            3463918190,
            2785509508,
            435703966,
            3908032597,
            1641649973,
            2842273706,
            3305899714,
            1510255612,
            2148256476,
            2655287854,
            3276092548,
            4258621189,
            236887753,
            3681803219,
            274041037,
            1734335097,
            3815195456,
            3317970021,
            1899903192,
            1026095262,
            4050517792,
            356393447,
            2410691914,
            3873677099,
            3682840055
          ],
          [
            3913112168,
            2491498743,
            4132185628,
            2489919796,
            1091903735,
            1979897079,
            3170134830,
            3567386728,
            3557303409,
            857797738,
            1136121015,
            1342202287,
            507115054,
            2535736646,
            337727348,
            3213592640,
            1301675037,
            2528481711,
            1895095763,
            1721773893,
            3216771564,
            62756741,
            2142006736,
            835421444,
            2531993523,
            1442658625,
            3659876326,
            2882144922,
            676362277,
            1392781812,
            170690266,
            3921047035,
            1759253602,
            3611846912,
            1745797284,
            664899054,
            1329594018,
            3901205900,
            3045908486,
            2062866102,
            2865634940,
            3543621612,
            3464012697,
            1080764994,
            553557557,
            3656615353,
            3996768171,
            991055499,
            499776247,
            1265440854,
            648242737,
            3940784050,
            980351604,
            3713745714,
            1749149687,
            3396870395,
            4211799374,
            3640570775,
            1161844396,
            3125318951,
            1431517754,
            545492359,
            4268468663,
            3499529547,
            1437099964,
            2702547544,
            3433638243,
            2581715763,
            2787789398,
            1060185593,
            1593081372,
            2418618748,
            4260947970,
            69676912,
            2159744348,
            86519011,
            2512459080,
            3838209314,
            1220612927,
            3339683548,
            133810670,
            1090789135,
            1078426020,
            1569222167,
            845107691,
            3583754449,
            4072456591,
            1091646820,
            628848692,
            1613405280,
            3757631651,
            526609435,
            236106946,
            48312990,
            2942717905,
            3402727701,
            1797494240,
            859738849,
            992217954,
            4005476642,
            2243076622,
            3870952857,
            3732016268,
            765654824,
            3490871365,
            2511836413,
            1685915746,
            3888969200,
            1414112111,
            2273134842,
            3281911079,
            4080962846,
            172450625,
            2569994100,
            980381355,
            4109958455,
            2819808352,
            2716589560,
            2568741196,
            3681446669,
            3329971472,
            1835478071,
            660984891,
            3704678404,
            4045999559,
            3422617507,
            3040415634,
            1762651403,
            1719377915,
            3470491036,
            2693910283,
            3642056355,
            3138596744,
            1364962596,
            2073328063,
            1983633131,
            926494387,
            3423689081,
            2150032023,
            4096667949,
            1749200295,
            3328846651,
            309677260,
            2016342300,
            1779581495,
            3079819751,
            111262694,
            1274766160,
            443224088,
            298511866,
            1025883608,
            3806446537,
            1145181785,
            168956806,
            3641502830,
            3584813610,
            1689216846,
            3666258015,
            3200248200,
            1692713982,
            2646376535,
            4042768518,
            1618508792,
            1610833997,
            3523052358,
            4130873264,
            2001055236,
            3610705100,
            2202168115,
            4028541809,
            2961195399,
            1006657119,
            2006996926,
            3186142756,
            1430667929,
            3210227297,
            1314452623,
            4074634658,
            4101304120,
            2273951170,
            1399257539,
            3367210612,
            3027628629,
            1190975929,
            2062231137,
            2333990788,
            2221543033,
            2438960610,
            1181637006,
            548689776,
            2362791313,
            3372408396,
            3104550113,
            3145860560,
            296247880,
            1970579870,
            3078560182,
            3769228297,
            1714227617,
            3291629107,
            3898220290,
            166772364,
            1251581989,
            493813264,
            448347421,
            195405023,
            2709975567,
            677966185,
            3703036547,
            1463355134,
            2715995803,
            1338867538,
            1343315457,
            2802222074,
            2684532164,
            233230375,
            2599980071,
            2000651841,
            3277868038,
            1638401717,
            4028070440,
            3237316320,
            6314154,
            819756386,
            300326615,
            590932579,
            1405279636,
            3267499572,
            3150704214,
            2428286686,
            3959192993,
            3461946742,
            1862657033,
            1266418056,
            963775037,
            2089974820,
            2263052895,
            1917689273,
            448879540,
            3550394620,
            3981727096,
            150775221,
            3627908307,
            1303187396,
            508620638,
            2975983352,
            2726630617,
            1817252668,
            1876281319,
            1457606340,
            908771278,
            3720792119,
            3617206836,
            2455994898,
            1729034894,
            1080033504
          ],
          [
            976866871,
            3556439503,
            2881648439,
            1522871579,
            1555064734,
            1336096578,
            3548522304,
            2579274686,
            3574697629,
            3205460757,
            3593280638,
            3338716283,
            3079412587,
            564236357,
            2993598910,
            1781952180,
            1464380207,
            3163844217,
            3332601554,
            1699332808,
            1393555694,
            1183702653,
            3581086237,
            1288719814,
            691649499,
            2847557200,
            2895455976,
            3193889540,
            2717570544,
            1781354906,
            1676643554,
            2592534050,
            3230253752,
            1126444790,
            2770207658,
            2633158820,
            2210423226,
            2615765581,
            2414155088,
            3127139286,
            673620729,
            2805611233,
            1269405062,
            4015350505,
            3341807571,
            4149409754,
            1057255273,
            2012875353,
            2162469141,
            2276492801,
            2601117357,
            993977747,
            3918593370,
            2654263191,
            753973209,
            36408145,
            2530585658,
            25011837,
            3520020182,
            2088578344,
            530523599,
            2918365339,
            1524020338,
            1518925132,
            3760827505,
            3759777254,
            1202760957,
            3985898139,
            3906192525,
            674977740,
            4174734889,
            2031300136,
            2019492241,
            3983892565,
            4153806404,
            3822280332,
            352677332,
            2297720250,
            60907813,
            90501309,
            3286998549,
            1016092578,
            2535922412,
            2839152426,
            457141659,
            509813237,
            4120667899,
            652014361,
            1966332200,
            2975202805,
            55981186,
            2327461051,
            676427537,
            3255491064,
            2882294119,
            3433927263,
            1307055953,
            942726286,
            933058658,
            2468411793,
            3933900994,
            4215176142,
            1361170020,
            2001714738,
            2830558078,
            3274259782,
            1222529897,
            1679025792,
            2729314320,
            3714953764,
            1770335741,
            151462246,
            3013232138,
            1682292957,
            1483529935,
            471910574,
            1539241949,
            458788160,
            3436315007,
            1807016891,
            3718408830,
            978976581,
            1043663428,
            3165965781,
            1927990952,
            4200891579,
            2372276910,
            3208408903,
            3533431907,
            1412390302,
            2931980059,
            4132332400,
            1947078029,
            3881505623,
            4168226417,
            2941484381,
            1077988104,
            1320477388,
            886195818,
            18198404,
            3786409e3,
            2509781533,
            112762804,
            3463356488,
            1866414978,
            891333506,
            18488651,
            661792760,
            1628790961,
            3885187036,
            3141171499,
            876946877,
            2693282273,
            1372485963,
            791857591,
            2686433993,
            3759982718,
            3167212022,
            3472953795,
            2716379847,
            445679433,
            3561995674,
            3504004811,
            3574258232,
            54117162,
            3331405415,
            2381918588,
            3769707343,
            4154350007,
            1140177722,
            4074052095,
            668550556,
            3214352940,
            367459370,
            261225585,
            2610173221,
            4209349473,
            3468074219,
            3265815641,
            314222801,
            3066103646,
            3808782860,
            282218597,
            3406013506,
            3773591054,
            379116347,
            1285071038,
            846784868,
            2669647154,
            3771962079,
            3550491691,
            2305946142,
            453669953,
            1268987020,
            3317592352,
            3279303384,
            3744833421,
            2610507566,
            3859509063,
            266596637,
            3847019092,
            517658769,
            3462560207,
            3443424879,
            370717030,
            4247526661,
            2224018117,
            4143653529,
            4112773975,
            2788324899,
            2477274417,
            1456262402,
            2901442914,
            1517677493,
            1846949527,
            2295493580,
            3734397586,
            2176403920,
            1280348187,
            1908823572,
            3871786941,
            846861322,
            1172426758,
            3287448474,
            3383383037,
            1655181056,
            3139813346,
            901632758,
            1897031941,
            2986607138,
            3066810236,
            3447102507,
            1393639104,
            373351379,
            950779232,
            625454576,
            3124240540,
            4148612726,
            2007998917,
            544563296,
            2244738638,
            2330496472,
            2058025392,
            1291430526,
            424198748,
            50039436,
            29584100,
            3605783033,
            2429876329,
            2791104160,
            1057563949,
            3255363231,
            3075367218,
            3463963227,
            1469046755,
            985887462
          ]
        ];
        var o = {
          pbox: [],
          sbox: []
        };
        function f(x, b) {
          let h = b >> 24 & 255, g = b >> 16 & 255, y = b >> 8 & 255, B = b & 255, E = x.sbox[0][h] + x.sbox[1][g];
          return E = E ^ x.sbox[2][y], E = E + x.sbox[3][B], E;
        }
        function p(x, b, h) {
          let g = b, y = h, B;
          for (let E = 0; E < l; ++E)
            g = g ^ x.pbox[E], y = f(x, g) ^ y, B = g, g = y, y = B;
          return B = g, g = y, y = B, y = y ^ x.pbox[l], g = g ^ x.pbox[l + 1], { left: g, right: y };
        }
        function v(x, b, h) {
          let g = b, y = h, B;
          for (let E = l + 1; E > 1; --E)
            g = g ^ x.pbox[E], y = f(x, g) ^ y, B = g, g = y, y = B;
          return B = g, g = y, y = B, y = y ^ x.pbox[1], g = g ^ x.pbox[0], { left: g, right: y };
        }
        function u(x, b, h) {
          for (let C = 0; C < 4; C++) {
            x.sbox[C] = [];
            for (let k = 0; k < 256; k++)
              x.sbox[C][k] = s[C][k];
          }
          let g = 0;
          for (let C = 0; C < l + 2; C++)
            x.pbox[C] = m[C] ^ b[g], g++, g >= h && (g = 0);
          let y = 0, B = 0, E = 0;
          for (let C = 0; C < l + 2; C += 2)
            E = p(x, y, B), y = E.left, B = E.right, x.pbox[C] = y, x.pbox[C + 1] = B;
          for (let C = 0; C < 4; C++)
            for (let k = 0; k < 256; k += 2)
              E = p(x, y, B), y = E.left, B = E.right, x.sbox[C][k] = y, x.sbox[C][k + 1] = B;
          return !0;
        }
        var d = c.Blowfish = r.extend({
          _doReset: function() {
            if (this._keyPriorReset !== this._key) {
              var x = this._keyPriorReset = this._key, b = x.words, h = x.sigBytes / 4;
              u(o, b, h);
            }
          },
          encryptBlock: function(x, b) {
            var h = p(o, x[b], x[b + 1]);
            x[b] = h.left, x[b + 1] = h.right;
          },
          decryptBlock: function(x, b) {
            var h = v(o, x[b], x[b + 1]);
            x[b] = h.left, x[b + 1] = h.right;
          },
          blockSize: 64 / 32,
          keySize: 128 / 32,
          ivSize: 64 / 32
        });
        e.Blowfish = r._createHelper(d);
      })(), i.Blowfish;
    });
  })(La)), La.exports;
}
var Cc = ia.exports, _t;
function wc() {
  return _t || (_t = 1, (function(a, n) {
    (function(i, e, t) {
      a.exports = e(V(), Ka(), gs(), Es(), je(), As(), Te(), lo(), Ei(), ks(), uo(), js(), Os(), Ps(), Ci(), Us(), Be(), oe(), $s(), Ws(), Ks(), Xs(), Js(), Qs(), ac(), ic(), rc(), sc(), pc(), uc(), dc(), mc(), hc(), gc(), Ec());
    })(Cc, function(i) {
      return i;
    });
  })(ia)), ia.exports;
}
var Ac = wc();
const di = /* @__PURE__ */ Ga(Ac);
function xo(a, n) {
  return function() {
    return a.apply(n, arguments);
  };
}
const { toString: Bc } = Object.prototype, { getPrototypeOf: wi } = Object, { iterator: Va, toStringTag: fo } = Symbol, Xa = /* @__PURE__ */ ((a) => (n) => {
  const i = Bc.call(n);
  return a[i] || (a[i] = i.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ve = (a) => (a = a.toLowerCase(), (n) => Xa(n) === a), Ya = (a) => (n) => typeof n === a, { isArray: Ue } = Array, ze = Ya("undefined");
function Ve(a) {
  return a !== null && !ze(a) && a.constructor !== null && !ze(a.constructor) && le(a.constructor.isBuffer) && a.constructor.isBuffer(a);
}
const mo = ve("ArrayBuffer");
function Fc(a) {
  let n;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? n = ArrayBuffer.isView(a) : n = a && a.buffer && mo(a.buffer), n;
}
const _c = Ya("string"), le = Ya("function"), vo = Ya("number"), Xe = (a) => a !== null && typeof a == "object", Dc = (a) => a === !0 || a === !1, Ua = (a) => {
  if (Xa(a) !== "object")
    return !1;
  const n = wi(a);
  return (n === null || n === Object.prototype || Object.getPrototypeOf(n) === null) && !(fo in a) && !(Va in a);
}, kc = (a) => {
  if (!Xe(a) || Ve(a))
    return !1;
  try {
    return Object.keys(a).length === 0 && Object.getPrototypeOf(a) === Object.prototype;
  } catch {
    return !1;
  }
}, Rc = ve("Date"), Sc = ve("File"), jc = ve("Blob"), Tc = ve("FileList"), Oc = (a) => Xe(a) && le(a.pipe), qc = (a) => {
  let n;
  return a && (typeof FormData == "function" && a instanceof FormData || le(a.append) && ((n = Xa(a)) === "formdata" || // detect form-data instance
  n === "object" && le(a.toString) && a.toString() === "[object FormData]"));
}, Pc = ve("URLSearchParams"), [zc, Lc, Uc, Nc] = ["ReadableStream", "Request", "Response", "Headers"].map(ve), Hc = (a) => a.trim ? a.trim() : a.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Ye(a, n, { allOwnKeys: i = !1 } = {}) {
  if (a === null || typeof a > "u")
    return;
  let e, t;
  if (typeof a != "object" && (a = [a]), Ue(a))
    for (e = 0, t = a.length; e < t; e++)
      n.call(null, a[e], e, a);
  else {
    if (Ve(a))
      return;
    const r = i ? Object.getOwnPropertyNames(a) : Object.keys(a), c = r.length;
    let l;
    for (e = 0; e < c; e++)
      l = r[e], n.call(null, a[l], l, a);
  }
}
function ho(a, n) {
  if (Ve(a))
    return null;
  n = n.toLowerCase();
  const i = Object.keys(a);
  let e = i.length, t;
  for (; e-- > 0; )
    if (t = i[e], n === t.toLowerCase())
      return t;
  return null;
}
const Fe = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, bo = (a) => !ze(a) && a !== Fe;
function fi() {
  const { caseless: a, skipUndefined: n } = bo(this) && this || {}, i = {}, e = (t, r) => {
    const c = a && ho(i, r) || r;
    Ua(i[c]) && Ua(t) ? i[c] = fi(i[c], t) : Ua(t) ? i[c] = fi({}, t) : Ue(t) ? i[c] = t.slice() : (!n || !ze(t)) && (i[c] = t);
  };
  for (let t = 0, r = arguments.length; t < r; t++)
    arguments[t] && Ye(arguments[t], e);
  return i;
}
const Ic = (a, n, i, { allOwnKeys: e } = {}) => (Ye(n, (t, r) => {
  i && le(t) ? Object.defineProperty(a, r, {
    value: xo(t, i),
    writable: !0,
    enumerable: !0,
    configurable: !0
  }) : Object.defineProperty(a, r, {
    value: t,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}, { allOwnKeys: e }), a), $c = (a) => (a.charCodeAt(0) === 65279 && (a = a.slice(1)), a), Mc = (a, n, i, e) => {
  a.prototype = Object.create(n.prototype, e), Object.defineProperty(a.prototype, "constructor", {
    value: a,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(a, "super", {
    value: n.prototype
  }), i && Object.assign(a.prototype, i);
}, Wc = (a, n, i, e) => {
  let t, r, c;
  const l = {};
  if (n = n || {}, a == null) return n;
  do {
    for (t = Object.getOwnPropertyNames(a), r = t.length; r-- > 0; )
      c = t[r], (!e || e(c, a, n)) && !l[c] && (n[c] = a[c], l[c] = !0);
    a = i !== !1 && wi(a);
  } while (a && (!i || i(a, n)) && a !== Object.prototype);
  return n;
}, Gc = (a, n, i) => {
  a = String(a), (i === void 0 || i > a.length) && (i = a.length), i -= n.length;
  const e = a.indexOf(n, i);
  return e !== -1 && e === i;
}, Kc = (a) => {
  if (!a) return null;
  if (Ue(a)) return a;
  let n = a.length;
  if (!vo(n)) return null;
  const i = new Array(n);
  for (; n-- > 0; )
    i[n] = a[n];
  return i;
}, Vc = /* @__PURE__ */ ((a) => (n) => a && n instanceof a)(typeof Uint8Array < "u" && wi(Uint8Array)), Xc = (a, n) => {
  const e = (a && a[Va]).call(a);
  let t;
  for (; (t = e.next()) && !t.done; ) {
    const r = t.value;
    n.call(a, r[0], r[1]);
  }
}, Yc = (a, n) => {
  let i;
  const e = [];
  for (; (i = a.exec(n)) !== null; )
    e.push(i);
  return e;
}, Jc = ve("HTMLFormElement"), Zc = (a) => a.toLowerCase().replace(
  /[-_\s]([a-z\d])(\w*)/g,
  function(i, e, t) {
    return e.toUpperCase() + t;
  }
), Dt = (({ hasOwnProperty: a }) => (n, i) => a.call(n, i))(Object.prototype), Qc = ve("RegExp"), go = (a, n) => {
  const i = Object.getOwnPropertyDescriptors(a), e = {};
  Ye(i, (t, r) => {
    let c;
    (c = n(t, r, a)) !== !1 && (e[r] = c || t);
  }), Object.defineProperties(a, e);
}, ep = (a) => {
  go(a, (n, i) => {
    if (le(a) && ["arguments", "caller", "callee"].indexOf(i) !== -1)
      return !1;
    const e = a[i];
    if (le(e)) {
      if (n.enumerable = !1, "writable" in n) {
        n.writable = !1;
        return;
      }
      n.set || (n.set = () => {
        throw Error("Can not rewrite read-only method '" + i + "'");
      });
    }
  });
}, ap = (a, n) => {
  const i = {}, e = (t) => {
    t.forEach((r) => {
      i[r] = !0;
    });
  };
  return Ue(a) ? e(a) : e(String(a).split(n)), i;
}, np = () => {
}, ip = (a, n) => a != null && Number.isFinite(a = +a) ? a : n;
function tp(a) {
  return !!(a && le(a.append) && a[fo] === "FormData" && a[Va]);
}
const rp = (a) => {
  const n = new Array(10), i = (e, t) => {
    if (Xe(e)) {
      if (n.indexOf(e) >= 0)
        return;
      if (Ve(e))
        return e;
      if (!("toJSON" in e)) {
        n[t] = e;
        const r = Ue(e) ? [] : {};
        return Ye(e, (c, l) => {
          const m = i(c, t + 1);
          !ze(m) && (r[l] = m);
        }), n[t] = void 0, r;
      }
    }
    return e;
  };
  return i(a, 0);
}, op = ve("AsyncFunction"), sp = (a) => a && (Xe(a) || le(a)) && le(a.then) && le(a.catch), yo = ((a, n) => a ? setImmediate : n ? ((i, e) => (Fe.addEventListener("message", ({ source: t, data: r }) => {
  t === Fe && r === i && e.length && e.shift()();
}, !1), (t) => {
  e.push(t), Fe.postMessage(i, "*");
}))(`axios@${Math.random()}`, []) : (i) => setTimeout(i))(
  typeof setImmediate == "function",
  le(Fe.postMessage)
), cp = typeof queueMicrotask < "u" ? queueMicrotask.bind(Fe) : typeof process < "u" && process.nextTick || yo, pp = (a) => a != null && le(a[Va]), F = {
  isArray: Ue,
  isArrayBuffer: mo,
  isBuffer: Ve,
  isFormData: qc,
  isArrayBufferView: Fc,
  isString: _c,
  isNumber: vo,
  isBoolean: Dc,
  isObject: Xe,
  isPlainObject: Ua,
  isEmptyObject: kc,
  isReadableStream: zc,
  isRequest: Lc,
  isResponse: Uc,
  isHeaders: Nc,
  isUndefined: ze,
  isDate: Rc,
  isFile: Sc,
  isBlob: jc,
  isRegExp: Qc,
  isFunction: le,
  isStream: Oc,
  isURLSearchParams: Pc,
  isTypedArray: Vc,
  isFileList: Tc,
  forEach: Ye,
  merge: fi,
  extend: Ic,
  trim: Hc,
  stripBOM: $c,
  inherits: Mc,
  toFlatObject: Wc,
  kindOf: Xa,
  kindOfTest: ve,
  endsWith: Gc,
  toArray: Kc,
  forEachEntry: Xc,
  matchAll: Yc,
  isHTMLForm: Jc,
  hasOwnProperty: Dt,
  hasOwnProp: Dt,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: go,
  freezeMethods: ep,
  toObjectSet: ap,
  toCamelCase: Zc,
  noop: np,
  toFiniteNumber: ip,
  findKey: ho,
  global: Fe,
  isContextDefined: bo,
  isSpecCompliantForm: tp,
  toJSONObject: rp,
  isAsyncFn: op,
  isThenable: sp,
  setImmediate: yo,
  asap: cp,
  isIterable: pp
};
let U = class Eo extends Error {
  static from(n, i, e, t, r, c) {
    const l = new Eo(n.message, i || n.code, e, t, r);
    return l.cause = n, l.name = n.name, c && Object.assign(l, c), l;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(n, i, e, t, r) {
    super(n), this.name = "AxiosError", this.isAxiosError = !0, i && (this.code = i), e && (this.config = e), t && (this.request = t), r && (this.response = r, this.status = r.status);
  }
  toJSON() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: F.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
};
U.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
U.ERR_BAD_OPTION = "ERR_BAD_OPTION";
U.ECONNABORTED = "ECONNABORTED";
U.ETIMEDOUT = "ETIMEDOUT";
U.ERR_NETWORK = "ERR_NETWORK";
U.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
U.ERR_DEPRECATED = "ERR_DEPRECATED";
U.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
U.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
U.ERR_CANCELED = "ERR_CANCELED";
U.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
U.ERR_INVALID_URL = "ERR_INVALID_URL";
var an, kt;
function lp() {
  if (kt) return an;
  kt = 1;
  var a = pe.Stream, n = Se;
  an = i;
  function i() {
    this.source = null, this.dataSize = 0, this.maxDataSize = 1024 * 1024, this.pauseStream = !0, this._maxDataSizeExceeded = !1, this._released = !1, this._bufferedEvents = [];
  }
  return n.inherits(i, a), i.create = function(e, t) {
    var r = new this();
    t = t || {};
    for (var c in t)
      r[c] = t[c];
    r.source = e;
    var l = e.emit;
    return e.emit = function() {
      return r._handleEmit(arguments), l.apply(e, arguments);
    }, e.on("error", function() {
    }), r.pauseStream && e.pause(), r;
  }, Object.defineProperty(i.prototype, "readable", {
    configurable: !0,
    enumerable: !0,
    get: function() {
      return this.source.readable;
    }
  }), i.prototype.setEncoding = function() {
    return this.source.setEncoding.apply(this.source, arguments);
  }, i.prototype.resume = function() {
    this._released || this.release(), this.source.resume();
  }, i.prototype.pause = function() {
    this.source.pause();
  }, i.prototype.release = function() {
    this._released = !0, this._bufferedEvents.forEach((function(e) {
      this.emit.apply(this, e);
    }).bind(this)), this._bufferedEvents = [];
  }, i.prototype.pipe = function() {
    var e = a.prototype.pipe.apply(this, arguments);
    return this.resume(), e;
  }, i.prototype._handleEmit = function(e) {
    if (this._released) {
      this.emit.apply(this, e);
      return;
    }
    e[0] === "data" && (this.dataSize += e[1].length, this._checkIfMaxDataSizeExceeded()), this._bufferedEvents.push(e);
  }, i.prototype._checkIfMaxDataSizeExceeded = function() {
    if (!this._maxDataSizeExceeded && !(this.dataSize <= this.maxDataSize)) {
      this._maxDataSizeExceeded = !0;
      var e = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
      this.emit("error", new Error(e));
    }
  }, an;
}
var nn, Rt;
function up() {
  if (Rt) return nn;
  Rt = 1;
  var a = Se, n = pe.Stream, i = lp();
  nn = e;
  function e() {
    this.writable = !1, this.readable = !0, this.dataSize = 0, this.maxDataSize = 2 * 1024 * 1024, this.pauseStreams = !0, this._released = !1, this._streams = [], this._currentStream = null, this._insideLoop = !1, this._pendingNext = !1;
  }
  return a.inherits(e, n), e.create = function(t) {
    var r = new this();
    t = t || {};
    for (var c in t)
      r[c] = t[c];
    return r;
  }, e.isStreamLike = function(t) {
    return typeof t != "function" && typeof t != "string" && typeof t != "boolean" && typeof t != "number" && !Buffer.isBuffer(t);
  }, e.prototype.append = function(t) {
    var r = e.isStreamLike(t);
    if (r) {
      if (!(t instanceof i)) {
        var c = i.create(t, {
          maxDataSize: 1 / 0,
          pauseStream: this.pauseStreams
        });
        t.on("data", this._checkDataSize.bind(this)), t = c;
      }
      this._handleErrors(t), this.pauseStreams && t.pause();
    }
    return this._streams.push(t), this;
  }, e.prototype.pipe = function(t, r) {
    return n.prototype.pipe.call(this, t, r), this.resume(), t;
  }, e.prototype._getNext = function() {
    if (this._currentStream = null, this._insideLoop) {
      this._pendingNext = !0;
      return;
    }
    this._insideLoop = !0;
    try {
      do
        this._pendingNext = !1, this._realGetNext();
      while (this._pendingNext);
    } finally {
      this._insideLoop = !1;
    }
  }, e.prototype._realGetNext = function() {
    var t = this._streams.shift();
    if (typeof t > "u") {
      this.end();
      return;
    }
    if (typeof t != "function") {
      this._pipeNext(t);
      return;
    }
    var r = t;
    r((function(c) {
      var l = e.isStreamLike(c);
      l && (c.on("data", this._checkDataSize.bind(this)), this._handleErrors(c)), this._pipeNext(c);
    }).bind(this));
  }, e.prototype._pipeNext = function(t) {
    this._currentStream = t;
    var r = e.isStreamLike(t);
    if (r) {
      t.on("end", this._getNext.bind(this)), t.pipe(this, { end: !1 });
      return;
    }
    var c = t;
    this.write(c), this._getNext();
  }, e.prototype._handleErrors = function(t) {
    var r = this;
    t.on("error", function(c) {
      r._emitError(c);
    });
  }, e.prototype.write = function(t) {
    this.emit("data", t);
  }, e.prototype.pause = function() {
    this.pauseStreams && (this.pauseStreams && this._currentStream && typeof this._currentStream.pause == "function" && this._currentStream.pause(), this.emit("pause"));
  }, e.prototype.resume = function() {
    this._released || (this._released = !0, this.writable = !0, this._getNext()), this.pauseStreams && this._currentStream && typeof this._currentStream.resume == "function" && this._currentStream.resume(), this.emit("resume");
  }, e.prototype.end = function() {
    this._reset(), this.emit("end");
  }, e.prototype.destroy = function() {
    this._reset(), this.emit("close");
  }, e.prototype._reset = function() {
    this.writable = !1, this._streams = [], this._currentStream = null;
  }, e.prototype._checkDataSize = function() {
    if (this._updateDataSize(), !(this.dataSize <= this.maxDataSize)) {
      var t = "DelayedStream#maxDataSize of " + this.maxDataSize + " bytes exceeded.";
      this._emitError(new Error(t));
    }
  }, e.prototype._updateDataSize = function() {
    this.dataSize = 0;
    var t = this;
    this._streams.forEach(function(r) {
      r.dataSize && (t.dataSize += r.dataSize);
    }), this._currentStream && this._currentStream.dataSize && (this.dataSize += this._currentStream.dataSize);
  }, e.prototype._emitError = function(t) {
    this._reset(), this.emit("error", t);
  }, nn;
}
var tn = {};
const xp = {
  "application/1d-interleaved-parityfec": { source: "iana" },
  "application/3gpdash-qoe-report+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/3gpp-ims+xml": { source: "iana", compressible: !0 },
  "application/3gpphal+json": { source: "iana", compressible: !0 },
  "application/3gpphalforms+json": { source: "iana", compressible: !0 },
  "application/a2l": { source: "iana" },
  "application/ace+cbor": { source: "iana" },
  "application/activemessage": { source: "iana" },
  "application/activity+json": { source: "iana", compressible: !0 },
  "application/alto-costmap+json": { source: "iana", compressible: !0 },
  "application/alto-costmapfilter+json": { source: "iana", compressible: !0 },
  "application/alto-directory+json": { source: "iana", compressible: !0 },
  "application/alto-endpointcost+json": { source: "iana", compressible: !0 },
  "application/alto-endpointcostparams+json": { source: "iana", compressible: !0 },
  "application/alto-endpointprop+json": { source: "iana", compressible: !0 },
  "application/alto-endpointpropparams+json": { source: "iana", compressible: !0 },
  "application/alto-error+json": { source: "iana", compressible: !0 },
  "application/alto-networkmap+json": { source: "iana", compressible: !0 },
  "application/alto-networkmapfilter+json": { source: "iana", compressible: !0 },
  "application/alto-updatestreamcontrol+json": { source: "iana", compressible: !0 },
  "application/alto-updatestreamparams+json": { source: "iana", compressible: !0 },
  "application/aml": { source: "iana" },
  "application/andrew-inset": { source: "iana", extensions: ["ez"] },
  "application/applefile": { source: "iana" },
  "application/applixware": { source: "apache", extensions: ["aw"] },
  "application/at+jwt": { source: "iana" },
  "application/atf": { source: "iana" },
  "application/atfx": { source: "iana" },
  "application/atom+xml": { source: "iana", compressible: !0, extensions: ["atom"] },
  "application/atomcat+xml": { source: "iana", compressible: !0, extensions: ["atomcat"] },
  "application/atomdeleted+xml": { source: "iana", compressible: !0, extensions: ["atomdeleted"] },
  "application/atomicmail": { source: "iana" },
  "application/atomsvc+xml": { source: "iana", compressible: !0, extensions: ["atomsvc"] },
  "application/atsc-dwd+xml": { source: "iana", compressible: !0, extensions: ["dwd"] },
  "application/atsc-dynamic-event-message": { source: "iana" },
  "application/atsc-held+xml": { source: "iana", compressible: !0, extensions: ["held"] },
  "application/atsc-rdt+json": { source: "iana", compressible: !0 },
  "application/atsc-rsat+xml": { source: "iana", compressible: !0, extensions: ["rsat"] },
  "application/atxml": { source: "iana" },
  "application/auth-policy+xml": { source: "iana", compressible: !0 },
  "application/bacnet-xdd+zip": { source: "iana", compressible: !1 },
  "application/batch-smtp": { source: "iana" },
  "application/bdoc": { compressible: !1, extensions: ["bdoc"] },
  "application/beep+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/calendar+json": { source: "iana", compressible: !0 },
  "application/calendar+xml": { source: "iana", compressible: !0, extensions: ["xcs"] },
  "application/call-completion": { source: "iana" },
  "application/cals-1840": { source: "iana" },
  "application/captive+json": { source: "iana", compressible: !0 },
  "application/cbor": { source: "iana" },
  "application/cbor-seq": { source: "iana" },
  "application/cccex": { source: "iana" },
  "application/ccmp+xml": { source: "iana", compressible: !0 },
  "application/ccxml+xml": { source: "iana", compressible: !0, extensions: ["ccxml"] },
  "application/cdfx+xml": { source: "iana", compressible: !0, extensions: ["cdfx"] },
  "application/cdmi-capability": { source: "iana", extensions: ["cdmia"] },
  "application/cdmi-container": { source: "iana", extensions: ["cdmic"] },
  "application/cdmi-domain": { source: "iana", extensions: ["cdmid"] },
  "application/cdmi-object": { source: "iana", extensions: ["cdmio"] },
  "application/cdmi-queue": { source: "iana", extensions: ["cdmiq"] },
  "application/cdni": { source: "iana" },
  "application/cea": { source: "iana" },
  "application/cea-2018+xml": { source: "iana", compressible: !0 },
  "application/cellml+xml": { source: "iana", compressible: !0 },
  "application/cfw": { source: "iana" },
  "application/city+json": { source: "iana", compressible: !0 },
  "application/clr": { source: "iana" },
  "application/clue+xml": { source: "iana", compressible: !0 },
  "application/clue_info+xml": { source: "iana", compressible: !0 },
  "application/cms": { source: "iana" },
  "application/cnrp+xml": { source: "iana", compressible: !0 },
  "application/coap-group+json": { source: "iana", compressible: !0 },
  "application/coap-payload": { source: "iana" },
  "application/commonground": { source: "iana" },
  "application/conference-info+xml": { source: "iana", compressible: !0 },
  "application/cose": { source: "iana" },
  "application/cose-key": { source: "iana" },
  "application/cose-key-set": { source: "iana" },
  "application/cpl+xml": { source: "iana", compressible: !0, extensions: ["cpl"] },
  "application/csrattrs": { source: "iana" },
  "application/csta+xml": { source: "iana", compressible: !0 },
  "application/cstadata+xml": { source: "iana", compressible: !0 },
  "application/csvm+json": { source: "iana", compressible: !0 },
  "application/cu-seeme": { source: "apache", extensions: ["cu"] },
  "application/cwt": { source: "iana" },
  "application/cybercash": { source: "iana" },
  "application/dart": { compressible: !0 },
  "application/dash+xml": { source: "iana", compressible: !0, extensions: ["mpd"] },
  "application/dash-patch+xml": { source: "iana", compressible: !0, extensions: ["mpp"] },
  "application/dashdelta": { source: "iana" },
  "application/davmount+xml": { source: "iana", compressible: !0, extensions: ["davmount"] },
  "application/dca-rft": { source: "iana" },
  "application/dcd": { source: "iana" },
  "application/dec-dx": { source: "iana" },
  "application/dialog-info+xml": { source: "iana", compressible: !0 },
  "application/dicom": { source: "iana" },
  "application/dicom+json": { source: "iana", compressible: !0 },
  "application/dicom+xml": { source: "iana", compressible: !0 },
  "application/dii": { source: "iana" },
  "application/dit": { source: "iana" },
  "application/dns": { source: "iana" },
  "application/dns+json": { source: "iana", compressible: !0 },
  "application/dns-message": { source: "iana" },
  "application/docbook+xml": { source: "apache", compressible: !0, extensions: ["dbk"] },
  "application/dots+cbor": { source: "iana" },
  "application/dskpp+xml": { source: "iana", compressible: !0 },
  "application/dssc+der": { source: "iana", extensions: ["dssc"] },
  "application/dssc+xml": { source: "iana", compressible: !0, extensions: ["xdssc"] },
  "application/dvcs": { source: "iana" },
  "application/ecmascript": { source: "iana", compressible: !0, extensions: ["es", "ecma"] },
  "application/edi-consent": { source: "iana" },
  "application/edi-x12": { source: "iana", compressible: !1 },
  "application/edifact": { source: "iana", compressible: !1 },
  "application/efi": { source: "iana" },
  "application/elm+json": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/elm+xml": { source: "iana", compressible: !0 },
  "application/emergencycalldata.cap+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/emergencycalldata.comment+xml": { source: "iana", compressible: !0 },
  "application/emergencycalldata.control+xml": { source: "iana", compressible: !0 },
  "application/emergencycalldata.deviceinfo+xml": { source: "iana", compressible: !0 },
  "application/emergencycalldata.ecall.msd": { source: "iana" },
  "application/emergencycalldata.providerinfo+xml": { source: "iana", compressible: !0 },
  "application/emergencycalldata.serviceinfo+xml": { source: "iana", compressible: !0 },
  "application/emergencycalldata.subscriberinfo+xml": { source: "iana", compressible: !0 },
  "application/emergencycalldata.veds+xml": { source: "iana", compressible: !0 },
  "application/emma+xml": { source: "iana", compressible: !0, extensions: ["emma"] },
  "application/emotionml+xml": { source: "iana", compressible: !0, extensions: ["emotionml"] },
  "application/encaprtp": { source: "iana" },
  "application/epp+xml": { source: "iana", compressible: !0 },
  "application/epub+zip": { source: "iana", compressible: !1, extensions: ["epub"] },
  "application/eshop": { source: "iana" },
  "application/exi": { source: "iana", extensions: ["exi"] },
  "application/expect-ct-report+json": { source: "iana", compressible: !0 },
  "application/express": { source: "iana", extensions: ["exp"] },
  "application/fastinfoset": { source: "iana" },
  "application/fastsoap": { source: "iana" },
  "application/fdt+xml": { source: "iana", compressible: !0, extensions: ["fdt"] },
  "application/fhir+json": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/fhir+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/fido.trusted-apps+json": { compressible: !0 },
  "application/fits": { source: "iana" },
  "application/flexfec": { source: "iana" },
  "application/font-sfnt": { source: "iana" },
  "application/font-tdpfr": { source: "iana", extensions: ["pfr"] },
  "application/font-woff": { source: "iana", compressible: !1 },
  "application/framework-attributes+xml": { source: "iana", compressible: !0 },
  "application/geo+json": { source: "iana", compressible: !0, extensions: ["geojson"] },
  "application/geo+json-seq": { source: "iana" },
  "application/geopackage+sqlite3": { source: "iana" },
  "application/geoxacml+xml": { source: "iana", compressible: !0 },
  "application/gltf-buffer": { source: "iana" },
  "application/gml+xml": { source: "iana", compressible: !0, extensions: ["gml"] },
  "application/gpx+xml": { source: "apache", compressible: !0, extensions: ["gpx"] },
  "application/gxf": { source: "apache", extensions: ["gxf"] },
  "application/gzip": { source: "iana", compressible: !1, extensions: ["gz"] },
  "application/h224": { source: "iana" },
  "application/held+xml": { source: "iana", compressible: !0 },
  "application/hjson": { extensions: ["hjson"] },
  "application/http": { source: "iana" },
  "application/hyperstudio": { source: "iana", extensions: ["stk"] },
  "application/ibe-key-request+xml": { source: "iana", compressible: !0 },
  "application/ibe-pkg-reply+xml": { source: "iana", compressible: !0 },
  "application/ibe-pp-data": { source: "iana" },
  "application/iges": { source: "iana" },
  "application/im-iscomposing+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/index": { source: "iana" },
  "application/index.cmd": { source: "iana" },
  "application/index.obj": { source: "iana" },
  "application/index.response": { source: "iana" },
  "application/index.vnd": { source: "iana" },
  "application/inkml+xml": { source: "iana", compressible: !0, extensions: ["ink", "inkml"] },
  "application/iotp": { source: "iana" },
  "application/ipfix": { source: "iana", extensions: ["ipfix"] },
  "application/ipp": { source: "iana" },
  "application/isup": { source: "iana" },
  "application/its+xml": { source: "iana", compressible: !0, extensions: ["its"] },
  "application/java-archive": { source: "apache", compressible: !1, extensions: ["jar", "war", "ear"] },
  "application/java-serialized-object": { source: "apache", compressible: !1, extensions: ["ser"] },
  "application/java-vm": { source: "apache", compressible: !1, extensions: ["class"] },
  "application/javascript": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["js", "mjs"] },
  "application/jf2feed+json": { source: "iana", compressible: !0 },
  "application/jose": { source: "iana" },
  "application/jose+json": { source: "iana", compressible: !0 },
  "application/jrd+json": { source: "iana", compressible: !0 },
  "application/jscalendar+json": { source: "iana", compressible: !0 },
  "application/json": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["json", "map"] },
  "application/json-patch+json": { source: "iana", compressible: !0 },
  "application/json-seq": { source: "iana" },
  "application/json5": { extensions: ["json5"] },
  "application/jsonml+json": { source: "apache", compressible: !0, extensions: ["jsonml"] },
  "application/jwk+json": { source: "iana", compressible: !0 },
  "application/jwk-set+json": { source: "iana", compressible: !0 },
  "application/jwt": { source: "iana" },
  "application/kpml-request+xml": { source: "iana", compressible: !0 },
  "application/kpml-response+xml": { source: "iana", compressible: !0 },
  "application/ld+json": { source: "iana", compressible: !0, extensions: ["jsonld"] },
  "application/lgr+xml": { source: "iana", compressible: !0, extensions: ["lgr"] },
  "application/link-format": { source: "iana" },
  "application/load-control+xml": { source: "iana", compressible: !0 },
  "application/lost+xml": { source: "iana", compressible: !0, extensions: ["lostxml"] },
  "application/lostsync+xml": { source: "iana", compressible: !0 },
  "application/lpf+zip": { source: "iana", compressible: !1 },
  "application/lxf": { source: "iana" },
  "application/mac-binhex40": { source: "iana", extensions: ["hqx"] },
  "application/mac-compactpro": { source: "apache", extensions: ["cpt"] },
  "application/macwriteii": { source: "iana" },
  "application/mads+xml": { source: "iana", compressible: !0, extensions: ["mads"] },
  "application/manifest+json": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["webmanifest"] },
  "application/marc": { source: "iana", extensions: ["mrc"] },
  "application/marcxml+xml": { source: "iana", compressible: !0, extensions: ["mrcx"] },
  "application/mathematica": { source: "iana", extensions: ["ma", "nb", "mb"] },
  "application/mathml+xml": { source: "iana", compressible: !0, extensions: ["mathml"] },
  "application/mathml-content+xml": { source: "iana", compressible: !0 },
  "application/mathml-presentation+xml": { source: "iana", compressible: !0 },
  "application/mbms-associated-procedure-description+xml": { source: "iana", compressible: !0 },
  "application/mbms-deregister+xml": { source: "iana", compressible: !0 },
  "application/mbms-envelope+xml": { source: "iana", compressible: !0 },
  "application/mbms-msk+xml": { source: "iana", compressible: !0 },
  "application/mbms-msk-response+xml": { source: "iana", compressible: !0 },
  "application/mbms-protection-description+xml": { source: "iana", compressible: !0 },
  "application/mbms-reception-report+xml": { source: "iana", compressible: !0 },
  "application/mbms-register+xml": { source: "iana", compressible: !0 },
  "application/mbms-register-response+xml": { source: "iana", compressible: !0 },
  "application/mbms-schedule+xml": { source: "iana", compressible: !0 },
  "application/mbms-user-service-description+xml": { source: "iana", compressible: !0 },
  "application/mbox": { source: "iana", extensions: ["mbox"] },
  "application/media-policy-dataset+xml": { source: "iana", compressible: !0, extensions: ["mpf"] },
  "application/media_control+xml": { source: "iana", compressible: !0 },
  "application/mediaservercontrol+xml": { source: "iana", compressible: !0, extensions: ["mscml"] },
  "application/merge-patch+json": { source: "iana", compressible: !0 },
  "application/metalink+xml": { source: "apache", compressible: !0, extensions: ["metalink"] },
  "application/metalink4+xml": { source: "iana", compressible: !0, extensions: ["meta4"] },
  "application/mets+xml": { source: "iana", compressible: !0, extensions: ["mets"] },
  "application/mf4": { source: "iana" },
  "application/mikey": { source: "iana" },
  "application/mipc": { source: "iana" },
  "application/missing-blocks+cbor-seq": { source: "iana" },
  "application/mmt-aei+xml": { source: "iana", compressible: !0, extensions: ["maei"] },
  "application/mmt-usd+xml": { source: "iana", compressible: !0, extensions: ["musd"] },
  "application/mods+xml": { source: "iana", compressible: !0, extensions: ["mods"] },
  "application/moss-keys": { source: "iana" },
  "application/moss-signature": { source: "iana" },
  "application/mosskey-data": { source: "iana" },
  "application/mosskey-request": { source: "iana" },
  "application/mp21": { source: "iana", extensions: ["m21", "mp21"] },
  "application/mp4": { source: "iana", extensions: ["mp4s", "m4p"] },
  "application/mpeg4-generic": { source: "iana" },
  "application/mpeg4-iod": { source: "iana" },
  "application/mpeg4-iod-xmt": { source: "iana" },
  "application/mrb-consumer+xml": { source: "iana", compressible: !0 },
  "application/mrb-publish+xml": { source: "iana", compressible: !0 },
  "application/msc-ivr+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/msc-mixer+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/msword": { source: "iana", compressible: !1, extensions: ["doc", "dot"] },
  "application/mud+json": { source: "iana", compressible: !0 },
  "application/multipart-core": { source: "iana" },
  "application/mxf": { source: "iana", extensions: ["mxf"] },
  "application/n-quads": { source: "iana", extensions: ["nq"] },
  "application/n-triples": { source: "iana", extensions: ["nt"] },
  "application/nasdata": { source: "iana" },
  "application/news-checkgroups": { source: "iana", charset: "US-ASCII" },
  "application/news-groupinfo": { source: "iana", charset: "US-ASCII" },
  "application/news-transmission": { source: "iana" },
  "application/nlsml+xml": { source: "iana", compressible: !0 },
  "application/node": { source: "iana", extensions: ["cjs"] },
  "application/nss": { source: "iana" },
  "application/oauth-authz-req+jwt": { source: "iana" },
  "application/oblivious-dns-message": { source: "iana" },
  "application/ocsp-request": { source: "iana" },
  "application/ocsp-response": { source: "iana" },
  "application/octet-stream": { source: "iana", compressible: !1, extensions: ["bin", "dms", "lrf", "mar", "so", "dist", "distz", "pkg", "bpk", "dump", "elc", "deploy", "exe", "dll", "deb", "dmg", "iso", "img", "msi", "msp", "msm", "buffer"] },
  "application/oda": { source: "iana", extensions: ["oda"] },
  "application/odm+xml": { source: "iana", compressible: !0 },
  "application/odx": { source: "iana" },
  "application/oebps-package+xml": { source: "iana", compressible: !0, extensions: ["opf"] },
  "application/ogg": { source: "iana", compressible: !1, extensions: ["ogx"] },
  "application/omdoc+xml": { source: "apache", compressible: !0, extensions: ["omdoc"] },
  "application/onenote": { source: "apache", extensions: ["onetoc", "onetoc2", "onetmp", "onepkg"] },
  "application/opc-nodeset+xml": { source: "iana", compressible: !0 },
  "application/oscore": { source: "iana" },
  "application/oxps": { source: "iana", extensions: ["oxps"] },
  "application/p21": { source: "iana" },
  "application/p21+zip": { source: "iana", compressible: !1 },
  "application/p2p-overlay+xml": { source: "iana", compressible: !0, extensions: ["relo"] },
  "application/parityfec": { source: "iana" },
  "application/passport": { source: "iana" },
  "application/patch-ops-error+xml": { source: "iana", compressible: !0, extensions: ["xer"] },
  "application/pdf": { source: "iana", compressible: !1, extensions: ["pdf"] },
  "application/pdx": { source: "iana" },
  "application/pem-certificate-chain": { source: "iana" },
  "application/pgp-encrypted": { source: "iana", compressible: !1, extensions: ["pgp"] },
  "application/pgp-keys": { source: "iana", extensions: ["asc"] },
  "application/pgp-signature": { source: "iana", extensions: ["asc", "sig"] },
  "application/pics-rules": { source: "apache", extensions: ["prf"] },
  "application/pidf+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/pidf-diff+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/pkcs10": { source: "iana", extensions: ["p10"] },
  "application/pkcs12": { source: "iana" },
  "application/pkcs7-mime": { source: "iana", extensions: ["p7m", "p7c"] },
  "application/pkcs7-signature": { source: "iana", extensions: ["p7s"] },
  "application/pkcs8": { source: "iana", extensions: ["p8"] },
  "application/pkcs8-encrypted": { source: "iana" },
  "application/pkix-attr-cert": { source: "iana", extensions: ["ac"] },
  "application/pkix-cert": { source: "iana", extensions: ["cer"] },
  "application/pkix-crl": { source: "iana", extensions: ["crl"] },
  "application/pkix-pkipath": { source: "iana", extensions: ["pkipath"] },
  "application/pkixcmp": { source: "iana", extensions: ["pki"] },
  "application/pls+xml": { source: "iana", compressible: !0, extensions: ["pls"] },
  "application/poc-settings+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/postscript": { source: "iana", compressible: !0, extensions: ["ai", "eps", "ps"] },
  "application/ppsp-tracker+json": { source: "iana", compressible: !0 },
  "application/problem+json": { source: "iana", compressible: !0 },
  "application/problem+xml": { source: "iana", compressible: !0 },
  "application/provenance+xml": { source: "iana", compressible: !0, extensions: ["provx"] },
  "application/prs.alvestrand.titrax-sheet": { source: "iana" },
  "application/prs.cww": { source: "iana", extensions: ["cww"] },
  "application/prs.cyn": { source: "iana", charset: "7-BIT" },
  "application/prs.hpub+zip": { source: "iana", compressible: !1 },
  "application/prs.nprend": { source: "iana" },
  "application/prs.plucker": { source: "iana" },
  "application/prs.rdf-xml-crypt": { source: "iana" },
  "application/prs.xsf+xml": { source: "iana", compressible: !0 },
  "application/pskc+xml": { source: "iana", compressible: !0, extensions: ["pskcxml"] },
  "application/pvd+json": { source: "iana", compressible: !0 },
  "application/qsig": { source: "iana" },
  "application/raml+yaml": { compressible: !0, extensions: ["raml"] },
  "application/raptorfec": { source: "iana" },
  "application/rdap+json": { source: "iana", compressible: !0 },
  "application/rdf+xml": { source: "iana", compressible: !0, extensions: ["rdf", "owl"] },
  "application/reginfo+xml": { source: "iana", compressible: !0, extensions: ["rif"] },
  "application/relax-ng-compact-syntax": { source: "iana", extensions: ["rnc"] },
  "application/remote-printing": { source: "iana" },
  "application/reputon+json": { source: "iana", compressible: !0 },
  "application/resource-lists+xml": { source: "iana", compressible: !0, extensions: ["rl"] },
  "application/resource-lists-diff+xml": { source: "iana", compressible: !0, extensions: ["rld"] },
  "application/rfc+xml": { source: "iana", compressible: !0 },
  "application/riscos": { source: "iana" },
  "application/rlmi+xml": { source: "iana", compressible: !0 },
  "application/rls-services+xml": { source: "iana", compressible: !0, extensions: ["rs"] },
  "application/route-apd+xml": { source: "iana", compressible: !0, extensions: ["rapd"] },
  "application/route-s-tsid+xml": { source: "iana", compressible: !0, extensions: ["sls"] },
  "application/route-usd+xml": { source: "iana", compressible: !0, extensions: ["rusd"] },
  "application/rpki-ghostbusters": { source: "iana", extensions: ["gbr"] },
  "application/rpki-manifest": { source: "iana", extensions: ["mft"] },
  "application/rpki-publication": { source: "iana" },
  "application/rpki-roa": { source: "iana", extensions: ["roa"] },
  "application/rpki-updown": { source: "iana" },
  "application/rsd+xml": { source: "apache", compressible: !0, extensions: ["rsd"] },
  "application/rss+xml": { source: "apache", compressible: !0, extensions: ["rss"] },
  "application/rtf": { source: "iana", compressible: !0, extensions: ["rtf"] },
  "application/rtploopback": { source: "iana" },
  "application/rtx": { source: "iana" },
  "application/samlassertion+xml": { source: "iana", compressible: !0 },
  "application/samlmetadata+xml": { source: "iana", compressible: !0 },
  "application/sarif+json": { source: "iana", compressible: !0 },
  "application/sarif-external-properties+json": { source: "iana", compressible: !0 },
  "application/sbe": { source: "iana" },
  "application/sbml+xml": { source: "iana", compressible: !0, extensions: ["sbml"] },
  "application/scaip+xml": { source: "iana", compressible: !0 },
  "application/scim+json": { source: "iana", compressible: !0 },
  "application/scvp-cv-request": { source: "iana", extensions: ["scq"] },
  "application/scvp-cv-response": { source: "iana", extensions: ["scs"] },
  "application/scvp-vp-request": { source: "iana", extensions: ["spq"] },
  "application/scvp-vp-response": { source: "iana", extensions: ["spp"] },
  "application/sdp": { source: "iana", extensions: ["sdp"] },
  "application/secevent+jwt": { source: "iana" },
  "application/senml+cbor": { source: "iana" },
  "application/senml+json": { source: "iana", compressible: !0 },
  "application/senml+xml": { source: "iana", compressible: !0, extensions: ["senmlx"] },
  "application/senml-etch+cbor": { source: "iana" },
  "application/senml-etch+json": { source: "iana", compressible: !0 },
  "application/senml-exi": { source: "iana" },
  "application/sensml+cbor": { source: "iana" },
  "application/sensml+json": { source: "iana", compressible: !0 },
  "application/sensml+xml": { source: "iana", compressible: !0, extensions: ["sensmlx"] },
  "application/sensml-exi": { source: "iana" },
  "application/sep+xml": { source: "iana", compressible: !0 },
  "application/sep-exi": { source: "iana" },
  "application/session-info": { source: "iana" },
  "application/set-payment": { source: "iana" },
  "application/set-payment-initiation": { source: "iana", extensions: ["setpay"] },
  "application/set-registration": { source: "iana" },
  "application/set-registration-initiation": { source: "iana", extensions: ["setreg"] },
  "application/sgml": { source: "iana" },
  "application/sgml-open-catalog": { source: "iana" },
  "application/shf+xml": { source: "iana", compressible: !0, extensions: ["shf"] },
  "application/sieve": { source: "iana", extensions: ["siv", "sieve"] },
  "application/simple-filter+xml": { source: "iana", compressible: !0 },
  "application/simple-message-summary": { source: "iana" },
  "application/simplesymbolcontainer": { source: "iana" },
  "application/sipc": { source: "iana" },
  "application/slate": { source: "iana" },
  "application/smil": { source: "iana" },
  "application/smil+xml": { source: "iana", compressible: !0, extensions: ["smi", "smil"] },
  "application/smpte336m": { source: "iana" },
  "application/soap+fastinfoset": { source: "iana" },
  "application/soap+xml": { source: "iana", compressible: !0 },
  "application/sparql-query": { source: "iana", extensions: ["rq"] },
  "application/sparql-results+xml": { source: "iana", compressible: !0, extensions: ["srx"] },
  "application/spdx+json": { source: "iana", compressible: !0 },
  "application/spirits-event+xml": { source: "iana", compressible: !0 },
  "application/sql": { source: "iana" },
  "application/srgs": { source: "iana", extensions: ["gram"] },
  "application/srgs+xml": { source: "iana", compressible: !0, extensions: ["grxml"] },
  "application/sru+xml": { source: "iana", compressible: !0, extensions: ["sru"] },
  "application/ssdl+xml": { source: "apache", compressible: !0, extensions: ["ssdl"] },
  "application/ssml+xml": { source: "iana", compressible: !0, extensions: ["ssml"] },
  "application/stix+json": { source: "iana", compressible: !0 },
  "application/swid+xml": { source: "iana", compressible: !0, extensions: ["swidtag"] },
  "application/tamp-apex-update": { source: "iana" },
  "application/tamp-apex-update-confirm": { source: "iana" },
  "application/tamp-community-update": { source: "iana" },
  "application/tamp-community-update-confirm": { source: "iana" },
  "application/tamp-error": { source: "iana" },
  "application/tamp-sequence-adjust": { source: "iana" },
  "application/tamp-sequence-adjust-confirm": { source: "iana" },
  "application/tamp-status-query": { source: "iana" },
  "application/tamp-status-response": { source: "iana" },
  "application/tamp-update": { source: "iana" },
  "application/tamp-update-confirm": { source: "iana" },
  "application/tar": { compressible: !0 },
  "application/taxii+json": { source: "iana", compressible: !0 },
  "application/td+json": { source: "iana", compressible: !0 },
  "application/tei+xml": { source: "iana", compressible: !0, extensions: ["tei", "teicorpus"] },
  "application/tetra_isi": { source: "iana" },
  "application/thraud+xml": { source: "iana", compressible: !0, extensions: ["tfi"] },
  "application/timestamp-query": { source: "iana" },
  "application/timestamp-reply": { source: "iana" },
  "application/timestamped-data": { source: "iana", extensions: ["tsd"] },
  "application/tlsrpt+gzip": { source: "iana" },
  "application/tlsrpt+json": { source: "iana", compressible: !0 },
  "application/tnauthlist": { source: "iana" },
  "application/token-introspection+jwt": { source: "iana" },
  "application/toml": { compressible: !0, extensions: ["toml"] },
  "application/trickle-ice-sdpfrag": { source: "iana" },
  "application/trig": { source: "iana", extensions: ["trig"] },
  "application/ttml+xml": { source: "iana", compressible: !0, extensions: ["ttml"] },
  "application/tve-trigger": { source: "iana" },
  "application/tzif": { source: "iana" },
  "application/tzif-leap": { source: "iana" },
  "application/ubjson": { compressible: !1, extensions: ["ubj"] },
  "application/ulpfec": { source: "iana" },
  "application/urc-grpsheet+xml": { source: "iana", compressible: !0 },
  "application/urc-ressheet+xml": { source: "iana", compressible: !0, extensions: ["rsheet"] },
  "application/urc-targetdesc+xml": { source: "iana", compressible: !0, extensions: ["td"] },
  "application/urc-uisocketdesc+xml": { source: "iana", compressible: !0 },
  "application/vcard+json": { source: "iana", compressible: !0 },
  "application/vcard+xml": { source: "iana", compressible: !0 },
  "application/vemmi": { source: "iana" },
  "application/vividence.scriptfile": { source: "apache" },
  "application/vnd.1000minds.decision-model+xml": { source: "iana", compressible: !0, extensions: ["1km"] },
  "application/vnd.3gpp-prose+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp-prose-pc3ch+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp-v2x-local-service-information": { source: "iana" },
  "application/vnd.3gpp.5gnas": { source: "iana" },
  "application/vnd.3gpp.access-transfer-events+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.bsf+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.gmop+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.gtpc": { source: "iana" },
  "application/vnd.3gpp.interworking-data": { source: "iana" },
  "application/vnd.3gpp.lpp": { source: "iana" },
  "application/vnd.3gpp.mc-signalling-ear": { source: "iana" },
  "application/vnd.3gpp.mcdata-affiliation-command+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcdata-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcdata-payload": { source: "iana" },
  "application/vnd.3gpp.mcdata-service-config+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcdata-signalling": { source: "iana" },
  "application/vnd.3gpp.mcdata-ue-config+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcdata-user-profile+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-affiliation-command+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-floor-request+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-location-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-mbms-usage-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-service-config+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-signed+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-ue-config+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-ue-init-config+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcptt-user-profile+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-affiliation-command+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-affiliation-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-location-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-mbms-usage-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-service-config+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-transmission-request+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-ue-config+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mcvideo-user-profile+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.mid-call+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.ngap": { source: "iana" },
  "application/vnd.3gpp.pfcp": { source: "iana" },
  "application/vnd.3gpp.pic-bw-large": { source: "iana", extensions: ["plb"] },
  "application/vnd.3gpp.pic-bw-small": { source: "iana", extensions: ["psb"] },
  "application/vnd.3gpp.pic-bw-var": { source: "iana", extensions: ["pvb"] },
  "application/vnd.3gpp.s1ap": { source: "iana" },
  "application/vnd.3gpp.sms": { source: "iana" },
  "application/vnd.3gpp.sms+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.srvcc-ext+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.srvcc-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.state-and-event-info+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp.ussd+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp2.bcmcsinfo+xml": { source: "iana", compressible: !0 },
  "application/vnd.3gpp2.sms": { source: "iana" },
  "application/vnd.3gpp2.tcap": { source: "iana", extensions: ["tcap"] },
  "application/vnd.3lightssoftware.imagescal": { source: "iana" },
  "application/vnd.3m.post-it-notes": { source: "iana", extensions: ["pwn"] },
  "application/vnd.accpac.simply.aso": { source: "iana", extensions: ["aso"] },
  "application/vnd.accpac.simply.imp": { source: "iana", extensions: ["imp"] },
  "application/vnd.acucobol": { source: "iana", extensions: ["acu"] },
  "application/vnd.acucorp": { source: "iana", extensions: ["atc", "acutc"] },
  "application/vnd.adobe.air-application-installer-package+zip": { source: "apache", compressible: !1, extensions: ["air"] },
  "application/vnd.adobe.flash.movie": { source: "iana" },
  "application/vnd.adobe.formscentral.fcdt": { source: "iana", extensions: ["fcdt"] },
  "application/vnd.adobe.fxp": { source: "iana", extensions: ["fxp", "fxpl"] },
  "application/vnd.adobe.partial-upload": { source: "iana" },
  "application/vnd.adobe.xdp+xml": { source: "iana", compressible: !0, extensions: ["xdp"] },
  "application/vnd.adobe.xfdf": { source: "iana", extensions: ["xfdf"] },
  "application/vnd.aether.imp": { source: "iana" },
  "application/vnd.afpc.afplinedata": { source: "iana" },
  "application/vnd.afpc.afplinedata-pagedef": { source: "iana" },
  "application/vnd.afpc.cmoca-cmresource": { source: "iana" },
  "application/vnd.afpc.foca-charset": { source: "iana" },
  "application/vnd.afpc.foca-codedfont": { source: "iana" },
  "application/vnd.afpc.foca-codepage": { source: "iana" },
  "application/vnd.afpc.modca": { source: "iana" },
  "application/vnd.afpc.modca-cmtable": { source: "iana" },
  "application/vnd.afpc.modca-formdef": { source: "iana" },
  "application/vnd.afpc.modca-mediummap": { source: "iana" },
  "application/vnd.afpc.modca-objectcontainer": { source: "iana" },
  "application/vnd.afpc.modca-overlay": { source: "iana" },
  "application/vnd.afpc.modca-pagesegment": { source: "iana" },
  "application/vnd.age": { source: "iana", extensions: ["age"] },
  "application/vnd.ah-barcode": { source: "iana" },
  "application/vnd.ahead.space": { source: "iana", extensions: ["ahead"] },
  "application/vnd.airzip.filesecure.azf": { source: "iana", extensions: ["azf"] },
  "application/vnd.airzip.filesecure.azs": { source: "iana", extensions: ["azs"] },
  "application/vnd.amadeus+json": { source: "iana", compressible: !0 },
  "application/vnd.amazon.ebook": { source: "apache", extensions: ["azw"] },
  "application/vnd.amazon.mobi8-ebook": { source: "iana" },
  "application/vnd.americandynamics.acc": { source: "iana", extensions: ["acc"] },
  "application/vnd.amiga.ami": { source: "iana", extensions: ["ami"] },
  "application/vnd.amundsen.maze+xml": { source: "iana", compressible: !0 },
  "application/vnd.android.ota": { source: "iana" },
  "application/vnd.android.package-archive": { source: "apache", compressible: !1, extensions: ["apk"] },
  "application/vnd.anki": { source: "iana" },
  "application/vnd.anser-web-certificate-issue-initiation": { source: "iana", extensions: ["cii"] },
  "application/vnd.anser-web-funds-transfer-initiation": { source: "apache", extensions: ["fti"] },
  "application/vnd.antix.game-component": { source: "iana", extensions: ["atx"] },
  "application/vnd.apache.arrow.file": { source: "iana" },
  "application/vnd.apache.arrow.stream": { source: "iana" },
  "application/vnd.apache.thrift.binary": { source: "iana" },
  "application/vnd.apache.thrift.compact": { source: "iana" },
  "application/vnd.apache.thrift.json": { source: "iana" },
  "application/vnd.api+json": { source: "iana", compressible: !0 },
  "application/vnd.aplextor.warrp+json": { source: "iana", compressible: !0 },
  "application/vnd.apothekende.reservation+json": { source: "iana", compressible: !0 },
  "application/vnd.apple.installer+xml": { source: "iana", compressible: !0, extensions: ["mpkg"] },
  "application/vnd.apple.keynote": { source: "iana", extensions: ["key"] },
  "application/vnd.apple.mpegurl": { source: "iana", extensions: ["m3u8"] },
  "application/vnd.apple.numbers": { source: "iana", extensions: ["numbers"] },
  "application/vnd.apple.pages": { source: "iana", extensions: ["pages"] },
  "application/vnd.apple.pkpass": { compressible: !1, extensions: ["pkpass"] },
  "application/vnd.arastra.swi": { source: "iana" },
  "application/vnd.aristanetworks.swi": { source: "iana", extensions: ["swi"] },
  "application/vnd.artisan+json": { source: "iana", compressible: !0 },
  "application/vnd.artsquare": { source: "iana" },
  "application/vnd.astraea-software.iota": { source: "iana", extensions: ["iota"] },
  "application/vnd.audiograph": { source: "iana", extensions: ["aep"] },
  "application/vnd.autopackage": { source: "iana" },
  "application/vnd.avalon+json": { source: "iana", compressible: !0 },
  "application/vnd.avistar+xml": { source: "iana", compressible: !0 },
  "application/vnd.balsamiq.bmml+xml": { source: "iana", compressible: !0, extensions: ["bmml"] },
  "application/vnd.balsamiq.bmpr": { source: "iana" },
  "application/vnd.banana-accounting": { source: "iana" },
  "application/vnd.bbf.usp.error": { source: "iana" },
  "application/vnd.bbf.usp.msg": { source: "iana" },
  "application/vnd.bbf.usp.msg+json": { source: "iana", compressible: !0 },
  "application/vnd.bekitzur-stech+json": { source: "iana", compressible: !0 },
  "application/vnd.bint.med-content": { source: "iana" },
  "application/vnd.biopax.rdf+xml": { source: "iana", compressible: !0 },
  "application/vnd.blink-idb-value-wrapper": { source: "iana" },
  "application/vnd.blueice.multipass": { source: "iana", extensions: ["mpm"] },
  "application/vnd.bluetooth.ep.oob": { source: "iana" },
  "application/vnd.bluetooth.le.oob": { source: "iana" },
  "application/vnd.bmi": { source: "iana", extensions: ["bmi"] },
  "application/vnd.bpf": { source: "iana" },
  "application/vnd.bpf3": { source: "iana" },
  "application/vnd.businessobjects": { source: "iana", extensions: ["rep"] },
  "application/vnd.byu.uapi+json": { source: "iana", compressible: !0 },
  "application/vnd.cab-jscript": { source: "iana" },
  "application/vnd.canon-cpdl": { source: "iana" },
  "application/vnd.canon-lips": { source: "iana" },
  "application/vnd.capasystems-pg+json": { source: "iana", compressible: !0 },
  "application/vnd.cendio.thinlinc.clientconf": { source: "iana" },
  "application/vnd.century-systems.tcp_stream": { source: "iana" },
  "application/vnd.chemdraw+xml": { source: "iana", compressible: !0, extensions: ["cdxml"] },
  "application/vnd.chess-pgn": { source: "iana" },
  "application/vnd.chipnuts.karaoke-mmd": { source: "iana", extensions: ["mmd"] },
  "application/vnd.ciedi": { source: "iana" },
  "application/vnd.cinderella": { source: "iana", extensions: ["cdy"] },
  "application/vnd.cirpack.isdn-ext": { source: "iana" },
  "application/vnd.citationstyles.style+xml": { source: "iana", compressible: !0, extensions: ["csl"] },
  "application/vnd.claymore": { source: "iana", extensions: ["cla"] },
  "application/vnd.cloanto.rp9": { source: "iana", extensions: ["rp9"] },
  "application/vnd.clonk.c4group": { source: "iana", extensions: ["c4g", "c4d", "c4f", "c4p", "c4u"] },
  "application/vnd.cluetrust.cartomobile-config": { source: "iana", extensions: ["c11amc"] },
  "application/vnd.cluetrust.cartomobile-config-pkg": { source: "iana", extensions: ["c11amz"] },
  "application/vnd.coffeescript": { source: "iana" },
  "application/vnd.collabio.xodocuments.document": { source: "iana" },
  "application/vnd.collabio.xodocuments.document-template": { source: "iana" },
  "application/vnd.collabio.xodocuments.presentation": { source: "iana" },
  "application/vnd.collabio.xodocuments.presentation-template": { source: "iana" },
  "application/vnd.collabio.xodocuments.spreadsheet": { source: "iana" },
  "application/vnd.collabio.xodocuments.spreadsheet-template": { source: "iana" },
  "application/vnd.collection+json": { source: "iana", compressible: !0 },
  "application/vnd.collection.doc+json": { source: "iana", compressible: !0 },
  "application/vnd.collection.next+json": { source: "iana", compressible: !0 },
  "application/vnd.comicbook+zip": { source: "iana", compressible: !1 },
  "application/vnd.comicbook-rar": { source: "iana" },
  "application/vnd.commerce-battelle": { source: "iana" },
  "application/vnd.commonspace": { source: "iana", extensions: ["csp"] },
  "application/vnd.contact.cmsg": { source: "iana", extensions: ["cdbcmsg"] },
  "application/vnd.coreos.ignition+json": { source: "iana", compressible: !0 },
  "application/vnd.cosmocaller": { source: "iana", extensions: ["cmc"] },
  "application/vnd.crick.clicker": { source: "iana", extensions: ["clkx"] },
  "application/vnd.crick.clicker.keyboard": { source: "iana", extensions: ["clkk"] },
  "application/vnd.crick.clicker.palette": { source: "iana", extensions: ["clkp"] },
  "application/vnd.crick.clicker.template": { source: "iana", extensions: ["clkt"] },
  "application/vnd.crick.clicker.wordbank": { source: "iana", extensions: ["clkw"] },
  "application/vnd.criticaltools.wbs+xml": { source: "iana", compressible: !0, extensions: ["wbs"] },
  "application/vnd.cryptii.pipe+json": { source: "iana", compressible: !0 },
  "application/vnd.crypto-shade-file": { source: "iana" },
  "application/vnd.cryptomator.encrypted": { source: "iana" },
  "application/vnd.cryptomator.vault": { source: "iana" },
  "application/vnd.ctc-posml": { source: "iana", extensions: ["pml"] },
  "application/vnd.ctct.ws+xml": { source: "iana", compressible: !0 },
  "application/vnd.cups-pdf": { source: "iana" },
  "application/vnd.cups-postscript": { source: "iana" },
  "application/vnd.cups-ppd": { source: "iana", extensions: ["ppd"] },
  "application/vnd.cups-raster": { source: "iana" },
  "application/vnd.cups-raw": { source: "iana" },
  "application/vnd.curl": { source: "iana" },
  "application/vnd.curl.car": { source: "apache", extensions: ["car"] },
  "application/vnd.curl.pcurl": { source: "apache", extensions: ["pcurl"] },
  "application/vnd.cyan.dean.root+xml": { source: "iana", compressible: !0 },
  "application/vnd.cybank": { source: "iana" },
  "application/vnd.cyclonedx+json": { source: "iana", compressible: !0 },
  "application/vnd.cyclonedx+xml": { source: "iana", compressible: !0 },
  "application/vnd.d2l.coursepackage1p0+zip": { source: "iana", compressible: !1 },
  "application/vnd.d3m-dataset": { source: "iana" },
  "application/vnd.d3m-problem": { source: "iana" },
  "application/vnd.dart": { source: "iana", compressible: !0, extensions: ["dart"] },
  "application/vnd.data-vision.rdz": { source: "iana", extensions: ["rdz"] },
  "application/vnd.datapackage+json": { source: "iana", compressible: !0 },
  "application/vnd.dataresource+json": { source: "iana", compressible: !0 },
  "application/vnd.dbf": { source: "iana", extensions: ["dbf"] },
  "application/vnd.debian.binary-package": { source: "iana" },
  "application/vnd.dece.data": { source: "iana", extensions: ["uvf", "uvvf", "uvd", "uvvd"] },
  "application/vnd.dece.ttml+xml": { source: "iana", compressible: !0, extensions: ["uvt", "uvvt"] },
  "application/vnd.dece.unspecified": { source: "iana", extensions: ["uvx", "uvvx"] },
  "application/vnd.dece.zip": { source: "iana", extensions: ["uvz", "uvvz"] },
  "application/vnd.denovo.fcselayout-link": { source: "iana", extensions: ["fe_launch"] },
  "application/vnd.desmume.movie": { source: "iana" },
  "application/vnd.dir-bi.plate-dl-nosuffix": { source: "iana" },
  "application/vnd.dm.delegation+xml": { source: "iana", compressible: !0 },
  "application/vnd.dna": { source: "iana", extensions: ["dna"] },
  "application/vnd.document+json": { source: "iana", compressible: !0 },
  "application/vnd.dolby.mlp": { source: "apache", extensions: ["mlp"] },
  "application/vnd.dolby.mobile.1": { source: "iana" },
  "application/vnd.dolby.mobile.2": { source: "iana" },
  "application/vnd.doremir.scorecloud-binary-document": { source: "iana" },
  "application/vnd.dpgraph": { source: "iana", extensions: ["dpg"] },
  "application/vnd.dreamfactory": { source: "iana", extensions: ["dfac"] },
  "application/vnd.drive+json": { source: "iana", compressible: !0 },
  "application/vnd.ds-keypoint": { source: "apache", extensions: ["kpxx"] },
  "application/vnd.dtg.local": { source: "iana" },
  "application/vnd.dtg.local.flash": { source: "iana" },
  "application/vnd.dtg.local.html": { source: "iana" },
  "application/vnd.dvb.ait": { source: "iana", extensions: ["ait"] },
  "application/vnd.dvb.dvbisl+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.dvbj": { source: "iana" },
  "application/vnd.dvb.esgcontainer": { source: "iana" },
  "application/vnd.dvb.ipdcdftnotifaccess": { source: "iana" },
  "application/vnd.dvb.ipdcesgaccess": { source: "iana" },
  "application/vnd.dvb.ipdcesgaccess2": { source: "iana" },
  "application/vnd.dvb.ipdcesgpdd": { source: "iana" },
  "application/vnd.dvb.ipdcroaming": { source: "iana" },
  "application/vnd.dvb.iptv.alfec-base": { source: "iana" },
  "application/vnd.dvb.iptv.alfec-enhancement": { source: "iana" },
  "application/vnd.dvb.notif-aggregate-root+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.notif-container+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.notif-generic+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.notif-ia-msglist+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.notif-ia-registration-request+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.notif-ia-registration-response+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.notif-init+xml": { source: "iana", compressible: !0 },
  "application/vnd.dvb.pfr": { source: "iana" },
  "application/vnd.dvb.service": { source: "iana", extensions: ["svc"] },
  "application/vnd.dxr": { source: "iana" },
  "application/vnd.dynageo": { source: "iana", extensions: ["geo"] },
  "application/vnd.dzr": { source: "iana" },
  "application/vnd.easykaraoke.cdgdownload": { source: "iana" },
  "application/vnd.ecdis-update": { source: "iana" },
  "application/vnd.ecip.rlp": { source: "iana" },
  "application/vnd.eclipse.ditto+json": { source: "iana", compressible: !0 },
  "application/vnd.ecowin.chart": { source: "iana", extensions: ["mag"] },
  "application/vnd.ecowin.filerequest": { source: "iana" },
  "application/vnd.ecowin.fileupdate": { source: "iana" },
  "application/vnd.ecowin.series": { source: "iana" },
  "application/vnd.ecowin.seriesrequest": { source: "iana" },
  "application/vnd.ecowin.seriesupdate": { source: "iana" },
  "application/vnd.efi.img": { source: "iana" },
  "application/vnd.efi.iso": { source: "iana" },
  "application/vnd.emclient.accessrequest+xml": { source: "iana", compressible: !0 },
  "application/vnd.enliven": { source: "iana", extensions: ["nml"] },
  "application/vnd.enphase.envoy": { source: "iana" },
  "application/vnd.eprints.data+xml": { source: "iana", compressible: !0 },
  "application/vnd.epson.esf": { source: "iana", extensions: ["esf"] },
  "application/vnd.epson.msf": { source: "iana", extensions: ["msf"] },
  "application/vnd.epson.quickanime": { source: "iana", extensions: ["qam"] },
  "application/vnd.epson.salt": { source: "iana", extensions: ["slt"] },
  "application/vnd.epson.ssf": { source: "iana", extensions: ["ssf"] },
  "application/vnd.ericsson.quickcall": { source: "iana" },
  "application/vnd.espass-espass+zip": { source: "iana", compressible: !1 },
  "application/vnd.eszigno3+xml": { source: "iana", compressible: !0, extensions: ["es3", "et3"] },
  "application/vnd.etsi.aoc+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.asic-e+zip": { source: "iana", compressible: !1 },
  "application/vnd.etsi.asic-s+zip": { source: "iana", compressible: !1 },
  "application/vnd.etsi.cug+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvcommand+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvdiscovery+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvprofile+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvsad-bc+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvsad-cod+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvsad-npvr+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvservice+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvsync+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.iptvueprofile+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.mcid+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.mheg5": { source: "iana" },
  "application/vnd.etsi.overload-control-policy-dataset+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.pstn+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.sci+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.simservs+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.timestamp-token": { source: "iana" },
  "application/vnd.etsi.tsl+xml": { source: "iana", compressible: !0 },
  "application/vnd.etsi.tsl.der": { source: "iana" },
  "application/vnd.eu.kasparian.car+json": { source: "iana", compressible: !0 },
  "application/vnd.eudora.data": { source: "iana" },
  "application/vnd.evolv.ecig.profile": { source: "iana" },
  "application/vnd.evolv.ecig.settings": { source: "iana" },
  "application/vnd.evolv.ecig.theme": { source: "iana" },
  "application/vnd.exstream-empower+zip": { source: "iana", compressible: !1 },
  "application/vnd.exstream-package": { source: "iana" },
  "application/vnd.ezpix-album": { source: "iana", extensions: ["ez2"] },
  "application/vnd.ezpix-package": { source: "iana", extensions: ["ez3"] },
  "application/vnd.f-secure.mobile": { source: "iana" },
  "application/vnd.familysearch.gedcom+zip": { source: "iana", compressible: !1 },
  "application/vnd.fastcopy-disk-image": { source: "iana" },
  "application/vnd.fdf": { source: "iana", extensions: ["fdf"] },
  "application/vnd.fdsn.mseed": { source: "iana", extensions: ["mseed"] },
  "application/vnd.fdsn.seed": { source: "iana", extensions: ["seed", "dataless"] },
  "application/vnd.ffsns": { source: "iana" },
  "application/vnd.ficlab.flb+zip": { source: "iana", compressible: !1 },
  "application/vnd.filmit.zfc": { source: "iana" },
  "application/vnd.fints": { source: "iana" },
  "application/vnd.firemonkeys.cloudcell": { source: "iana" },
  "application/vnd.flographit": { source: "iana", extensions: ["gph"] },
  "application/vnd.fluxtime.clip": { source: "iana", extensions: ["ftc"] },
  "application/vnd.font-fontforge-sfd": { source: "iana" },
  "application/vnd.framemaker": { source: "iana", extensions: ["fm", "frame", "maker", "book"] },
  "application/vnd.frogans.fnc": { source: "iana", extensions: ["fnc"] },
  "application/vnd.frogans.ltf": { source: "iana", extensions: ["ltf"] },
  "application/vnd.fsc.weblaunch": { source: "iana", extensions: ["fsc"] },
  "application/vnd.fujifilm.fb.docuworks": { source: "iana" },
  "application/vnd.fujifilm.fb.docuworks.binder": { source: "iana" },
  "application/vnd.fujifilm.fb.docuworks.container": { source: "iana" },
  "application/vnd.fujifilm.fb.jfi+xml": { source: "iana", compressible: !0 },
  "application/vnd.fujitsu.oasys": { source: "iana", extensions: ["oas"] },
  "application/vnd.fujitsu.oasys2": { source: "iana", extensions: ["oa2"] },
  "application/vnd.fujitsu.oasys3": { source: "iana", extensions: ["oa3"] },
  "application/vnd.fujitsu.oasysgp": { source: "iana", extensions: ["fg5"] },
  "application/vnd.fujitsu.oasysprs": { source: "iana", extensions: ["bh2"] },
  "application/vnd.fujixerox.art-ex": { source: "iana" },
  "application/vnd.fujixerox.art4": { source: "iana" },
  "application/vnd.fujixerox.ddd": { source: "iana", extensions: ["ddd"] },
  "application/vnd.fujixerox.docuworks": { source: "iana", extensions: ["xdw"] },
  "application/vnd.fujixerox.docuworks.binder": { source: "iana", extensions: ["xbd"] },
  "application/vnd.fujixerox.docuworks.container": { source: "iana" },
  "application/vnd.fujixerox.hbpl": { source: "iana" },
  "application/vnd.fut-misnet": { source: "iana" },
  "application/vnd.futoin+cbor": { source: "iana" },
  "application/vnd.futoin+json": { source: "iana", compressible: !0 },
  "application/vnd.fuzzysheet": { source: "iana", extensions: ["fzs"] },
  "application/vnd.genomatix.tuxedo": { source: "iana", extensions: ["txd"] },
  "application/vnd.gentics.grd+json": { source: "iana", compressible: !0 },
  "application/vnd.geo+json": { source: "iana", compressible: !0 },
  "application/vnd.geocube+xml": { source: "iana", compressible: !0 },
  "application/vnd.geogebra.file": { source: "iana", extensions: ["ggb"] },
  "application/vnd.geogebra.slides": { source: "iana" },
  "application/vnd.geogebra.tool": { source: "iana", extensions: ["ggt"] },
  "application/vnd.geometry-explorer": { source: "iana", extensions: ["gex", "gre"] },
  "application/vnd.geonext": { source: "iana", extensions: ["gxt"] },
  "application/vnd.geoplan": { source: "iana", extensions: ["g2w"] },
  "application/vnd.geospace": { source: "iana", extensions: ["g3w"] },
  "application/vnd.gerber": { source: "iana" },
  "application/vnd.globalplatform.card-content-mgt": { source: "iana" },
  "application/vnd.globalplatform.card-content-mgt-response": { source: "iana" },
  "application/vnd.gmx": { source: "iana", extensions: ["gmx"] },
  "application/vnd.google-apps.document": { compressible: !1, extensions: ["gdoc"] },
  "application/vnd.google-apps.presentation": { compressible: !1, extensions: ["gslides"] },
  "application/vnd.google-apps.spreadsheet": { compressible: !1, extensions: ["gsheet"] },
  "application/vnd.google-earth.kml+xml": { source: "iana", compressible: !0, extensions: ["kml"] },
  "application/vnd.google-earth.kmz": { source: "iana", compressible: !1, extensions: ["kmz"] },
  "application/vnd.gov.sk.e-form+xml": { source: "iana", compressible: !0 },
  "application/vnd.gov.sk.e-form+zip": { source: "iana", compressible: !1 },
  "application/vnd.gov.sk.xmldatacontainer+xml": { source: "iana", compressible: !0 },
  "application/vnd.grafeq": { source: "iana", extensions: ["gqf", "gqs"] },
  "application/vnd.gridmp": { source: "iana" },
  "application/vnd.groove-account": { source: "iana", extensions: ["gac"] },
  "application/vnd.groove-help": { source: "iana", extensions: ["ghf"] },
  "application/vnd.groove-identity-message": { source: "iana", extensions: ["gim"] },
  "application/vnd.groove-injector": { source: "iana", extensions: ["grv"] },
  "application/vnd.groove-tool-message": { source: "iana", extensions: ["gtm"] },
  "application/vnd.groove-tool-template": { source: "iana", extensions: ["tpl"] },
  "application/vnd.groove-vcard": { source: "iana", extensions: ["vcg"] },
  "application/vnd.hal+json": { source: "iana", compressible: !0 },
  "application/vnd.hal+xml": { source: "iana", compressible: !0, extensions: ["hal"] },
  "application/vnd.handheld-entertainment+xml": { source: "iana", compressible: !0, extensions: ["zmm"] },
  "application/vnd.hbci": { source: "iana", extensions: ["hbci"] },
  "application/vnd.hc+json": { source: "iana", compressible: !0 },
  "application/vnd.hcl-bireports": { source: "iana" },
  "application/vnd.hdt": { source: "iana" },
  "application/vnd.heroku+json": { source: "iana", compressible: !0 },
  "application/vnd.hhe.lesson-player": { source: "iana", extensions: ["les"] },
  "application/vnd.hl7cda+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/vnd.hl7v2+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/vnd.hp-hpgl": { source: "iana", extensions: ["hpgl"] },
  "application/vnd.hp-hpid": { source: "iana", extensions: ["hpid"] },
  "application/vnd.hp-hps": { source: "iana", extensions: ["hps"] },
  "application/vnd.hp-jlyt": { source: "iana", extensions: ["jlt"] },
  "application/vnd.hp-pcl": { source: "iana", extensions: ["pcl"] },
  "application/vnd.hp-pclxl": { source: "iana", extensions: ["pclxl"] },
  "application/vnd.httphone": { source: "iana" },
  "application/vnd.hydrostatix.sof-data": { source: "iana", extensions: ["sfd-hdstx"] },
  "application/vnd.hyper+json": { source: "iana", compressible: !0 },
  "application/vnd.hyper-item+json": { source: "iana", compressible: !0 },
  "application/vnd.hyperdrive+json": { source: "iana", compressible: !0 },
  "application/vnd.hzn-3d-crossword": { source: "iana" },
  "application/vnd.ibm.afplinedata": { source: "iana" },
  "application/vnd.ibm.electronic-media": { source: "iana" },
  "application/vnd.ibm.minipay": { source: "iana", extensions: ["mpy"] },
  "application/vnd.ibm.modcap": { source: "iana", extensions: ["afp", "listafp", "list3820"] },
  "application/vnd.ibm.rights-management": { source: "iana", extensions: ["irm"] },
  "application/vnd.ibm.secure-container": { source: "iana", extensions: ["sc"] },
  "application/vnd.iccprofile": { source: "iana", extensions: ["icc", "icm"] },
  "application/vnd.ieee.1905": { source: "iana" },
  "application/vnd.igloader": { source: "iana", extensions: ["igl"] },
  "application/vnd.imagemeter.folder+zip": { source: "iana", compressible: !1 },
  "application/vnd.imagemeter.image+zip": { source: "iana", compressible: !1 },
  "application/vnd.immervision-ivp": { source: "iana", extensions: ["ivp"] },
  "application/vnd.immervision-ivu": { source: "iana", extensions: ["ivu"] },
  "application/vnd.ims.imsccv1p1": { source: "iana" },
  "application/vnd.ims.imsccv1p2": { source: "iana" },
  "application/vnd.ims.imsccv1p3": { source: "iana" },
  "application/vnd.ims.lis.v2.result+json": { source: "iana", compressible: !0 },
  "application/vnd.ims.lti.v2.toolconsumerprofile+json": { source: "iana", compressible: !0 },
  "application/vnd.ims.lti.v2.toolproxy+json": { source: "iana", compressible: !0 },
  "application/vnd.ims.lti.v2.toolproxy.id+json": { source: "iana", compressible: !0 },
  "application/vnd.ims.lti.v2.toolsettings+json": { source: "iana", compressible: !0 },
  "application/vnd.ims.lti.v2.toolsettings.simple+json": { source: "iana", compressible: !0 },
  "application/vnd.informedcontrol.rms+xml": { source: "iana", compressible: !0 },
  "application/vnd.informix-visionary": { source: "iana" },
  "application/vnd.infotech.project": { source: "iana" },
  "application/vnd.infotech.project+xml": { source: "iana", compressible: !0 },
  "application/vnd.innopath.wamp.notification": { source: "iana" },
  "application/vnd.insors.igm": { source: "iana", extensions: ["igm"] },
  "application/vnd.intercon.formnet": { source: "iana", extensions: ["xpw", "xpx"] },
  "application/vnd.intergeo": { source: "iana", extensions: ["i2g"] },
  "application/vnd.intertrust.digibox": { source: "iana" },
  "application/vnd.intertrust.nncp": { source: "iana" },
  "application/vnd.intu.qbo": { source: "iana", extensions: ["qbo"] },
  "application/vnd.intu.qfx": { source: "iana", extensions: ["qfx"] },
  "application/vnd.iptc.g2.catalogitem+xml": { source: "iana", compressible: !0 },
  "application/vnd.iptc.g2.conceptitem+xml": { source: "iana", compressible: !0 },
  "application/vnd.iptc.g2.knowledgeitem+xml": { source: "iana", compressible: !0 },
  "application/vnd.iptc.g2.newsitem+xml": { source: "iana", compressible: !0 },
  "application/vnd.iptc.g2.newsmessage+xml": { source: "iana", compressible: !0 },
  "application/vnd.iptc.g2.packageitem+xml": { source: "iana", compressible: !0 },
  "application/vnd.iptc.g2.planningitem+xml": { source: "iana", compressible: !0 },
  "application/vnd.ipunplugged.rcprofile": { source: "iana", extensions: ["rcprofile"] },
  "application/vnd.irepository.package+xml": { source: "iana", compressible: !0, extensions: ["irp"] },
  "application/vnd.is-xpr": { source: "iana", extensions: ["xpr"] },
  "application/vnd.isac.fcs": { source: "iana", extensions: ["fcs"] },
  "application/vnd.iso11783-10+zip": { source: "iana", compressible: !1 },
  "application/vnd.jam": { source: "iana", extensions: ["jam"] },
  "application/vnd.japannet-directory-service": { source: "iana" },
  "application/vnd.japannet-jpnstore-wakeup": { source: "iana" },
  "application/vnd.japannet-payment-wakeup": { source: "iana" },
  "application/vnd.japannet-registration": { source: "iana" },
  "application/vnd.japannet-registration-wakeup": { source: "iana" },
  "application/vnd.japannet-setstore-wakeup": { source: "iana" },
  "application/vnd.japannet-verification": { source: "iana" },
  "application/vnd.japannet-verification-wakeup": { source: "iana" },
  "application/vnd.jcp.javame.midlet-rms": { source: "iana", extensions: ["rms"] },
  "application/vnd.jisp": { source: "iana", extensions: ["jisp"] },
  "application/vnd.joost.joda-archive": { source: "iana", extensions: ["joda"] },
  "application/vnd.jsk.isdn-ngn": { source: "iana" },
  "application/vnd.kahootz": { source: "iana", extensions: ["ktz", "ktr"] },
  "application/vnd.kde.karbon": { source: "iana", extensions: ["karbon"] },
  "application/vnd.kde.kchart": { source: "iana", extensions: ["chrt"] },
  "application/vnd.kde.kformula": { source: "iana", extensions: ["kfo"] },
  "application/vnd.kde.kivio": { source: "iana", extensions: ["flw"] },
  "application/vnd.kde.kontour": { source: "iana", extensions: ["kon"] },
  "application/vnd.kde.kpresenter": { source: "iana", extensions: ["kpr", "kpt"] },
  "application/vnd.kde.kspread": { source: "iana", extensions: ["ksp"] },
  "application/vnd.kde.kword": { source: "iana", extensions: ["kwd", "kwt"] },
  "application/vnd.kenameaapp": { source: "iana", extensions: ["htke"] },
  "application/vnd.kidspiration": { source: "iana", extensions: ["kia"] },
  "application/vnd.kinar": { source: "iana", extensions: ["kne", "knp"] },
  "application/vnd.koan": { source: "iana", extensions: ["skp", "skd", "skt", "skm"] },
  "application/vnd.kodak-descriptor": { source: "iana", extensions: ["sse"] },
  "application/vnd.las": { source: "iana" },
  "application/vnd.las.las+json": { source: "iana", compressible: !0 },
  "application/vnd.las.las+xml": { source: "iana", compressible: !0, extensions: ["lasxml"] },
  "application/vnd.laszip": { source: "iana" },
  "application/vnd.leap+json": { source: "iana", compressible: !0 },
  "application/vnd.liberty-request+xml": { source: "iana", compressible: !0 },
  "application/vnd.llamagraphics.life-balance.desktop": { source: "iana", extensions: ["lbd"] },
  "application/vnd.llamagraphics.life-balance.exchange+xml": { source: "iana", compressible: !0, extensions: ["lbe"] },
  "application/vnd.logipipe.circuit+zip": { source: "iana", compressible: !1 },
  "application/vnd.loom": { source: "iana" },
  "application/vnd.lotus-1-2-3": { source: "iana", extensions: ["123"] },
  "application/vnd.lotus-approach": { source: "iana", extensions: ["apr"] },
  "application/vnd.lotus-freelance": { source: "iana", extensions: ["pre"] },
  "application/vnd.lotus-notes": { source: "iana", extensions: ["nsf"] },
  "application/vnd.lotus-organizer": { source: "iana", extensions: ["org"] },
  "application/vnd.lotus-screencam": { source: "iana", extensions: ["scm"] },
  "application/vnd.lotus-wordpro": { source: "iana", extensions: ["lwp"] },
  "application/vnd.macports.portpkg": { source: "iana", extensions: ["portpkg"] },
  "application/vnd.mapbox-vector-tile": { source: "iana", extensions: ["mvt"] },
  "application/vnd.marlin.drm.actiontoken+xml": { source: "iana", compressible: !0 },
  "application/vnd.marlin.drm.conftoken+xml": { source: "iana", compressible: !0 },
  "application/vnd.marlin.drm.license+xml": { source: "iana", compressible: !0 },
  "application/vnd.marlin.drm.mdcf": { source: "iana" },
  "application/vnd.mason+json": { source: "iana", compressible: !0 },
  "application/vnd.maxar.archive.3tz+zip": { source: "iana", compressible: !1 },
  "application/vnd.maxmind.maxmind-db": { source: "iana" },
  "application/vnd.mcd": { source: "iana", extensions: ["mcd"] },
  "application/vnd.medcalcdata": { source: "iana", extensions: ["mc1"] },
  "application/vnd.mediastation.cdkey": { source: "iana", extensions: ["cdkey"] },
  "application/vnd.meridian-slingshot": { source: "iana" },
  "application/vnd.mfer": { source: "iana", extensions: ["mwf"] },
  "application/vnd.mfmp": { source: "iana", extensions: ["mfm"] },
  "application/vnd.micro+json": { source: "iana", compressible: !0 },
  "application/vnd.micrografx.flo": { source: "iana", extensions: ["flo"] },
  "application/vnd.micrografx.igx": { source: "iana", extensions: ["igx"] },
  "application/vnd.microsoft.portable-executable": { source: "iana" },
  "application/vnd.microsoft.windows.thumbnail-cache": { source: "iana" },
  "application/vnd.miele+json": { source: "iana", compressible: !0 },
  "application/vnd.mif": { source: "iana", extensions: ["mif"] },
  "application/vnd.minisoft-hp3000-save": { source: "iana" },
  "application/vnd.mitsubishi.misty-guard.trustweb": { source: "iana" },
  "application/vnd.mobius.daf": { source: "iana", extensions: ["daf"] },
  "application/vnd.mobius.dis": { source: "iana", extensions: ["dis"] },
  "application/vnd.mobius.mbk": { source: "iana", extensions: ["mbk"] },
  "application/vnd.mobius.mqy": { source: "iana", extensions: ["mqy"] },
  "application/vnd.mobius.msl": { source: "iana", extensions: ["msl"] },
  "application/vnd.mobius.plc": { source: "iana", extensions: ["plc"] },
  "application/vnd.mobius.txf": { source: "iana", extensions: ["txf"] },
  "application/vnd.mophun.application": { source: "iana", extensions: ["mpn"] },
  "application/vnd.mophun.certificate": { source: "iana", extensions: ["mpc"] },
  "application/vnd.motorola.flexsuite": { source: "iana" },
  "application/vnd.motorola.flexsuite.adsi": { source: "iana" },
  "application/vnd.motorola.flexsuite.fis": { source: "iana" },
  "application/vnd.motorola.flexsuite.gotap": { source: "iana" },
  "application/vnd.motorola.flexsuite.kmr": { source: "iana" },
  "application/vnd.motorola.flexsuite.ttc": { source: "iana" },
  "application/vnd.motorola.flexsuite.wem": { source: "iana" },
  "application/vnd.motorola.iprm": { source: "iana" },
  "application/vnd.mozilla.xul+xml": { source: "iana", compressible: !0, extensions: ["xul"] },
  "application/vnd.ms-3mfdocument": { source: "iana" },
  "application/vnd.ms-artgalry": { source: "iana", extensions: ["cil"] },
  "application/vnd.ms-asf": { source: "iana" },
  "application/vnd.ms-cab-compressed": { source: "iana", extensions: ["cab"] },
  "application/vnd.ms-color.iccprofile": { source: "apache" },
  "application/vnd.ms-excel": { source: "iana", compressible: !1, extensions: ["xls", "xlm", "xla", "xlc", "xlt", "xlw"] },
  "application/vnd.ms-excel.addin.macroenabled.12": { source: "iana", extensions: ["xlam"] },
  "application/vnd.ms-excel.sheet.binary.macroenabled.12": { source: "iana", extensions: ["xlsb"] },
  "application/vnd.ms-excel.sheet.macroenabled.12": { source: "iana", extensions: ["xlsm"] },
  "application/vnd.ms-excel.template.macroenabled.12": { source: "iana", extensions: ["xltm"] },
  "application/vnd.ms-fontobject": { source: "iana", compressible: !0, extensions: ["eot"] },
  "application/vnd.ms-htmlhelp": { source: "iana", extensions: ["chm"] },
  "application/vnd.ms-ims": { source: "iana", extensions: ["ims"] },
  "application/vnd.ms-lrm": { source: "iana", extensions: ["lrm"] },
  "application/vnd.ms-office.activex+xml": { source: "iana", compressible: !0 },
  "application/vnd.ms-officetheme": { source: "iana", extensions: ["thmx"] },
  "application/vnd.ms-opentype": { source: "apache", compressible: !0 },
  "application/vnd.ms-outlook": { compressible: !1, extensions: ["msg"] },
  "application/vnd.ms-package.obfuscated-opentype": { source: "apache" },
  "application/vnd.ms-pki.seccat": { source: "apache", extensions: ["cat"] },
  "application/vnd.ms-pki.stl": { source: "apache", extensions: ["stl"] },
  "application/vnd.ms-playready.initiator+xml": { source: "iana", compressible: !0 },
  "application/vnd.ms-powerpoint": { source: "iana", compressible: !1, extensions: ["ppt", "pps", "pot"] },
  "application/vnd.ms-powerpoint.addin.macroenabled.12": { source: "iana", extensions: ["ppam"] },
  "application/vnd.ms-powerpoint.presentation.macroenabled.12": { source: "iana", extensions: ["pptm"] },
  "application/vnd.ms-powerpoint.slide.macroenabled.12": { source: "iana", extensions: ["sldm"] },
  "application/vnd.ms-powerpoint.slideshow.macroenabled.12": { source: "iana", extensions: ["ppsm"] },
  "application/vnd.ms-powerpoint.template.macroenabled.12": { source: "iana", extensions: ["potm"] },
  "application/vnd.ms-printdevicecapabilities+xml": { source: "iana", compressible: !0 },
  "application/vnd.ms-printing.printticket+xml": { source: "apache", compressible: !0 },
  "application/vnd.ms-printschematicket+xml": { source: "iana", compressible: !0 },
  "application/vnd.ms-project": { source: "iana", extensions: ["mpp", "mpt"] },
  "application/vnd.ms-tnef": { source: "iana" },
  "application/vnd.ms-windows.devicepairing": { source: "iana" },
  "application/vnd.ms-windows.nwprinting.oob": { source: "iana" },
  "application/vnd.ms-windows.printerpairing": { source: "iana" },
  "application/vnd.ms-windows.wsd.oob": { source: "iana" },
  "application/vnd.ms-wmdrm.lic-chlg-req": { source: "iana" },
  "application/vnd.ms-wmdrm.lic-resp": { source: "iana" },
  "application/vnd.ms-wmdrm.meter-chlg-req": { source: "iana" },
  "application/vnd.ms-wmdrm.meter-resp": { source: "iana" },
  "application/vnd.ms-word.document.macroenabled.12": { source: "iana", extensions: ["docm"] },
  "application/vnd.ms-word.template.macroenabled.12": { source: "iana", extensions: ["dotm"] },
  "application/vnd.ms-works": { source: "iana", extensions: ["wps", "wks", "wcm", "wdb"] },
  "application/vnd.ms-wpl": { source: "iana", extensions: ["wpl"] },
  "application/vnd.ms-xpsdocument": { source: "iana", compressible: !1, extensions: ["xps"] },
  "application/vnd.msa-disk-image": { source: "iana" },
  "application/vnd.mseq": { source: "iana", extensions: ["mseq"] },
  "application/vnd.msign": { source: "iana" },
  "application/vnd.multiad.creator": { source: "iana" },
  "application/vnd.multiad.creator.cif": { source: "iana" },
  "application/vnd.music-niff": { source: "iana" },
  "application/vnd.musician": { source: "iana", extensions: ["mus"] },
  "application/vnd.muvee.style": { source: "iana", extensions: ["msty"] },
  "application/vnd.mynfc": { source: "iana", extensions: ["taglet"] },
  "application/vnd.nacamar.ybrid+json": { source: "iana", compressible: !0 },
  "application/vnd.ncd.control": { source: "iana" },
  "application/vnd.ncd.reference": { source: "iana" },
  "application/vnd.nearst.inv+json": { source: "iana", compressible: !0 },
  "application/vnd.nebumind.line": { source: "iana" },
  "application/vnd.nervana": { source: "iana" },
  "application/vnd.netfpx": { source: "iana" },
  "application/vnd.neurolanguage.nlu": { source: "iana", extensions: ["nlu"] },
  "application/vnd.nimn": { source: "iana" },
  "application/vnd.nintendo.nitro.rom": { source: "iana" },
  "application/vnd.nintendo.snes.rom": { source: "iana" },
  "application/vnd.nitf": { source: "iana", extensions: ["ntf", "nitf"] },
  "application/vnd.noblenet-directory": { source: "iana", extensions: ["nnd"] },
  "application/vnd.noblenet-sealer": { source: "iana", extensions: ["nns"] },
  "application/vnd.noblenet-web": { source: "iana", extensions: ["nnw"] },
  "application/vnd.nokia.catalogs": { source: "iana" },
  "application/vnd.nokia.conml+wbxml": { source: "iana" },
  "application/vnd.nokia.conml+xml": { source: "iana", compressible: !0 },
  "application/vnd.nokia.iptv.config+xml": { source: "iana", compressible: !0 },
  "application/vnd.nokia.isds-radio-presets": { source: "iana" },
  "application/vnd.nokia.landmark+wbxml": { source: "iana" },
  "application/vnd.nokia.landmark+xml": { source: "iana", compressible: !0 },
  "application/vnd.nokia.landmarkcollection+xml": { source: "iana", compressible: !0 },
  "application/vnd.nokia.n-gage.ac+xml": { source: "iana", compressible: !0, extensions: ["ac"] },
  "application/vnd.nokia.n-gage.data": { source: "iana", extensions: ["ngdat"] },
  "application/vnd.nokia.n-gage.symbian.install": { source: "iana", extensions: ["n-gage"] },
  "application/vnd.nokia.ncd": { source: "iana" },
  "application/vnd.nokia.pcd+wbxml": { source: "iana" },
  "application/vnd.nokia.pcd+xml": { source: "iana", compressible: !0 },
  "application/vnd.nokia.radio-preset": { source: "iana", extensions: ["rpst"] },
  "application/vnd.nokia.radio-presets": { source: "iana", extensions: ["rpss"] },
  "application/vnd.novadigm.edm": { source: "iana", extensions: ["edm"] },
  "application/vnd.novadigm.edx": { source: "iana", extensions: ["edx"] },
  "application/vnd.novadigm.ext": { source: "iana", extensions: ["ext"] },
  "application/vnd.ntt-local.content-share": { source: "iana" },
  "application/vnd.ntt-local.file-transfer": { source: "iana" },
  "application/vnd.ntt-local.ogw_remote-access": { source: "iana" },
  "application/vnd.ntt-local.sip-ta_remote": { source: "iana" },
  "application/vnd.ntt-local.sip-ta_tcp_stream": { source: "iana" },
  "application/vnd.oasis.opendocument.chart": { source: "iana", extensions: ["odc"] },
  "application/vnd.oasis.opendocument.chart-template": { source: "iana", extensions: ["otc"] },
  "application/vnd.oasis.opendocument.database": { source: "iana", extensions: ["odb"] },
  "application/vnd.oasis.opendocument.formula": { source: "iana", extensions: ["odf"] },
  "application/vnd.oasis.opendocument.formula-template": { source: "iana", extensions: ["odft"] },
  "application/vnd.oasis.opendocument.graphics": { source: "iana", compressible: !1, extensions: ["odg"] },
  "application/vnd.oasis.opendocument.graphics-template": { source: "iana", extensions: ["otg"] },
  "application/vnd.oasis.opendocument.image": { source: "iana", extensions: ["odi"] },
  "application/vnd.oasis.opendocument.image-template": { source: "iana", extensions: ["oti"] },
  "application/vnd.oasis.opendocument.presentation": { source: "iana", compressible: !1, extensions: ["odp"] },
  "application/vnd.oasis.opendocument.presentation-template": { source: "iana", extensions: ["otp"] },
  "application/vnd.oasis.opendocument.spreadsheet": { source: "iana", compressible: !1, extensions: ["ods"] },
  "application/vnd.oasis.opendocument.spreadsheet-template": { source: "iana", extensions: ["ots"] },
  "application/vnd.oasis.opendocument.text": { source: "iana", compressible: !1, extensions: ["odt"] },
  "application/vnd.oasis.opendocument.text-master": { source: "iana", extensions: ["odm"] },
  "application/vnd.oasis.opendocument.text-template": { source: "iana", extensions: ["ott"] },
  "application/vnd.oasis.opendocument.text-web": { source: "iana", extensions: ["oth"] },
  "application/vnd.obn": { source: "iana" },
  "application/vnd.ocf+cbor": { source: "iana" },
  "application/vnd.oci.image.manifest.v1+json": { source: "iana", compressible: !0 },
  "application/vnd.oftn.l10n+json": { source: "iana", compressible: !0 },
  "application/vnd.oipf.contentaccessdownload+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.contentaccessstreaming+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.cspg-hexbinary": { source: "iana" },
  "application/vnd.oipf.dae.svg+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.dae.xhtml+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.mippvcontrolmessage+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.pae.gem": { source: "iana" },
  "application/vnd.oipf.spdiscovery+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.spdlist+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.ueprofile+xml": { source: "iana", compressible: !0 },
  "application/vnd.oipf.userprofile+xml": { source: "iana", compressible: !0 },
  "application/vnd.olpc-sugar": { source: "iana", extensions: ["xo"] },
  "application/vnd.oma-scws-config": { source: "iana" },
  "application/vnd.oma-scws-http-request": { source: "iana" },
  "application/vnd.oma-scws-http-response": { source: "iana" },
  "application/vnd.oma.bcast.associated-procedure-parameter+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.bcast.drm-trigger+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.bcast.imd+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.bcast.ltkm": { source: "iana" },
  "application/vnd.oma.bcast.notification+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.bcast.provisioningtrigger": { source: "iana" },
  "application/vnd.oma.bcast.sgboot": { source: "iana" },
  "application/vnd.oma.bcast.sgdd+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.bcast.sgdu": { source: "iana" },
  "application/vnd.oma.bcast.simple-symbol-container": { source: "iana" },
  "application/vnd.oma.bcast.smartcard-trigger+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.bcast.sprov+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.bcast.stkm": { source: "iana" },
  "application/vnd.oma.cab-address-book+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.cab-feature-handler+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.cab-pcc+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.cab-subs-invite+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.cab-user-prefs+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.dcd": { source: "iana" },
  "application/vnd.oma.dcdc": { source: "iana" },
  "application/vnd.oma.dd2+xml": { source: "iana", compressible: !0, extensions: ["dd2"] },
  "application/vnd.oma.drm.risd+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.group-usage-list+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.lwm2m+cbor": { source: "iana" },
  "application/vnd.oma.lwm2m+json": { source: "iana", compressible: !0 },
  "application/vnd.oma.lwm2m+tlv": { source: "iana" },
  "application/vnd.oma.pal+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.poc.detailed-progress-report+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.poc.final-report+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.poc.groups+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.poc.invocation-descriptor+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.poc.optimized-progress-report+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.push": { source: "iana" },
  "application/vnd.oma.scidm.messages+xml": { source: "iana", compressible: !0 },
  "application/vnd.oma.xcap-directory+xml": { source: "iana", compressible: !0 },
  "application/vnd.omads-email+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/vnd.omads-file+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/vnd.omads-folder+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/vnd.omaloc-supl-init": { source: "iana" },
  "application/vnd.onepager": { source: "iana" },
  "application/vnd.onepagertamp": { source: "iana" },
  "application/vnd.onepagertamx": { source: "iana" },
  "application/vnd.onepagertat": { source: "iana" },
  "application/vnd.onepagertatp": { source: "iana" },
  "application/vnd.onepagertatx": { source: "iana" },
  "application/vnd.openblox.game+xml": { source: "iana", compressible: !0, extensions: ["obgx"] },
  "application/vnd.openblox.game-binary": { source: "iana" },
  "application/vnd.openeye.oeb": { source: "iana" },
  "application/vnd.openofficeorg.extension": { source: "apache", extensions: ["oxt"] },
  "application/vnd.openstreetmap.data+xml": { source: "iana", compressible: !0, extensions: ["osm"] },
  "application/vnd.opentimestamps.ots": { source: "iana" },
  "application/vnd.openxmlformats-officedocument.custom-properties+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.customxmlproperties+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.drawing+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.drawingml.chart+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.drawingml.diagramcolors+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.drawingml.diagramdata+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.drawingml.diagramlayout+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.drawingml.diagramstyle+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.extended-properties+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.commentauthors+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.comments+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.handoutmaster+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.notesmaster+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.notesslide+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": { source: "iana", compressible: !1, extensions: ["pptx"] },
  "application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.presprops+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.slide": { source: "iana", extensions: ["sldx"] },
  "application/vnd.openxmlformats-officedocument.presentationml.slide+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.slidelayout+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.slidemaster+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.slideshow": { source: "iana", extensions: ["ppsx"] },
  "application/vnd.openxmlformats-officedocument.presentationml.slideshow.main+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.slideupdateinfo+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.tablestyles+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.tags+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.template": { source: "iana", extensions: ["potx"] },
  "application/vnd.openxmlformats-officedocument.presentationml.template.main+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.presentationml.viewprops+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.calcchain+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.comments+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.connections+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.dialogsheet+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.externallink+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcachedefinition+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivotcacherecords+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.pivottable+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.querytable+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionheaders+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.revisionlog+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sharedstrings+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": { source: "iana", compressible: !1, extensions: ["xlsx"] },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheetmetadata+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.tablesinglecells+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.template": { source: "iana", extensions: ["xltx"] },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.template.main+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.usernames+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.volatiledependencies+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.theme+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.themeoverride+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.vmldrawing": { source: "iana" },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": { source: "iana", compressible: !1, extensions: ["docx"] },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.glossary+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.fonttable+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.template": { source: "iana", extensions: ["dotx"] },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.template.main+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.websettings+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-package.core-properties+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-package.digital-signature-xmlsignature+xml": { source: "iana", compressible: !0 },
  "application/vnd.openxmlformats-package.relationships+xml": { source: "iana", compressible: !0 },
  "application/vnd.oracle.resource+json": { source: "iana", compressible: !0 },
  "application/vnd.orange.indata": { source: "iana" },
  "application/vnd.osa.netdeploy": { source: "iana" },
  "application/vnd.osgeo.mapguide.package": { source: "iana", extensions: ["mgp"] },
  "application/vnd.osgi.bundle": { source: "iana" },
  "application/vnd.osgi.dp": { source: "iana", extensions: ["dp"] },
  "application/vnd.osgi.subsystem": { source: "iana", extensions: ["esa"] },
  "application/vnd.otps.ct-kip+xml": { source: "iana", compressible: !0 },
  "application/vnd.oxli.countgraph": { source: "iana" },
  "application/vnd.pagerduty+json": { source: "iana", compressible: !0 },
  "application/vnd.palm": { source: "iana", extensions: ["pdb", "pqa", "oprc"] },
  "application/vnd.panoply": { source: "iana" },
  "application/vnd.paos.xml": { source: "iana" },
  "application/vnd.patentdive": { source: "iana" },
  "application/vnd.patientecommsdoc": { source: "iana" },
  "application/vnd.pawaafile": { source: "iana", extensions: ["paw"] },
  "application/vnd.pcos": { source: "iana" },
  "application/vnd.pg.format": { source: "iana", extensions: ["str"] },
  "application/vnd.pg.osasli": { source: "iana", extensions: ["ei6"] },
  "application/vnd.piaccess.application-licence": { source: "iana" },
  "application/vnd.picsel": { source: "iana", extensions: ["efif"] },
  "application/vnd.pmi.widget": { source: "iana", extensions: ["wg"] },
  "application/vnd.poc.group-advertisement+xml": { source: "iana", compressible: !0 },
  "application/vnd.pocketlearn": { source: "iana", extensions: ["plf"] },
  "application/vnd.powerbuilder6": { source: "iana", extensions: ["pbd"] },
  "application/vnd.powerbuilder6-s": { source: "iana" },
  "application/vnd.powerbuilder7": { source: "iana" },
  "application/vnd.powerbuilder7-s": { source: "iana" },
  "application/vnd.powerbuilder75": { source: "iana" },
  "application/vnd.powerbuilder75-s": { source: "iana" },
  "application/vnd.preminet": { source: "iana" },
  "application/vnd.previewsystems.box": { source: "iana", extensions: ["box"] },
  "application/vnd.proteus.magazine": { source: "iana", extensions: ["mgz"] },
  "application/vnd.psfs": { source: "iana" },
  "application/vnd.publishare-delta-tree": { source: "iana", extensions: ["qps"] },
  "application/vnd.pvi.ptid1": { source: "iana", extensions: ["ptid"] },
  "application/vnd.pwg-multiplexed": { source: "iana" },
  "application/vnd.pwg-xhtml-print+xml": { source: "iana", compressible: !0 },
  "application/vnd.qualcomm.brew-app-res": { source: "iana" },
  "application/vnd.quarantainenet": { source: "iana" },
  "application/vnd.quark.quarkxpress": { source: "iana", extensions: ["qxd", "qxt", "qwd", "qwt", "qxl", "qxb"] },
  "application/vnd.quobject-quoxdocument": { source: "iana" },
  "application/vnd.radisys.moml+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-audit+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-audit-conf+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-audit-conn+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-audit-dialog+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-audit-stream+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-conf+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-dialog+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-dialog-base+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-dialog-fax-detect+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-dialog-fax-sendrecv+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-dialog-group+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-dialog-speech+xml": { source: "iana", compressible: !0 },
  "application/vnd.radisys.msml-dialog-transform+xml": { source: "iana", compressible: !0 },
  "application/vnd.rainstor.data": { source: "iana" },
  "application/vnd.rapid": { source: "iana" },
  "application/vnd.rar": { source: "iana", extensions: ["rar"] },
  "application/vnd.realvnc.bed": { source: "iana", extensions: ["bed"] },
  "application/vnd.recordare.musicxml": { source: "iana", extensions: ["mxl"] },
  "application/vnd.recordare.musicxml+xml": { source: "iana", compressible: !0, extensions: ["musicxml"] },
  "application/vnd.renlearn.rlprint": { source: "iana" },
  "application/vnd.resilient.logic": { source: "iana" },
  "application/vnd.restful+json": { source: "iana", compressible: !0 },
  "application/vnd.rig.cryptonote": { source: "iana", extensions: ["cryptonote"] },
  "application/vnd.rim.cod": { source: "apache", extensions: ["cod"] },
  "application/vnd.rn-realmedia": { source: "apache", extensions: ["rm"] },
  "application/vnd.rn-realmedia-vbr": { source: "apache", extensions: ["rmvb"] },
  "application/vnd.route66.link66+xml": { source: "iana", compressible: !0, extensions: ["link66"] },
  "application/vnd.rs-274x": { source: "iana" },
  "application/vnd.ruckus.download": { source: "iana" },
  "application/vnd.s3sms": { source: "iana" },
  "application/vnd.sailingtracker.track": { source: "iana", extensions: ["st"] },
  "application/vnd.sar": { source: "iana" },
  "application/vnd.sbm.cid": { source: "iana" },
  "application/vnd.sbm.mid2": { source: "iana" },
  "application/vnd.scribus": { source: "iana" },
  "application/vnd.sealed.3df": { source: "iana" },
  "application/vnd.sealed.csf": { source: "iana" },
  "application/vnd.sealed.doc": { source: "iana" },
  "application/vnd.sealed.eml": { source: "iana" },
  "application/vnd.sealed.mht": { source: "iana" },
  "application/vnd.sealed.net": { source: "iana" },
  "application/vnd.sealed.ppt": { source: "iana" },
  "application/vnd.sealed.tiff": { source: "iana" },
  "application/vnd.sealed.xls": { source: "iana" },
  "application/vnd.sealedmedia.softseal.html": { source: "iana" },
  "application/vnd.sealedmedia.softseal.pdf": { source: "iana" },
  "application/vnd.seemail": { source: "iana", extensions: ["see"] },
  "application/vnd.seis+json": { source: "iana", compressible: !0 },
  "application/vnd.sema": { source: "iana", extensions: ["sema"] },
  "application/vnd.semd": { source: "iana", extensions: ["semd"] },
  "application/vnd.semf": { source: "iana", extensions: ["semf"] },
  "application/vnd.shade-save-file": { source: "iana" },
  "application/vnd.shana.informed.formdata": { source: "iana", extensions: ["ifm"] },
  "application/vnd.shana.informed.formtemplate": { source: "iana", extensions: ["itp"] },
  "application/vnd.shana.informed.interchange": { source: "iana", extensions: ["iif"] },
  "application/vnd.shana.informed.package": { source: "iana", extensions: ["ipk"] },
  "application/vnd.shootproof+json": { source: "iana", compressible: !0 },
  "application/vnd.shopkick+json": { source: "iana", compressible: !0 },
  "application/vnd.shp": { source: "iana" },
  "application/vnd.shx": { source: "iana" },
  "application/vnd.sigrok.session": { source: "iana" },
  "application/vnd.simtech-mindmapper": { source: "iana", extensions: ["twd", "twds"] },
  "application/vnd.siren+json": { source: "iana", compressible: !0 },
  "application/vnd.smaf": { source: "iana", extensions: ["mmf"] },
  "application/vnd.smart.notebook": { source: "iana" },
  "application/vnd.smart.teacher": { source: "iana", extensions: ["teacher"] },
  "application/vnd.snesdev-page-table": { source: "iana" },
  "application/vnd.software602.filler.form+xml": { source: "iana", compressible: !0, extensions: ["fo"] },
  "application/vnd.software602.filler.form-xml-zip": { source: "iana" },
  "application/vnd.solent.sdkm+xml": { source: "iana", compressible: !0, extensions: ["sdkm", "sdkd"] },
  "application/vnd.spotfire.dxp": { source: "iana", extensions: ["dxp"] },
  "application/vnd.spotfire.sfs": { source: "iana", extensions: ["sfs"] },
  "application/vnd.sqlite3": { source: "iana" },
  "application/vnd.sss-cod": { source: "iana" },
  "application/vnd.sss-dtf": { source: "iana" },
  "application/vnd.sss-ntf": { source: "iana" },
  "application/vnd.stardivision.calc": { source: "apache", extensions: ["sdc"] },
  "application/vnd.stardivision.draw": { source: "apache", extensions: ["sda"] },
  "application/vnd.stardivision.impress": { source: "apache", extensions: ["sdd"] },
  "application/vnd.stardivision.math": { source: "apache", extensions: ["smf"] },
  "application/vnd.stardivision.writer": { source: "apache", extensions: ["sdw", "vor"] },
  "application/vnd.stardivision.writer-global": { source: "apache", extensions: ["sgl"] },
  "application/vnd.stepmania.package": { source: "iana", extensions: ["smzip"] },
  "application/vnd.stepmania.stepchart": { source: "iana", extensions: ["sm"] },
  "application/vnd.street-stream": { source: "iana" },
  "application/vnd.sun.wadl+xml": { source: "iana", compressible: !0, extensions: ["wadl"] },
  "application/vnd.sun.xml.calc": { source: "apache", extensions: ["sxc"] },
  "application/vnd.sun.xml.calc.template": { source: "apache", extensions: ["stc"] },
  "application/vnd.sun.xml.draw": { source: "apache", extensions: ["sxd"] },
  "application/vnd.sun.xml.draw.template": { source: "apache", extensions: ["std"] },
  "application/vnd.sun.xml.impress": { source: "apache", extensions: ["sxi"] },
  "application/vnd.sun.xml.impress.template": { source: "apache", extensions: ["sti"] },
  "application/vnd.sun.xml.math": { source: "apache", extensions: ["sxm"] },
  "application/vnd.sun.xml.writer": { source: "apache", extensions: ["sxw"] },
  "application/vnd.sun.xml.writer.global": { source: "apache", extensions: ["sxg"] },
  "application/vnd.sun.xml.writer.template": { source: "apache", extensions: ["stw"] },
  "application/vnd.sus-calendar": { source: "iana", extensions: ["sus", "susp"] },
  "application/vnd.svd": { source: "iana", extensions: ["svd"] },
  "application/vnd.swiftview-ics": { source: "iana" },
  "application/vnd.sycle+xml": { source: "iana", compressible: !0 },
  "application/vnd.syft+json": { source: "iana", compressible: !0 },
  "application/vnd.symbian.install": { source: "apache", extensions: ["sis", "sisx"] },
  "application/vnd.syncml+xml": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["xsm"] },
  "application/vnd.syncml.dm+wbxml": { source: "iana", charset: "UTF-8", extensions: ["bdm"] },
  "application/vnd.syncml.dm+xml": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["xdm"] },
  "application/vnd.syncml.dm.notification": { source: "iana" },
  "application/vnd.syncml.dmddf+wbxml": { source: "iana" },
  "application/vnd.syncml.dmddf+xml": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["ddf"] },
  "application/vnd.syncml.dmtnds+wbxml": { source: "iana" },
  "application/vnd.syncml.dmtnds+xml": { source: "iana", charset: "UTF-8", compressible: !0 },
  "application/vnd.syncml.ds.notification": { source: "iana" },
  "application/vnd.tableschema+json": { source: "iana", compressible: !0 },
  "application/vnd.tao.intent-module-archive": { source: "iana", extensions: ["tao"] },
  "application/vnd.tcpdump.pcap": { source: "iana", extensions: ["pcap", "cap", "dmp"] },
  "application/vnd.think-cell.ppttc+json": { source: "iana", compressible: !0 },
  "application/vnd.tmd.mediaflex.api+xml": { source: "iana", compressible: !0 },
  "application/vnd.tml": { source: "iana" },
  "application/vnd.tmobile-livetv": { source: "iana", extensions: ["tmo"] },
  "application/vnd.tri.onesource": { source: "iana" },
  "application/vnd.trid.tpt": { source: "iana", extensions: ["tpt"] },
  "application/vnd.triscape.mxs": { source: "iana", extensions: ["mxs"] },
  "application/vnd.trueapp": { source: "iana", extensions: ["tra"] },
  "application/vnd.truedoc": { source: "iana" },
  "application/vnd.ubisoft.webplayer": { source: "iana" },
  "application/vnd.ufdl": { source: "iana", extensions: ["ufd", "ufdl"] },
  "application/vnd.uiq.theme": { source: "iana", extensions: ["utz"] },
  "application/vnd.umajin": { source: "iana", extensions: ["umj"] },
  "application/vnd.unity": { source: "iana", extensions: ["unityweb"] },
  "application/vnd.uoml+xml": { source: "iana", compressible: !0, extensions: ["uoml"] },
  "application/vnd.uplanet.alert": { source: "iana" },
  "application/vnd.uplanet.alert-wbxml": { source: "iana" },
  "application/vnd.uplanet.bearer-choice": { source: "iana" },
  "application/vnd.uplanet.bearer-choice-wbxml": { source: "iana" },
  "application/vnd.uplanet.cacheop": { source: "iana" },
  "application/vnd.uplanet.cacheop-wbxml": { source: "iana" },
  "application/vnd.uplanet.channel": { source: "iana" },
  "application/vnd.uplanet.channel-wbxml": { source: "iana" },
  "application/vnd.uplanet.list": { source: "iana" },
  "application/vnd.uplanet.list-wbxml": { source: "iana" },
  "application/vnd.uplanet.listcmd": { source: "iana" },
  "application/vnd.uplanet.listcmd-wbxml": { source: "iana" },
  "application/vnd.uplanet.signal": { source: "iana" },
  "application/vnd.uri-map": { source: "iana" },
  "application/vnd.valve.source.material": { source: "iana" },
  "application/vnd.vcx": { source: "iana", extensions: ["vcx"] },
  "application/vnd.vd-study": { source: "iana" },
  "application/vnd.vectorworks": { source: "iana" },
  "application/vnd.vel+json": { source: "iana", compressible: !0 },
  "application/vnd.verimatrix.vcas": { source: "iana" },
  "application/vnd.veritone.aion+json": { source: "iana", compressible: !0 },
  "application/vnd.veryant.thin": { source: "iana" },
  "application/vnd.ves.encrypted": { source: "iana" },
  "application/vnd.vidsoft.vidconference": { source: "iana" },
  "application/vnd.visio": { source: "iana", extensions: ["vsd", "vst", "vss", "vsw"] },
  "application/vnd.visionary": { source: "iana", extensions: ["vis"] },
  "application/vnd.vividence.scriptfile": { source: "iana" },
  "application/vnd.vsf": { source: "iana", extensions: ["vsf"] },
  "application/vnd.wap.sic": { source: "iana" },
  "application/vnd.wap.slc": { source: "iana" },
  "application/vnd.wap.wbxml": { source: "iana", charset: "UTF-8", extensions: ["wbxml"] },
  "application/vnd.wap.wmlc": { source: "iana", extensions: ["wmlc"] },
  "application/vnd.wap.wmlscriptc": { source: "iana", extensions: ["wmlsc"] },
  "application/vnd.webturbo": { source: "iana", extensions: ["wtb"] },
  "application/vnd.wfa.dpp": { source: "iana" },
  "application/vnd.wfa.p2p": { source: "iana" },
  "application/vnd.wfa.wsc": { source: "iana" },
  "application/vnd.windows.devicepairing": { source: "iana" },
  "application/vnd.wmc": { source: "iana" },
  "application/vnd.wmf.bootstrap": { source: "iana" },
  "application/vnd.wolfram.mathematica": { source: "iana" },
  "application/vnd.wolfram.mathematica.package": { source: "iana" },
  "application/vnd.wolfram.player": { source: "iana", extensions: ["nbp"] },
  "application/vnd.wordperfect": { source: "iana", extensions: ["wpd"] },
  "application/vnd.wqd": { source: "iana", extensions: ["wqd"] },
  "application/vnd.wrq-hp3000-labelled": { source: "iana" },
  "application/vnd.wt.stf": { source: "iana", extensions: ["stf"] },
  "application/vnd.wv.csp+wbxml": { source: "iana" },
  "application/vnd.wv.csp+xml": { source: "iana", compressible: !0 },
  "application/vnd.wv.ssp+xml": { source: "iana", compressible: !0 },
  "application/vnd.xacml+json": { source: "iana", compressible: !0 },
  "application/vnd.xara": { source: "iana", extensions: ["xar"] },
  "application/vnd.xfdl": { source: "iana", extensions: ["xfdl"] },
  "application/vnd.xfdl.webform": { source: "iana" },
  "application/vnd.xmi+xml": { source: "iana", compressible: !0 },
  "application/vnd.xmpie.cpkg": { source: "iana" },
  "application/vnd.xmpie.dpkg": { source: "iana" },
  "application/vnd.xmpie.plan": { source: "iana" },
  "application/vnd.xmpie.ppkg": { source: "iana" },
  "application/vnd.xmpie.xlim": { source: "iana" },
  "application/vnd.yamaha.hv-dic": { source: "iana", extensions: ["hvd"] },
  "application/vnd.yamaha.hv-script": { source: "iana", extensions: ["hvs"] },
  "application/vnd.yamaha.hv-voice": { source: "iana", extensions: ["hvp"] },
  "application/vnd.yamaha.openscoreformat": { source: "iana", extensions: ["osf"] },
  "application/vnd.yamaha.openscoreformat.osfpvg+xml": { source: "iana", compressible: !0, extensions: ["osfpvg"] },
  "application/vnd.yamaha.remote-setup": { source: "iana" },
  "application/vnd.yamaha.smaf-audio": { source: "iana", extensions: ["saf"] },
  "application/vnd.yamaha.smaf-phrase": { source: "iana", extensions: ["spf"] },
  "application/vnd.yamaha.through-ngn": { source: "iana" },
  "application/vnd.yamaha.tunnel-udpencap": { source: "iana" },
  "application/vnd.yaoweme": { source: "iana" },
  "application/vnd.yellowriver-custom-menu": { source: "iana", extensions: ["cmp"] },
  "application/vnd.youtube.yt": { source: "iana" },
  "application/vnd.zul": { source: "iana", extensions: ["zir", "zirz"] },
  "application/vnd.zzazz.deck+xml": { source: "iana", compressible: !0, extensions: ["zaz"] },
  "application/voicexml+xml": { source: "iana", compressible: !0, extensions: ["vxml"] },
  "application/voucher-cms+json": { source: "iana", compressible: !0 },
  "application/vq-rtcpxr": { source: "iana" },
  "application/wasm": { source: "iana", compressible: !0, extensions: ["wasm"] },
  "application/watcherinfo+xml": { source: "iana", compressible: !0, extensions: ["wif"] },
  "application/webpush-options+json": { source: "iana", compressible: !0 },
  "application/whoispp-query": { source: "iana" },
  "application/whoispp-response": { source: "iana" },
  "application/widget": { source: "iana", extensions: ["wgt"] },
  "application/winhlp": { source: "apache", extensions: ["hlp"] },
  "application/wita": { source: "iana" },
  "application/wordperfect5.1": { source: "iana" },
  "application/wsdl+xml": { source: "iana", compressible: !0, extensions: ["wsdl"] },
  "application/wspolicy+xml": { source: "iana", compressible: !0, extensions: ["wspolicy"] },
  "application/x-7z-compressed": { source: "apache", compressible: !1, extensions: ["7z"] },
  "application/x-abiword": { source: "apache", extensions: ["abw"] },
  "application/x-ace-compressed": { source: "apache", extensions: ["ace"] },
  "application/x-amf": { source: "apache" },
  "application/x-apple-diskimage": { source: "apache", extensions: ["dmg"] },
  "application/x-arj": { compressible: !1, extensions: ["arj"] },
  "application/x-authorware-bin": { source: "apache", extensions: ["aab", "x32", "u32", "vox"] },
  "application/x-authorware-map": { source: "apache", extensions: ["aam"] },
  "application/x-authorware-seg": { source: "apache", extensions: ["aas"] },
  "application/x-bcpio": { source: "apache", extensions: ["bcpio"] },
  "application/x-bdoc": { compressible: !1, extensions: ["bdoc"] },
  "application/x-bittorrent": { source: "apache", extensions: ["torrent"] },
  "application/x-blorb": { source: "apache", extensions: ["blb", "blorb"] },
  "application/x-bzip": { source: "apache", compressible: !1, extensions: ["bz"] },
  "application/x-bzip2": { source: "apache", compressible: !1, extensions: ["bz2", "boz"] },
  "application/x-cbr": { source: "apache", extensions: ["cbr", "cba", "cbt", "cbz", "cb7"] },
  "application/x-cdlink": { source: "apache", extensions: ["vcd"] },
  "application/x-cfs-compressed": { source: "apache", extensions: ["cfs"] },
  "application/x-chat": { source: "apache", extensions: ["chat"] },
  "application/x-chess-pgn": { source: "apache", extensions: ["pgn"] },
  "application/x-chrome-extension": { extensions: ["crx"] },
  "application/x-cocoa": { source: "nginx", extensions: ["cco"] },
  "application/x-compress": { source: "apache" },
  "application/x-conference": { source: "apache", extensions: ["nsc"] },
  "application/x-cpio": { source: "apache", extensions: ["cpio"] },
  "application/x-csh": { source: "apache", extensions: ["csh"] },
  "application/x-deb": { compressible: !1 },
  "application/x-debian-package": { source: "apache", extensions: ["deb", "udeb"] },
  "application/x-dgc-compressed": { source: "apache", extensions: ["dgc"] },
  "application/x-director": { source: "apache", extensions: ["dir", "dcr", "dxr", "cst", "cct", "cxt", "w3d", "fgd", "swa"] },
  "application/x-doom": { source: "apache", extensions: ["wad"] },
  "application/x-dtbncx+xml": { source: "apache", compressible: !0, extensions: ["ncx"] },
  "application/x-dtbook+xml": { source: "apache", compressible: !0, extensions: ["dtb"] },
  "application/x-dtbresource+xml": { source: "apache", compressible: !0, extensions: ["res"] },
  "application/x-dvi": { source: "apache", compressible: !1, extensions: ["dvi"] },
  "application/x-envoy": { source: "apache", extensions: ["evy"] },
  "application/x-eva": { source: "apache", extensions: ["eva"] },
  "application/x-font-bdf": { source: "apache", extensions: ["bdf"] },
  "application/x-font-dos": { source: "apache" },
  "application/x-font-framemaker": { source: "apache" },
  "application/x-font-ghostscript": { source: "apache", extensions: ["gsf"] },
  "application/x-font-libgrx": { source: "apache" },
  "application/x-font-linux-psf": { source: "apache", extensions: ["psf"] },
  "application/x-font-pcf": { source: "apache", extensions: ["pcf"] },
  "application/x-font-snf": { source: "apache", extensions: ["snf"] },
  "application/x-font-speedo": { source: "apache" },
  "application/x-font-sunos-news": { source: "apache" },
  "application/x-font-type1": { source: "apache", extensions: ["pfa", "pfb", "pfm", "afm"] },
  "application/x-font-vfont": { source: "apache" },
  "application/x-freearc": { source: "apache", extensions: ["arc"] },
  "application/x-futuresplash": { source: "apache", extensions: ["spl"] },
  "application/x-gca-compressed": { source: "apache", extensions: ["gca"] },
  "application/x-glulx": { source: "apache", extensions: ["ulx"] },
  "application/x-gnumeric": { source: "apache", extensions: ["gnumeric"] },
  "application/x-gramps-xml": { source: "apache", extensions: ["gramps"] },
  "application/x-gtar": { source: "apache", extensions: ["gtar"] },
  "application/x-gzip": { source: "apache" },
  "application/x-hdf": { source: "apache", extensions: ["hdf"] },
  "application/x-httpd-php": { compressible: !0, extensions: ["php"] },
  "application/x-install-instructions": { source: "apache", extensions: ["install"] },
  "application/x-iso9660-image": { source: "apache", extensions: ["iso"] },
  "application/x-iwork-keynote-sffkey": { extensions: ["key"] },
  "application/x-iwork-numbers-sffnumbers": { extensions: ["numbers"] },
  "application/x-iwork-pages-sffpages": { extensions: ["pages"] },
  "application/x-java-archive-diff": { source: "nginx", extensions: ["jardiff"] },
  "application/x-java-jnlp-file": { source: "apache", compressible: !1, extensions: ["jnlp"] },
  "application/x-javascript": { compressible: !0 },
  "application/x-keepass2": { extensions: ["kdbx"] },
  "application/x-latex": { source: "apache", compressible: !1, extensions: ["latex"] },
  "application/x-lua-bytecode": { extensions: ["luac"] },
  "application/x-lzh-compressed": { source: "apache", extensions: ["lzh", "lha"] },
  "application/x-makeself": { source: "nginx", extensions: ["run"] },
  "application/x-mie": { source: "apache", extensions: ["mie"] },
  "application/x-mobipocket-ebook": { source: "apache", extensions: ["prc", "mobi"] },
  "application/x-mpegurl": { compressible: !1 },
  "application/x-ms-application": { source: "apache", extensions: ["application"] },
  "application/x-ms-shortcut": { source: "apache", extensions: ["lnk"] },
  "application/x-ms-wmd": { source: "apache", extensions: ["wmd"] },
  "application/x-ms-wmz": { source: "apache", extensions: ["wmz"] },
  "application/x-ms-xbap": { source: "apache", extensions: ["xbap"] },
  "application/x-msaccess": { source: "apache", extensions: ["mdb"] },
  "application/x-msbinder": { source: "apache", extensions: ["obd"] },
  "application/x-mscardfile": { source: "apache", extensions: ["crd"] },
  "application/x-msclip": { source: "apache", extensions: ["clp"] },
  "application/x-msdos-program": { extensions: ["exe"] },
  "application/x-msdownload": { source: "apache", extensions: ["exe", "dll", "com", "bat", "msi"] },
  "application/x-msmediaview": { source: "apache", extensions: ["mvb", "m13", "m14"] },
  "application/x-msmetafile": { source: "apache", extensions: ["wmf", "wmz", "emf", "emz"] },
  "application/x-msmoney": { source: "apache", extensions: ["mny"] },
  "application/x-mspublisher": { source: "apache", extensions: ["pub"] },
  "application/x-msschedule": { source: "apache", extensions: ["scd"] },
  "application/x-msterminal": { source: "apache", extensions: ["trm"] },
  "application/x-mswrite": { source: "apache", extensions: ["wri"] },
  "application/x-netcdf": { source: "apache", extensions: ["nc", "cdf"] },
  "application/x-ns-proxy-autoconfig": { compressible: !0, extensions: ["pac"] },
  "application/x-nzb": { source: "apache", extensions: ["nzb"] },
  "application/x-perl": { source: "nginx", extensions: ["pl", "pm"] },
  "application/x-pilot": { source: "nginx", extensions: ["prc", "pdb"] },
  "application/x-pkcs12": { source: "apache", compressible: !1, extensions: ["p12", "pfx"] },
  "application/x-pkcs7-certificates": { source: "apache", extensions: ["p7b", "spc"] },
  "application/x-pkcs7-certreqresp": { source: "apache", extensions: ["p7r"] },
  "application/x-pki-message": { source: "iana" },
  "application/x-rar-compressed": { source: "apache", compressible: !1, extensions: ["rar"] },
  "application/x-redhat-package-manager": { source: "nginx", extensions: ["rpm"] },
  "application/x-research-info-systems": { source: "apache", extensions: ["ris"] },
  "application/x-sea": { source: "nginx", extensions: ["sea"] },
  "application/x-sh": { source: "apache", compressible: !0, extensions: ["sh"] },
  "application/x-shar": { source: "apache", extensions: ["shar"] },
  "application/x-shockwave-flash": { source: "apache", compressible: !1, extensions: ["swf"] },
  "application/x-silverlight-app": { source: "apache", extensions: ["xap"] },
  "application/x-sql": { source: "apache", extensions: ["sql"] },
  "application/x-stuffit": { source: "apache", compressible: !1, extensions: ["sit"] },
  "application/x-stuffitx": { source: "apache", extensions: ["sitx"] },
  "application/x-subrip": { source: "apache", extensions: ["srt"] },
  "application/x-sv4cpio": { source: "apache", extensions: ["sv4cpio"] },
  "application/x-sv4crc": { source: "apache", extensions: ["sv4crc"] },
  "application/x-t3vm-image": { source: "apache", extensions: ["t3"] },
  "application/x-tads": { source: "apache", extensions: ["gam"] },
  "application/x-tar": { source: "apache", compressible: !0, extensions: ["tar"] },
  "application/x-tcl": { source: "apache", extensions: ["tcl", "tk"] },
  "application/x-tex": { source: "apache", extensions: ["tex"] },
  "application/x-tex-tfm": { source: "apache", extensions: ["tfm"] },
  "application/x-texinfo": { source: "apache", extensions: ["texinfo", "texi"] },
  "application/x-tgif": { source: "apache", extensions: ["obj"] },
  "application/x-ustar": { source: "apache", extensions: ["ustar"] },
  "application/x-virtualbox-hdd": { compressible: !0, extensions: ["hdd"] },
  "application/x-virtualbox-ova": { compressible: !0, extensions: ["ova"] },
  "application/x-virtualbox-ovf": { compressible: !0, extensions: ["ovf"] },
  "application/x-virtualbox-vbox": { compressible: !0, extensions: ["vbox"] },
  "application/x-virtualbox-vbox-extpack": { compressible: !1, extensions: ["vbox-extpack"] },
  "application/x-virtualbox-vdi": { compressible: !0, extensions: ["vdi"] },
  "application/x-virtualbox-vhd": { compressible: !0, extensions: ["vhd"] },
  "application/x-virtualbox-vmdk": { compressible: !0, extensions: ["vmdk"] },
  "application/x-wais-source": { source: "apache", extensions: ["src"] },
  "application/x-web-app-manifest+json": { compressible: !0, extensions: ["webapp"] },
  "application/x-www-form-urlencoded": { source: "iana", compressible: !0 },
  "application/x-x509-ca-cert": { source: "iana", extensions: ["der", "crt", "pem"] },
  "application/x-x509-ca-ra-cert": { source: "iana" },
  "application/x-x509-next-ca-cert": { source: "iana" },
  "application/x-xfig": { source: "apache", extensions: ["fig"] },
  "application/x-xliff+xml": { source: "apache", compressible: !0, extensions: ["xlf"] },
  "application/x-xpinstall": { source: "apache", compressible: !1, extensions: ["xpi"] },
  "application/x-xz": { source: "apache", extensions: ["xz"] },
  "application/x-zmachine": { source: "apache", extensions: ["z1", "z2", "z3", "z4", "z5", "z6", "z7", "z8"] },
  "application/x400-bp": { source: "iana" },
  "application/xacml+xml": { source: "iana", compressible: !0 },
  "application/xaml+xml": { source: "apache", compressible: !0, extensions: ["xaml"] },
  "application/xcap-att+xml": { source: "iana", compressible: !0, extensions: ["xav"] },
  "application/xcap-caps+xml": { source: "iana", compressible: !0, extensions: ["xca"] },
  "application/xcap-diff+xml": { source: "iana", compressible: !0, extensions: ["xdf"] },
  "application/xcap-el+xml": { source: "iana", compressible: !0, extensions: ["xel"] },
  "application/xcap-error+xml": { source: "iana", compressible: !0 },
  "application/xcap-ns+xml": { source: "iana", compressible: !0, extensions: ["xns"] },
  "application/xcon-conference-info+xml": { source: "iana", compressible: !0 },
  "application/xcon-conference-info-diff+xml": { source: "iana", compressible: !0 },
  "application/xenc+xml": { source: "iana", compressible: !0, extensions: ["xenc"] },
  "application/xhtml+xml": { source: "iana", compressible: !0, extensions: ["xhtml", "xht"] },
  "application/xhtml-voice+xml": { source: "apache", compressible: !0 },
  "application/xliff+xml": { source: "iana", compressible: !0, extensions: ["xlf"] },
  "application/xml": { source: "iana", compressible: !0, extensions: ["xml", "xsl", "xsd", "rng"] },
  "application/xml-dtd": { source: "iana", compressible: !0, extensions: ["dtd"] },
  "application/xml-external-parsed-entity": { source: "iana" },
  "application/xml-patch+xml": { source: "iana", compressible: !0 },
  "application/xmpp+xml": { source: "iana", compressible: !0 },
  "application/xop+xml": { source: "iana", compressible: !0, extensions: ["xop"] },
  "application/xproc+xml": { source: "apache", compressible: !0, extensions: ["xpl"] },
  "application/xslt+xml": { source: "iana", compressible: !0, extensions: ["xsl", "xslt"] },
  "application/xspf+xml": { source: "apache", compressible: !0, extensions: ["xspf"] },
  "application/xv+xml": { source: "iana", compressible: !0, extensions: ["mxml", "xhvml", "xvml", "xvm"] },
  "application/yang": { source: "iana", extensions: ["yang"] },
  "application/yang-data+json": { source: "iana", compressible: !0 },
  "application/yang-data+xml": { source: "iana", compressible: !0 },
  "application/yang-patch+json": { source: "iana", compressible: !0 },
  "application/yang-patch+xml": { source: "iana", compressible: !0 },
  "application/yin+xml": { source: "iana", compressible: !0, extensions: ["yin"] },
  "application/zip": { source: "iana", compressible: !1, extensions: ["zip"] },
  "application/zlib": { source: "iana" },
  "application/zstd": { source: "iana" },
  "audio/1d-interleaved-parityfec": { source: "iana" },
  "audio/32kadpcm": { source: "iana" },
  "audio/3gpp": { source: "iana", compressible: !1, extensions: ["3gpp"] },
  "audio/3gpp2": { source: "iana" },
  "audio/aac": { source: "iana" },
  "audio/ac3": { source: "iana" },
  "audio/adpcm": { source: "apache", extensions: ["adp"] },
  "audio/amr": { source: "iana", extensions: ["amr"] },
  "audio/amr-wb": { source: "iana" },
  "audio/amr-wb+": { source: "iana" },
  "audio/aptx": { source: "iana" },
  "audio/asc": { source: "iana" },
  "audio/atrac-advanced-lossless": { source: "iana" },
  "audio/atrac-x": { source: "iana" },
  "audio/atrac3": { source: "iana" },
  "audio/basic": { source: "iana", compressible: !1, extensions: ["au", "snd"] },
  "audio/bv16": { source: "iana" },
  "audio/bv32": { source: "iana" },
  "audio/clearmode": { source: "iana" },
  "audio/cn": { source: "iana" },
  "audio/dat12": { source: "iana" },
  "audio/dls": { source: "iana" },
  "audio/dsr-es201108": { source: "iana" },
  "audio/dsr-es202050": { source: "iana" },
  "audio/dsr-es202211": { source: "iana" },
  "audio/dsr-es202212": { source: "iana" },
  "audio/dv": { source: "iana" },
  "audio/dvi4": { source: "iana" },
  "audio/eac3": { source: "iana" },
  "audio/encaprtp": { source: "iana" },
  "audio/evrc": { source: "iana" },
  "audio/evrc-qcp": { source: "iana" },
  "audio/evrc0": { source: "iana" },
  "audio/evrc1": { source: "iana" },
  "audio/evrcb": { source: "iana" },
  "audio/evrcb0": { source: "iana" },
  "audio/evrcb1": { source: "iana" },
  "audio/evrcnw": { source: "iana" },
  "audio/evrcnw0": { source: "iana" },
  "audio/evrcnw1": { source: "iana" },
  "audio/evrcwb": { source: "iana" },
  "audio/evrcwb0": { source: "iana" },
  "audio/evrcwb1": { source: "iana" },
  "audio/evs": { source: "iana" },
  "audio/flexfec": { source: "iana" },
  "audio/fwdred": { source: "iana" },
  "audio/g711-0": { source: "iana" },
  "audio/g719": { source: "iana" },
  "audio/g722": { source: "iana" },
  "audio/g7221": { source: "iana" },
  "audio/g723": { source: "iana" },
  "audio/g726-16": { source: "iana" },
  "audio/g726-24": { source: "iana" },
  "audio/g726-32": { source: "iana" },
  "audio/g726-40": { source: "iana" },
  "audio/g728": { source: "iana" },
  "audio/g729": { source: "iana" },
  "audio/g7291": { source: "iana" },
  "audio/g729d": { source: "iana" },
  "audio/g729e": { source: "iana" },
  "audio/gsm": { source: "iana" },
  "audio/gsm-efr": { source: "iana" },
  "audio/gsm-hr-08": { source: "iana" },
  "audio/ilbc": { source: "iana" },
  "audio/ip-mr_v2.5": { source: "iana" },
  "audio/isac": { source: "apache" },
  "audio/l16": { source: "iana" },
  "audio/l20": { source: "iana" },
  "audio/l24": { source: "iana", compressible: !1 },
  "audio/l8": { source: "iana" },
  "audio/lpc": { source: "iana" },
  "audio/melp": { source: "iana" },
  "audio/melp1200": { source: "iana" },
  "audio/melp2400": { source: "iana" },
  "audio/melp600": { source: "iana" },
  "audio/mhas": { source: "iana" },
  "audio/midi": { source: "apache", extensions: ["mid", "midi", "kar", "rmi"] },
  "audio/mobile-xmf": { source: "iana", extensions: ["mxmf"] },
  "audio/mp3": { compressible: !1, extensions: ["mp3"] },
  "audio/mp4": { source: "iana", compressible: !1, extensions: ["m4a", "mp4a"] },
  "audio/mp4a-latm": { source: "iana" },
  "audio/mpa": { source: "iana" },
  "audio/mpa-robust": { source: "iana" },
  "audio/mpeg": { source: "iana", compressible: !1, extensions: ["mpga", "mp2", "mp2a", "mp3", "m2a", "m3a"] },
  "audio/mpeg4-generic": { source: "iana" },
  "audio/musepack": { source: "apache" },
  "audio/ogg": { source: "iana", compressible: !1, extensions: ["oga", "ogg", "spx", "opus"] },
  "audio/opus": { source: "iana" },
  "audio/parityfec": { source: "iana" },
  "audio/pcma": { source: "iana" },
  "audio/pcma-wb": { source: "iana" },
  "audio/pcmu": { source: "iana" },
  "audio/pcmu-wb": { source: "iana" },
  "audio/prs.sid": { source: "iana" },
  "audio/qcelp": { source: "iana" },
  "audio/raptorfec": { source: "iana" },
  "audio/red": { source: "iana" },
  "audio/rtp-enc-aescm128": { source: "iana" },
  "audio/rtp-midi": { source: "iana" },
  "audio/rtploopback": { source: "iana" },
  "audio/rtx": { source: "iana" },
  "audio/s3m": { source: "apache", extensions: ["s3m"] },
  "audio/scip": { source: "iana" },
  "audio/silk": { source: "apache", extensions: ["sil"] },
  "audio/smv": { source: "iana" },
  "audio/smv-qcp": { source: "iana" },
  "audio/smv0": { source: "iana" },
  "audio/sofa": { source: "iana" },
  "audio/sp-midi": { source: "iana" },
  "audio/speex": { source: "iana" },
  "audio/t140c": { source: "iana" },
  "audio/t38": { source: "iana" },
  "audio/telephone-event": { source: "iana" },
  "audio/tetra_acelp": { source: "iana" },
  "audio/tetra_acelp_bb": { source: "iana" },
  "audio/tone": { source: "iana" },
  "audio/tsvcis": { source: "iana" },
  "audio/uemclip": { source: "iana" },
  "audio/ulpfec": { source: "iana" },
  "audio/usac": { source: "iana" },
  "audio/vdvi": { source: "iana" },
  "audio/vmr-wb": { source: "iana" },
  "audio/vnd.3gpp.iufp": { source: "iana" },
  "audio/vnd.4sb": { source: "iana" },
  "audio/vnd.audiokoz": { source: "iana" },
  "audio/vnd.celp": { source: "iana" },
  "audio/vnd.cisco.nse": { source: "iana" },
  "audio/vnd.cmles.radio-events": { source: "iana" },
  "audio/vnd.cns.anp1": { source: "iana" },
  "audio/vnd.cns.inf1": { source: "iana" },
  "audio/vnd.dece.audio": { source: "iana", extensions: ["uva", "uvva"] },
  "audio/vnd.digital-winds": { source: "iana", extensions: ["eol"] },
  "audio/vnd.dlna.adts": { source: "iana" },
  "audio/vnd.dolby.heaac.1": { source: "iana" },
  "audio/vnd.dolby.heaac.2": { source: "iana" },
  "audio/vnd.dolby.mlp": { source: "iana" },
  "audio/vnd.dolby.mps": { source: "iana" },
  "audio/vnd.dolby.pl2": { source: "iana" },
  "audio/vnd.dolby.pl2x": { source: "iana" },
  "audio/vnd.dolby.pl2z": { source: "iana" },
  "audio/vnd.dolby.pulse.1": { source: "iana" },
  "audio/vnd.dra": { source: "iana", extensions: ["dra"] },
  "audio/vnd.dts": { source: "iana", extensions: ["dts"] },
  "audio/vnd.dts.hd": { source: "iana", extensions: ["dtshd"] },
  "audio/vnd.dts.uhd": { source: "iana" },
  "audio/vnd.dvb.file": { source: "iana" },
  "audio/vnd.everad.plj": { source: "iana" },
  "audio/vnd.hns.audio": { source: "iana" },
  "audio/vnd.lucent.voice": { source: "iana", extensions: ["lvp"] },
  "audio/vnd.ms-playready.media.pya": { source: "iana", extensions: ["pya"] },
  "audio/vnd.nokia.mobile-xmf": { source: "iana" },
  "audio/vnd.nortel.vbk": { source: "iana" },
  "audio/vnd.nuera.ecelp4800": { source: "iana", extensions: ["ecelp4800"] },
  "audio/vnd.nuera.ecelp7470": { source: "iana", extensions: ["ecelp7470"] },
  "audio/vnd.nuera.ecelp9600": { source: "iana", extensions: ["ecelp9600"] },
  "audio/vnd.octel.sbc": { source: "iana" },
  "audio/vnd.presonus.multitrack": { source: "iana" },
  "audio/vnd.qcelp": { source: "iana" },
  "audio/vnd.rhetorex.32kadpcm": { source: "iana" },
  "audio/vnd.rip": { source: "iana", extensions: ["rip"] },
  "audio/vnd.rn-realaudio": { compressible: !1 },
  "audio/vnd.sealedmedia.softseal.mpeg": { source: "iana" },
  "audio/vnd.vmx.cvsd": { source: "iana" },
  "audio/vnd.wave": { compressible: !1 },
  "audio/vorbis": { source: "iana", compressible: !1 },
  "audio/vorbis-config": { source: "iana" },
  "audio/wav": { compressible: !1, extensions: ["wav"] },
  "audio/wave": { compressible: !1, extensions: ["wav"] },
  "audio/webm": { source: "apache", compressible: !1, extensions: ["weba"] },
  "audio/x-aac": { source: "apache", compressible: !1, extensions: ["aac"] },
  "audio/x-aiff": { source: "apache", extensions: ["aif", "aiff", "aifc"] },
  "audio/x-caf": { source: "apache", compressible: !1, extensions: ["caf"] },
  "audio/x-flac": { source: "apache", extensions: ["flac"] },
  "audio/x-m4a": { source: "nginx", extensions: ["m4a"] },
  "audio/x-matroska": { source: "apache", extensions: ["mka"] },
  "audio/x-mpegurl": { source: "apache", extensions: ["m3u"] },
  "audio/x-ms-wax": { source: "apache", extensions: ["wax"] },
  "audio/x-ms-wma": { source: "apache", extensions: ["wma"] },
  "audio/x-pn-realaudio": { source: "apache", extensions: ["ram", "ra"] },
  "audio/x-pn-realaudio-plugin": { source: "apache", extensions: ["rmp"] },
  "audio/x-realaudio": { source: "nginx", extensions: ["ra"] },
  "audio/x-tta": { source: "apache" },
  "audio/x-wav": { source: "apache", extensions: ["wav"] },
  "audio/xm": { source: "apache", extensions: ["xm"] },
  "chemical/x-cdx": { source: "apache", extensions: ["cdx"] },
  "chemical/x-cif": { source: "apache", extensions: ["cif"] },
  "chemical/x-cmdf": { source: "apache", extensions: ["cmdf"] },
  "chemical/x-cml": { source: "apache", extensions: ["cml"] },
  "chemical/x-csml": { source: "apache", extensions: ["csml"] },
  "chemical/x-pdb": { source: "apache" },
  "chemical/x-xyz": { source: "apache", extensions: ["xyz"] },
  "font/collection": { source: "iana", extensions: ["ttc"] },
  "font/otf": { source: "iana", compressible: !0, extensions: ["otf"] },
  "font/sfnt": { source: "iana" },
  "font/ttf": { source: "iana", compressible: !0, extensions: ["ttf"] },
  "font/woff": { source: "iana", extensions: ["woff"] },
  "font/woff2": { source: "iana", extensions: ["woff2"] },
  "image/aces": { source: "iana", extensions: ["exr"] },
  "image/apng": { compressible: !1, extensions: ["apng"] },
  "image/avci": { source: "iana", extensions: ["avci"] },
  "image/avcs": { source: "iana", extensions: ["avcs"] },
  "image/avif": { source: "iana", compressible: !1, extensions: ["avif"] },
  "image/bmp": { source: "iana", compressible: !0, extensions: ["bmp"] },
  "image/cgm": { source: "iana", extensions: ["cgm"] },
  "image/dicom-rle": { source: "iana", extensions: ["drle"] },
  "image/emf": { source: "iana", extensions: ["emf"] },
  "image/fits": { source: "iana", extensions: ["fits"] },
  "image/g3fax": { source: "iana", extensions: ["g3"] },
  "image/gif": { source: "iana", compressible: !1, extensions: ["gif"] },
  "image/heic": { source: "iana", extensions: ["heic"] },
  "image/heic-sequence": { source: "iana", extensions: ["heics"] },
  "image/heif": { source: "iana", extensions: ["heif"] },
  "image/heif-sequence": { source: "iana", extensions: ["heifs"] },
  "image/hej2k": { source: "iana", extensions: ["hej2"] },
  "image/hsj2": { source: "iana", extensions: ["hsj2"] },
  "image/ief": { source: "iana", extensions: ["ief"] },
  "image/jls": { source: "iana", extensions: ["jls"] },
  "image/jp2": { source: "iana", compressible: !1, extensions: ["jp2", "jpg2"] },
  "image/jpeg": { source: "iana", compressible: !1, extensions: ["jpeg", "jpg", "jpe"] },
  "image/jph": { source: "iana", extensions: ["jph"] },
  "image/jphc": { source: "iana", extensions: ["jhc"] },
  "image/jpm": { source: "iana", compressible: !1, extensions: ["jpm"] },
  "image/jpx": { source: "iana", compressible: !1, extensions: ["jpx", "jpf"] },
  "image/jxr": { source: "iana", extensions: ["jxr"] },
  "image/jxra": { source: "iana", extensions: ["jxra"] },
  "image/jxrs": { source: "iana", extensions: ["jxrs"] },
  "image/jxs": { source: "iana", extensions: ["jxs"] },
  "image/jxsc": { source: "iana", extensions: ["jxsc"] },
  "image/jxsi": { source: "iana", extensions: ["jxsi"] },
  "image/jxss": { source: "iana", extensions: ["jxss"] },
  "image/ktx": { source: "iana", extensions: ["ktx"] },
  "image/ktx2": { source: "iana", extensions: ["ktx2"] },
  "image/naplps": { source: "iana" },
  "image/pjpeg": { compressible: !1 },
  "image/png": { source: "iana", compressible: !1, extensions: ["png"] },
  "image/prs.btif": { source: "iana", extensions: ["btif"] },
  "image/prs.pti": { source: "iana", extensions: ["pti"] },
  "image/pwg-raster": { source: "iana" },
  "image/sgi": { source: "apache", extensions: ["sgi"] },
  "image/svg+xml": { source: "iana", compressible: !0, extensions: ["svg", "svgz"] },
  "image/t38": { source: "iana", extensions: ["t38"] },
  "image/tiff": { source: "iana", compressible: !1, extensions: ["tif", "tiff"] },
  "image/tiff-fx": { source: "iana", extensions: ["tfx"] },
  "image/vnd.adobe.photoshop": { source: "iana", compressible: !0, extensions: ["psd"] },
  "image/vnd.airzip.accelerator.azv": { source: "iana", extensions: ["azv"] },
  "image/vnd.cns.inf2": { source: "iana" },
  "image/vnd.dece.graphic": { source: "iana", extensions: ["uvi", "uvvi", "uvg", "uvvg"] },
  "image/vnd.djvu": { source: "iana", extensions: ["djvu", "djv"] },
  "image/vnd.dvb.subtitle": { source: "iana", extensions: ["sub"] },
  "image/vnd.dwg": { source: "iana", extensions: ["dwg"] },
  "image/vnd.dxf": { source: "iana", extensions: ["dxf"] },
  "image/vnd.fastbidsheet": { source: "iana", extensions: ["fbs"] },
  "image/vnd.fpx": { source: "iana", extensions: ["fpx"] },
  "image/vnd.fst": { source: "iana", extensions: ["fst"] },
  "image/vnd.fujixerox.edmics-mmr": { source: "iana", extensions: ["mmr"] },
  "image/vnd.fujixerox.edmics-rlc": { source: "iana", extensions: ["rlc"] },
  "image/vnd.globalgraphics.pgb": { source: "iana" },
  "image/vnd.microsoft.icon": { source: "iana", compressible: !0, extensions: ["ico"] },
  "image/vnd.mix": { source: "iana" },
  "image/vnd.mozilla.apng": { source: "iana" },
  "image/vnd.ms-dds": { compressible: !0, extensions: ["dds"] },
  "image/vnd.ms-modi": { source: "iana", extensions: ["mdi"] },
  "image/vnd.ms-photo": { source: "apache", extensions: ["wdp"] },
  "image/vnd.net-fpx": { source: "iana", extensions: ["npx"] },
  "image/vnd.pco.b16": { source: "iana", extensions: ["b16"] },
  "image/vnd.radiance": { source: "iana" },
  "image/vnd.sealed.png": { source: "iana" },
  "image/vnd.sealedmedia.softseal.gif": { source: "iana" },
  "image/vnd.sealedmedia.softseal.jpg": { source: "iana" },
  "image/vnd.svf": { source: "iana" },
  "image/vnd.tencent.tap": { source: "iana", extensions: ["tap"] },
  "image/vnd.valve.source.texture": { source: "iana", extensions: ["vtf"] },
  "image/vnd.wap.wbmp": { source: "iana", extensions: ["wbmp"] },
  "image/vnd.xiff": { source: "iana", extensions: ["xif"] },
  "image/vnd.zbrush.pcx": { source: "iana", extensions: ["pcx"] },
  "image/webp": { source: "apache", extensions: ["webp"] },
  "image/wmf": { source: "iana", extensions: ["wmf"] },
  "image/x-3ds": { source: "apache", extensions: ["3ds"] },
  "image/x-cmu-raster": { source: "apache", extensions: ["ras"] },
  "image/x-cmx": { source: "apache", extensions: ["cmx"] },
  "image/x-freehand": { source: "apache", extensions: ["fh", "fhc", "fh4", "fh5", "fh7"] },
  "image/x-icon": { source: "apache", compressible: !0, extensions: ["ico"] },
  "image/x-jng": { source: "nginx", extensions: ["jng"] },
  "image/x-mrsid-image": { source: "apache", extensions: ["sid"] },
  "image/x-ms-bmp": { source: "nginx", compressible: !0, extensions: ["bmp"] },
  "image/x-pcx": { source: "apache", extensions: ["pcx"] },
  "image/x-pict": { source: "apache", extensions: ["pic", "pct"] },
  "image/x-portable-anymap": { source: "apache", extensions: ["pnm"] },
  "image/x-portable-bitmap": { source: "apache", extensions: ["pbm"] },
  "image/x-portable-graymap": { source: "apache", extensions: ["pgm"] },
  "image/x-portable-pixmap": { source: "apache", extensions: ["ppm"] },
  "image/x-rgb": { source: "apache", extensions: ["rgb"] },
  "image/x-tga": { source: "apache", extensions: ["tga"] },
  "image/x-xbitmap": { source: "apache", extensions: ["xbm"] },
  "image/x-xcf": { compressible: !1 },
  "image/x-xpixmap": { source: "apache", extensions: ["xpm"] },
  "image/x-xwindowdump": { source: "apache", extensions: ["xwd"] },
  "message/cpim": { source: "iana" },
  "message/delivery-status": { source: "iana" },
  "message/disposition-notification": { source: "iana", extensions: ["disposition-notification"] },
  "message/external-body": { source: "iana" },
  "message/feedback-report": { source: "iana" },
  "message/global": { source: "iana", extensions: ["u8msg"] },
  "message/global-delivery-status": { source: "iana", extensions: ["u8dsn"] },
  "message/global-disposition-notification": { source: "iana", extensions: ["u8mdn"] },
  "message/global-headers": { source: "iana", extensions: ["u8hdr"] },
  "message/http": { source: "iana", compressible: !1 },
  "message/imdn+xml": { source: "iana", compressible: !0 },
  "message/news": { source: "iana" },
  "message/partial": { source: "iana", compressible: !1 },
  "message/rfc822": { source: "iana", compressible: !0, extensions: ["eml", "mime"] },
  "message/s-http": { source: "iana" },
  "message/sip": { source: "iana" },
  "message/sipfrag": { source: "iana" },
  "message/tracking-status": { source: "iana" },
  "message/vnd.si.simp": { source: "iana" },
  "message/vnd.wfa.wsc": { source: "iana", extensions: ["wsc"] },
  "model/3mf": { source: "iana", extensions: ["3mf"] },
  "model/e57": { source: "iana" },
  "model/gltf+json": { source: "iana", compressible: !0, extensions: ["gltf"] },
  "model/gltf-binary": { source: "iana", compressible: !0, extensions: ["glb"] },
  "model/iges": { source: "iana", compressible: !1, extensions: ["igs", "iges"] },
  "model/mesh": { source: "iana", compressible: !1, extensions: ["msh", "mesh", "silo"] },
  "model/mtl": { source: "iana", extensions: ["mtl"] },
  "model/obj": { source: "iana", extensions: ["obj"] },
  "model/step": { source: "iana" },
  "model/step+xml": { source: "iana", compressible: !0, extensions: ["stpx"] },
  "model/step+zip": { source: "iana", compressible: !1, extensions: ["stpz"] },
  "model/step-xml+zip": { source: "iana", compressible: !1, extensions: ["stpxz"] },
  "model/stl": { source: "iana", extensions: ["stl"] },
  "model/vnd.collada+xml": { source: "iana", compressible: !0, extensions: ["dae"] },
  "model/vnd.dwf": { source: "iana", extensions: ["dwf"] },
  "model/vnd.flatland.3dml": { source: "iana" },
  "model/vnd.gdl": { source: "iana", extensions: ["gdl"] },
  "model/vnd.gs-gdl": { source: "apache" },
  "model/vnd.gs.gdl": { source: "iana" },
  "model/vnd.gtw": { source: "iana", extensions: ["gtw"] },
  "model/vnd.moml+xml": { source: "iana", compressible: !0 },
  "model/vnd.mts": { source: "iana", extensions: ["mts"] },
  "model/vnd.opengex": { source: "iana", extensions: ["ogex"] },
  "model/vnd.parasolid.transmit.binary": { source: "iana", extensions: ["x_b"] },
  "model/vnd.parasolid.transmit.text": { source: "iana", extensions: ["x_t"] },
  "model/vnd.pytha.pyox": { source: "iana" },
  "model/vnd.rosette.annotated-data-model": { source: "iana" },
  "model/vnd.sap.vds": { source: "iana", extensions: ["vds"] },
  "model/vnd.usdz+zip": { source: "iana", compressible: !1, extensions: ["usdz"] },
  "model/vnd.valve.source.compiled-map": { source: "iana", extensions: ["bsp"] },
  "model/vnd.vtu": { source: "iana", extensions: ["vtu"] },
  "model/vrml": { source: "iana", compressible: !1, extensions: ["wrl", "vrml"] },
  "model/x3d+binary": { source: "apache", compressible: !1, extensions: ["x3db", "x3dbz"] },
  "model/x3d+fastinfoset": { source: "iana", extensions: ["x3db"] },
  "model/x3d+vrml": { source: "apache", compressible: !1, extensions: ["x3dv", "x3dvz"] },
  "model/x3d+xml": { source: "iana", compressible: !0, extensions: ["x3d", "x3dz"] },
  "model/x3d-vrml": { source: "iana", extensions: ["x3dv"] },
  "multipart/alternative": { source: "iana", compressible: !1 },
  "multipart/appledouble": { source: "iana" },
  "multipart/byteranges": { source: "iana" },
  "multipart/digest": { source: "iana" },
  "multipart/encrypted": { source: "iana", compressible: !1 },
  "multipart/form-data": { source: "iana", compressible: !1 },
  "multipart/header-set": { source: "iana" },
  "multipart/mixed": { source: "iana" },
  "multipart/multilingual": { source: "iana" },
  "multipart/parallel": { source: "iana" },
  "multipart/related": { source: "iana", compressible: !1 },
  "multipart/report": { source: "iana" },
  "multipart/signed": { source: "iana", compressible: !1 },
  "multipart/vnd.bint.med-plus": { source: "iana" },
  "multipart/voice-message": { source: "iana" },
  "multipart/x-mixed-replace": { source: "iana" },
  "text/1d-interleaved-parityfec": { source: "iana" },
  "text/cache-manifest": { source: "iana", compressible: !0, extensions: ["appcache", "manifest"] },
  "text/calendar": { source: "iana", extensions: ["ics", "ifb"] },
  "text/calender": { compressible: !0 },
  "text/cmd": { compressible: !0 },
  "text/coffeescript": { extensions: ["coffee", "litcoffee"] },
  "text/cql": { source: "iana" },
  "text/cql-expression": { source: "iana" },
  "text/cql-identifier": { source: "iana" },
  "text/css": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["css"] },
  "text/csv": { source: "iana", compressible: !0, extensions: ["csv"] },
  "text/csv-schema": { source: "iana" },
  "text/directory": { source: "iana" },
  "text/dns": { source: "iana" },
  "text/ecmascript": { source: "iana" },
  "text/encaprtp": { source: "iana" },
  "text/enriched": { source: "iana" },
  "text/fhirpath": { source: "iana" },
  "text/flexfec": { source: "iana" },
  "text/fwdred": { source: "iana" },
  "text/gff3": { source: "iana" },
  "text/grammar-ref-list": { source: "iana" },
  "text/html": { source: "iana", compressible: !0, extensions: ["html", "htm", "shtml"] },
  "text/jade": { extensions: ["jade"] },
  "text/javascript": { source: "iana", compressible: !0 },
  "text/jcr-cnd": { source: "iana" },
  "text/jsx": { compressible: !0, extensions: ["jsx"] },
  "text/less": { compressible: !0, extensions: ["less"] },
  "text/markdown": { source: "iana", compressible: !0, extensions: ["markdown", "md"] },
  "text/mathml": { source: "nginx", extensions: ["mml"] },
  "text/mdx": { compressible: !0, extensions: ["mdx"] },
  "text/mizar": { source: "iana" },
  "text/n3": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["n3"] },
  "text/parameters": { source: "iana", charset: "UTF-8" },
  "text/parityfec": { source: "iana" },
  "text/plain": { source: "iana", compressible: !0, extensions: ["txt", "text", "conf", "def", "list", "log", "in", "ini"] },
  "text/provenance-notation": { source: "iana", charset: "UTF-8" },
  "text/prs.fallenstein.rst": { source: "iana" },
  "text/prs.lines.tag": { source: "iana", extensions: ["dsc"] },
  "text/prs.prop.logic": { source: "iana" },
  "text/raptorfec": { source: "iana" },
  "text/red": { source: "iana" },
  "text/rfc822-headers": { source: "iana" },
  "text/richtext": { source: "iana", compressible: !0, extensions: ["rtx"] },
  "text/rtf": { source: "iana", compressible: !0, extensions: ["rtf"] },
  "text/rtp-enc-aescm128": { source: "iana" },
  "text/rtploopback": { source: "iana" },
  "text/rtx": { source: "iana" },
  "text/sgml": { source: "iana", extensions: ["sgml", "sgm"] },
  "text/shaclc": { source: "iana" },
  "text/shex": { source: "iana", extensions: ["shex"] },
  "text/slim": { extensions: ["slim", "slm"] },
  "text/spdx": { source: "iana", extensions: ["spdx"] },
  "text/strings": { source: "iana" },
  "text/stylus": { extensions: ["stylus", "styl"] },
  "text/t140": { source: "iana" },
  "text/tab-separated-values": { source: "iana", compressible: !0, extensions: ["tsv"] },
  "text/troff": { source: "iana", extensions: ["t", "tr", "roff", "man", "me", "ms"] },
  "text/turtle": { source: "iana", charset: "UTF-8", extensions: ["ttl"] },
  "text/ulpfec": { source: "iana" },
  "text/uri-list": { source: "iana", compressible: !0, extensions: ["uri", "uris", "urls"] },
  "text/vcard": { source: "iana", compressible: !0, extensions: ["vcard"] },
  "text/vnd.a": { source: "iana" },
  "text/vnd.abc": { source: "iana" },
  "text/vnd.ascii-art": { source: "iana" },
  "text/vnd.curl": { source: "iana", extensions: ["curl"] },
  "text/vnd.curl.dcurl": { source: "apache", extensions: ["dcurl"] },
  "text/vnd.curl.mcurl": { source: "apache", extensions: ["mcurl"] },
  "text/vnd.curl.scurl": { source: "apache", extensions: ["scurl"] },
  "text/vnd.debian.copyright": { source: "iana", charset: "UTF-8" },
  "text/vnd.dmclientscript": { source: "iana" },
  "text/vnd.dvb.subtitle": { source: "iana", extensions: ["sub"] },
  "text/vnd.esmertec.theme-descriptor": { source: "iana", charset: "UTF-8" },
  "text/vnd.familysearch.gedcom": { source: "iana", extensions: ["ged"] },
  "text/vnd.ficlab.flt": { source: "iana" },
  "text/vnd.fly": { source: "iana", extensions: ["fly"] },
  "text/vnd.fmi.flexstor": { source: "iana", extensions: ["flx"] },
  "text/vnd.gml": { source: "iana" },
  "text/vnd.graphviz": { source: "iana", extensions: ["gv"] },
  "text/vnd.hans": { source: "iana" },
  "text/vnd.hgl": { source: "iana" },
  "text/vnd.in3d.3dml": { source: "iana", extensions: ["3dml"] },
  "text/vnd.in3d.spot": { source: "iana", extensions: ["spot"] },
  "text/vnd.iptc.newsml": { source: "iana" },
  "text/vnd.iptc.nitf": { source: "iana" },
  "text/vnd.latex-z": { source: "iana" },
  "text/vnd.motorola.reflex": { source: "iana" },
  "text/vnd.ms-mediapackage": { source: "iana" },
  "text/vnd.net2phone.commcenter.command": { source: "iana" },
  "text/vnd.radisys.msml-basic-layout": { source: "iana" },
  "text/vnd.senx.warpscript": { source: "iana" },
  "text/vnd.si.uricatalogue": { source: "iana" },
  "text/vnd.sosi": { source: "iana" },
  "text/vnd.sun.j2me.app-descriptor": { source: "iana", charset: "UTF-8", extensions: ["jad"] },
  "text/vnd.trolltech.linguist": { source: "iana", charset: "UTF-8" },
  "text/vnd.wap.si": { source: "iana" },
  "text/vnd.wap.sl": { source: "iana" },
  "text/vnd.wap.wml": { source: "iana", extensions: ["wml"] },
  "text/vnd.wap.wmlscript": { source: "iana", extensions: ["wmls"] },
  "text/vtt": { source: "iana", charset: "UTF-8", compressible: !0, extensions: ["vtt"] },
  "text/x-asm": { source: "apache", extensions: ["s", "asm"] },
  "text/x-c": { source: "apache", extensions: ["c", "cc", "cxx", "cpp", "h", "hh", "dic"] },
  "text/x-component": { source: "nginx", extensions: ["htc"] },
  "text/x-fortran": { source: "apache", extensions: ["f", "for", "f77", "f90"] },
  "text/x-gwt-rpc": { compressible: !0 },
  "text/x-handlebars-template": { extensions: ["hbs"] },
  "text/x-java-source": { source: "apache", extensions: ["java"] },
  "text/x-jquery-tmpl": { compressible: !0 },
  "text/x-lua": { extensions: ["lua"] },
  "text/x-markdown": { compressible: !0, extensions: ["mkd"] },
  "text/x-nfo": { source: "apache", extensions: ["nfo"] },
  "text/x-opml": { source: "apache", extensions: ["opml"] },
  "text/x-org": { compressible: !0, extensions: ["org"] },
  "text/x-pascal": { source: "apache", extensions: ["p", "pas"] },
  "text/x-processing": { compressible: !0, extensions: ["pde"] },
  "text/x-sass": { extensions: ["sass"] },
  "text/x-scss": { extensions: ["scss"] },
  "text/x-setext": { source: "apache", extensions: ["etx"] },
  "text/x-sfv": { source: "apache", extensions: ["sfv"] },
  "text/x-suse-ymp": { compressible: !0, extensions: ["ymp"] },
  "text/x-uuencode": { source: "apache", extensions: ["uu"] },
  "text/x-vcalendar": { source: "apache", extensions: ["vcs"] },
  "text/x-vcard": { source: "apache", extensions: ["vcf"] },
  "text/xml": { source: "iana", compressible: !0, extensions: ["xml"] },
  "text/xml-external-parsed-entity": { source: "iana" },
  "text/yaml": { compressible: !0, extensions: ["yaml", "yml"] },
  "video/1d-interleaved-parityfec": { source: "iana" },
  "video/3gpp": { source: "iana", extensions: ["3gp", "3gpp"] },
  "video/3gpp-tt": { source: "iana" },
  "video/3gpp2": { source: "iana", extensions: ["3g2"] },
  "video/av1": { source: "iana" },
  "video/bmpeg": { source: "iana" },
  "video/bt656": { source: "iana" },
  "video/celb": { source: "iana" },
  "video/dv": { source: "iana" },
  "video/encaprtp": { source: "iana" },
  "video/ffv1": { source: "iana" },
  "video/flexfec": { source: "iana" },
  "video/h261": { source: "iana", extensions: ["h261"] },
  "video/h263": { source: "iana", extensions: ["h263"] },
  "video/h263-1998": { source: "iana" },
  "video/h263-2000": { source: "iana" },
  "video/h264": { source: "iana", extensions: ["h264"] },
  "video/h264-rcdo": { source: "iana" },
  "video/h264-svc": { source: "iana" },
  "video/h265": { source: "iana" },
  "video/iso.segment": { source: "iana", extensions: ["m4s"] },
  "video/jpeg": { source: "iana", extensions: ["jpgv"] },
  "video/jpeg2000": { source: "iana" },
  "video/jpm": { source: "apache", extensions: ["jpm", "jpgm"] },
  "video/jxsv": { source: "iana" },
  "video/mj2": { source: "iana", extensions: ["mj2", "mjp2"] },
  "video/mp1s": { source: "iana" },
  "video/mp2p": { source: "iana" },
  "video/mp2t": { source: "iana", extensions: ["ts"] },
  "video/mp4": { source: "iana", compressible: !1, extensions: ["mp4", "mp4v", "mpg4"] },
  "video/mp4v-es": { source: "iana" },
  "video/mpeg": { source: "iana", compressible: !1, extensions: ["mpeg", "mpg", "mpe", "m1v", "m2v"] },
  "video/mpeg4-generic": { source: "iana" },
  "video/mpv": { source: "iana" },
  "video/nv": { source: "iana" },
  "video/ogg": { source: "iana", compressible: !1, extensions: ["ogv"] },
  "video/parityfec": { source: "iana" },
  "video/pointer": { source: "iana" },
  "video/quicktime": { source: "iana", compressible: !1, extensions: ["qt", "mov"] },
  "video/raptorfec": { source: "iana" },
  "video/raw": { source: "iana" },
  "video/rtp-enc-aescm128": { source: "iana" },
  "video/rtploopback": { source: "iana" },
  "video/rtx": { source: "iana" },
  "video/scip": { source: "iana" },
  "video/smpte291": { source: "iana" },
  "video/smpte292m": { source: "iana" },
  "video/ulpfec": { source: "iana" },
  "video/vc1": { source: "iana" },
  "video/vc2": { source: "iana" },
  "video/vnd.cctv": { source: "iana" },
  "video/vnd.dece.hd": { source: "iana", extensions: ["uvh", "uvvh"] },
  "video/vnd.dece.mobile": { source: "iana", extensions: ["uvm", "uvvm"] },
  "video/vnd.dece.mp4": { source: "iana" },
  "video/vnd.dece.pd": { source: "iana", extensions: ["uvp", "uvvp"] },
  "video/vnd.dece.sd": { source: "iana", extensions: ["uvs", "uvvs"] },
  "video/vnd.dece.video": { source: "iana", extensions: ["uvv", "uvvv"] },
  "video/vnd.directv.mpeg": { source: "iana" },
  "video/vnd.directv.mpeg-tts": { source: "iana" },
  "video/vnd.dlna.mpeg-tts": { source: "iana" },
  "video/vnd.dvb.file": { source: "iana", extensions: ["dvb"] },
  "video/vnd.fvt": { source: "iana", extensions: ["fvt"] },
  "video/vnd.hns.video": { source: "iana" },
  "video/vnd.iptvforum.1dparityfec-1010": { source: "iana" },
  "video/vnd.iptvforum.1dparityfec-2005": { source: "iana" },
  "video/vnd.iptvforum.2dparityfec-1010": { source: "iana" },
  "video/vnd.iptvforum.2dparityfec-2005": { source: "iana" },
  "video/vnd.iptvforum.ttsavc": { source: "iana" },
  "video/vnd.iptvforum.ttsmpeg2": { source: "iana" },
  "video/vnd.motorola.video": { source: "iana" },
  "video/vnd.motorola.videop": { source: "iana" },
  "video/vnd.mpegurl": { source: "iana", extensions: ["mxu", "m4u"] },
  "video/vnd.ms-playready.media.pyv": { source: "iana", extensions: ["pyv"] },
  "video/vnd.nokia.interleaved-multimedia": { source: "iana" },
  "video/vnd.nokia.mp4vr": { source: "iana" },
  "video/vnd.nokia.videovoip": { source: "iana" },
  "video/vnd.objectvideo": { source: "iana" },
  "video/vnd.radgamettools.bink": { source: "iana" },
  "video/vnd.radgamettools.smacker": { source: "iana" },
  "video/vnd.sealed.mpeg1": { source: "iana" },
  "video/vnd.sealed.mpeg4": { source: "iana" },
  "video/vnd.sealed.swf": { source: "iana" },
  "video/vnd.sealedmedia.softseal.mov": { source: "iana" },
  "video/vnd.uvvu.mp4": { source: "iana", extensions: ["uvu", "uvvu"] },
  "video/vnd.vivo": { source: "iana", extensions: ["viv"] },
  "video/vnd.youtube.yt": { source: "iana" },
  "video/vp8": { source: "iana" },
  "video/vp9": { source: "iana" },
  "video/webm": { source: "apache", compressible: !1, extensions: ["webm"] },
  "video/x-f4v": { source: "apache", extensions: ["f4v"] },
  "video/x-fli": { source: "apache", extensions: ["fli"] },
  "video/x-flv": { source: "apache", compressible: !1, extensions: ["flv"] },
  "video/x-m4v": { source: "apache", extensions: ["m4v"] },
  "video/x-matroska": { source: "apache", compressible: !1, extensions: ["mkv", "mk3d", "mks"] },
  "video/x-mng": { source: "apache", extensions: ["mng"] },
  "video/x-ms-asf": { source: "apache", extensions: ["asf", "asx"] },
  "video/x-ms-vob": { source: "apache", extensions: ["vob"] },
  "video/x-ms-wm": { source: "apache", extensions: ["wm"] },
  "video/x-ms-wmv": { source: "apache", compressible: !1, extensions: ["wmv"] },
  "video/x-ms-wmx": { source: "apache", extensions: ["wmx"] },
  "video/x-ms-wvx": { source: "apache", extensions: ["wvx"] },
  "video/x-msvideo": { source: "apache", extensions: ["avi"] },
  "video/x-sgi-movie": { source: "apache", extensions: ["movie"] },
  "video/x-smv": { source: "apache", extensions: ["smv"] },
  "x-conference/x-cooltalk": { source: "apache", extensions: ["ice"] },
  "x-shader/x-fragment": { compressible: !0 },
  "x-shader/x-vertex": { compressible: !0 }
};
var rn, St;
function dp() {
  return St || (St = 1, rn = xp), rn;
}
var jt;
function fp() {
  return jt || (jt = 1, (function(a) {
    var n = dp(), i = Ee.extname, e = /^\s*([^;\s]*)(?:;|\s|$)/, t = /^text\//i;
    a.charset = r, a.charsets = { lookup: r }, a.contentType = c, a.extension = l, a.extensions = /* @__PURE__ */ Object.create(null), a.lookup = m, a.types = /* @__PURE__ */ Object.create(null), s(a.extensions, a.types);
    function r(o) {
      if (!o || typeof o != "string")
        return !1;
      var f = e.exec(o), p = f && n[f[1].toLowerCase()];
      return p && p.charset ? p.charset : f && t.test(f[1]) ? "UTF-8" : !1;
    }
    function c(o) {
      if (!o || typeof o != "string")
        return !1;
      var f = o.indexOf("/") === -1 ? a.lookup(o) : o;
      if (!f)
        return !1;
      if (f.indexOf("charset") === -1) {
        var p = a.charset(f);
        p && (f += "; charset=" + p.toLowerCase());
      }
      return f;
    }
    function l(o) {
      if (!o || typeof o != "string")
        return !1;
      var f = e.exec(o), p = f && a.extensions[f[1].toLowerCase()];
      return !p || !p.length ? !1 : p[0];
    }
    function m(o) {
      if (!o || typeof o != "string")
        return !1;
      var f = i("x." + o).toLowerCase().substr(1);
      return f && a.types[f] || !1;
    }
    function s(o, f) {
      var p = ["nginx", "apache", void 0, "iana"];
      Object.keys(n).forEach(function(u) {
        var d = n[u], x = d.extensions;
        if (!(!x || !x.length)) {
          o[u] = x;
          for (var b = 0; b < x.length; b++) {
            var h = x[b];
            if (f[h]) {
              var g = p.indexOf(n[f[h]].source), y = p.indexOf(d.source);
              if (f[h] !== "application/octet-stream" && (g > y || g === y && f[h].substr(0, 12) === "application/"))
                continue;
            }
            f[h] = u;
          }
        }
      });
    }
  })(tn)), tn;
}
var on, Tt;
function mp() {
  if (Tt) return on;
  Tt = 1, on = a;
  function a(n) {
    var i = typeof setImmediate == "function" ? setImmediate : typeof process == "object" && typeof process.nextTick == "function" ? process.nextTick : null;
    i ? i(n) : setTimeout(n, 0);
  }
  return on;
}
var sn, Ot;
function Co() {
  if (Ot) return sn;
  Ot = 1;
  var a = mp();
  sn = n;
  function n(i) {
    var e = !1;
    return a(function() {
      e = !0;
    }), function(r, c) {
      e ? i(r, c) : a(function() {
        i(r, c);
      });
    };
  }
  return sn;
}
var cn, qt;
function wo() {
  if (qt) return cn;
  qt = 1, cn = a;
  function a(i) {
    Object.keys(i.jobs).forEach(n.bind(i)), i.jobs = {};
  }
  function n(i) {
    typeof this.jobs[i] == "function" && this.jobs[i]();
  }
  return cn;
}
var pn, Pt;
function Ao() {
  if (Pt) return pn;
  Pt = 1;
  var a = Co(), n = wo();
  pn = i;
  function i(t, r, c, l) {
    var m = c.keyedList ? c.keyedList[c.index] : c.index;
    c.jobs[m] = e(r, m, t[m], function(s, o) {
      m in c.jobs && (delete c.jobs[m], s ? n(c) : c.results[m] = o, l(s, c.results));
    });
  }
  function e(t, r, c, l) {
    var m;
    return t.length == 2 ? m = t(c, a(l)) : m = t(c, r, a(l)), m;
  }
  return pn;
}
var ln, zt;
function Bo() {
  if (zt) return ln;
  zt = 1, ln = a;
  function a(n, i) {
    var e = !Array.isArray(n), t = {
      index: 0,
      keyedList: e || i ? Object.keys(n) : null,
      jobs: {},
      results: e ? {} : [],
      size: e ? Object.keys(n).length : n.length
    };
    return i && t.keyedList.sort(e ? i : function(r, c) {
      return i(n[r], n[c]);
    }), t;
  }
  return ln;
}
var un, Lt;
function Fo() {
  if (Lt) return un;
  Lt = 1;
  var a = wo(), n = Co();
  un = i;
  function i(e) {
    Object.keys(this.jobs).length && (this.index = this.size, a(this), n(e)(null, this.results));
  }
  return un;
}
var xn, Ut;
function vp() {
  if (Ut) return xn;
  Ut = 1;
  var a = Ao(), n = Bo(), i = Fo();
  xn = e;
  function e(t, r, c) {
    for (var l = n(t); l.index < (l.keyedList || t).length; )
      a(t, r, l, function(m, s) {
        if (m) {
          c(m, s);
          return;
        }
        if (Object.keys(l.jobs).length === 0) {
          c(null, l.results);
          return;
        }
      }), l.index++;
    return i.bind(l, c);
  }
  return xn;
}
var Ie = { exports: {} }, Nt;
function _o() {
  if (Nt) return Ie.exports;
  Nt = 1;
  var a = Ao(), n = Bo(), i = Fo();
  Ie.exports = e, Ie.exports.ascending = t, Ie.exports.descending = r;
  function e(c, l, m, s) {
    var o = n(c, m);
    return a(c, l, o, function f(p, v) {
      if (p) {
        s(p, v);
        return;
      }
      if (o.index++, o.index < (o.keyedList || c).length) {
        a(c, l, o, f);
        return;
      }
      s(null, o.results);
    }), i.bind(o, s);
  }
  function t(c, l) {
    return c < l ? -1 : c > l ? 1 : 0;
  }
  function r(c, l) {
    return -1 * t(c, l);
  }
  return Ie.exports;
}
var dn, Ht;
function hp() {
  if (Ht) return dn;
  Ht = 1;
  var a = _o();
  dn = n;
  function n(i, e, t) {
    return a(i, e, null, t);
  }
  return dn;
}
var fn, It;
function bp() {
  return It || (It = 1, fn = {
    parallel: vp(),
    serial: hp(),
    serialOrdered: _o()
  }), fn;
}
var mn, $t;
function Do() {
  return $t || ($t = 1, mn = Object), mn;
}
var vn, Mt;
function gp() {
  return Mt || (Mt = 1, vn = Error), vn;
}
var hn, Wt;
function yp() {
  return Wt || (Wt = 1, hn = EvalError), hn;
}
var bn, Gt;
function Ep() {
  return Gt || (Gt = 1, bn = RangeError), bn;
}
var gn, Kt;
function Cp() {
  return Kt || (Kt = 1, gn = ReferenceError), gn;
}
var yn, Vt;
function wp() {
  return Vt || (Vt = 1, yn = SyntaxError), yn;
}
var En, Xt;
function Ai() {
  return Xt || (Xt = 1, En = TypeError), En;
}
var Cn, Yt;
function Ap() {
  return Yt || (Yt = 1, Cn = URIError), Cn;
}
var wn, Jt;
function Bp() {
  return Jt || (Jt = 1, wn = Math.abs), wn;
}
var An, Zt;
function Fp() {
  return Zt || (Zt = 1, An = Math.floor), An;
}
var Bn, Qt;
function _p() {
  return Qt || (Qt = 1, Bn = Math.max), Bn;
}
var Fn, er;
function Dp() {
  return er || (er = 1, Fn = Math.min), Fn;
}
var _n, ar;
function kp() {
  return ar || (ar = 1, _n = Math.pow), _n;
}
var Dn, nr;
function Rp() {
  return nr || (nr = 1, Dn = Math.round), Dn;
}
var kn, ir;
function Sp() {
  return ir || (ir = 1, kn = Number.isNaN || function(n) {
    return n !== n;
  }), kn;
}
var Rn, tr;
function jp() {
  if (tr) return Rn;
  tr = 1;
  var a = /* @__PURE__ */ Sp();
  return Rn = function(i) {
    return a(i) || i === 0 ? i : i < 0 ? -1 : 1;
  }, Rn;
}
var Sn, rr;
function Tp() {
  return rr || (rr = 1, Sn = Object.getOwnPropertyDescriptor), Sn;
}
var jn, or;
function ko() {
  if (or) return jn;
  or = 1;
  var a = /* @__PURE__ */ Tp();
  if (a)
    try {
      a([], "length");
    } catch {
      a = null;
    }
  return jn = a, jn;
}
var Tn, sr;
function Op() {
  if (sr) return Tn;
  sr = 1;
  var a = Object.defineProperty || !1;
  if (a)
    try {
      a({}, "a", { value: 1 });
    } catch {
      a = !1;
    }
  return Tn = a, Tn;
}
var On, cr;
function Ro() {
  return cr || (cr = 1, On = function() {
    if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function")
      return !1;
    if (typeof Symbol.iterator == "symbol")
      return !0;
    var n = {}, i = /* @__PURE__ */ Symbol("test"), e = Object(i);
    if (typeof i == "string" || Object.prototype.toString.call(i) !== "[object Symbol]" || Object.prototype.toString.call(e) !== "[object Symbol]")
      return !1;
    var t = 42;
    n[i] = t;
    for (var r in n)
      return !1;
    if (typeof Object.keys == "function" && Object.keys(n).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(n).length !== 0)
      return !1;
    var c = Object.getOwnPropertySymbols(n);
    if (c.length !== 1 || c[0] !== i || !Object.prototype.propertyIsEnumerable.call(n, i))
      return !1;
    if (typeof Object.getOwnPropertyDescriptor == "function") {
      var l = (
        /** @type {PropertyDescriptor} */
        Object.getOwnPropertyDescriptor(n, i)
      );
      if (l.value !== t || l.enumerable !== !0)
        return !1;
    }
    return !0;
  }), On;
}
var qn, pr;
function qp() {
  if (pr) return qn;
  pr = 1;
  var a = typeof Symbol < "u" && Symbol, n = Ro();
  return qn = function() {
    return typeof a != "function" || typeof Symbol != "function" || typeof a("foo") != "symbol" || typeof /* @__PURE__ */ Symbol("bar") != "symbol" ? !1 : n();
  }, qn;
}
var Pn, lr;
function So() {
  return lr || (lr = 1, Pn = typeof Reflect < "u" && Reflect.getPrototypeOf || null), Pn;
}
var zn, ur;
function jo() {
  if (ur) return zn;
  ur = 1;
  var a = /* @__PURE__ */ Do();
  return zn = a.getPrototypeOf || null, zn;
}
var Ln, xr;
function Pp() {
  if (xr) return Ln;
  xr = 1;
  var a = "Function.prototype.bind called on incompatible ", n = Object.prototype.toString, i = Math.max, e = "[object Function]", t = function(m, s) {
    for (var o = [], f = 0; f < m.length; f += 1)
      o[f] = m[f];
    for (var p = 0; p < s.length; p += 1)
      o[p + m.length] = s[p];
    return o;
  }, r = function(m, s) {
    for (var o = [], f = s, p = 0; f < m.length; f += 1, p += 1)
      o[p] = m[f];
    return o;
  }, c = function(l, m) {
    for (var s = "", o = 0; o < l.length; o += 1)
      s += l[o], o + 1 < l.length && (s += m);
    return s;
  };
  return Ln = function(m) {
    var s = this;
    if (typeof s != "function" || n.apply(s) !== e)
      throw new TypeError(a + s);
    for (var o = r(arguments, 1), f, p = function() {
      if (this instanceof f) {
        var b = s.apply(
          this,
          t(o, arguments)
        );
        return Object(b) === b ? b : this;
      }
      return s.apply(
        m,
        t(o, arguments)
      );
    }, v = i(0, s.length - o.length), u = [], d = 0; d < v; d++)
      u[d] = "$" + d;
    if (f = Function("binder", "return function (" + c(u, ",") + "){ return binder.apply(this,arguments); }")(p), s.prototype) {
      var x = function() {
      };
      x.prototype = s.prototype, f.prototype = new x(), x.prototype = null;
    }
    return f;
  }, Ln;
}
var Un, dr;
function Ja() {
  if (dr) return Un;
  dr = 1;
  var a = Pp();
  return Un = Function.prototype.bind || a, Un;
}
var Nn, fr;
function Bi() {
  return fr || (fr = 1, Nn = Function.prototype.call), Nn;
}
var Hn, mr;
function To() {
  return mr || (mr = 1, Hn = Function.prototype.apply), Hn;
}
var In, vr;
function zp() {
  return vr || (vr = 1, In = typeof Reflect < "u" && Reflect && Reflect.apply), In;
}
var $n, hr;
function Lp() {
  if (hr) return $n;
  hr = 1;
  var a = Ja(), n = To(), i = Bi(), e = zp();
  return $n = e || a.call(i, n), $n;
}
var Mn, br;
function Up() {
  if (br) return Mn;
  br = 1;
  var a = Ja(), n = /* @__PURE__ */ Ai(), i = Bi(), e = Lp();
  return Mn = function(r) {
    if (r.length < 1 || typeof r[0] != "function")
      throw new n("a function is required");
    return e(a, i, r);
  }, Mn;
}
var Wn, gr;
function Np() {
  if (gr) return Wn;
  gr = 1;
  var a = Up(), n = /* @__PURE__ */ ko(), i;
  try {
    i = /** @type {{ __proto__?: typeof Array.prototype }} */
    [].__proto__ === Array.prototype;
  } catch (c) {
    if (!c || typeof c != "object" || !("code" in c) || c.code !== "ERR_PROTO_ACCESS")
      throw c;
  }
  var e = !!i && n && n(
    Object.prototype,
    /** @type {keyof typeof Object.prototype} */
    "__proto__"
  ), t = Object, r = t.getPrototypeOf;
  return Wn = e && typeof e.get == "function" ? a([e.get]) : typeof r == "function" ? (
    /** @type {import('./get')} */
    function(l) {
      return r(l == null ? l : t(l));
    }
  ) : !1, Wn;
}
var Gn, yr;
function Hp() {
  if (yr) return Gn;
  yr = 1;
  var a = So(), n = jo(), i = /* @__PURE__ */ Np();
  return Gn = a ? function(t) {
    return a(t);
  } : n ? function(t) {
    if (!t || typeof t != "object" && typeof t != "function")
      throw new TypeError("getProto: not an object");
    return n(t);
  } : i ? function(t) {
    return i(t);
  } : null, Gn;
}
var Kn, Er;
function Fi() {
  if (Er) return Kn;
  Er = 1;
  var a = Function.prototype.call, n = Object.prototype.hasOwnProperty, i = Ja();
  return Kn = i.call(a, n), Kn;
}
var Vn, Cr;
function Ip() {
  if (Cr) return Vn;
  Cr = 1;
  var a, n = /* @__PURE__ */ Do(), i = /* @__PURE__ */ gp(), e = /* @__PURE__ */ yp(), t = /* @__PURE__ */ Ep(), r = /* @__PURE__ */ Cp(), c = /* @__PURE__ */ wp(), l = /* @__PURE__ */ Ai(), m = /* @__PURE__ */ Ap(), s = /* @__PURE__ */ Bp(), o = /* @__PURE__ */ Fp(), f = /* @__PURE__ */ _p(), p = /* @__PURE__ */ Dp(), v = /* @__PURE__ */ kp(), u = /* @__PURE__ */ Rp(), d = /* @__PURE__ */ jp(), x = Function, b = function(ne) {
    try {
      return x('"use strict"; return (' + ne + ").constructor;")();
    } catch {
    }
  }, h = /* @__PURE__ */ ko(), g = /* @__PURE__ */ Op(), y = function() {
    throw new l();
  }, B = h ? (function() {
    try {
      return arguments.callee, y;
    } catch {
      try {
        return h(arguments, "callee").get;
      } catch {
        return y;
      }
    }
  })() : y, E = qp()(), C = Hp(), k = jo(), z = So(), A = To(), D = Bi(), j = {}, T = typeof Uint8Array > "u" || !C ? a : C(Uint8Array), N = {
    __proto__: null,
    "%AggregateError%": typeof AggregateError > "u" ? a : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer > "u" ? a : ArrayBuffer,
    "%ArrayIteratorPrototype%": E && C ? C([][Symbol.iterator]()) : a,
    "%AsyncFromSyncIteratorPrototype%": a,
    "%AsyncFunction%": j,
    "%AsyncGenerator%": j,
    "%AsyncGeneratorFunction%": j,
    "%AsyncIteratorPrototype%": j,
    "%Atomics%": typeof Atomics > "u" ? a : Atomics,
    "%BigInt%": typeof BigInt > "u" ? a : BigInt,
    "%BigInt64Array%": typeof BigInt64Array > "u" ? a : BigInt64Array,
    "%BigUint64Array%": typeof BigUint64Array > "u" ? a : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": typeof DataView > "u" ? a : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": i,
    "%eval%": eval,
    // eslint-disable-line no-eval
    "%EvalError%": e,
    "%Float16Array%": typeof Float16Array > "u" ? a : Float16Array,
    "%Float32Array%": typeof Float32Array > "u" ? a : Float32Array,
    "%Float64Array%": typeof Float64Array > "u" ? a : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? a : FinalizationRegistry,
    "%Function%": x,
    "%GeneratorFunction%": j,
    "%Int8Array%": typeof Int8Array > "u" ? a : Int8Array,
    "%Int16Array%": typeof Int16Array > "u" ? a : Int16Array,
    "%Int32Array%": typeof Int32Array > "u" ? a : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": E && C ? C(C([][Symbol.iterator]())) : a,
    "%JSON%": typeof JSON == "object" ? JSON : a,
    "%Map%": typeof Map > "u" ? a : Map,
    "%MapIteratorPrototype%": typeof Map > "u" || !E || !C ? a : C((/* @__PURE__ */ new Map())[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": n,
    "%Object.getOwnPropertyDescriptor%": h,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise > "u" ? a : Promise,
    "%Proxy%": typeof Proxy > "u" ? a : Proxy,
    "%RangeError%": t,
    "%ReferenceError%": r,
    "%Reflect%": typeof Reflect > "u" ? a : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set > "u" ? a : Set,
    "%SetIteratorPrototype%": typeof Set > "u" || !E || !C ? a : C((/* @__PURE__ */ new Set())[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? a : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": E && C ? C(""[Symbol.iterator]()) : a,
    "%Symbol%": E ? Symbol : a,
    "%SyntaxError%": c,
    "%ThrowTypeError%": B,
    "%TypedArray%": T,
    "%TypeError%": l,
    "%Uint8Array%": typeof Uint8Array > "u" ? a : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? a : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array > "u" ? a : Uint16Array,
    "%Uint32Array%": typeof Uint32Array > "u" ? a : Uint32Array,
    "%URIError%": m,
    "%WeakMap%": typeof WeakMap > "u" ? a : WeakMap,
    "%WeakRef%": typeof WeakRef > "u" ? a : WeakRef,
    "%WeakSet%": typeof WeakSet > "u" ? a : WeakSet,
    "%Function.prototype.call%": D,
    "%Function.prototype.apply%": A,
    "%Object.defineProperty%": g,
    "%Object.getPrototypeOf%": k,
    "%Math.abs%": s,
    "%Math.floor%": o,
    "%Math.max%": f,
    "%Math.min%": p,
    "%Math.pow%": v,
    "%Math.round%": u,
    "%Math.sign%": d,
    "%Reflect.getPrototypeOf%": z
  };
  if (C)
    try {
      null.error;
    } catch (ne) {
      var $ = C(C(ne));
      N["%Error.prototype%"] = $;
    }
  var _ = function ne(G) {
    var ie;
    if (G === "%AsyncFunction%")
      ie = b("async function () {}");
    else if (G === "%GeneratorFunction%")
      ie = b("function* () {}");
    else if (G === "%AsyncGeneratorFunction%")
      ie = b("async function* () {}");
    else if (G === "%AsyncGenerator%") {
      var Y = ne("%AsyncGeneratorFunction%");
      Y && (ie = Y.prototype);
    } else if (G === "%AsyncIteratorPrototype%") {
      var X = ne("%AsyncGenerator%");
      X && C && (ie = C(X.prototype));
    }
    return N[G] = ie, ie;
  }, P = {
    __proto__: null,
    "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
    "%ArrayPrototype%": ["Array", "prototype"],
    "%ArrayProto_entries%": ["Array", "prototype", "entries"],
    "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
    "%ArrayProto_keys%": ["Array", "prototype", "keys"],
    "%ArrayProto_values%": ["Array", "prototype", "values"],
    "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
    "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
    "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
    "%BooleanPrototype%": ["Boolean", "prototype"],
    "%DataViewPrototype%": ["DataView", "prototype"],
    "%DatePrototype%": ["Date", "prototype"],
    "%ErrorPrototype%": ["Error", "prototype"],
    "%EvalErrorPrototype%": ["EvalError", "prototype"],
    "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
    "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
    "%FunctionPrototype%": ["Function", "prototype"],
    "%Generator%": ["GeneratorFunction", "prototype"],
    "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
    "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
    "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
    "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
    "%JSONParse%": ["JSON", "parse"],
    "%JSONStringify%": ["JSON", "stringify"],
    "%MapPrototype%": ["Map", "prototype"],
    "%NumberPrototype%": ["Number", "prototype"],
    "%ObjectPrototype%": ["Object", "prototype"],
    "%ObjProto_toString%": ["Object", "prototype", "toString"],
    "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
    "%PromisePrototype%": ["Promise", "prototype"],
    "%PromiseProto_then%": ["Promise", "prototype", "then"],
    "%Promise_all%": ["Promise", "all"],
    "%Promise_reject%": ["Promise", "reject"],
    "%Promise_resolve%": ["Promise", "resolve"],
    "%RangeErrorPrototype%": ["RangeError", "prototype"],
    "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
    "%RegExpPrototype%": ["RegExp", "prototype"],
    "%SetPrototype%": ["Set", "prototype"],
    "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
    "%StringPrototype%": ["String", "prototype"],
    "%SymbolPrototype%": ["Symbol", "prototype"],
    "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
    "%TypedArrayPrototype%": ["TypedArray", "prototype"],
    "%TypeErrorPrototype%": ["TypeError", "prototype"],
    "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
    "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
    "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
    "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
    "%URIErrorPrototype%": ["URIError", "prototype"],
    "%WeakMapPrototype%": ["WeakMap", "prototype"],
    "%WeakSetPrototype%": ["WeakSet", "prototype"]
  }, O = Ja(), H = /* @__PURE__ */ Fi(), L = O.call(D, Array.prototype.concat), w = O.call(A, Array.prototype.splice), R = O.call(D, String.prototype.replace), q = O.call(D, String.prototype.slice), S = O.call(D, RegExp.prototype.exec), M = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, I = /\\(\\)?/g, K = function(G) {
    var ie = q(G, 0, 1), Y = q(G, -1);
    if (ie === "%" && Y !== "%")
      throw new c("invalid intrinsic syntax, expected closing `%`");
    if (Y === "%" && ie !== "%")
      throw new c("invalid intrinsic syntax, expected opening `%`");
    var X = [];
    return R(G, M, function(J, fe, te, be) {
      X[X.length] = te ? R(be, I, "$1") : fe || J;
    }), X;
  }, W = function(G, ie) {
    var Y = G, X;
    if (H(P, Y) && (X = P[Y], Y = "%" + X[0] + "%"), H(N, Y)) {
      var J = N[Y];
      if (J === j && (J = _(Y)), typeof J > "u" && !ie)
        throw new l("intrinsic " + G + " exists, but is not available. Please file an issue!");
      return {
        alias: X,
        name: Y,
        value: J
      };
    }
    throw new c("intrinsic " + G + " does not exist!");
  };
  return Vn = function(G, ie) {
    if (typeof G != "string" || G.length === 0)
      throw new l("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && typeof ie != "boolean")
      throw new l('"allowMissing" argument must be a boolean');
    if (S(/^%?[^%]*%?$/, G) === null)
      throw new c("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var Y = K(G), X = Y.length > 0 ? Y[0] : "", J = W("%" + X + "%", ie), fe = J.name, te = J.value, be = !1, ge = J.alias;
    ge && (X = ge[0], w(Y, L([0, 1], ge)));
    for (var Ce = 1, me = !0; Ce < Y.length; Ce += 1) {
      var ee = Y[Ce], se = q(ee, 0, 1), ue = q(ee, -1);
      if ((se === '"' || se === "'" || se === "`" || ue === '"' || ue === "'" || ue === "`") && se !== ue)
        throw new c("property names with quotes must have matching quotes");
      if ((ee === "constructor" || !me) && (be = !0), X += "." + ee, fe = "%" + X + "%", H(N, fe))
        te = N[fe];
      else if (te != null) {
        if (!(ee in te)) {
          if (!ie)
            throw new l("base intrinsic for " + G + " exists, but the property is not available.");
          return;
        }
        if (h && Ce + 1 >= Y.length) {
          var ye = h(te, ee);
          me = !!ye, me && "get" in ye && !("originalValue" in ye.get) ? te = ye.get : te = te[ee];
        } else
          me = H(te, ee), te = te[ee];
        me && !be && (N[fe] = te);
      }
    }
    return te;
  }, Vn;
}
var Xn, wr;
function $p() {
  if (wr) return Xn;
  wr = 1;
  var a = Ro();
  return Xn = function() {
    return a() && !!Symbol.toStringTag;
  }, Xn;
}
var Yn, Ar;
function Mp() {
  if (Ar) return Yn;
  Ar = 1;
  var a = /* @__PURE__ */ Ip(), n = a("%Object.defineProperty%", !0), i = $p()(), e = /* @__PURE__ */ Fi(), t = /* @__PURE__ */ Ai(), r = i ? Symbol.toStringTag : null;
  return Yn = function(l, m) {
    var s = arguments.length > 2 && !!arguments[2] && arguments[2].force, o = arguments.length > 2 && !!arguments[2] && arguments[2].nonConfigurable;
    if (typeof s < "u" && typeof s != "boolean" || typeof o < "u" && typeof o != "boolean")
      throw new t("if provided, the `overrideIfSet` and `nonConfigurable` options must be booleans");
    r && (s || !e(l, r)) && (n ? n(l, r, {
      configurable: !o,
      enumerable: !1,
      value: m,
      writable: !1
    }) : l[r] = m);
  }, Yn;
}
var Jn, Br;
function Wp() {
  return Br || (Br = 1, Jn = function(a, n) {
    return Object.keys(n).forEach(function(i) {
      a[i] = a[i] || n[i];
    }), a;
  }), Jn;
}
var Zn, Fr;
function Gp() {
  if (Fr) return Zn;
  Fr = 1;
  var a = up(), n = Se, i = Ee, e = gi, t = yi, r = Wa.parse, c = Z, l = pe.Stream, m = so, s = fp(), o = bp(), f = /* @__PURE__ */ Mp(), p = /* @__PURE__ */ Fi(), v = Wp();
  function u(d) {
    if (!(this instanceof u))
      return new u(d);
    this._overheadLength = 0, this._valueLength = 0, this._valuesToMeasure = [], a.call(this), d = d || {};
    for (var x in d)
      this[x] = d[x];
  }
  return n.inherits(u, a), u.LINE_BREAK = `\r
`, u.DEFAULT_CONTENT_TYPE = "application/octet-stream", u.prototype.append = function(d, x, b) {
    b = b || {}, typeof b == "string" && (b = { filename: b });
    var h = a.prototype.append.bind(this);
    if ((typeof x == "number" || x == null) && (x = String(x)), Array.isArray(x)) {
      this._error(new Error("Arrays are not supported."));
      return;
    }
    var g = this._multiPartHeader(d, x, b), y = this._multiPartFooter();
    h(g), h(x), h(y), this._trackLength(g, x, b);
  }, u.prototype._trackLength = function(d, x, b) {
    var h = 0;
    b.knownLength != null ? h += Number(b.knownLength) : Buffer.isBuffer(x) ? h = x.length : typeof x == "string" && (h = Buffer.byteLength(x)), this._valueLength += h, this._overheadLength += Buffer.byteLength(d) + u.LINE_BREAK.length, !(!x || !x.path && !(x.readable && p(x, "httpVersion")) && !(x instanceof l)) && (b.knownLength || this._valuesToMeasure.push(x));
  }, u.prototype._lengthRetriever = function(d, x) {
    p(d, "fd") ? d.end != null && d.end != 1 / 0 && d.start != null ? x(null, d.end + 1 - (d.start ? d.start : 0)) : c.stat(d.path, function(b, h) {
      if (b) {
        x(b);
        return;
      }
      var g = h.size - (d.start ? d.start : 0);
      x(null, g);
    }) : p(d, "httpVersion") ? x(null, Number(d.headers["content-length"])) : p(d, "httpModule") ? (d.on("response", function(b) {
      d.pause(), x(null, Number(b.headers["content-length"]));
    }), d.resume()) : x("Unknown stream");
  }, u.prototype._multiPartHeader = function(d, x, b) {
    if (typeof b.header == "string")
      return b.header;
    var h = this._getContentDisposition(x, b), g = this._getContentType(x, b), y = "", B = {
      // add custom disposition as third element or keep it two elements if not
      "Content-Disposition": ["form-data", 'name="' + d + '"'].concat(h || []),
      // if no content type. allow it to be empty array
      "Content-Type": [].concat(g || [])
    };
    typeof b.header == "object" && v(B, b.header);
    var E;
    for (var C in B)
      if (p(B, C)) {
        if (E = B[C], E == null)
          continue;
        Array.isArray(E) || (E = [E]), E.length && (y += C + ": " + E.join("; ") + u.LINE_BREAK);
      }
    return "--" + this.getBoundary() + u.LINE_BREAK + y + u.LINE_BREAK;
  }, u.prototype._getContentDisposition = function(d, x) {
    var b;
    if (typeof x.filepath == "string" ? b = i.normalize(x.filepath).replace(/\\/g, "/") : x.filename || d && (d.name || d.path) ? b = i.basename(x.filename || d && (d.name || d.path)) : d && d.readable && p(d, "httpVersion") && (b = i.basename(d.client._httpMessage.path || "")), b)
      return 'filename="' + b + '"';
  }, u.prototype._getContentType = function(d, x) {
    var b = x.contentType;
    return !b && d && d.name && (b = s.lookup(d.name)), !b && d && d.path && (b = s.lookup(d.path)), !b && d && d.readable && p(d, "httpVersion") && (b = d.headers["content-type"]), !b && (x.filepath || x.filename) && (b = s.lookup(x.filepath || x.filename)), !b && d && typeof d == "object" && (b = u.DEFAULT_CONTENT_TYPE), b;
  }, u.prototype._multiPartFooter = function() {
    return (function(d) {
      var x = u.LINE_BREAK, b = this._streams.length === 0;
      b && (x += this._lastBoundary()), d(x);
    }).bind(this);
  }, u.prototype._lastBoundary = function() {
    return "--" + this.getBoundary() + "--" + u.LINE_BREAK;
  }, u.prototype.getHeaders = function(d) {
    var x, b = {
      "content-type": "multipart/form-data; boundary=" + this.getBoundary()
    };
    for (x in d)
      p(d, x) && (b[x.toLowerCase()] = d[x]);
    return b;
  }, u.prototype.setBoundary = function(d) {
    if (typeof d != "string")
      throw new TypeError("FormData boundary must be a string");
    this._boundary = d;
  }, u.prototype.getBoundary = function() {
    return this._boundary || this._generateBoundary(), this._boundary;
  }, u.prototype.getBuffer = function() {
    for (var d = new Buffer.alloc(0), x = this.getBoundary(), b = 0, h = this._streams.length; b < h; b++)
      typeof this._streams[b] != "function" && (Buffer.isBuffer(this._streams[b]) ? d = Buffer.concat([d, this._streams[b]]) : d = Buffer.concat([d, Buffer.from(this._streams[b])]), (typeof this._streams[b] != "string" || this._streams[b].substring(2, x.length + 2) !== x) && (d = Buffer.concat([d, Buffer.from(u.LINE_BREAK)])));
    return Buffer.concat([d, Buffer.from(this._lastBoundary())]);
  }, u.prototype._generateBoundary = function() {
    this._boundary = "--------------------------" + m.randomBytes(12).toString("hex");
  }, u.prototype.getLengthSync = function() {
    var d = this._overheadLength + this._valueLength;
    return this._streams.length && (d += this._lastBoundary().length), this.hasKnownLength() || this._error(new Error("Cannot calculate proper length in synchronous way.")), d;
  }, u.prototype.hasKnownLength = function() {
    var d = !0;
    return this._valuesToMeasure.length && (d = !1), d;
  }, u.prototype.getLength = function(d) {
    var x = this._overheadLength + this._valueLength;
    if (this._streams.length && (x += this._lastBoundary().length), !this._valuesToMeasure.length) {
      process.nextTick(d.bind(this, null, x));
      return;
    }
    o.parallel(this._valuesToMeasure, this._lengthRetriever, function(b, h) {
      if (b) {
        d(b);
        return;
      }
      h.forEach(function(g) {
        x += g;
      }), d(null, x);
    });
  }, u.prototype.submit = function(d, x) {
    var b, h, g = { method: "post" };
    return typeof d == "string" ? (d = r(d), h = v({
      port: d.port,
      path: d.pathname,
      host: d.hostname,
      protocol: d.protocol
    }, g)) : (h = v(d, g), h.port || (h.port = h.protocol === "https:" ? 443 : 80)), h.headers = this.getHeaders(d.headers), h.protocol === "https:" ? b = t.request(h) : b = e.request(h), this.getLength((function(y, B) {
      if (y && y !== "Unknown stream") {
        this._error(y);
        return;
      }
      if (B && b.setHeader("Content-Length", B), this.pipe(b), x) {
        var E, C = function(k, z) {
          return b.removeListener("error", C), b.removeListener("response", E), x.call(this, k, z);
        };
        E = C.bind(this, null), b.on("error", C), b.on("response", E);
      }
    }).bind(this)), b;
  }, u.prototype._error = function(d) {
    this.error || (this.error = d, this.pause(), this.emit("error", d));
  }, u.prototype.toString = function() {
    return "[object FormData]";
  }, f(u.prototype, "FormData"), Zn = u, Zn;
}
var Kp = Gp();
const Oo = /* @__PURE__ */ Ga(Kp);
function mi(a) {
  return F.isPlainObject(a) || F.isArray(a);
}
function qo(a) {
  return F.endsWith(a, "[]") ? a.slice(0, -2) : a;
}
function _r(a, n, i) {
  return a ? a.concat(n).map(function(t, r) {
    return t = qo(t), !i && r ? "[" + t + "]" : t;
  }).join(i ? "." : "") : n;
}
function Vp(a) {
  return F.isArray(a) && !a.some(mi);
}
const Xp = F.toFlatObject(F, {}, null, function(n) {
  return /^is[A-Z]/.test(n);
});
function Za(a, n, i) {
  if (!F.isObject(a))
    throw new TypeError("target must be an object");
  n = n || new (Oo || FormData)(), i = F.toFlatObject(i, {
    metaTokens: !0,
    dots: !1,
    indexes: !1
  }, !1, function(d, x) {
    return !F.isUndefined(x[d]);
  });
  const e = i.metaTokens, t = i.visitor || o, r = i.dots, c = i.indexes, m = (i.Blob || typeof Blob < "u" && Blob) && F.isSpecCompliantForm(n);
  if (!F.isFunction(t))
    throw new TypeError("visitor must be a function");
  function s(u) {
    if (u === null) return "";
    if (F.isDate(u))
      return u.toISOString();
    if (F.isBoolean(u))
      return u.toString();
    if (!m && F.isBlob(u))
      throw new U("Blob is not supported. Use a Buffer instead.");
    return F.isArrayBuffer(u) || F.isTypedArray(u) ? m && typeof Blob == "function" ? new Blob([u]) : Buffer.from(u) : u;
  }
  function o(u, d, x) {
    let b = u;
    if (u && !x && typeof u == "object") {
      if (F.endsWith(d, "{}"))
        d = e ? d : d.slice(0, -2), u = JSON.stringify(u);
      else if (F.isArray(u) && Vp(u) || (F.isFileList(u) || F.endsWith(d, "[]")) && (b = F.toArray(u)))
        return d = qo(d), b.forEach(function(g, y) {
          !(F.isUndefined(g) || g === null) && n.append(
            // eslint-disable-next-line no-nested-ternary
            c === !0 ? _r([d], y, r) : c === null ? d : d + "[]",
            s(g)
          );
        }), !1;
    }
    return mi(u) ? !0 : (n.append(_r(x, d, r), s(u)), !1);
  }
  const f = [], p = Object.assign(Xp, {
    defaultVisitor: o,
    convertValue: s,
    isVisitable: mi
  });
  function v(u, d) {
    if (!F.isUndefined(u)) {
      if (f.indexOf(u) !== -1)
        throw Error("Circular reference detected in " + d.join("."));
      f.push(u), F.forEach(u, function(b, h) {
        (!(F.isUndefined(b) || b === null) && t.call(
          n,
          b,
          F.isString(h) ? h.trim() : h,
          d,
          p
        )) === !0 && v(b, d ? d.concat(h) : [h]);
      }), f.pop();
    }
  }
  if (!F.isObject(a))
    throw new TypeError("data must be an object");
  return v(a), n;
}
function Dr(a) {
  const n = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(a).replace(/[!'()~]|%20|%00/g, function(e) {
    return n[e];
  });
}
function Po(a, n) {
  this._pairs = [], a && Za(a, this, n);
}
const zo = Po.prototype;
zo.append = function(n, i) {
  this._pairs.push([n, i]);
};
zo.toString = function(n) {
  const i = n ? function(e) {
    return n.call(this, e, Dr);
  } : Dr;
  return this._pairs.map(function(t) {
    return i(t[0]) + "=" + i(t[1]);
  }, "").join("&");
};
function Yp(a) {
  return encodeURIComponent(a).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function _i(a, n, i) {
  if (!n)
    return a;
  const e = i && i.encode || Yp, t = F.isFunction(i) ? {
    serialize: i
  } : i, r = t && t.serialize;
  let c;
  if (r ? c = r(n, t) : c = F.isURLSearchParams(n) ? n.toString() : new Po(n, t).toString(e), c) {
    const l = a.indexOf("#");
    l !== -1 && (a = a.slice(0, l)), a += (a.indexOf("?") === -1 ? "?" : "&") + c;
  }
  return a;
}
class kr {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(n, i, e) {
    return this.handlers.push({
      fulfilled: n,
      rejected: i,
      synchronous: e ? e.synchronous : !1,
      runWhen: e ? e.runWhen : null
    }), this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(n) {
    this.handlers[n] && (this.handlers[n] = null);
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = []);
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(n) {
    F.forEach(this.handlers, function(e) {
      e !== null && n(e);
    });
  }
}
const Di = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1
}, Jp = Wa.URLSearchParams, Qn = "abcdefghijklmnopqrstuvwxyz", Rr = "0123456789", Lo = {
  DIGIT: Rr,
  ALPHA: Qn,
  ALPHA_DIGIT: Qn + Qn.toUpperCase() + Rr
}, Zp = (a = 16, n = Lo.ALPHA_DIGIT) => {
  let i = "";
  const { length: e } = n, t = new Uint32Array(a);
  so.randomFillSync(t);
  for (let r = 0; r < a; r++)
    i += n[t[r] % e];
  return i;
}, Qp = {
  isNode: !0,
  classes: {
    URLSearchParams: Jp,
    FormData: Oo,
    Blob: typeof Blob < "u" && Blob || null
  },
  ALPHABET: Lo,
  generateString: Zp,
  protocols: ["http", "https", "file", "data"]
}, ki = typeof window < "u" && typeof document < "u", vi = typeof navigator == "object" && navigator || void 0, e0 = ki && (!vi || ["ReactNative", "NativeScript", "NS"].indexOf(vi.product) < 0), a0 = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", n0 = ki && window.location.href || "http://localhost", i0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ki,
  hasStandardBrowserEnv: e0,
  hasStandardBrowserWebWorkerEnv: a0,
  navigator: vi,
  origin: n0
}, Symbol.toStringTag, { value: "Module" })), Q = {
  ...i0,
  ...Qp
};
function t0(a, n) {
  return Za(a, new Q.classes.URLSearchParams(), {
    visitor: function(i, e, t, r) {
      return Q.isNode && F.isBuffer(i) ? (this.append(e, i.toString("base64")), !1) : r.defaultVisitor.apply(this, arguments);
    },
    ...n
  });
}
function r0(a) {
  return F.matchAll(/\w+|\[(\w*)]/g, a).map((n) => n[0] === "[]" ? "" : n[1] || n[0]);
}
function o0(a) {
  const n = {}, i = Object.keys(a);
  let e;
  const t = i.length;
  let r;
  for (e = 0; e < t; e++)
    r = i[e], n[r] = a[r];
  return n;
}
function Uo(a) {
  function n(i, e, t, r) {
    let c = i[r++];
    if (c === "__proto__") return !0;
    const l = Number.isFinite(+c), m = r >= i.length;
    return c = !c && F.isArray(t) ? t.length : c, m ? (F.hasOwnProp(t, c) ? t[c] = [t[c], e] : t[c] = e, !l) : ((!t[c] || !F.isObject(t[c])) && (t[c] = []), n(i, e, t[c], r) && F.isArray(t[c]) && (t[c] = o0(t[c])), !l);
  }
  if (F.isFormData(a) && F.isFunction(a.entries)) {
    const i = {};
    return F.forEachEntry(a, (e, t) => {
      n(r0(e), t, i, 0);
    }), i;
  }
  return null;
}
function s0(a, n, i) {
  if (F.isString(a))
    try {
      return (n || JSON.parse)(a), F.trim(a);
    } catch (e) {
      if (e.name !== "SyntaxError")
        throw e;
    }
  return (i || JSON.stringify)(a);
}
const Je = {
  transitional: Di,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [function(n, i) {
    const e = i.getContentType() || "", t = e.indexOf("application/json") > -1, r = F.isObject(n);
    if (r && F.isHTMLForm(n) && (n = new FormData(n)), F.isFormData(n))
      return t ? JSON.stringify(Uo(n)) : n;
    if (F.isArrayBuffer(n) || F.isBuffer(n) || F.isStream(n) || F.isFile(n) || F.isBlob(n) || F.isReadableStream(n))
      return n;
    if (F.isArrayBufferView(n))
      return n.buffer;
    if (F.isURLSearchParams(n))
      return i.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), n.toString();
    let l;
    if (r) {
      if (e.indexOf("application/x-www-form-urlencoded") > -1)
        return t0(n, this.formSerializer).toString();
      if ((l = F.isFileList(n)) || e.indexOf("multipart/form-data") > -1) {
        const m = this.env && this.env.FormData;
        return Za(
          l ? { "files[]": n } : n,
          m && new m(),
          this.formSerializer
        );
      }
    }
    return r || t ? (i.setContentType("application/json", !1), s0(n)) : n;
  }],
  transformResponse: [function(n) {
    const i = this.transitional || Je.transitional, e = i && i.forcedJSONParsing, t = this.responseType === "json";
    if (F.isResponse(n) || F.isReadableStream(n))
      return n;
    if (n && F.isString(n) && (e && !this.responseType || t)) {
      const c = !(i && i.silentJSONParsing) && t;
      try {
        return JSON.parse(n, this.parseReviver);
      } catch (l) {
        if (c)
          throw l.name === "SyntaxError" ? U.from(l, U.ERR_BAD_RESPONSE, this, null, this.response) : l;
      }
    }
    return n;
  }],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: Q.classes.FormData,
    Blob: Q.classes.Blob
  },
  validateStatus: function(n) {
    return n >= 200 && n < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
F.forEach(["delete", "get", "head", "post", "put", "patch"], (a) => {
  Je.headers[a] = {};
});
const c0 = F.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), p0 = (a) => {
  const n = {};
  let i, e, t;
  return a && a.split(`
`).forEach(function(c) {
    t = c.indexOf(":"), i = c.substring(0, t).trim().toLowerCase(), e = c.substring(t + 1).trim(), !(!i || n[i] && c0[i]) && (i === "set-cookie" ? n[i] ? n[i].push(e) : n[i] = [e] : n[i] = n[i] ? n[i] + ", " + e : e);
  }), n;
}, Sr = /* @__PURE__ */ Symbol("internals");
function $e(a) {
  return a && String(a).trim().toLowerCase();
}
function Na(a) {
  return a === !1 || a == null ? a : F.isArray(a) ? a.map(Na) : String(a);
}
function l0(a) {
  const n = /* @__PURE__ */ Object.create(null), i = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let e;
  for (; e = i.exec(a); )
    n[e[1]] = e[2];
  return n;
}
const u0 = (a) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(a.trim());
function ei(a, n, i, e, t) {
  if (F.isFunction(e))
    return e.call(this, n, i);
  if (t && (n = i), !!F.isString(n)) {
    if (F.isString(e))
      return n.indexOf(e) !== -1;
    if (F.isRegExp(e))
      return e.test(n);
  }
}
function x0(a) {
  return a.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (n, i, e) => i.toUpperCase() + e);
}
function d0(a, n) {
  const i = F.toCamelCase(" " + n);
  ["get", "set", "has"].forEach((e) => {
    Object.defineProperty(a, e + i, {
      value: function(t, r, c) {
        return this[e].call(this, n, t, r, c);
      },
      configurable: !0
    });
  });
}
let ce = class {
  constructor(n) {
    n && this.set(n);
  }
  set(n, i, e) {
    const t = this;
    function r(l, m, s) {
      const o = $e(m);
      if (!o)
        throw new Error("header name must be a non-empty string");
      const f = F.findKey(t, o);
      (!f || t[f] === void 0 || s === !0 || s === void 0 && t[f] !== !1) && (t[f || m] = Na(l));
    }
    const c = (l, m) => F.forEach(l, (s, o) => r(s, o, m));
    if (F.isPlainObject(n) || n instanceof this.constructor)
      c(n, i);
    else if (F.isString(n) && (n = n.trim()) && !u0(n))
      c(p0(n), i);
    else if (F.isObject(n) && F.isIterable(n)) {
      let l = {}, m, s;
      for (const o of n) {
        if (!F.isArray(o))
          throw TypeError("Object iterator must return a key-value pair");
        l[s = o[0]] = (m = l[s]) ? F.isArray(m) ? [...m, o[1]] : [m, o[1]] : o[1];
      }
      c(l, i);
    } else
      n != null && r(i, n, e);
    return this;
  }
  get(n, i) {
    if (n = $e(n), n) {
      const e = F.findKey(this, n);
      if (e) {
        const t = this[e];
        if (!i)
          return t;
        if (i === !0)
          return l0(t);
        if (F.isFunction(i))
          return i.call(this, t, e);
        if (F.isRegExp(i))
          return i.exec(t);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(n, i) {
    if (n = $e(n), n) {
      const e = F.findKey(this, n);
      return !!(e && this[e] !== void 0 && (!i || ei(this, this[e], e, i)));
    }
    return !1;
  }
  delete(n, i) {
    const e = this;
    let t = !1;
    function r(c) {
      if (c = $e(c), c) {
        const l = F.findKey(e, c);
        l && (!i || ei(e, e[l], l, i)) && (delete e[l], t = !0);
      }
    }
    return F.isArray(n) ? n.forEach(r) : r(n), t;
  }
  clear(n) {
    const i = Object.keys(this);
    let e = i.length, t = !1;
    for (; e--; ) {
      const r = i[e];
      (!n || ei(this, this[r], r, n, !0)) && (delete this[r], t = !0);
    }
    return t;
  }
  normalize(n) {
    const i = this, e = {};
    return F.forEach(this, (t, r) => {
      const c = F.findKey(e, r);
      if (c) {
        i[c] = Na(t), delete i[r];
        return;
      }
      const l = n ? x0(r) : String(r).trim();
      l !== r && delete i[r], i[l] = Na(t), e[l] = !0;
    }), this;
  }
  concat(...n) {
    return this.constructor.concat(this, ...n);
  }
  toJSON(n) {
    const i = /* @__PURE__ */ Object.create(null);
    return F.forEach(this, (e, t) => {
      e != null && e !== !1 && (i[t] = n && F.isArray(e) ? e.join(", ") : e);
    }), i;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([n, i]) => n + ": " + i).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(n) {
    return n instanceof this ? n : new this(n);
  }
  static concat(n, ...i) {
    const e = new this(n);
    return i.forEach((t) => e.set(t)), e;
  }
  static accessor(n) {
    const e = (this[Sr] = this[Sr] = {
      accessors: {}
    }).accessors, t = this.prototype;
    function r(c) {
      const l = $e(c);
      e[l] || (d0(t, c), e[l] = !0);
    }
    return F.isArray(n) ? n.forEach(r) : r(n), this;
  }
};
ce.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]);
F.reduceDescriptors(ce.prototype, ({ value: a }, n) => {
  let i = n[0].toUpperCase() + n.slice(1);
  return {
    get: () => a,
    set(e) {
      this[i] = e;
    }
  };
});
F.freezeMethods(ce);
function ai(a, n) {
  const i = this || Je, e = n || i, t = ce.from(e.headers);
  let r = e.data;
  return F.forEach(a, function(l) {
    r = l.call(i, r, t.normalize(), n ? n.status : void 0);
  }), t.normalize(), r;
}
function No(a) {
  return !!(a && a.__CANCEL__);
}
let ke = class extends U {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(n, i, e) {
    super(n ?? "canceled", U.ERR_CANCELED, i, e), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function Pe(a, n, i) {
  const e = i.config.validateStatus;
  !i.status || !e || e(i.status) ? a(i) : n(new U(
    "Request failed with status code " + i.status,
    [U.ERR_BAD_REQUEST, U.ERR_BAD_RESPONSE][Math.floor(i.status / 100) - 4],
    i.config,
    i.request,
    i
  ));
}
function f0(a) {
  return /^([a-z][a-z\d+\-.]*:)?\/\//i.test(a);
}
function m0(a, n) {
  return n ? a.replace(/\/?\/$/, "") + "/" + n.replace(/^\/+/, "") : a;
}
function Ri(a, n, i) {
  let e = !f0(n);
  return a && (e || i == !1) ? m0(a, n) : n;
}
var ni = {}, jr;
function v0() {
  if (jr) return ni;
  jr = 1;
  var a = Wa.parse, n = {
    ftp: 21,
    gopher: 70,
    http: 80,
    https: 443,
    ws: 80,
    wss: 443
  }, i = String.prototype.endsWith || function(c) {
    return c.length <= this.length && this.indexOf(c, this.length - c.length) !== -1;
  };
  function e(c) {
    var l = typeof c == "string" ? a(c) : c || {}, m = l.protocol, s = l.host, o = l.port;
    if (typeof s != "string" || !s || typeof m != "string" || (m = m.split(":", 1)[0], s = s.replace(/:\d*$/, ""), o = parseInt(o) || n[m] || 0, !t(s, o)))
      return "";
    var f = r("npm_config_" + m + "_proxy") || r(m + "_proxy") || r("npm_config_proxy") || r("all_proxy");
    return f && f.indexOf("://") === -1 && (f = m + "://" + f), f;
  }
  function t(c, l) {
    var m = (r("npm_config_no_proxy") || r("no_proxy")).toLowerCase();
    return m ? m === "*" ? !1 : m.split(/[,\s]/).every(function(s) {
      if (!s)
        return !0;
      var o = s.match(/^(.+):(\d+)$/), f = o ? o[1] : s, p = o ? parseInt(o[2]) : 0;
      return p && p !== l ? !0 : /^[.*]/.test(f) ? (f.charAt(0) === "*" && (f = f.slice(1)), !i.call(c, f)) : c !== f;
    }) : !0;
  }
  function r(c) {
    return process.env[c.toLowerCase()] || process.env[c.toUpperCase()] || "";
  }
  return ni.getProxyForUrl = e, ni;
}
var h0 = v0();
const b0 = /* @__PURE__ */ Ga(h0);
var Ze = { exports: {} }, Qe = { exports: {} }, ea = { exports: {} }, ii, Tr;
function g0() {
  if (Tr) return ii;
  Tr = 1;
  var a = 1e3, n = a * 60, i = n * 60, e = i * 24, t = e * 7, r = e * 365.25;
  ii = function(o, f) {
    f = f || {};
    var p = typeof o;
    if (p === "string" && o.length > 0)
      return c(o);
    if (p === "number" && isFinite(o))
      return f.long ? m(o) : l(o);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(o)
    );
  };
  function c(o) {
    if (o = String(o), !(o.length > 100)) {
      var f = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        o
      );
      if (f) {
        var p = parseFloat(f[1]), v = (f[2] || "ms").toLowerCase();
        switch (v) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return p * r;
          case "weeks":
          case "week":
          case "w":
            return p * t;
          case "days":
          case "day":
          case "d":
            return p * e;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return p * i;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return p * n;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return p * a;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return p;
          default:
            return;
        }
      }
    }
  }
  function l(o) {
    var f = Math.abs(o);
    return f >= e ? Math.round(o / e) + "d" : f >= i ? Math.round(o / i) + "h" : f >= n ? Math.round(o / n) + "m" : f >= a ? Math.round(o / a) + "s" : o + "ms";
  }
  function m(o) {
    var f = Math.abs(o);
    return f >= e ? s(o, f, e, "day") : f >= i ? s(o, f, i, "hour") : f >= n ? s(o, f, n, "minute") : f >= a ? s(o, f, a, "second") : o + " ms";
  }
  function s(o, f, p, v) {
    var u = f >= p * 1.5;
    return Math.round(o / p) + " " + v + (u ? "s" : "");
  }
  return ii;
}
var ti, Or;
function Ho() {
  if (Or) return ti;
  Or = 1;
  function a(n) {
    e.debug = e, e.default = e, e.coerce = s, e.disable = l, e.enable = r, e.enabled = m, e.humanize = g0(), e.destroy = o, Object.keys(n).forEach((f) => {
      e[f] = n[f];
    }), e.names = [], e.skips = [], e.formatters = {};
    function i(f) {
      let p = 0;
      for (let v = 0; v < f.length; v++)
        p = (p << 5) - p + f.charCodeAt(v), p |= 0;
      return e.colors[Math.abs(p) % e.colors.length];
    }
    e.selectColor = i;
    function e(f) {
      let p, v = null, u, d;
      function x(...b) {
        if (!x.enabled)
          return;
        const h = x, g = Number(/* @__PURE__ */ new Date()), y = g - (p || g);
        h.diff = y, h.prev = p, h.curr = g, p = g, b[0] = e.coerce(b[0]), typeof b[0] != "string" && b.unshift("%O");
        let B = 0;
        b[0] = b[0].replace(/%([a-zA-Z%])/g, (C, k) => {
          if (C === "%%")
            return "%";
          B++;
          const z = e.formatters[k];
          if (typeof z == "function") {
            const A = b[B];
            C = z.call(h, A), b.splice(B, 1), B--;
          }
          return C;
        }), e.formatArgs.call(h, b), (h.log || e.log).apply(h, b);
      }
      return x.namespace = f, x.useColors = e.useColors(), x.color = e.selectColor(f), x.extend = t, x.destroy = e.destroy, Object.defineProperty(x, "enabled", {
        enumerable: !0,
        configurable: !1,
        get: () => v !== null ? v : (u !== e.namespaces && (u = e.namespaces, d = e.enabled(f)), d),
        set: (b) => {
          v = b;
        }
      }), typeof e.init == "function" && e.init(x), x;
    }
    function t(f, p) {
      const v = e(this.namespace + (typeof p > "u" ? ":" : p) + f);
      return v.log = this.log, v;
    }
    function r(f) {
      e.save(f), e.namespaces = f, e.names = [], e.skips = [];
      const p = (typeof f == "string" ? f : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
      for (const v of p)
        v[0] === "-" ? e.skips.push(v.slice(1)) : e.names.push(v);
    }
    function c(f, p) {
      let v = 0, u = 0, d = -1, x = 0;
      for (; v < f.length; )
        if (u < p.length && (p[u] === f[v] || p[u] === "*"))
          p[u] === "*" ? (d = u, x = v, u++) : (v++, u++);
        else if (d !== -1)
          u = d + 1, x++, v = x;
        else
          return !1;
      for (; u < p.length && p[u] === "*"; )
        u++;
      return u === p.length;
    }
    function l() {
      const f = [
        ...e.names,
        ...e.skips.map((p) => "-" + p)
      ].join(",");
      return e.enable(""), f;
    }
    function m(f) {
      for (const p of e.skips)
        if (c(f, p))
          return !1;
      for (const p of e.names)
        if (c(f, p))
          return !0;
      return !1;
    }
    function s(f) {
      return f instanceof Error ? f.stack || f.message : f;
    }
    function o() {
      console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    }
    return e.enable(e.load()), e;
  }
  return ti = a, ti;
}
var qr;
function y0() {
  return qr || (qr = 1, (function(a, n) {
    n.formatArgs = e, n.save = t, n.load = r, n.useColors = i, n.storage = c(), n.destroy = /* @__PURE__ */ (() => {
      let m = !1;
      return () => {
        m || (m = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."));
      };
    })(), n.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function i() {
      if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs))
        return !0;
      if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))
        return !1;
      let m;
      return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function e(m) {
      if (m[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + m[0] + (this.useColors ? "%c " : " ") + "+" + a.exports.humanize(this.diff), !this.useColors)
        return;
      const s = "color: " + this.color;
      m.splice(1, 0, s, "color: inherit");
      let o = 0, f = 0;
      m[0].replace(/%[a-zA-Z%]/g, (p) => {
        p !== "%%" && (o++, p === "%c" && (f = o));
      }), m.splice(f, 0, s);
    }
    n.log = console.debug || console.log || (() => {
    });
    function t(m) {
      try {
        m ? n.storage.setItem("debug", m) : n.storage.removeItem("debug");
      } catch {
      }
    }
    function r() {
      let m;
      try {
        m = n.storage.getItem("debug") || n.storage.getItem("DEBUG");
      } catch {
      }
      return !m && typeof process < "u" && "env" in process && (m = process.env.DEBUG), m;
    }
    function c() {
      try {
        return localStorage;
      } catch {
      }
    }
    a.exports = Ho()(n);
    const { formatters: l } = a.exports;
    l.j = function(m) {
      try {
        return JSON.stringify(m);
      } catch (s) {
        return "[UnexpectedJSONParseError]: " + s.message;
      }
    };
  })(ea, ea.exports)), ea.exports;
}
var aa = { exports: {} }, ri, Pr;
function E0() {
  return Pr || (Pr = 1, ri = (a, n = process.argv) => {
    const i = a.startsWith("-") ? "" : a.length === 1 ? "-" : "--", e = n.indexOf(i + a), t = n.indexOf("--");
    return e !== -1 && (t === -1 || e < t);
  }), ri;
}
var oi, zr;
function C0() {
  if (zr) return oi;
  zr = 1;
  const a = ds, n = po, i = E0(), { env: e } = process;
  let t;
  i("no-color") || i("no-colors") || i("color=false") || i("color=never") ? t = 0 : (i("color") || i("colors") || i("color=true") || i("color=always")) && (t = 1), "FORCE_COLOR" in e && (e.FORCE_COLOR === "true" ? t = 1 : e.FORCE_COLOR === "false" ? t = 0 : t = e.FORCE_COLOR.length === 0 ? 1 : Math.min(parseInt(e.FORCE_COLOR, 10), 3));
  function r(m) {
    return m === 0 ? !1 : {
      level: m,
      hasBasic: !0,
      has256: m >= 2,
      has16m: m >= 3
    };
  }
  function c(m, s) {
    if (t === 0)
      return 0;
    if (i("color=16m") || i("color=full") || i("color=truecolor"))
      return 3;
    if (i("color=256"))
      return 2;
    if (m && !s && t === void 0)
      return 0;
    const o = t || 0;
    if (e.TERM === "dumb")
      return o;
    if (process.platform === "win32") {
      const f = a.release().split(".");
      return Number(f[0]) >= 10 && Number(f[2]) >= 10586 ? Number(f[2]) >= 14931 ? 3 : 2 : 1;
    }
    if ("CI" in e)
      return ["TRAVIS", "CIRCLECI", "APPVEYOR", "GITLAB_CI", "GITHUB_ACTIONS", "BUILDKITE"].some((f) => f in e) || e.CI_NAME === "codeship" ? 1 : o;
    if ("TEAMCITY_VERSION" in e)
      return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(e.TEAMCITY_VERSION) ? 1 : 0;
    if (e.COLORTERM === "truecolor")
      return 3;
    if ("TERM_PROGRAM" in e) {
      const f = parseInt((e.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
      switch (e.TERM_PROGRAM) {
        case "iTerm.app":
          return f >= 3 ? 3 : 2;
        case "Apple_Terminal":
          return 2;
      }
    }
    return /-256(color)?$/i.test(e.TERM) ? 2 : /^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(e.TERM) || "COLORTERM" in e ? 1 : o;
  }
  function l(m) {
    const s = c(m, m && m.isTTY);
    return r(s);
  }
  return oi = {
    supportsColor: l,
    stdout: r(c(!0, n.isatty(1))),
    stderr: r(c(!0, n.isatty(2)))
  }, oi;
}
var Lr;
function w0() {
  return Lr || (Lr = 1, (function(a, n) {
    const i = po, e = Se;
    n.init = o, n.log = l, n.formatArgs = r, n.save = m, n.load = s, n.useColors = t, n.destroy = e.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    ), n.colors = [6, 2, 3, 4, 5, 1];
    try {
      const p = C0();
      p && (p.stderr || p).level >= 2 && (n.colors = [
        20,
        21,
        26,
        27,
        32,
        33,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        56,
        57,
        62,
        63,
        68,
        69,
        74,
        75,
        76,
        77,
        78,
        79,
        80,
        81,
        92,
        93,
        98,
        99,
        112,
        113,
        128,
        129,
        134,
        135,
        148,
        149,
        160,
        161,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        171,
        172,
        173,
        178,
        179,
        184,
        185,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        203,
        204,
        205,
        206,
        207,
        208,
        209,
        214,
        215,
        220,
        221
      ]);
    } catch {
    }
    n.inspectOpts = Object.keys(process.env).filter((p) => /^debug_/i.test(p)).reduce((p, v) => {
      const u = v.substring(6).toLowerCase().replace(/_([a-z])/g, (x, b) => b.toUpperCase());
      let d = process.env[v];
      return /^(yes|on|true|enabled)$/i.test(d) ? d = !0 : /^(no|off|false|disabled)$/i.test(d) ? d = !1 : d === "null" ? d = null : d = Number(d), p[u] = d, p;
    }, {});
    function t() {
      return "colors" in n.inspectOpts ? !!n.inspectOpts.colors : i.isatty(process.stderr.fd);
    }
    function r(p) {
      const { namespace: v, useColors: u } = this;
      if (u) {
        const d = this.color, x = "\x1B[3" + (d < 8 ? d : "8;5;" + d), b = `  ${x};1m${v} \x1B[0m`;
        p[0] = b + p[0].split(`
`).join(`
` + b), p.push(x + "m+" + a.exports.humanize(this.diff) + "\x1B[0m");
      } else
        p[0] = c() + v + " " + p[0];
    }
    function c() {
      return n.inspectOpts.hideDate ? "" : (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function l(...p) {
      return process.stderr.write(e.formatWithOptions(n.inspectOpts, ...p) + `
`);
    }
    function m(p) {
      p ? process.env.DEBUG = p : delete process.env.DEBUG;
    }
    function s() {
      return process.env.DEBUG;
    }
    function o(p) {
      p.inspectOpts = {};
      const v = Object.keys(n.inspectOpts);
      for (let u = 0; u < v.length; u++)
        p.inspectOpts[v[u]] = n.inspectOpts[v[u]];
    }
    a.exports = Ho()(n);
    const { formatters: f } = a.exports;
    f.o = function(p) {
      return this.inspectOpts.colors = this.useColors, e.inspect(p, this.inspectOpts).split(`
`).map((v) => v.trim()).join(" ");
    }, f.O = function(p) {
      return this.inspectOpts.colors = this.useColors, e.inspect(p, this.inspectOpts);
    };
  })(aa, aa.exports)), aa.exports;
}
var Ur;
function A0() {
  return Ur || (Ur = 1, typeof process > "u" || process.type === "renderer" || process.browser === !0 || process.__nwjs ? Qe.exports = y0() : Qe.exports = w0()), Qe.exports;
}
var si, Nr;
function B0() {
  if (Nr) return si;
  Nr = 1;
  var a;
  return si = function() {
    if (!a) {
      try {
        a = A0()("follow-redirects");
      } catch {
      }
      typeof a != "function" && (a = function() {
      });
    }
    a.apply(null, arguments);
  }, si;
}
var Hr;
function F0() {
  if (Hr) return Ze.exports;
  Hr = 1;
  var a = Wa, n = a.URL, i = gi, e = yi, t = pe.Writable, r = xs, c = B0();
  (function() {
    var P = typeof process < "u", O = typeof window < "u" && typeof document < "u", H = T(Error.captureStackTrace);
    !P && (O || !H) && console.warn("The follow-redirects package should be excluded from browser builds.");
  })();
  var l = !1;
  try {
    r(new n(""));
  } catch (_) {
    l = _.code === "ERR_INVALID_URL";
  }
  var m = [
    "auth",
    "host",
    "hostname",
    "href",
    "path",
    "pathname",
    "port",
    "protocol",
    "query",
    "search",
    "hash"
  ], s = ["abort", "aborted", "connect", "error", "socket", "timeout"], o = /* @__PURE__ */ Object.create(null);
  s.forEach(function(_) {
    o[_] = function(P, O, H) {
      this._redirectable.emit(_, P, O, H);
    };
  });
  var f = z(
    "ERR_INVALID_URL",
    "Invalid URL",
    TypeError
  ), p = z(
    "ERR_FR_REDIRECTION_FAILURE",
    "Redirected request failed"
  ), v = z(
    "ERR_FR_TOO_MANY_REDIRECTS",
    "Maximum number of redirects exceeded",
    p
  ), u = z(
    "ERR_FR_MAX_BODY_LENGTH_EXCEEDED",
    "Request body larger than maxBodyLength limit"
  ), d = z(
    "ERR_STREAM_WRITE_AFTER_END",
    "write after end"
  ), x = t.prototype.destroy || g;
  function b(_, P) {
    t.call(this), this._sanitizeOptions(_), this._options = _, this._ended = !1, this._ending = !1, this._redirectCount = 0, this._redirects = [], this._requestBodyLength = 0, this._requestBodyBuffers = [], P && this.on("response", P);
    var O = this;
    this._onNativeResponse = function(H) {
      try {
        O._processResponse(H);
      } catch (L) {
        O.emit("error", L instanceof p ? L : new p({ cause: L }));
      }
    }, this._performRequest();
  }
  b.prototype = Object.create(t.prototype), b.prototype.abort = function() {
    A(this._currentRequest), this._currentRequest.abort(), this.emit("abort");
  }, b.prototype.destroy = function(_) {
    return A(this._currentRequest, _), x.call(this, _), this;
  }, b.prototype.write = function(_, P, O) {
    if (this._ending)
      throw new d();
    if (!j(_) && !N(_))
      throw new TypeError("data should be a string, Buffer or Uint8Array");
    if (T(P) && (O = P, P = null), _.length === 0) {
      O && O();
      return;
    }
    this._requestBodyLength + _.length <= this._options.maxBodyLength ? (this._requestBodyLength += _.length, this._requestBodyBuffers.push({ data: _, encoding: P }), this._currentRequest.write(_, P, O)) : (this.emit("error", new u()), this.abort());
  }, b.prototype.end = function(_, P, O) {
    if (T(_) ? (O = _, _ = P = null) : T(P) && (O = P, P = null), !_)
      this._ended = this._ending = !0, this._currentRequest.end(null, null, O);
    else {
      var H = this, L = this._currentRequest;
      this.write(_, P, function() {
        H._ended = !0, L.end(null, null, O);
      }), this._ending = !0;
    }
  }, b.prototype.setHeader = function(_, P) {
    this._options.headers[_] = P, this._currentRequest.setHeader(_, P);
  }, b.prototype.removeHeader = function(_) {
    delete this._options.headers[_], this._currentRequest.removeHeader(_);
  }, b.prototype.setTimeout = function(_, P) {
    var O = this;
    function H(R) {
      R.setTimeout(_), R.removeListener("timeout", R.destroy), R.addListener("timeout", R.destroy);
    }
    function L(R) {
      O._timeout && clearTimeout(O._timeout), O._timeout = setTimeout(function() {
        O.emit("timeout"), w();
      }, _), H(R);
    }
    function w() {
      O._timeout && (clearTimeout(O._timeout), O._timeout = null), O.removeListener("abort", w), O.removeListener("error", w), O.removeListener("response", w), O.removeListener("close", w), P && O.removeListener("timeout", P), O.socket || O._currentRequest.removeListener("socket", L);
    }
    return P && this.on("timeout", P), this.socket ? L(this.socket) : this._currentRequest.once("socket", L), this.on("socket", H), this.on("abort", w), this.on("error", w), this.on("response", w), this.on("close", w), this;
  }, [
    "flushHeaders",
    "getHeader",
    "setNoDelay",
    "setSocketKeepAlive"
  ].forEach(function(_) {
    b.prototype[_] = function(P, O) {
      return this._currentRequest[_](P, O);
    };
  }), ["aborted", "connection", "socket"].forEach(function(_) {
    Object.defineProperty(b.prototype, _, {
      get: function() {
        return this._currentRequest[_];
      }
    });
  }), b.prototype._sanitizeOptions = function(_) {
    if (_.headers || (_.headers = {}), _.host && (_.hostname || (_.hostname = _.host), delete _.host), !_.pathname && _.path) {
      var P = _.path.indexOf("?");
      P < 0 ? _.pathname = _.path : (_.pathname = _.path.substring(0, P), _.search = _.path.substring(P));
    }
  }, b.prototype._performRequest = function() {
    var _ = this._options.protocol, P = this._options.nativeProtocols[_];
    if (!P)
      throw new TypeError("Unsupported protocol " + _);
    if (this._options.agents) {
      var O = _.slice(0, -1);
      this._options.agent = this._options.agents[O];
    }
    var H = this._currentRequest = P.request(this._options, this._onNativeResponse);
    H._redirectable = this;
    for (var L of s)
      H.on(L, o[L]);
    if (this._currentUrl = /^\//.test(this._options.path) ? a.format(this._options) : (
      // When making a request to a proxy, […]
      // a client MUST send the target URI in absolute-form […].
      this._options.path
    ), this._isRedirect) {
      var w = 0, R = this, q = this._requestBodyBuffers;
      (function S(M) {
        if (H === R._currentRequest)
          if (M)
            R.emit("error", M);
          else if (w < q.length) {
            var I = q[w++];
            H.finished || H.write(I.data, I.encoding, S);
          } else R._ended && H.end();
      })();
    }
  }, b.prototype._processResponse = function(_) {
    var P = _.statusCode;
    this._options.trackRedirects && this._redirects.push({
      url: this._currentUrl,
      headers: _.headers,
      statusCode: P
    });
    var O = _.headers.location;
    if (!O || this._options.followRedirects === !1 || P < 300 || P >= 400) {
      _.responseUrl = this._currentUrl, _.redirects = this._redirects, this.emit("response", _), this._requestBodyBuffers = [];
      return;
    }
    if (A(this._currentRequest), _.destroy(), ++this._redirectCount > this._options.maxRedirects)
      throw new v();
    var H, L = this._options.beforeRedirect;
    L && (H = Object.assign({
      // The Host header was set by nativeProtocol.request
      Host: _.req.getHeader("host")
    }, this._options.headers));
    var w = this._options.method;
    ((P === 301 || P === 302) && this._options.method === "POST" || // RFC7231§6.4.4: The 303 (See Other) status code indicates that
    // the server is redirecting the user agent to a different resource […]
    // A user agent can perform a retrieval request targeting that URI
    // (a GET or HEAD request if using HTTP) […]
    P === 303 && !/^(?:GET|HEAD)$/.test(this._options.method)) && (this._options.method = "GET", this._requestBodyBuffers = [], k(/^content-/i, this._options.headers));
    var R = k(/^host$/i, this._options.headers), q = y(this._currentUrl), S = R || q.host, M = /^\w+:/.test(O) ? this._currentUrl : a.format(Object.assign(q, { host: S })), I = B(O, M);
    if (c("redirecting to", I.href), this._isRedirect = !0, C(I, this._options), (I.protocol !== q.protocol && I.protocol !== "https:" || I.host !== S && !D(I.host, S)) && k(/^(?:(?:proxy-)?authorization|cookie)$/i, this._options.headers), T(L)) {
      var K = {
        headers: _.headers,
        statusCode: P
      }, W = {
        url: M,
        method: w,
        headers: H
      };
      L(this._options, K, W), this._sanitizeOptions(this._options);
    }
    this._performRequest();
  };
  function h(_) {
    var P = {
      maxRedirects: 21,
      maxBodyLength: 10485760
    }, O = {};
    return Object.keys(_).forEach(function(H) {
      var L = H + ":", w = O[L] = _[H], R = P[H] = Object.create(w);
      function q(M, I, K) {
        return $(M) ? M = C(M) : j(M) ? M = C(y(M)) : (K = I, I = E(M), M = { protocol: L }), T(I) && (K = I, I = null), I = Object.assign({
          maxRedirects: P.maxRedirects,
          maxBodyLength: P.maxBodyLength
        }, M, I), I.nativeProtocols = O, !j(I.host) && !j(I.hostname) && (I.hostname = "::1"), r.equal(I.protocol, L, "protocol mismatch"), c("options", I), new b(I, K);
      }
      function S(M, I, K) {
        var W = R.request(M, I, K);
        return W.end(), W;
      }
      Object.defineProperties(R, {
        request: { value: q, configurable: !0, enumerable: !0, writable: !0 },
        get: { value: S, configurable: !0, enumerable: !0, writable: !0 }
      });
    }), P;
  }
  function g() {
  }
  function y(_) {
    var P;
    if (l)
      P = new n(_);
    else if (P = E(a.parse(_)), !j(P.protocol))
      throw new f({ input: _ });
    return P;
  }
  function B(_, P) {
    return l ? new n(_, P) : y(a.resolve(P, _));
  }
  function E(_) {
    if (/^\[/.test(_.hostname) && !/^\[[:0-9a-f]+\]$/i.test(_.hostname))
      throw new f({ input: _.href || _ });
    if (/^\[/.test(_.host) && !/^\[[:0-9a-f]+\](:\d+)?$/i.test(_.host))
      throw new f({ input: _.href || _ });
    return _;
  }
  function C(_, P) {
    var O = P || {};
    for (var H of m)
      O[H] = _[H];
    return O.hostname.startsWith("[") && (O.hostname = O.hostname.slice(1, -1)), O.port !== "" && (O.port = Number(O.port)), O.path = O.search ? O.pathname + O.search : O.pathname, O;
  }
  function k(_, P) {
    var O;
    for (var H in P)
      _.test(H) && (O = P[H], delete P[H]);
    return O === null || typeof O > "u" ? void 0 : String(O).trim();
  }
  function z(_, P, O) {
    function H(L) {
      T(Error.captureStackTrace) && Error.captureStackTrace(this, this.constructor), Object.assign(this, L || {}), this.code = _, this.message = this.cause ? P + ": " + this.cause.message : P;
    }
    return H.prototype = new (O || Error)(), Object.defineProperties(H.prototype, {
      constructor: {
        value: H,
        enumerable: !1
      },
      name: {
        value: "Error [" + _ + "]",
        enumerable: !1
      }
    }), H;
  }
  function A(_, P) {
    for (var O of s)
      _.removeListener(O, o[O]);
    _.on("error", g), _.destroy(P);
  }
  function D(_, P) {
    r(j(_) && j(P));
    var O = _.length - P.length - 1;
    return O > 0 && _[O] === "." && _.endsWith(P);
  }
  function j(_) {
    return typeof _ == "string" || _ instanceof String;
  }
  function T(_) {
    return typeof _ == "function";
  }
  function N(_) {
    return typeof _ == "object" && "length" in _;
  }
  function $(_) {
    return n && _ instanceof n;
  }
  return Ze.exports = h({ http: i, https: e }), Ze.exports.wrap = h, Ze.exports;
}
var _0 = F0();
const D0 = /* @__PURE__ */ Ga(_0), Ia = "1.13.3";
function Io(a) {
  const n = /^([-+\w]{1,25})(:?\/\/|:)/.exec(a);
  return n && n[1] || "";
}
const k0 = /^(?:([^;]+);)?(?:[^;]+;)?(base64|),([\s\S]*)$/;
function R0(a, n, i) {
  const e = i && i.Blob || Q.classes.Blob, t = Io(a);
  if (n === void 0 && e && (n = !0), t === "data") {
    a = t.length ? a.slice(t.length + 1) : a;
    const r = k0.exec(a);
    if (!r)
      throw new U("Invalid URL", U.ERR_INVALID_URL);
    const c = r[1], l = r[2], m = r[3], s = Buffer.from(decodeURIComponent(m), l ? "base64" : "utf8");
    if (n) {
      if (!e)
        throw new U("Blob is not supported", U.ERR_NOT_SUPPORT);
      return new e([s], { type: c });
    }
    return s;
  }
  throw new U("Unsupported protocol " + t, U.ERR_NOT_SUPPORT);
}
const ci = /* @__PURE__ */ Symbol("internals");
class Ir extends pe.Transform {
  constructor(n) {
    n = F.toFlatObject(n, {
      maxRate: 0,
      chunkSize: 64 * 1024,
      minChunkSize: 100,
      timeWindow: 500,
      ticksRate: 2,
      samplesCount: 15
    }, null, (e, t) => !F.isUndefined(t[e])), super({
      readableHighWaterMark: n.chunkSize
    });
    const i = this[ci] = {
      timeWindow: n.timeWindow,
      chunkSize: n.chunkSize,
      maxRate: n.maxRate,
      minChunkSize: n.minChunkSize,
      bytesSeen: 0,
      isCaptured: !1,
      notifiedBytesLoaded: 0,
      ts: Date.now(),
      bytes: 0,
      onReadCallback: null
    };
    this.on("newListener", (e) => {
      e === "progress" && (i.isCaptured || (i.isCaptured = !0));
    });
  }
  _read(n) {
    const i = this[ci];
    return i.onReadCallback && i.onReadCallback(), super._read(n);
  }
  _transform(n, i, e) {
    const t = this[ci], r = t.maxRate, c = this.readableHighWaterMark, l = t.timeWindow, m = 1e3 / l, s = r / m, o = t.minChunkSize !== !1 ? Math.max(t.minChunkSize, s * 0.01) : 0, f = (v, u) => {
      const d = Buffer.byteLength(v);
      t.bytesSeen += d, t.bytes += d, t.isCaptured && this.emit("progress", t.bytesSeen), this.push(v) ? process.nextTick(u) : t.onReadCallback = () => {
        t.onReadCallback = null, process.nextTick(u);
      };
    }, p = (v, u) => {
      const d = Buffer.byteLength(v);
      let x = null, b = c, h, g = 0;
      if (r) {
        const y = Date.now();
        (!t.ts || (g = y - t.ts) >= l) && (t.ts = y, h = s - t.bytes, t.bytes = h < 0 ? -h : 0, g = 0), h = s - t.bytes;
      }
      if (r) {
        if (h <= 0)
          return setTimeout(() => {
            u(null, v);
          }, l - g);
        h < b && (b = h);
      }
      b && d > b && d - b > o && (x = v.subarray(b), v = v.subarray(0, b)), f(v, x ? () => {
        process.nextTick(u, null, x);
      } : u);
    };
    p(n, function v(u, d) {
      if (u)
        return e(u);
      d ? p(d, v) : e(null);
    });
  }
}
const { asyncIterator: $r } = Symbol, $o = async function* (a) {
  a.stream ? yield* a.stream() : a.arrayBuffer ? yield await a.arrayBuffer() : a[$r] ? yield* a[$r]() : yield a;
}, S0 = Q.ALPHABET.ALPHA_DIGIT + "-_", Ke = typeof TextEncoder == "function" ? new TextEncoder() : new Se.TextEncoder(), _e = `\r
`, j0 = Ke.encode(_e), T0 = 2;
class O0 {
  constructor(n, i) {
    const { escapeName: e } = this.constructor, t = F.isString(i);
    let r = `Content-Disposition: form-data; name="${e(n)}"${!t && i.name ? `; filename="${e(i.name)}"` : ""}${_e}`;
    t ? i = Ke.encode(String(i).replace(/\r?\n|\r\n?/g, _e)) : r += `Content-Type: ${i.type || "application/octet-stream"}${_e}`, this.headers = Ke.encode(r + _e), this.contentLength = t ? i.byteLength : i.size, this.size = this.headers.byteLength + this.contentLength + T0, this.name = n, this.value = i;
  }
  async *encode() {
    yield this.headers;
    const { value: n } = this;
    F.isTypedArray(n) ? yield n : yield* $o(n), yield j0;
  }
  static escapeName(n) {
    return String(n).replace(/[\r\n"]/g, (i) => ({
      "\r": "%0D",
      "\n": "%0A",
      '"': "%22"
    })[i]);
  }
}
const q0 = (a, n, i) => {
  const {
    tag: e = "form-data-boundary",
    size: t = 25,
    boundary: r = e + "-" + Q.generateString(t, S0)
  } = i || {};
  if (!F.isFormData(a))
    throw TypeError("FormData instance required");
  if (r.length < 1 || r.length > 70)
    throw Error("boundary must be 10-70 characters long");
  const c = Ke.encode("--" + r + _e), l = Ke.encode("--" + r + "--" + _e);
  let m = l.byteLength;
  const s = Array.from(a.entries()).map(([f, p]) => {
    const v = new O0(f, p);
    return m += v.size, v;
  });
  m += c.byteLength * s.length, m = F.toFiniteNumber(m);
  const o = {
    "Content-Type": `multipart/form-data; boundary=${r}`
  };
  return Number.isFinite(m) && (o["Content-Length"] = m), n && n(o), ls.from((async function* () {
    for (const f of s)
      yield c, yield* f.encode();
    yield l;
  })());
};
class P0 extends pe.Transform {
  __transform(n, i, e) {
    this.push(n), e();
  }
  _transform(n, i, e) {
    if (n.length !== 0 && (this._transform = this.__transform, n[0] !== 120)) {
      const t = Buffer.alloc(2);
      t[0] = 120, t[1] = 156, this.push(t, i);
    }
    this.__transform(n, i, e);
  }
}
const z0 = (a, n) => F.isAsyncFn(a) ? function(...i) {
  const e = i.pop();
  a.apply(this, i).then((t) => {
    try {
      n ? e(null, ...n(t)) : e(null, t);
    } catch (r) {
      e(r);
    }
  }, e);
} : a;
function L0(a, n) {
  a = a || 10;
  const i = new Array(a), e = new Array(a);
  let t = 0, r = 0, c;
  return n = n !== void 0 ? n : 1e3, function(m) {
    const s = Date.now(), o = e[r];
    c || (c = s), i[t] = m, e[t] = s;
    let f = r, p = 0;
    for (; f !== t; )
      p += i[f++], f = f % a;
    if (t = (t + 1) % a, t === r && (r = (r + 1) % a), s - c < n)
      return;
    const v = o && s - o;
    return v ? Math.round(p * 1e3 / v) : void 0;
  };
}
function U0(a, n) {
  let i = 0, e = 1e3 / n, t, r;
  const c = (s, o = Date.now()) => {
    i = o, t = null, r && (clearTimeout(r), r = null), a(...s);
  };
  return [(...s) => {
    const o = Date.now(), f = o - i;
    f >= e ? c(s, o) : (t = s, r || (r = setTimeout(() => {
      r = null, c(t);
    }, e - f)));
  }, () => t && c(t)];
}
const Le = (a, n, i = 3) => {
  let e = 0;
  const t = L0(50, 250);
  return U0((r) => {
    const c = r.loaded, l = r.lengthComputable ? r.total : void 0, m = c - e, s = t(m), o = c <= l;
    e = c;
    const f = {
      loaded: c,
      total: l,
      progress: l ? c / l : void 0,
      bytes: m,
      rate: s || void 0,
      estimated: s && l && o ? (l - c) / s : void 0,
      event: r,
      lengthComputable: l != null,
      [n ? "download" : "upload"]: !0
    };
    a(f);
  }, i);
}, $a = (a, n) => {
  const i = a != null;
  return [(e) => n[0]({
    lengthComputable: i,
    total: a,
    loaded: e
  }), n[1]];
}, Ma = (a) => (...n) => F.asap(() => a(...n));
function N0(a) {
  if (!a || typeof a != "string" || !a.startsWith("data:")) return 0;
  const n = a.indexOf(",");
  if (n < 0) return 0;
  const i = a.slice(5, n), e = a.slice(n + 1);
  if (/;base64/i.test(i)) {
    let r = e.length;
    const c = e.length;
    for (let p = 0; p < c; p++)
      if (e.charCodeAt(p) === 37 && p + 2 < c) {
        const v = e.charCodeAt(p + 1), u = e.charCodeAt(p + 2);
        (v >= 48 && v <= 57 || v >= 65 && v <= 70 || v >= 97 && v <= 102) && (u >= 48 && u <= 57 || u >= 65 && u <= 70 || u >= 97 && u <= 102) && (r -= 2, p += 2);
      }
    let l = 0, m = c - 1;
    const s = (p) => p >= 2 && e.charCodeAt(p - 2) === 37 && // '%'
    e.charCodeAt(p - 1) === 51 && // '3'
    (e.charCodeAt(p) === 68 || e.charCodeAt(p) === 100);
    m >= 0 && (e.charCodeAt(m) === 61 ? (l++, m--) : s(m) && (l++, m -= 3)), l === 1 && m >= 0 && (e.charCodeAt(m) === 61 || s(m)) && l++;
    const f = Math.floor(r / 4) * 3 - (l || 0);
    return f > 0 ? f : 0;
  }
  return Buffer.byteLength(e, "utf8");
}
const Mr = {
  flush: Ae.constants.Z_SYNC_FLUSH,
  finishFlush: Ae.constants.Z_SYNC_FLUSH
}, H0 = {
  flush: Ae.constants.BROTLI_OPERATION_FLUSH,
  finishFlush: Ae.constants.BROTLI_OPERATION_FLUSH
}, Wr = F.isFunction(Ae.createBrotliDecompress), { http: I0, https: $0 } = D0, M0 = /https:?/, Gr = Q.protocols.map((a) => a + ":"), Kr = (a, [n, i]) => (a.on("end", i).on("error", i), n);
class W0 {
  constructor() {
    this.sessions = /* @__PURE__ */ Object.create(null);
  }
  getSession(n, i) {
    i = Object.assign({
      sessionTimeout: 1e3
    }, i);
    let e = this.sessions[n];
    if (e) {
      let o = e.length;
      for (let f = 0; f < o; f++) {
        const [p, v] = e[f];
        if (!p.destroyed && !p.closed && Se.isDeepStrictEqual(v, i))
          return p;
      }
    }
    const t = co.connect(n, i);
    let r;
    const c = () => {
      if (r)
        return;
      r = !0;
      let o = e, f = o.length, p = f;
      for (; p--; )
        if (o[p][0] === t) {
          f === 1 ? delete this.sessions[n] : o.splice(p, 1);
          return;
        }
    }, l = t.request, { sessionTimeout: m } = i;
    if (m != null) {
      let o, f = 0;
      t.request = function() {
        const p = l.apply(this, arguments);
        return f++, o && (clearTimeout(o), o = null), p.once("close", () => {
          --f || (o = setTimeout(() => {
            o = null, c();
          }, m));
        }), p;
      };
    }
    t.once("close", c);
    let s = [
      t,
      i
    ];
    return e ? e.push(s) : e = this.sessions[n] = [s], t;
  }
}
const G0 = new W0();
function K0(a, n) {
  a.beforeRedirects.proxy && a.beforeRedirects.proxy(a), a.beforeRedirects.config && a.beforeRedirects.config(a, n);
}
function Mo(a, n, i) {
  let e = n;
  if (!e && e !== !1) {
    const t = b0.getProxyForUrl(i);
    t && (e = new URL(t));
  }
  if (e) {
    if (e.username && (e.auth = (e.username || "") + ":" + (e.password || "")), e.auth) {
      if (!!(e.auth.username || e.auth.password))
        e.auth = (e.auth.username || "") + ":" + (e.auth.password || "");
      else if (typeof e.auth == "object")
        throw new U("Invalid proxy authorization", U.ERR_BAD_OPTION, { proxy: e });
      const c = Buffer.from(e.auth, "utf8").toString("base64");
      a.headers["Proxy-Authorization"] = "Basic " + c;
    }
    a.headers.host = a.hostname + (a.port ? ":" + a.port : "");
    const t = e.hostname || e.host;
    a.hostname = t, a.host = t, a.port = e.port, a.path = i, e.protocol && (a.protocol = e.protocol.includes(":") ? e.protocol : `${e.protocol}:`);
  }
  a.beforeRedirects.proxy = function(r) {
    Mo(r, n, r.href);
  };
}
const V0 = typeof process < "u" && F.kindOf(process) === "process", X0 = (a) => new Promise((n, i) => {
  let e, t;
  const r = (m, s) => {
    t || (t = !0, e && e(m, s));
  }, c = (m) => {
    r(m), n(m);
  }, l = (m) => {
    r(m, !0), i(m);
  };
  a(c, l, (m) => e = m).catch(l);
}), Y0 = ({ address: a, family: n }) => {
  if (!F.isString(a))
    throw TypeError("address must be a string");
  return {
    address: a,
    family: n || (a.indexOf(".") < 0 ? 6 : 4)
  };
}, Vr = (a, n) => Y0(F.isObject(a) ? a : { address: a, family: n }), J0 = {
  request(a, n) {
    const i = a.protocol + "//" + a.hostname + ":" + (a.port || (a.protocol === "https:" ? 443 : 80)), { http2Options: e, headers: t } = a, r = G0.getSession(i, e), {
      HTTP2_HEADER_SCHEME: c,
      HTTP2_HEADER_METHOD: l,
      HTTP2_HEADER_PATH: m,
      HTTP2_HEADER_STATUS: s
    } = co.constants, o = {
      [c]: a.protocol.replace(":", ""),
      [l]: a.method,
      [m]: a.path
    };
    F.forEach(t, (p, v) => {
      v.charAt(0) !== ":" && (o[v] = p);
    });
    const f = r.request(o);
    return f.once("response", (p) => {
      const v = f;
      p = Object.assign({}, p);
      const u = p[s];
      delete p[s], v.headers = p, v.statusCode = +u, n(v);
    }), f;
  }
}, Z0 = V0 && function(n) {
  return X0(async function(e, t, r) {
    let { data: c, lookup: l, family: m, httpVersion: s = 1, http2Options: o } = n;
    const { responseType: f, responseEncoding: p } = n, v = n.method.toUpperCase();
    let u, d = !1, x;
    if (s = +s, Number.isNaN(s))
      throw TypeError(`Invalid protocol version: '${n.httpVersion}' is not a number`);
    if (s !== 1 && s !== 2)
      throw TypeError(`Unsupported protocol version '${s}'`);
    const b = s === 2;
    if (l) {
      const L = z0(l, (w) => F.isArray(w) ? w : [w]);
      l = (w, R, q) => {
        L(w, R, (S, M, I) => {
          if (S)
            return q(S);
          const K = F.isArray(M) ? M.map((W) => Vr(W)) : [Vr(M, I)];
          R.all ? q(S, K) : q(S, K[0].address, K[0].family);
        });
      };
    }
    const h = new fs();
    function g(L) {
      try {
        h.emit("abort", !L || L.type ? new ke(null, n, x) : L);
      } catch (w) {
        console.warn("emit error", w);
      }
    }
    h.once("abort", t);
    const y = () => {
      n.cancelToken && n.cancelToken.unsubscribe(g), n.signal && n.signal.removeEventListener("abort", g), h.removeAllListeners();
    };
    (n.cancelToken || n.signal) && (n.cancelToken && n.cancelToken.subscribe(g), n.signal && (n.signal.aborted ? g() : n.signal.addEventListener("abort", g))), r((L, w) => {
      if (u = !0, w) {
        d = !0, y();
        return;
      }
      const { data: R } = L;
      if (R instanceof pe.Readable || R instanceof pe.Duplex) {
        const q = pe.finished(R, () => {
          q(), y();
        });
      } else
        y();
    });
    const B = Ri(n.baseURL, n.url, n.allowAbsoluteUrls), E = new URL(B, Q.hasBrowserEnv ? Q.origin : void 0), C = E.protocol || Gr[0];
    if (C === "data:") {
      if (n.maxContentLength > -1) {
        const w = String(n.url || B || "");
        if (N0(w) > n.maxContentLength)
          return t(new U(
            "maxContentLength size of " + n.maxContentLength + " exceeded",
            U.ERR_BAD_RESPONSE,
            n
          ));
      }
      let L;
      if (v !== "GET")
        return Pe(e, t, {
          status: 405,
          statusText: "method not allowed",
          headers: {},
          config: n
        });
      try {
        L = R0(n.url, f === "blob", {
          Blob: n.env && n.env.Blob
        });
      } catch (w) {
        throw U.from(w, U.ERR_BAD_REQUEST, n);
      }
      return f === "text" ? (L = L.toString(p), (!p || p === "utf8") && (L = F.stripBOM(L))) : f === "stream" && (L = pe.Readable.from(L)), Pe(e, t, {
        data: L,
        status: 200,
        statusText: "OK",
        headers: new ce(),
        config: n
      });
    }
    if (Gr.indexOf(C) === -1)
      return t(new U(
        "Unsupported protocol " + C,
        U.ERR_BAD_REQUEST,
        n
      ));
    const k = ce.from(n.headers).normalize();
    k.set("User-Agent", "axios/" + Ia, !1);
    const { onUploadProgress: z, onDownloadProgress: A } = n, D = n.maxRate;
    let j, T;
    if (F.isSpecCompliantForm(c)) {
      const L = k.getContentType(/boundary=([-_\w\d]{10,70})/i);
      c = q0(c, (w) => {
        k.set(w);
      }, {
        tag: `axios-${Ia}-boundary`,
        boundary: L && L[1] || void 0
      });
    } else if (F.isFormData(c) && F.isFunction(c.getHeaders)) {
      if (k.set(c.getHeaders()), !k.hasContentLength())
        try {
          const L = await Se.promisify(c.getLength).call(c);
          Number.isFinite(L) && L >= 0 && k.setContentLength(L);
        } catch {
        }
    } else if (F.isBlob(c) || F.isFile(c))
      c.size && k.setContentType(c.type || "application/octet-stream"), k.setContentLength(c.size || 0), c = pe.Readable.from($o(c));
    else if (c && !F.isStream(c)) {
      if (!Buffer.isBuffer(c)) if (F.isArrayBuffer(c))
        c = Buffer.from(new Uint8Array(c));
      else if (F.isString(c))
        c = Buffer.from(c, "utf-8");
      else
        return t(new U(
          "Data after transformation must be a string, an ArrayBuffer, a Buffer, or a Stream",
          U.ERR_BAD_REQUEST,
          n
        ));
      if (k.setContentLength(c.length, !1), n.maxBodyLength > -1 && c.length > n.maxBodyLength)
        return t(new U(
          "Request body larger than maxBodyLength limit",
          U.ERR_BAD_REQUEST,
          n
        ));
    }
    const N = F.toFiniteNumber(k.getContentLength());
    F.isArray(D) ? (j = D[0], T = D[1]) : j = T = D, c && (z || j) && (F.isStream(c) || (c = pe.Readable.from(c, { objectMode: !1 })), c = pe.pipeline([c, new Ir({
      maxRate: F.toFiniteNumber(j)
    })], F.noop), z && c.on("progress", Kr(
      c,
      $a(
        N,
        Le(Ma(z), !1, 3)
      )
    )));
    let $;
    if (n.auth) {
      const L = n.auth.username || "", w = n.auth.password || "";
      $ = L + ":" + w;
    }
    if (!$ && E.username) {
      const L = E.username, w = E.password;
      $ = L + ":" + w;
    }
    $ && k.delete("authorization");
    let _;
    try {
      _ = _i(
        E.pathname + E.search,
        n.params,
        n.paramsSerializer
      ).replace(/^\?/, "");
    } catch (L) {
      const w = new Error(L.message);
      return w.config = n, w.url = n.url, w.exists = !0, t(w);
    }
    k.set(
      "Accept-Encoding",
      "gzip, compress, deflate" + (Wr ? ", br" : ""),
      !1
    );
    const P = {
      path: _,
      method: v,
      headers: k.toJSON(),
      agents: { http: n.httpAgent, https: n.httpsAgent },
      auth: $,
      protocol: C,
      family: m,
      beforeRedirect: K0,
      beforeRedirects: {},
      http2Options: o
    };
    !F.isUndefined(l) && (P.lookup = l), n.socketPath ? P.socketPath = n.socketPath : (P.hostname = E.hostname.startsWith("[") ? E.hostname.slice(1, -1) : E.hostname, P.port = E.port, Mo(P, n.proxy, C + "//" + E.hostname + (E.port ? ":" + E.port : "") + P.path));
    let O;
    const H = M0.test(P.protocol);
    if (P.agent = H ? n.httpsAgent : n.httpAgent, b ? O = J0 : n.transport ? O = n.transport : n.maxRedirects === 0 ? O = H ? yi : gi : (n.maxRedirects && (P.maxRedirects = n.maxRedirects), n.beforeRedirect && (P.beforeRedirects.config = n.beforeRedirect), O = H ? $0 : I0), n.maxBodyLength > -1 ? P.maxBodyLength = n.maxBodyLength : P.maxBodyLength = 1 / 0, n.insecureHTTPParser && (P.insecureHTTPParser = n.insecureHTTPParser), x = O.request(P, function(w) {
      if (x.destroyed) return;
      const R = [w], q = F.toFiniteNumber(w.headers["content-length"]);
      if (A || T) {
        const K = new Ir({
          maxRate: F.toFiniteNumber(T)
        });
        A && K.on("progress", Kr(
          K,
          $a(
            q,
            Le(Ma(A), !0, 3)
          )
        )), R.push(K);
      }
      let S = w;
      const M = w.req || x;
      if (n.decompress !== !1 && w.headers["content-encoding"])
        switch ((v === "HEAD" || w.statusCode === 204) && delete w.headers["content-encoding"], (w.headers["content-encoding"] || "").toLowerCase()) {
          /*eslint default-case:0*/
          case "gzip":
          case "x-gzip":
          case "compress":
          case "x-compress":
            R.push(Ae.createUnzip(Mr)), delete w.headers["content-encoding"];
            break;
          case "deflate":
            R.push(new P0()), R.push(Ae.createUnzip(Mr)), delete w.headers["content-encoding"];
            break;
          case "br":
            Wr && (R.push(Ae.createBrotliDecompress(H0)), delete w.headers["content-encoding"]);
        }
      S = R.length > 1 ? pe.pipeline(R, F.noop) : R[0];
      const I = {
        status: w.statusCode,
        statusText: w.statusMessage,
        headers: new ce(w.headers),
        config: n,
        request: M
      };
      if (f === "stream")
        I.data = S, Pe(e, t, I);
      else {
        const K = [];
        let W = 0;
        S.on("data", function(G) {
          K.push(G), W += G.length, n.maxContentLength > -1 && W > n.maxContentLength && (d = !0, S.destroy(), g(new U(
            "maxContentLength size of " + n.maxContentLength + " exceeded",
            U.ERR_BAD_RESPONSE,
            n,
            M
          )));
        }), S.on("aborted", function() {
          if (d)
            return;
          const G = new U(
            "stream has been aborted",
            U.ERR_BAD_RESPONSE,
            n,
            M
          );
          S.destroy(G), t(G);
        }), S.on("error", function(G) {
          x.destroyed || t(U.from(G, null, n, M));
        }), S.on("end", function() {
          try {
            let G = K.length === 1 ? K[0] : Buffer.concat(K);
            f !== "arraybuffer" && (G = G.toString(p), (!p || p === "utf8") && (G = F.stripBOM(G))), I.data = G;
          } catch (G) {
            return t(U.from(G, null, n, I.request, I));
          }
          Pe(e, t, I);
        });
      }
      h.once("abort", (K) => {
        S.destroyed || (S.emit("error", K), S.destroy());
      });
    }), h.once("abort", (L) => {
      x.close ? x.close() : x.destroy(L);
    }), x.on("error", function(w) {
      t(U.from(w, null, n, x));
    }), x.on("socket", function(w) {
      w.setKeepAlive(!0, 1e3 * 60);
    }), n.timeout) {
      const L = parseInt(n.timeout, 10);
      if (Number.isNaN(L)) {
        g(new U(
          "error trying to parse `config.timeout` to int",
          U.ERR_BAD_OPTION_VALUE,
          n,
          x
        ));
        return;
      }
      x.setTimeout(L, function() {
        if (u) return;
        let R = n.timeout ? "timeout of " + n.timeout + "ms exceeded" : "timeout exceeded";
        const q = n.transitional || Di;
        n.timeoutErrorMessage && (R = n.timeoutErrorMessage), g(new U(
          R,
          q.clarifyTimeoutError ? U.ETIMEDOUT : U.ECONNABORTED,
          n,
          x
        ));
      });
    } else
      x.setTimeout(0);
    if (F.isStream(c)) {
      let L = !1, w = !1;
      c.on("end", () => {
        L = !0;
      }), c.once("error", (R) => {
        w = !0, x.destroy(R);
      }), c.on("close", () => {
        !L && !w && g(new ke("Request stream has been aborted", n, x));
      }), c.pipe(x);
    } else
      c && x.write(c), x.end();
  });
}, Q0 = Q.hasStandardBrowserEnv ? /* @__PURE__ */ ((a, n) => (i) => (i = new URL(i, Q.origin), a.protocol === i.protocol && a.host === i.host && (n || a.port === i.port)))(
  new URL(Q.origin),
  Q.navigator && /(msie|trident)/i.test(Q.navigator.userAgent)
) : () => !0, el = Q.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(a, n, i, e, t, r, c) {
      if (typeof document > "u") return;
      const l = [`${a}=${encodeURIComponent(n)}`];
      F.isNumber(i) && l.push(`expires=${new Date(i).toUTCString()}`), F.isString(e) && l.push(`path=${e}`), F.isString(t) && l.push(`domain=${t}`), r === !0 && l.push("secure"), F.isString(c) && l.push(`SameSite=${c}`), document.cookie = l.join("; ");
    },
    read(a) {
      if (typeof document > "u") return null;
      const n = document.cookie.match(new RegExp("(?:^|; )" + a + "=([^;]*)"));
      return n ? decodeURIComponent(n[1]) : null;
    },
    remove(a) {
      this.write(a, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
), Xr = (a) => a instanceof ce ? { ...a } : a;
function Re(a, n) {
  n = n || {};
  const i = {};
  function e(s, o, f, p) {
    return F.isPlainObject(s) && F.isPlainObject(o) ? F.merge.call({ caseless: p }, s, o) : F.isPlainObject(o) ? F.merge({}, o) : F.isArray(o) ? o.slice() : o;
  }
  function t(s, o, f, p) {
    if (F.isUndefined(o)) {
      if (!F.isUndefined(s))
        return e(void 0, s, f, p);
    } else return e(s, o, f, p);
  }
  function r(s, o) {
    if (!F.isUndefined(o))
      return e(void 0, o);
  }
  function c(s, o) {
    if (F.isUndefined(o)) {
      if (!F.isUndefined(s))
        return e(void 0, s);
    } else return e(void 0, o);
  }
  function l(s, o, f) {
    if (f in n)
      return e(s, o);
    if (f in a)
      return e(void 0, s);
  }
  const m = {
    url: r,
    method: r,
    data: r,
    baseURL: c,
    transformRequest: c,
    transformResponse: c,
    paramsSerializer: c,
    timeout: c,
    timeoutMessage: c,
    withCredentials: c,
    withXSRFToken: c,
    adapter: c,
    responseType: c,
    xsrfCookieName: c,
    xsrfHeaderName: c,
    onUploadProgress: c,
    onDownloadProgress: c,
    decompress: c,
    maxContentLength: c,
    maxBodyLength: c,
    beforeRedirect: c,
    transport: c,
    httpAgent: c,
    httpsAgent: c,
    cancelToken: c,
    socketPath: c,
    responseEncoding: c,
    validateStatus: l,
    headers: (s, o, f) => t(Xr(s), Xr(o), f, !0)
  };
  return F.forEach(Object.keys({ ...a, ...n }), function(o) {
    const f = m[o] || t, p = f(a[o], n[o], o);
    F.isUndefined(p) && f !== l || (i[o] = p);
  }), i;
}
const Wo = (a) => {
  const n = Re({}, a);
  let { data: i, withXSRFToken: e, xsrfHeaderName: t, xsrfCookieName: r, headers: c, auth: l } = n;
  if (n.headers = c = ce.from(c), n.url = _i(Ri(n.baseURL, n.url, n.allowAbsoluteUrls), a.params, a.paramsSerializer), l && c.set(
    "Authorization",
    "Basic " + btoa((l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : ""))
  ), F.isFormData(i)) {
    if (Q.hasStandardBrowserEnv || Q.hasStandardBrowserWebWorkerEnv)
      c.setContentType(void 0);
    else if (F.isFunction(i.getHeaders)) {
      const m = i.getHeaders(), s = ["content-type", "content-length"];
      Object.entries(m).forEach(([o, f]) => {
        s.includes(o.toLowerCase()) && c.set(o, f);
      });
    }
  }
  if (Q.hasStandardBrowserEnv && (e && F.isFunction(e) && (e = e(n)), e || e !== !1 && Q0(n.url))) {
    const m = t && r && el.read(r);
    m && c.set(t, m);
  }
  return n;
}, al = typeof XMLHttpRequest < "u", nl = al && function(a) {
  return new Promise(function(i, e) {
    const t = Wo(a);
    let r = t.data;
    const c = ce.from(t.headers).normalize();
    let { responseType: l, onUploadProgress: m, onDownloadProgress: s } = t, o, f, p, v, u;
    function d() {
      v && v(), u && u(), t.cancelToken && t.cancelToken.unsubscribe(o), t.signal && t.signal.removeEventListener("abort", o);
    }
    let x = new XMLHttpRequest();
    x.open(t.method.toUpperCase(), t.url, !0), x.timeout = t.timeout;
    function b() {
      if (!x)
        return;
      const g = ce.from(
        "getAllResponseHeaders" in x && x.getAllResponseHeaders()
      ), B = {
        data: !l || l === "text" || l === "json" ? x.responseText : x.response,
        status: x.status,
        statusText: x.statusText,
        headers: g,
        config: a,
        request: x
      };
      Pe(function(C) {
        i(C), d();
      }, function(C) {
        e(C), d();
      }, B), x = null;
    }
    "onloadend" in x ? x.onloadend = b : x.onreadystatechange = function() {
      !x || x.readyState !== 4 || x.status === 0 && !(x.responseURL && x.responseURL.indexOf("file:") === 0) || setTimeout(b);
    }, x.onabort = function() {
      x && (e(new U("Request aborted", U.ECONNABORTED, a, x)), x = null);
    }, x.onerror = function(y) {
      const B = y && y.message ? y.message : "Network Error", E = new U(B, U.ERR_NETWORK, a, x);
      E.event = y || null, e(E), x = null;
    }, x.ontimeout = function() {
      let y = t.timeout ? "timeout of " + t.timeout + "ms exceeded" : "timeout exceeded";
      const B = t.transitional || Di;
      t.timeoutErrorMessage && (y = t.timeoutErrorMessage), e(new U(
        y,
        B.clarifyTimeoutError ? U.ETIMEDOUT : U.ECONNABORTED,
        a,
        x
      )), x = null;
    }, r === void 0 && c.setContentType(null), "setRequestHeader" in x && F.forEach(c.toJSON(), function(y, B) {
      x.setRequestHeader(B, y);
    }), F.isUndefined(t.withCredentials) || (x.withCredentials = !!t.withCredentials), l && l !== "json" && (x.responseType = t.responseType), s && ([p, u] = Le(s, !0), x.addEventListener("progress", p)), m && x.upload && ([f, v] = Le(m), x.upload.addEventListener("progress", f), x.upload.addEventListener("loadend", v)), (t.cancelToken || t.signal) && (o = (g) => {
      x && (e(!g || g.type ? new ke(null, a, x) : g), x.abort(), x = null);
    }, t.cancelToken && t.cancelToken.subscribe(o), t.signal && (t.signal.aborted ? o() : t.signal.addEventListener("abort", o)));
    const h = Io(t.url);
    if (h && Q.protocols.indexOf(h) === -1) {
      e(new U("Unsupported protocol " + h + ":", U.ERR_BAD_REQUEST, a));
      return;
    }
    x.send(r || null);
  });
}, il = (a, n) => {
  const { length: i } = a = a ? a.filter(Boolean) : [];
  if (n || i) {
    let e = new AbortController(), t;
    const r = function(s) {
      if (!t) {
        t = !0, l();
        const o = s instanceof Error ? s : this.reason;
        e.abort(o instanceof U ? o : new ke(o instanceof Error ? o.message : o));
      }
    };
    let c = n && setTimeout(() => {
      c = null, r(new U(`timeout of ${n}ms exceeded`, U.ETIMEDOUT));
    }, n);
    const l = () => {
      a && (c && clearTimeout(c), c = null, a.forEach((s) => {
        s.unsubscribe ? s.unsubscribe(r) : s.removeEventListener("abort", r);
      }), a = null);
    };
    a.forEach((s) => s.addEventListener("abort", r));
    const { signal: m } = e;
    return m.unsubscribe = () => F.asap(l), m;
  }
}, tl = function* (a, n) {
  let i = a.byteLength;
  if (i < n) {
    yield a;
    return;
  }
  let e = 0, t;
  for (; e < i; )
    t = e + n, yield a.slice(e, t), e = t;
}, rl = async function* (a, n) {
  for await (const i of ol(a))
    yield* tl(i, n);
}, ol = async function* (a) {
  if (a[Symbol.asyncIterator]) {
    yield* a;
    return;
  }
  const n = a.getReader();
  try {
    for (; ; ) {
      const { done: i, value: e } = await n.read();
      if (i)
        break;
      yield e;
    }
  } finally {
    await n.cancel();
  }
}, Yr = (a, n, i, e) => {
  const t = rl(a, n);
  let r = 0, c, l = (m) => {
    c || (c = !0, e && e(m));
  };
  return new ReadableStream({
    async pull(m) {
      try {
        const { done: s, value: o } = await t.next();
        if (s) {
          l(), m.close();
          return;
        }
        let f = o.byteLength;
        if (i) {
          let p = r += f;
          i(p);
        }
        m.enqueue(new Uint8Array(o));
      } catch (s) {
        throw l(s), s;
      }
    },
    cancel(m) {
      return l(m), t.return();
    }
  }, {
    highWaterMark: 2
  });
}, Jr = 64 * 1024, { isFunction: na } = F, sl = (({ Request: a, Response: n }) => ({
  Request: a,
  Response: n
}))(F.global), {
  ReadableStream: Zr,
  TextEncoder: Qr
} = F.global, eo = (a, ...n) => {
  try {
    return !!a(...n);
  } catch {
    return !1;
  }
}, cl = (a) => {
  a = F.merge.call({
    skipUndefined: !0
  }, sl, a);
  const { fetch: n, Request: i, Response: e } = a, t = n ? na(n) : typeof fetch == "function", r = na(i), c = na(e);
  if (!t)
    return !1;
  const l = t && na(Zr), m = t && (typeof Qr == "function" ? /* @__PURE__ */ ((u) => (d) => u.encode(d))(new Qr()) : async (u) => new Uint8Array(await new i(u).arrayBuffer())), s = r && l && eo(() => {
    let u = !1;
    const d = new i(Q.origin, {
      body: new Zr(),
      method: "POST",
      get duplex() {
        return u = !0, "half";
      }
    }).headers.has("Content-Type");
    return u && !d;
  }), o = c && l && eo(() => F.isReadableStream(new e("").body)), f = {
    stream: o && ((u) => u.body)
  };
  t && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((u) => {
    !f[u] && (f[u] = (d, x) => {
      let b = d && d[u];
      if (b)
        return b.call(d);
      throw new U(`Response type '${u}' is not supported`, U.ERR_NOT_SUPPORT, x);
    });
  });
  const p = async (u) => {
    if (u == null)
      return 0;
    if (F.isBlob(u))
      return u.size;
    if (F.isSpecCompliantForm(u))
      return (await new i(Q.origin, {
        method: "POST",
        body: u
      }).arrayBuffer()).byteLength;
    if (F.isArrayBufferView(u) || F.isArrayBuffer(u))
      return u.byteLength;
    if (F.isURLSearchParams(u) && (u = u + ""), F.isString(u))
      return (await m(u)).byteLength;
  }, v = async (u, d) => {
    const x = F.toFiniteNumber(u.getContentLength());
    return x ?? p(d);
  };
  return async (u) => {
    let {
      url: d,
      method: x,
      data: b,
      signal: h,
      cancelToken: g,
      timeout: y,
      onDownloadProgress: B,
      onUploadProgress: E,
      responseType: C,
      headers: k,
      withCredentials: z = "same-origin",
      fetchOptions: A
    } = Wo(u), D = n || fetch;
    C = C ? (C + "").toLowerCase() : "text";
    let j = il([h, g && g.toAbortSignal()], y), T = null;
    const N = j && j.unsubscribe && (() => {
      j.unsubscribe();
    });
    let $;
    try {
      if (E && s && x !== "get" && x !== "head" && ($ = await v(k, b)) !== 0) {
        let w = new i(d, {
          method: "POST",
          body: b,
          duplex: "half"
        }), R;
        if (F.isFormData(b) && (R = w.headers.get("content-type")) && k.setContentType(R), w.body) {
          const [q, S] = $a(
            $,
            Le(Ma(E))
          );
          b = Yr(w.body, Jr, q, S);
        }
      }
      F.isString(z) || (z = z ? "include" : "omit");
      const _ = r && "credentials" in i.prototype, P = {
        ...A,
        signal: j,
        method: x.toUpperCase(),
        headers: k.normalize().toJSON(),
        body: b,
        duplex: "half",
        credentials: _ ? z : void 0
      };
      T = r && new i(d, P);
      let O = await (r ? D(T, A) : D(d, P));
      const H = o && (C === "stream" || C === "response");
      if (o && (B || H && N)) {
        const w = {};
        ["status", "statusText", "headers"].forEach((M) => {
          w[M] = O[M];
        });
        const R = F.toFiniteNumber(O.headers.get("content-length")), [q, S] = B && $a(
          R,
          Le(Ma(B), !0)
        ) || [];
        O = new e(
          Yr(O.body, Jr, q, () => {
            S && S(), N && N();
          }),
          w
        );
      }
      C = C || "text";
      let L = await f[F.findKey(f, C) || "text"](O, u);
      return !H && N && N(), await new Promise((w, R) => {
        Pe(w, R, {
          data: L,
          headers: ce.from(O.headers),
          status: O.status,
          statusText: O.statusText,
          config: u,
          request: T
        });
      });
    } catch (_) {
      throw N && N(), _ && _.name === "TypeError" && /Load failed|fetch/i.test(_.message) ? Object.assign(
        new U("Network Error", U.ERR_NETWORK, u, T),
        {
          cause: _.cause || _
        }
      ) : U.from(_, _ && _.code, u, T);
    }
  };
}, pl = /* @__PURE__ */ new Map(), Go = (a) => {
  let n = a && a.env || {};
  const { fetch: i, Request: e, Response: t } = n, r = [
    e,
    t,
    i
  ];
  let c = r.length, l = c, m, s, o = pl;
  for (; l--; )
    m = r[l], s = o.get(m), s === void 0 && o.set(m, s = l ? /* @__PURE__ */ new Map() : cl(n)), o = s;
  return s;
};
Go();
const Si = {
  http: Z0,
  xhr: nl,
  fetch: {
    get: Go
  }
};
F.forEach(Si, (a, n) => {
  if (a) {
    try {
      Object.defineProperty(a, "name", { value: n });
    } catch {
    }
    Object.defineProperty(a, "adapterName", { value: n });
  }
});
const ao = (a) => `- ${a}`, ll = (a) => F.isFunction(a) || a === null || a === !1;
function ul(a, n) {
  a = F.isArray(a) ? a : [a];
  const { length: i } = a;
  let e, t;
  const r = {};
  for (let c = 0; c < i; c++) {
    e = a[c];
    let l;
    if (t = e, !ll(e) && (t = Si[(l = String(e)).toLowerCase()], t === void 0))
      throw new U(`Unknown adapter '${l}'`);
    if (t && (F.isFunction(t) || (t = t.get(n))))
      break;
    r[l || "#" + c] = t;
  }
  if (!t) {
    const c = Object.entries(r).map(
      ([m, s]) => `adapter ${m} ` + (s === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let l = i ? c.length > 1 ? `since :
` + c.map(ao).join(`
`) : " " + ao(c[0]) : "as no adapter specified";
    throw new U(
      "There is no suitable adapter to dispatch the request " + l,
      "ERR_NOT_SUPPORT"
    );
  }
  return t;
}
const Ko = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: ul,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Si
};
function pi(a) {
  if (a.cancelToken && a.cancelToken.throwIfRequested(), a.signal && a.signal.aborted)
    throw new ke(null, a);
}
function no(a) {
  return pi(a), a.headers = ce.from(a.headers), a.data = ai.call(
    a,
    a.transformRequest
  ), ["post", "put", "patch"].indexOf(a.method) !== -1 && a.headers.setContentType("application/x-www-form-urlencoded", !1), Ko.getAdapter(a.adapter || Je.adapter, a)(a).then(function(e) {
    return pi(a), e.data = ai.call(
      a,
      a.transformResponse,
      e
    ), e.headers = ce.from(e.headers), e;
  }, function(e) {
    return No(e) || (pi(a), e && e.response && (e.response.data = ai.call(
      a,
      a.transformResponse,
      e.response
    ), e.response.headers = ce.from(e.response.headers))), Promise.reject(e);
  });
}
const Qa = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((a, n) => {
  Qa[a] = function(e) {
    return typeof e === a || "a" + (n < 1 ? "n " : " ") + a;
  };
});
const io = {};
Qa.transitional = function(n, i, e) {
  function t(r, c) {
    return "[Axios v" + Ia + "] Transitional option '" + r + "'" + c + (e ? ". " + e : "");
  }
  return (r, c, l) => {
    if (n === !1)
      throw new U(
        t(c, " has been removed" + (i ? " in " + i : "")),
        U.ERR_DEPRECATED
      );
    return i && !io[c] && (io[c] = !0, console.warn(
      t(
        c,
        " has been deprecated since v" + i + " and will be removed in the near future"
      )
    )), n ? n(r, c, l) : !0;
  };
};
Qa.spelling = function(n) {
  return (i, e) => (console.warn(`${e} is likely a misspelling of ${n}`), !0);
};
function xl(a, n, i) {
  if (typeof a != "object")
    throw new U("options must be an object", U.ERR_BAD_OPTION_VALUE);
  const e = Object.keys(a);
  let t = e.length;
  for (; t-- > 0; ) {
    const r = e[t], c = n[r];
    if (c) {
      const l = a[r], m = l === void 0 || c(l, r, a);
      if (m !== !0)
        throw new U("option " + r + " must be " + m, U.ERR_BAD_OPTION_VALUE);
      continue;
    }
    if (i !== !0)
      throw new U("Unknown option " + r, U.ERR_BAD_OPTION);
  }
}
const Ha = {
  assertOptions: xl,
  validators: Qa
}, he = Ha.validators;
let De = class {
  constructor(n) {
    this.defaults = n || {}, this.interceptors = {
      request: new kr(),
      response: new kr()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(n, i) {
    try {
      return await this._request(n, i);
    } catch (e) {
      if (e instanceof Error) {
        let t = {};
        Error.captureStackTrace ? Error.captureStackTrace(t) : t = new Error();
        const r = t.stack ? t.stack.replace(/^.+\n/, "") : "";
        try {
          e.stack ? r && !String(e.stack).endsWith(r.replace(/^.+\n.+\n/, "")) && (e.stack += `
` + r) : e.stack = r;
        } catch {
        }
      }
      throw e;
    }
  }
  _request(n, i) {
    typeof n == "string" ? (i = i || {}, i.url = n) : i = n || {}, i = Re(this.defaults, i);
    const { transitional: e, paramsSerializer: t, headers: r } = i;
    e !== void 0 && Ha.assertOptions(e, {
      silentJSONParsing: he.transitional(he.boolean),
      forcedJSONParsing: he.transitional(he.boolean),
      clarifyTimeoutError: he.transitional(he.boolean)
    }, !1), t != null && (F.isFunction(t) ? i.paramsSerializer = {
      serialize: t
    } : Ha.assertOptions(t, {
      encode: he.function,
      serialize: he.function
    }, !0)), i.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? i.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : i.allowAbsoluteUrls = !0), Ha.assertOptions(i, {
      baseUrl: he.spelling("baseURL"),
      withXsrfToken: he.spelling("withXSRFToken")
    }, !0), i.method = (i.method || this.defaults.method || "get").toLowerCase();
    let c = r && F.merge(
      r.common,
      r[i.method]
    );
    r && F.forEach(
      ["delete", "get", "head", "post", "put", "patch", "common"],
      (u) => {
        delete r[u];
      }
    ), i.headers = ce.concat(c, r);
    const l = [];
    let m = !0;
    this.interceptors.request.forEach(function(d) {
      typeof d.runWhen == "function" && d.runWhen(i) === !1 || (m = m && d.synchronous, l.unshift(d.fulfilled, d.rejected));
    });
    const s = [];
    this.interceptors.response.forEach(function(d) {
      s.push(d.fulfilled, d.rejected);
    });
    let o, f = 0, p;
    if (!m) {
      const u = [no.bind(this), void 0];
      u.unshift(...l), u.push(...s), p = u.length, o = Promise.resolve(i);
      let d = i;
      for (; f < p; )
        o = o.then(u[f++]).then((x) => {
          d = x !== void 0 ? x : d;
        }).catch(u[f++]).then(() => d);
      return o;
    }
    p = l.length;
    let v = i;
    for (; f < p; ) {
      const u = l[f++], d = l[f++];
      try {
        v = u(v);
      } catch (x) {
        d.call(this, x);
        break;
      }
    }
    try {
      o = no.call(this, v);
    } catch (u) {
      return Promise.reject(u);
    }
    for (f = 0, p = s.length; f < p; )
      o = o.then(s[f++]).catch(s[f++]);
    return o;
  }
  getUri(n) {
    n = Re(this.defaults, n);
    const i = Ri(n.baseURL, n.url, n.allowAbsoluteUrls);
    return _i(i, n.params, n.paramsSerializer);
  }
};
F.forEach(["delete", "get", "head", "options"], function(n) {
  De.prototype[n] = function(i, e) {
    return this.request(Re(e || {}, {
      method: n,
      url: i,
      data: (e || {}).data
    }));
  };
});
F.forEach(["post", "put", "patch"], function(n) {
  function i(e) {
    return function(r, c, l) {
      return this.request(Re(l || {}, {
        method: n,
        headers: e ? {
          "Content-Type": "multipart/form-data"
        } : {},
        url: r,
        data: c
      }));
    };
  }
  De.prototype[n] = i(), De.prototype[n + "Form"] = i(!0);
});
let dl = class Vo {
  constructor(n) {
    if (typeof n != "function")
      throw new TypeError("executor must be a function.");
    let i;
    this.promise = new Promise(function(r) {
      i = r;
    });
    const e = this;
    this.promise.then((t) => {
      if (!e._listeners) return;
      let r = e._listeners.length;
      for (; r-- > 0; )
        e._listeners[r](t);
      e._listeners = null;
    }), this.promise.then = (t) => {
      let r;
      const c = new Promise((l) => {
        e.subscribe(l), r = l;
      }).then(t);
      return c.cancel = function() {
        e.unsubscribe(r);
      }, c;
    }, n(function(r, c, l) {
      e.reason || (e.reason = new ke(r, c, l), i(e.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(n) {
    if (this.reason) {
      n(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(n) : this._listeners = [n];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(n) {
    if (!this._listeners)
      return;
    const i = this._listeners.indexOf(n);
    i !== -1 && this._listeners.splice(i, 1);
  }
  toAbortSignal() {
    const n = new AbortController(), i = (e) => {
      n.abort(e);
    };
    return this.subscribe(i), n.signal.unsubscribe = () => this.unsubscribe(i), n.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let n;
    return {
      token: new Vo(function(t) {
        n = t;
      }),
      cancel: n
    };
  }
};
function fl(a) {
  return function(i) {
    return a.apply(null, i);
  };
}
function ml(a) {
  return F.isObject(a) && a.isAxiosError === !0;
}
const hi = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(hi).forEach(([a, n]) => {
  hi[n] = a;
});
function Xo(a) {
  const n = new De(a), i = xo(De.prototype.request, n);
  return F.extend(i, De.prototype, n, { allOwnKeys: !0 }), F.extend(i, n, null, { allOwnKeys: !0 }), i.create = function(t) {
    return Xo(Re(a, t));
  }, i;
}
const ae = Xo(Je);
ae.Axios = De;
ae.CanceledError = ke;
ae.CancelToken = dl;
ae.isCancel = No;
ae.VERSION = Ia;
ae.toFormData = Za;
ae.AxiosError = U;
ae.Cancel = ae.CanceledError;
ae.all = function(n) {
  return Promise.all(n);
};
ae.spread = fl;
ae.isAxiosError = ml;
ae.mergeConfig = Re;
ae.AxiosHeaders = ce;
ae.formToJSON = (a) => Uo(F.isHTMLForm(a) ? new FormData(a) : a);
ae.getAdapter = Ko.getAdapter;
ae.HttpStatusCode = hi;
ae.default = ae;
const {
  Axios: Ol,
  AxiosError: ql,
  CanceledError: Pl,
  isCancel: zl,
  CancelToken: Ll,
  VERSION: Ul,
  all: Nl,
  Cancel: Hl,
  isAxiosError: Il,
  spread: $l,
  toFormData: Ml,
  AxiosHeaders: Wl,
  HttpStatusCode: Gl,
  formToJSON: Kl,
  getAdapter: Vl,
  mergeConfig: Xl
} = ae, to = Ee.dirname(us(import.meta.url)), ji = Ge.getPath("userData"), de = Ee.join(ji, "config.json"), bi = Ee.join(ji, "history.json"), Me = Ee.join(ji, "album.json"), We = () => {
  if (!Z.existsSync(bi)) return {};
  try {
    return JSON.parse(Z.readFileSync(bi, "utf-8"));
  } catch {
    return {};
  }
}, li = (a) => {
  Z.writeFileSync(bi, JSON.stringify(a, null, 2));
}, Yo = "AureaChat-Secret-Key-Salt", ui = (a) => di.AES.encrypt(a, Yo).toString(), xi = (a) => di.AES.decrypt(a, Yo).toString(di.enc.Utf8), ro = () => {
  const a = Ee.join(to, "preload.js"), n = new oo({
    width: 1e3,
    height: 700,
    minWidth: 800,
    minHeight: 600,
    frame: !1,
    // Frameless
    transparent: !0,
    // Transparent
    backgroundColor: "#00000000",
    // Fully transparent background
    backgroundMaterial: "acrylic",
    // Native Acrylic effect (Windows 11 22H2+)
    // backgroundMaterial: 'mica', // Alternative: Mica effect
    vibrancy: "under-window",
    // macOS support
    visualEffectState: "active",
    // macOS support
    webPreferences: {
      preload: a,
      nodeIntegration: !1,
      contextIsolation: !0,
      sandbox: !1
      // Try to disable sandbox
    }
  });
  n.on("maximize", () => {
    n.webContents.send("window-maximized", !0);
  }), n.on("unmaximize", () => {
    n.webContents.send("window-maximized", !1);
  }), re.on("window-minimize", () => {
    n.minimize();
  }), re.on("window-maximize", () => {
    n.isMaximized() ? n.unmaximize() : n.maximize();
  }), re.on("window-unmaximize", () => {
    n.isMaximized() && n.unmaximize(), n.setSize(1e3, 700), n.center(), n.webContents.send("window-maximized", !1);
  }), re.on("window-resize", (i, { direction: e, deltaX: t, deltaY: r }) => {
    const c = n.getBounds(), { x: l, y: m, width: s, height: o } = c, f = 800, p = 600;
    let v = { x: l, y: m, width: s, height: o };
    if (e.includes("e") && (v.width = Math.max(f, s + t)), e.includes("s") && (v.height = Math.max(p, o + r)), e.includes("w")) {
      const u = Math.max(f, s - t);
      v.x = l + (s - u), v.width = u;
    }
    if (e.includes("n")) {
      const u = Math.max(p, o - r);
      v.y = m + (o - u), v.height = u;
    }
    n.setBounds(v);
  }), re.on("window-move", (i, { deltaX: e, deltaY: t }) => {
    const r = Math.round(e), c = Math.round(t);
    if (r === 0 && c === 0) return;
    const l = n.getBounds();
    n.setBounds({
      x: l.x + r,
      y: l.y + c,
      width: l.width,
      height: l.height
    });
  }), re.on("window-close", () => {
    n.close();
  }), re.handle("get-config", async () => {
    try {
      if (!Z.existsSync(de)) return null;
      const i = JSON.parse(Z.readFileSync(de, "utf-8"));
      return i.apiKey && (i.apiKey = xi(i.apiKey)), i;
    } catch (i) {
      return console.error("Failed to load config:", i), null;
    }
  }), re.handle("get-api-key", async () => {
    try {
      if (!Z.existsSync(de)) return null;
      const i = JSON.parse(Z.readFileSync(de, "utf-8"));
      return i.apiKey ? xi(i.apiKey) : null;
    } catch (i) {
      return console.error("Failed to load API key:", i), null;
    }
  }), re.handle("save-config", async (i, e) => {
    try {
      let t = {};
      Z.existsSync(de) && (t = JSON.parse(Z.readFileSync(de, "utf-8")));
      const r = { ...t, ...e };
      return r.apiKey && r.apiKey !== t.apiKey ? r.apiKey = ui(r.apiKey) : e.apiKey && (r.apiKey = ui(e.apiKey)), Z.writeFileSync(de, JSON.stringify(r, null, 2)), !0;
    } catch (t) {
      return console.error("Failed to save config:", t), !1;
    }
  }), re.handle("save-api-key", async (i, e) => {
    try {
      let t = {};
      Z.existsSync(de) && (t = JSON.parse(Z.readFileSync(de, "utf-8")));
      const r = ui(e), c = { ...t, apiKey: r };
      return Z.writeFileSync(de, JSON.stringify(c, null, 2)), !0;
    } catch (t) {
      return console.error("Failed to save API key:", t), !1;
    }
  }), re.handle("select-file", async () => {
    const i = await Wi.showOpenDialog(n, {
      properties: ["openFile"],
      filters: [
        { name: "Documents", extensions: ["md", "txt", "doc", "docx"] }
      ]
    });
    if (!i.canceled && i.filePaths.length > 0)
      try {
        const e = i.filePaths[0], t = Z.readFileSync(e, "utf-8");
        return { path: e, content: t };
      } catch (e) {
        return console.error("Failed to read file:", e), null;
      }
    return null;
  }), re.handle("select-image", async () => {
    const i = await Wi.showOpenDialog(n, {
      properties: ["openFile"],
      filters: [
        { name: "Images", extensions: ["jpg", "png", "jpeg", "gif", "webp"] }
      ]
    });
    if (!i.canceled && i.filePaths.length > 0)
      try {
        const e = i.filePaths[0], r = Z.readFileSync(e).toString("base64"), c = Ee.extname(e).slice(1);
        return `data:image/${c === "jpg" ? "jpeg" : c};base64,${r}`;
      } catch (e) {
        return console.error("Failed to read image:", e), null;
      }
    return null;
  }), re.handle("get-history", async (i, e) => {
    try {
      const t = We();
      return t[e] && t[e].messages ? t[e].messages : [];
    } catch (t) {
      return console.error("Failed to load history:", t), [];
    }
  }), re.handle("save-message", async (i, { chatId: e, message: t }) => {
    try {
      const r = We();
      return r[e] || (r[e] = { messages: [], pinned: !1 }), r[e].messages || (r[e].messages = []), r[e].messages.push(t), li(r), !0;
    } catch (r) {
      return console.error("Failed to save message:", r), !1;
    }
  }), re.handle("clear-history", async (i, e) => {
    try {
      const t = We();
      return t[e] && (t[e].messages = [], li(t)), !0;
    } catch (t) {
      return console.error("Failed to clear history:", t), !1;
    }
  }), re.handle("toggle-pin", async (i, e) => {
    try {
      const t = We();
      return t[e] || (t[e] = { messages: [], pinned: !1 }), t[e].pinned = !t[e].pinned, li(t), t[e].pinned;
    } catch (t) {
      return console.error("Failed to toggle pin:", t), !1;
    }
  }), re.handle("get-chat-meta", async (i, e) => {
    const t = We();
    return t[e] ? { pinned: t[e].pinned } : { pinned: !1 };
  }), re.handle("get-album", async () => {
    try {
      return Z.existsSync(Me) ? JSON.parse(Z.readFileSync(Me, "utf-8")) : [];
    } catch {
      return [];
    }
  }), re.handle("save-album-image", async (i, e) => {
    try {
      let t = [];
      return Z.existsSync(Me) && (t = JSON.parse(Z.readFileSync(Me, "utf-8"))), t.unshift(e), Z.writeFileSync(Me, JSON.stringify(t, null, 2)), !0;
    } catch (t) {
      return console.error("Failed to save album:", t), !1;
    }
  }), re.handle("chat-completion", async (i, { messages: e, systemPrompt: t }) => {
    try {
      let r = "";
      if (Z.existsSync(de)) {
        const m = JSON.parse(Z.readFileSync(de, "utf-8"));
        m.apiKey && (r = xi(m.apiKey));
      }
      if (!r)
        throw new Error("API Key not found or invalid");
      const c = [
        { role: "system", content: t },
        ...e
      ];
      return (await ae.post("https://api.deepseek.com/v1/chat/completions", {
        model: "deepseek-chat",
        messages: c,
        stream: !1
      }, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${r}`
        }
      })).data.choices[0].message.content;
    } catch (r) {
      throw console.error("DeepSeek API Error:", r.response ? r.response.data : r.message), r;
    }
  }), process.env.VITE_DEV_SERVER_URL ? n.loadURL(process.env.VITE_DEV_SERVER_URL) : n.loadFile(Ee.join(to, "../dist/index.html"));
};
Ge.whenReady().then(() => {
  ro(), Ge.on("activate", () => {
    oo.getAllWindows().length === 0 && ro();
  });
});
Ge.on("window-all-closed", () => {
  process.platform !== "darwin" && Ge.quit();
});
