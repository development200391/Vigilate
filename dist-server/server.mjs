import { createRequire } from "node:module";
import { exec } from "node:child_process";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { networkInterfaces } from "node:os";
// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod, mod.exports), cb = null), mod.exports);
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
var __require = /* #__PURE__ */ (() => createRequire(import.meta.url))();
// node_modules/ws/lib/constants.js
var require_constants = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var BINARY_TYPES = [
		"nodebuffer",
		"arraybuffer",
		"fragments"
	];
	var hasBlob = typeof Blob !== "undefined";
	if (hasBlob) BINARY_TYPES.push("blob");
	module.exports = {
		BINARY_TYPES,
		CLOSE_TIMEOUT: 3e4,
		EMPTY_BUFFER: Buffer.alloc(0),
		GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
		hasBlob,
		kForOnEventAttribute: Symbol("kIsForOnEventAttribute"),
		kListener: Symbol("kListener"),
		kStatusCode: Symbol("status-code"),
		kWebSocket: Symbol("websocket"),
		NOOP: () => {}
	};
}));
// node_modules/ws/lib/buffer-util.js
var require_buffer_util = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { websocketMask, websocketUnmask } = __require("http");
	var { types: { isAnyArrayBuffer } } = __require("util");
	var { EMPTY_BUFFER } = require_constants();
	var FastBuffer = Buffer[Symbol.species];
	/**
	* Merges an array of buffers into a new buffer.
	*
	* @param {Buffer[]} list The array of buffers to concat
	* @param {Number} totalLength The total length of buffers in the list
	* @return {Buffer} The resulting buffer
	* @public
	*/
	function concat(list, totalLength) {
		if (list.length === 0) return EMPTY_BUFFER;
		if (list.length === 1) return list[0];
		const target = Buffer.allocUnsafe(totalLength);
		let offset = 0;
		for (let i = 0; i < list.length; i++) {
			const buf = list[i];
			target.set(buf, offset);
			offset += buf.length;
		}
		if (offset < totalLength) return new FastBuffer(target.buffer, target.byteOffset, offset);
		return target;
	}
	/**
	* Merges an array of buffers into a new unpooled buffer.
	*
	* @param {Buffer[]} list The array of buffers to concat
	* @param {Number} totalLength The total length of buffers in the list
	* @return {Buffer} The resulting buffer
	* @public
	*/
	function concatSlow(list, totalLength) {
		if (list.length === 0) return EMPTY_BUFFER;
		if (list.length === 1) {
			const buf = list[0];
			if (buf.length === buf.buffer.byteLength) return buf;
			const target = Buffer.allocUnsafeSlow(buf.length);
			target.set(buf);
			return target;
		}
		const target = Buffer.allocUnsafeSlow(totalLength);
		let offset = 0;
		for (let i = 0; i < list.length; i++) {
			const buf = list[i];
			target.set(buf, offset);
			offset += buf.length;
		}
		if (offset < totalLength) return new FastBuffer(target.buffer, target.byteOffset, offset);
		return target;
	}
	/**
	* Masks a buffer using the given mask.
	*
	* @param {Buffer} source The buffer to mask
	* @param {Buffer} mask The mask to use
	* @param {Buffer} output The buffer where to store the result
	* @param {Number} offset The offset at which to start writing
	* @param {Number} length The number of bytes to mask.
	* @public
	*/
	function _mask(source, mask, output, offset, length) {
		for (let i = 0; i < length; i++) output[offset + i] = source[i] ^ mask[i & 3];
	}
	/**
	* Unmasks a buffer using the given mask.
	*
	* @param {Buffer} buffer The buffer to unmask
	* @param {Buffer} mask The mask to use
	* @public
	*/
	function _unmask(buffer, mask) {
		for (let i = 0; i < buffer.length; i++) buffer[i] ^= mask[i & 3];
	}
	/**
	* Converts a buffer to an `ArrayBuffer`.
	*
	* @param {Buffer} buf The buffer to convert
	* @return {ArrayBuffer} Converted buffer
	* @public
	*/
	function toArrayBuffer(buf) {
		if (buf.length === buf.buffer.byteLength) return buf.buffer;
		return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
	}
	/**
	* Converts `data` to a `Buffer`.
	*
	* @param {*} data The data to convert
	* @return {Buffer} The buffer
	* @throws {TypeError}
	* @public
	*/
	function toBuffer(data) {
		toBuffer.readOnly = true;
		if (Buffer.isBuffer(data)) return data;
		let buf;
		if (isAnyArrayBuffer(data)) buf = new FastBuffer(data);
		else if (ArrayBuffer.isView(data)) buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
		else {
			buf = Buffer.from(data);
			toBuffer.readOnly = false;
		}
		return buf;
	}
	module.exports = {
		concat,
		concatSlow,
		mask: _mask,
		toArrayBuffer,
		toBuffer,
		unmask: _unmask
	};
	/* istanbul ignore else */
	if (websocketMask) {
		module.exports.mask = function(source, mask, output, offset, length) {
			if (length < 24) _mask(source, mask, output, offset, length);
			else websocketMask(source, mask, output, offset, length);
		};
		module.exports.unmask = function(buffer, mask) {
			if (buffer.length < 24) _unmask(buffer, mask);
			else websocketUnmask(buffer, mask);
		};
	} else if (!process.env.WS_NO_BUFFER_UTIL) try {
		const bufferUtil = __require("bufferutil");
		module.exports.mask = function(source, mask, output, offset, length) {
			if (length < 48) _mask(source, mask, output, offset, length);
			else bufferUtil.mask(source, mask, output, offset, length);
		};
		module.exports.unmask = function(buffer, mask) {
			if (buffer.length < 32) _unmask(buffer, mask);
			else bufferUtil.unmask(buffer, mask);
		};
	} catch (e) {}
}));
// node_modules/ws/lib/limiter.js
var require_limiter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var kDone = Symbol("kDone");
	var kRun = Symbol("kRun");
	/**
	* A very simple job queue with adjustable concurrency. Adapted from
	* https://github.com/STRML/async-limiter
	*/
	var Limiter = class {
		/**
		* Creates a new `Limiter`.
		*
		* @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
		*     to run concurrently
		*/
		constructor(concurrency) {
			this[kDone] = () => {
				this.pending--;
				this[kRun]();
			};
			this.concurrency = concurrency || 1e400;
			this.jobs = [];
			this.pending = 0;
		}
		/**
		* Adds a job to the queue.
		*
		* @param {Function} job The job to run
		* @public
		*/
		add(job) {
			this.jobs.push(job);
			this[kRun]();
		}
		/**
		* Removes a job from the queue and runs it if possible.
		*
		* @private
		*/
		[kRun]() {
			if (this.pending === this.concurrency) return;
			if (this.jobs.length) {
				const job = this.jobs.shift();
				this.pending++;
				job(this[kDone]);
			}
		}
	};
	module.exports = Limiter;
}));
// node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var zlib = __require("zlib");
	var bufferUtil = require_buffer_util();
	var Limiter = require_limiter();
	var { kStatusCode, NOOP } = require_constants();
	var FastBuffer = Buffer[Symbol.species];
	var TRAILER = Buffer.from([
		0,
		0,
		255,
		255
	]);
	var kPerMessageDeflate = Symbol("permessage-deflate");
	var kTotalLength = Symbol("total-length");
	var kCallback = Symbol("callback");
	var kBuffers = Symbol("buffers");
	var windowBitsRegex = /^(?:[89]|1[0-5])$/;
	var zlibLimiter;
	/**
	* permessage-deflate implementation.
	*/
	var PerMessageDeflate = class {
		/**
		* Creates a PerMessageDeflate instance.
		*
		* @param {Object} [options] Configuration options
		* @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
		*     for, or request, a custom client window size
		* @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
		*     acknowledge disabling of client context takeover
		* @param {Number} [options.concurrencyLimit=10] The number of concurrent
		*     calls to zlib
		* @param {Boolean} [options.isServer=false] Create the instance in either
		*     server or client mode
		* @param {Number} [options.maxPayload=0] The maximum allowed message length
		* @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
		*     use of a custom server window size
		* @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
		*     disabling of server context takeover
		* @param {Number} [options.threshold=1024] Size (in bytes) below which
		*     messages should not be compressed if context takeover is disabled
		* @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
		*     deflate
		* @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
		*     inflate
		*/
		constructor(options) {
			this._options = options || {};
			this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
			this._maxPayload = this._options.maxPayload | 0;
			this._isServer = !!this._options.isServer;
			this._deflate = null;
			this._inflate = null;
			this.params = null;
			if (!zlibLimiter) zlibLimiter = new Limiter(this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10);
		}
		/**
		* @type {String}
		*/
		static get extensionName() {
			return "permessage-deflate";
		}
		/**
		* Create an extension negotiation offer.
		*
		* @return {Object} Extension parameters
		* @public
		*/
		offer() {
			const params = {};
			if (this._options.serverNoContextTakeover) params.server_no_context_takeover = true;
			if (this._options.clientNoContextTakeover) params.client_no_context_takeover = true;
			if (this._options.serverMaxWindowBits) params.server_max_window_bits = this._options.serverMaxWindowBits;
			if (this._options.clientMaxWindowBits) params.client_max_window_bits = this._options.clientMaxWindowBits;
			else if (this._options.clientMaxWindowBits == null) params.client_max_window_bits = true;
			return params;
		}
		/**
		* Accept an extension negotiation offer/response.
		*
		* @param {Array} configurations The extension negotiation offers/response
		* @return {Object} Accepted configuration
		* @public
		*/
		accept(configurations) {
			configurations = this.normalizeParams(configurations);
			this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
			return this.params;
		}
		/**
		* Releases all resources used by the extension.
		*
		* @public
		*/
		cleanup() {
			if (this._inflate) {
				this._inflate.close();
				this._inflate = null;
			}
			if (this._deflate) {
				const callback = this._deflate[kCallback];
				this._deflate.close();
				this._deflate = null;
				if (callback) callback(/* @__PURE__ */ new Error("The deflate stream was closed while data was being processed"));
			}
		}
		/**
		*  Accept an extension negotiation offer.
		*
		* @param {Array} offers The extension negotiation offers
		* @return {Object} Accepted configuration
		* @private
		*/
		acceptAsServer(offers) {
			const opts = this._options;
			const accepted = offers.find((params) => {
				if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) return false;
				return true;
			});
			if (!accepted) throw new Error("None of the extension offers can be accepted");
			if (opts.serverNoContextTakeover) accepted.server_no_context_takeover = true;
			if (opts.clientNoContextTakeover) accepted.client_no_context_takeover = true;
			if (typeof opts.serverMaxWindowBits === "number") accepted.server_max_window_bits = opts.serverMaxWindowBits;
			if (typeof opts.clientMaxWindowBits === "number") accepted.client_max_window_bits = opts.clientMaxWindowBits;
			else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) delete accepted.client_max_window_bits;
			return accepted;
		}
		/**
		* Accept the extension negotiation response.
		*
		* @param {Array} response The extension negotiation response
		* @return {Object} Accepted configuration
		* @private
		*/
		acceptAsClient(response) {
			if (response.length > 1) throw new Error("Multiple extension negotiation responses");
			const params = response[0];
			if (!params.client_no_context_takeover) {
				if (this._options.clientNoContextTakeover) params.client_no_context_takeover = true;
			} else if (this._options.clientNoContextTakeover === false) throw new Error("Unexpected parameter \"client_no_context_takeover\"");
			if (this._options.serverNoContextTakeover && !params.server_no_context_takeover) throw new Error("Missing parameter \"server_no_context_takeover\"");
			if (!params.client_max_window_bits) {
				if (typeof this._options.clientMaxWindowBits === "number") params.client_max_window_bits = this._options.clientMaxWindowBits;
			} else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) throw new Error("Unexpected or invalid parameter \"client_max_window_bits\"");
			if (typeof this._options.serverMaxWindowBits === "number" && (!params.server_max_window_bits || params.server_max_window_bits > this._options.serverMaxWindowBits)) throw new Error("Missing or invalid parameter \"server_max_window_bits\"");
			return params;
		}
		/**
		* Normalize parameters.
		*
		* @param {Array} configurations The extension negotiation offers/response
		* @return {Array} The offers/response with normalized parameters
		* @private
		*/
		normalizeParams(configurations) {
			configurations.forEach((params) => {
				Object.keys(params).forEach((key) => {
					let value = params[key];
					if (value.length > 1) throw new Error(`Parameter "${key}" must have only a single value`);
					value = value[0];
					if (key === "client_max_window_bits") {
						if (value !== true) {
							if (!windowBitsRegex.test(value)) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
							value = +value;
						} else if (!this._isServer) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
					} else if (key === "server_max_window_bits") {
						if (!windowBitsRegex.test(value)) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
						value = +value;
					} else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
						if (value !== true) throw new TypeError(`Invalid value for parameter "${key}": ${value}`);
					} else throw new Error(`Unknown parameter "${key}"`);
					params[key] = value;
				});
			});
			return configurations;
		}
		/**
		* Decompress data. Concurrency limited.
		*
		* @param {Buffer} data Compressed data
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @public
		*/
		decompress(data, fin, callback) {
			zlibLimiter.add((done) => {
				this._decompress(data, fin, (err, result) => {
					done();
					callback(err, result);
				});
			});
		}
		/**
		* Compress data. Concurrency limited.
		*
		* @param {(Buffer|String)} data Data to compress
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @public
		*/
		compress(data, fin, callback) {
			zlibLimiter.add((done) => {
				this._compress(data, fin, (err, result) => {
					done();
					callback(err, result);
				});
			});
		}
		/**
		* Decompress data.
		*
		* @param {Buffer} data Compressed data
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @private
		*/
		_decompress(data, fin, callback) {
			const endpoint = this._isServer ? "client" : "server";
			if (!this._inflate) {
				const key = `${endpoint}_max_window_bits`;
				const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
				this._inflate = zlib.createInflateRaw({
					...this._options.zlibInflateOptions,
					windowBits
				});
				this._inflate[kPerMessageDeflate] = this;
				this._inflate[kTotalLength] = 0;
				this._inflate[kBuffers] = [];
				this._inflate.on("error", inflateOnError);
				this._inflate.on("data", inflateOnData);
			}
			this._inflate[kCallback] = callback;
			this._inflate.write(data);
			if (fin) this._inflate.write(TRAILER);
			this._inflate.flush(() => {
				if (!this._inflate) return;
				const data = (fin ? bufferUtil.concat : bufferUtil.concatSlow)(this._inflate[kBuffers], this._inflate[kTotalLength]);
				if (this._inflate._readableState.endEmitted) {
					this._inflate.close();
					this._inflate = null;
				} else {
					this._inflate[kTotalLength] = 0;
					this._inflate[kBuffers] = [];
					if (fin && this.params[`${endpoint}_no_context_takeover`]) this._inflate.reset();
				}
				callback(null, data);
			});
		}
		/**
		* Compress data.
		*
		* @param {(Buffer|String)} data Data to compress
		* @param {Boolean} fin Specifies whether or not this is the last fragment
		* @param {Function} callback Callback
		* @private
		*/
		_compress(data, fin, callback) {
			const endpoint = this._isServer ? "server" : "client";
			if (!this._deflate) {
				const key = `${endpoint}_max_window_bits`;
				const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
				this._deflate = zlib.createDeflateRaw({
					...this._options.zlibDeflateOptions,
					windowBits
				});
				this._deflate[kTotalLength] = 0;
				this._deflate[kBuffers] = [];
				this._deflate.on("data", deflateOnData);
			}
			this._deflate[kCallback] = callback;
			this._deflate.write(data);
			this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
				if (!this._deflate) return;
				let data = bufferUtil.concat(this._deflate[kBuffers], this._deflate[kTotalLength]);
				if (fin) data = new FastBuffer(data.buffer, data.byteOffset, data.length - 4);
				this._deflate[kCallback] = null;
				this._deflate[kTotalLength] = 0;
				this._deflate[kBuffers] = [];
				if (fin && this.params[`${endpoint}_no_context_takeover`]) this._deflate.reset();
				callback(null, data);
			});
		}
	};
	module.exports = PerMessageDeflate;
	/**
	* The listener of the `zlib.DeflateRaw` stream `'data'` event.
	*
	* @param {Buffer} chunk A chunk of data
	* @private
	*/
	function deflateOnData(chunk) {
		this[kBuffers].push(chunk);
		this[kTotalLength] += chunk.length;
	}
	/**
	* The listener of the `zlib.InflateRaw` stream `'data'` event.
	*
	* @param {Buffer} chunk A chunk of data
	* @private
	*/
	function inflateOnData(chunk) {
		this[kTotalLength] += chunk.length;
		if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
			this[kBuffers].push(chunk);
			return;
		}
		this.removeListener("data", inflateOnData);
		this.removeListener("error", inflateOnError);
		this.on("error", NOOP);
		this.close();
		this[kPerMessageDeflate]._inflate = null;
		const err = /* @__PURE__ */ new RangeError("Max payload size exceeded");
		err.code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
		err[kStatusCode] = 1009;
		this[kCallback](err);
	}
	/**
	* The listener of the `zlib.InflateRaw` stream `'error'` event.
	*
	* @param {Error} err The emitted error
	* @private
	*/
	function inflateOnError(err) {
		this[kPerMessageDeflate]._inflate = null;
		err[kStatusCode] = 1007;
		this[kCallback](err);
	}
}));
// node_modules/ws/lib/validation.js
var require_validation = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { isUtf8 } = __require("buffer");
	var { hasBlob } = require_constants();
	/**
	* Checks if a status code is allowed in a close frame.
	*
	* @param {Number} code The status code
	* @return {Boolean} `true` if the status code is valid, else `false`
	* @public
	*/
	function isValidStatusCode(code) {
		return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
	}
	/**
	* Checks if a given buffer contains only correct UTF-8.
	* Ported from https://www.cl.cam.ac.uk/%7Emgk25/ucs/utf8_check.c by
	* Markus Kuhn.
	*
	* @param {Buffer} buf The buffer to check
	* @return {Boolean} `true` if `buf` contains only correct UTF-8, else `false`
	* @public
	*/
	function _isValidUTF8(buf) {
		const len = buf.length;
		let i = 0;
		while (i < len) if ((buf[i] & 128) === 0) i++;
		else if ((buf[i] & 224) === 192) {
			if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) return false;
			i += 2;
		} else if ((buf[i] & 240) === 224) {
			if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || buf[i] === 237 && (buf[i + 1] & 224) === 160) return false;
			i += 3;
		} else if ((buf[i] & 248) === 240) {
			if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) return false;
			i += 4;
		} else return false;
		return true;
	}
	/**
	* Determines whether a value is a `Blob`.
	*
	* @param {*} value The value to be tested
	* @return {Boolean} `true` if `value` is a `Blob`, else `false`
	* @private
	*/
	function isBlob(value) {
		return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
	}
	module.exports = {
		isBlob,
		isValidStatusCode,
		isValidUTF8: _isValidUTF8,
		tokenChars: [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			0,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			1,
			1,
			0,
			1,
			1,
			0,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			0,
			0,
			0,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			1,
			0,
			1,
			0,
			1,
			0
		]
	};
	/* istanbul ignore else */
	if (isUtf8) module.exports.isValidUTF8 = function(buf) {
		return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
	};
	else if (!process.env.WS_NO_UTF_8_VALIDATE) try {
		const isValidUTF8 = __require("utf-8-validate");
		module.exports.isValidUTF8 = function(buf) {
			return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
		};
	} catch (e) {}
}));
// node_modules/ws/lib/receiver.js
var require_receiver = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { Writable } = __require("stream");
	var PerMessageDeflate = require_permessage_deflate();
	var { BINARY_TYPES, EMPTY_BUFFER, kStatusCode, kWebSocket } = require_constants();
	var { concat, toArrayBuffer, unmask } = require_buffer_util();
	var { isValidStatusCode, isValidUTF8 } = require_validation();
	var FastBuffer = Buffer[Symbol.species];
	var GET_INFO = 0;
	var GET_PAYLOAD_LENGTH_16 = 1;
	var GET_PAYLOAD_LENGTH_64 = 2;
	var GET_MASK = 3;
	var GET_DATA = 4;
	var INFLATING = 5;
	var DEFER_EVENT = 6;
	/**
	* HyBi Receiver implementation.
	*
	* @extends Writable
	*/
	var Receiver = class extends Writable {
		/**
		* Creates a Receiver instance.
		*
		* @param {Object} [options] Options object
		* @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
		*     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
		*     multiple times in the same tick
		* @param {String} [options.binaryType=nodebuffer] The type for binary data
		* @param {Object} [options.extensions] An object containing the negotiated
		*     extensions
		* @param {Boolean} [options.isServer=false] Specifies whether to operate in
		*     client or server mode
		* @param {Number} [options.maxBufferedChunks=0] The maximum number of
		*     buffered data chunks
		* @param {Number} [options.maxFragments=0] The maximum number of message
		*     fragments
		* @param {Number} [options.maxPayload=0] The maximum allowed message length
		* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
		*     not to skip UTF-8 validation for text and close messages
		*/
		constructor(options = {}) {
			super();
			this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
			this._binaryType = options.binaryType || BINARY_TYPES[0];
			this._extensions = options.extensions || {};
			this._isServer = !!options.isServer;
			this._maxBufferedChunks = options.maxBufferedChunks | 0;
			this._maxFragments = options.maxFragments | 0;
			this._maxPayload = options.maxPayload | 0;
			this._skipUTF8Validation = !!options.skipUTF8Validation;
			this[kWebSocket] = void 0;
			this._bufferedBytes = 0;
			this._buffers = [];
			this._headIndex = 0;
			this._compressed = false;
			this._payloadLength = 0;
			this._mask = void 0;
			this._fragmented = 0;
			this._masked = false;
			this._fin = false;
			this._opcode = 0;
			this._totalPayloadLength = 0;
			this._messageLength = 0;
			this._numFragments = 0;
			this._fragments = [];
			this._errored = false;
			this._loop = false;
			this._state = GET_INFO;
		}
		/**
		* Implements `Writable.prototype._write()`.
		*
		* @param {Buffer} chunk The chunk of data to write
		* @param {String} encoding The character encoding of `chunk`
		* @param {Function} cb Callback
		* @private
		*/
		_write(chunk, encoding, cb) {
			if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
				cb();
				return;
			}
			if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
				cb(this.createError(RangeError, "Too many buffered chunks", false, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS"));
				return;
			}
			this._bufferedBytes += chunk.length;
			this._buffers.push(chunk);
			this.startLoop(cb);
		}
		/**
		* Consumes `n` bytes from the buffered data.
		*
		* @param {Number} n The number of bytes to consume
		* @return {Buffer} The consumed bytes
		* @private
		*/
		consume(n) {
			this._bufferedBytes -= n;
			const head = this._buffers[this._headIndex];
			if (n === head.length) {
				this._headIndex++;
				if (!this._fin && !this._compressed && this._state === GET_DATA && head.length !== head.buffer.byteLength) {
					const dst = Buffer.allocUnsafeSlow(n);
					dst.set(head);
					return dst;
				}
				return head;
			}
			if (n < head.length) {
				this._buffers[this._headIndex] = new FastBuffer(head.buffer, head.byteOffset + n, head.length - n);
				if (!this._fin && !this._compressed && this._state === GET_DATA) {
					const dst = Buffer.allocUnsafeSlow(n);
					dst.set(new Uint8Array(head.buffer, head.byteOffset, n));
					return dst;
				}
				return new FastBuffer(head.buffer, head.byteOffset, n);
			}
			let dst;
			if (!this._fin && !this._compressed && this._state === GET_DATA) dst = Buffer.allocUnsafeSlow(n);
			else dst = Buffer.allocUnsafe(n);
			do {
				const buf = this._buffers[this._headIndex];
				const offset = dst.length - n;
				if (n >= buf.length) {
					dst.set(buf, offset);
					this._headIndex++;
				} else {
					dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
					this._buffers[this._headIndex] = new FastBuffer(buf.buffer, buf.byteOffset + n, buf.length - n);
				}
				n -= buf.length;
			} while (n > 0);
			return dst;
		}
		/**
		* Flushes already consumed buffers.
		*
		* @private
		*/
		flushConsumedBuffers() {
			if (this._headIndex === 0) return;
			this._buffers.splice(0, this._headIndex);
			this._headIndex = 0;
		}
		/**
		* Starts the parsing loop.
		*
		* @param {Function} cb Callback
		* @private
		*/
		startLoop(cb) {
			this._loop = true;
			do
				switch (this._state) {
					case GET_INFO:
						this.getInfo(cb);
						break;
					case GET_PAYLOAD_LENGTH_16:
						this.getPayloadLength16(cb);
						break;
					case GET_PAYLOAD_LENGTH_64:
						this.getPayloadLength64(cb);
						break;
					case GET_MASK:
						this.getMask();
						break;
					case GET_DATA:
						this.getData(cb);
						break;
					case INFLATING:
					case DEFER_EVENT:
						this.flushConsumedBuffers();
						this._loop = false;
						return;
				}
			while (this._loop);
			this.flushConsumedBuffers();
			if (!this._errored) cb();
		}
		/**
		* Reads the first two bytes of a frame.
		*
		* @param {Function} cb Callback
		* @private
		*/
		getInfo(cb) {
			if (this._bufferedBytes < 2) {
				this._loop = false;
				return;
			}
			let buf = this._buffers[this._headIndex];
			if (buf.length > 2) {
				this._bufferedBytes -= 2;
				this._buffers[this._headIndex] = new FastBuffer(buf.buffer, buf.byteOffset + 2, buf.length - 2);
			} else buf = this.consume(2);
			if ((buf[0] & 48) !== 0) {
				cb(this.createError(RangeError, "RSV2 and RSV3 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_2_3"));
				return;
			}
			const compressed = (buf[0] & 64) === 64;
			if (compressed && !this._extensions[PerMessageDeflate.extensionName]) {
				cb(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
				return;
			}
			this._fin = (buf[0] & 128) === 128;
			this._opcode = buf[0] & 15;
			this._payloadLength = buf[1] & 127;
			if (this._opcode === 0) {
				if (compressed) {
					cb(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
					return;
				}
				if (!this._fragmented) {
					cb(this.createError(RangeError, "invalid opcode 0", true, 1002, "WS_ERR_INVALID_OPCODE"));
					return;
				}
				this._opcode = this._fragmented;
			} else if (this._opcode === 1 || this._opcode === 2) {
				if (this._fragmented) {
					cb(this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE"));
					return;
				}
				this._compressed = compressed;
			} else if (this._opcode > 7 && this._opcode < 11) {
				if (!this._fin) {
					cb(this.createError(RangeError, "FIN must be set", true, 1002, "WS_ERR_EXPECTED_FIN"));
					return;
				}
				if (compressed) {
					cb(this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1"));
					return;
				}
				if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
					cb(this.createError(RangeError, `invalid payload length ${this._payloadLength}`, true, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"));
					return;
				}
			} else {
				cb(this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE"));
				return;
			}
			if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
			this._masked = (buf[1] & 128) === 128;
			if (this._isServer) {
				if (!this._masked) {
					cb(this.createError(RangeError, "MASK must be set", true, 1002, "WS_ERR_EXPECTED_MASK"));
					return;
				}
			} else if (this._masked) {
				cb(this.createError(RangeError, "MASK must be clear", true, 1002, "WS_ERR_UNEXPECTED_MASK"));
				return;
			}
			if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
			else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
			else this.haveLength(cb);
		}
		/**
		* Gets extended payload length (7+16).
		*
		* @param {Function} cb Callback
		* @private
		*/
		getPayloadLength16(cb) {
			if (this._bufferedBytes < 2) {
				this._loop = false;
				return;
			}
			this._payloadLength = this.consume(2).readUInt16BE(0);
			this.haveLength(cb);
		}
		/**
		* Gets extended payload length (7+64).
		*
		* @param {Function} cb Callback
		* @private
		*/
		getPayloadLength64(cb) {
			if (this._bufferedBytes < 8) {
				this._loop = false;
				return;
			}
			const buf = this.consume(8);
			const num = buf.readUInt32BE(0);
			if (num > Math.pow(2, 21) - 1) {
				cb(this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", false, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"));
				return;
			}
			this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
			this.haveLength(cb);
		}
		/**
		* Payload length has been read.
		*
		* @param {Function} cb Callback
		* @private
		*/
		haveLength(cb) {
			if (this._payloadLength && this._opcode < 8) {
				this._totalPayloadLength += this._payloadLength;
				if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
					cb(this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
					return;
				}
			}
			if (this._masked) this._state = GET_MASK;
			else this._state = GET_DATA;
		}
		/**
		* Reads mask bytes.
		*
		* @private
		*/
		getMask() {
			if (this._bufferedBytes < 4) {
				this._loop = false;
				return;
			}
			this._mask = this.consume(4);
			this._state = GET_DATA;
		}
		/**
		* Reads data bytes.
		*
		* @param {Function} cb Callback
		* @private
		*/
		getData(cb) {
			let data = EMPTY_BUFFER;
			if (this._payloadLength) {
				if (this._bufferedBytes < this._payloadLength) {
					this._loop = false;
					return;
				}
				data = this.consume(this._payloadLength);
				if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) unmask(data, this._mask);
			}
			this._mask = void 0;
			if (this._opcode > 7) {
				this.controlMessage(data, cb);
				return;
			}
			if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
				cb(this.createError(RangeError, "Too many message fragments", false, 1008, "WS_ERR_TOO_MANY_BUFFERED_PARTS"));
				return;
			}
			if (this._compressed) {
				this._state = INFLATING;
				this.decompress(data, cb);
				return;
			}
			if (data.length) {
				this._messageLength = this._totalPayloadLength;
				this._fragments.push(data);
			}
			this.dataMessage(cb);
		}
		/**
		* Decompresses data.
		*
		* @param {Buffer} data Compressed data
		* @param {Function} cb Callback
		* @private
		*/
		decompress(data, cb) {
			this._extensions[PerMessageDeflate.extensionName].decompress(data, this._fin, (err, buf) => {
				if (err) return cb(err);
				if (buf.length) {
					this._messageLength += buf.length;
					if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
						cb(this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"));
						return;
					}
					this._fragments.push(buf);
				}
				this.dataMessage(cb);
				if (this._state === GET_INFO) this.startLoop(cb);
			});
		}
		/**
		* Handles a data message.
		*
		* @param {Function} cb Callback
		* @private
		*/
		dataMessage(cb) {
			if (!this._fin) {
				this._state = GET_INFO;
				return;
			}
			const messageLength = this._messageLength;
			const fragments = this._fragments;
			this._totalPayloadLength = 0;
			this._messageLength = 0;
			this._fragmented = 0;
			this._numFragments = 0;
			this._fragments = [];
			if (this._opcode === 2) {
				let data;
				if (this._binaryType === "nodebuffer") data = concat(fragments, messageLength);
				else if (this._binaryType === "arraybuffer") data = toArrayBuffer(concat(fragments, messageLength));
				else if (this._binaryType === "blob") data = new Blob(fragments);
				else data = fragments;
				if (this._allowSynchronousEvents) {
					this.emit("message", data, true);
					this._state = GET_INFO;
				} else {
					this._state = DEFER_EVENT;
					setImmediate(() => {
						this.emit("message", data, true);
						this._state = GET_INFO;
						this.startLoop(cb);
					});
				}
			} else {
				const buf = concat(fragments, messageLength);
				if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
					cb(this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8"));
					return;
				}
				if (this._state === INFLATING || this._allowSynchronousEvents) {
					this.emit("message", buf, false);
					this._state = GET_INFO;
				} else {
					this._state = DEFER_EVENT;
					setImmediate(() => {
						this.emit("message", buf, false);
						this._state = GET_INFO;
						this.startLoop(cb);
					});
				}
			}
		}
		/**
		* Handles a control message.
		*
		* @param {Buffer} data Data to handle
		* @return {(Error|RangeError|undefined)} A possible error
		* @private
		*/
		controlMessage(data, cb) {
			if (this._opcode === 8) {
				if (data.length === 0) {
					this._loop = false;
					this.emit("conclude", 1005, EMPTY_BUFFER);
					this.end();
				} else {
					const code = data.readUInt16BE(0);
					if (!isValidStatusCode(code)) {
						cb(this.createError(RangeError, `invalid status code ${code}`, true, 1002, "WS_ERR_INVALID_CLOSE_CODE"));
						return;
					}
					const buf = new FastBuffer(data.buffer, data.byteOffset + 2, data.length - 2);
					if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
						cb(this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8"));
						return;
					}
					this._loop = false;
					this.emit("conclude", code, buf);
					this.end();
				}
				this._state = GET_INFO;
				return;
			}
			if (this._allowSynchronousEvents) {
				this.emit(this._opcode === 9 ? "ping" : "pong", data);
				this._state = GET_INFO;
			} else {
				this._state = DEFER_EVENT;
				setImmediate(() => {
					this.emit(this._opcode === 9 ? "ping" : "pong", data);
					this._state = GET_INFO;
					this.startLoop(cb);
				});
			}
		}
		/**
		* Builds an error object.
		*
		* @param {function(new:Error|RangeError)} ErrorCtor The error constructor
		* @param {String} message The error message
		* @param {Boolean} prefix Specifies whether or not to add a default prefix to
		*     `message`
		* @param {Number} statusCode The status code
		* @param {String} errorCode The exposed error code
		* @return {(Error|RangeError)} The error
		* @private
		*/
		createError(ErrorCtor, message, prefix, statusCode, errorCode) {
			this._loop = false;
			this._errored = true;
			const err = new ErrorCtor(prefix ? `Invalid WebSocket frame: ${message}` : message);
			Error.captureStackTrace(err, this.createError);
			err.code = errorCode;
			err[kStatusCode] = statusCode;
			return err;
		}
	};
	module.exports = Receiver;
}));
// node_modules/ws/lib/sender.js
var require_sender = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { Duplex } = __require("stream");
	var { randomFillSync } = __require("crypto");
	var { types: { isUint8Array } } = __require("util");
	var PerMessageDeflate = require_permessage_deflate();
	var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
	var { isBlob, isValidStatusCode } = require_validation();
	var { mask: applyMask, toBuffer } = require_buffer_util();
	var kByteLength = Symbol("kByteLength");
	var maskBuffer = Buffer.alloc(4);
	var RANDOM_POOL_SIZE = 8192;
	var randomPool;
	var randomPoolPointer = RANDOM_POOL_SIZE;
	var DEFAULT = 0;
	var DEFLATING = 1;
	var GET_BLOB_DATA = 2;
	module.exports = class Sender {
		/**
		* Creates a Sender instance.
		*
		* @param {Duplex} socket The connection socket
		* @param {Object} [extensions] An object containing the negotiated extensions
		* @param {Function} [generateMask] The function used to generate the masking
		*     key
		*/
		constructor(socket, extensions, generateMask) {
			this._extensions = extensions || {};
			if (generateMask) {
				this._generateMask = generateMask;
				this._maskBuffer = Buffer.alloc(4);
			}
			this._socket = socket;
			this._firstFragment = true;
			this._compress = false;
			this._bufferedBytes = 0;
			this._queue = [];
			this._state = DEFAULT;
			this.onerror = NOOP;
			this[kWebSocket] = void 0;
		}
		/**
		* Frames a piece of data according to the HyBi WebSocket protocol.
		*
		* @param {(Buffer|String)} data The data to frame
		* @param {Object} options Options object
		* @param {Boolean} [options.fin=false] Specifies whether or not to set the
		*     FIN bit
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Buffer} [options.maskBuffer] The buffer used to store the masking
		*     key
		* @param {Number} options.opcode The opcode
		* @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
		*     modified
		* @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
		*     RSV1 bit
		* @return {(Buffer|String)[]} The framed data
		* @public
		*/
		static frame(data, options) {
			let mask;
			let merge = false;
			let offset = 2;
			let skipMasking = false;
			if (options.mask) {
				mask = options.maskBuffer || maskBuffer;
				if (options.generateMask) options.generateMask(mask);
				else {
					if (randomPoolPointer === RANDOM_POOL_SIZE) {
						/* istanbul ignore else  */
						if (randomPool === void 0) randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
						randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
						randomPoolPointer = 0;
					}
					mask[0] = randomPool[randomPoolPointer++];
					mask[1] = randomPool[randomPoolPointer++];
					mask[2] = randomPool[randomPoolPointer++];
					mask[3] = randomPool[randomPoolPointer++];
				}
				skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
				offset = 6;
			}
			let dataLength;
			if (typeof data === "string") {
				if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) dataLength = options[kByteLength];
				else {
					data = Buffer.from(data);
					dataLength = data.length;
				}
			} else {
				dataLength = data.length;
				merge = options.mask && options.readOnly && !skipMasking;
			}
			let payloadLength = dataLength;
			if (dataLength >= 65536) {
				offset += 8;
				payloadLength = 127;
			} else if (dataLength > 125) {
				offset += 2;
				payloadLength = 126;
			}
			const target = Buffer.allocUnsafe(merge ? dataLength + offset : offset);
			target[0] = options.fin ? options.opcode | 128 : options.opcode;
			if (options.rsv1) target[0] |= 64;
			target[1] = payloadLength;
			if (payloadLength === 126) target.writeUInt16BE(dataLength, 2);
			else if (payloadLength === 127) {
				target[2] = target[3] = 0;
				target.writeUIntBE(dataLength, 4, 6);
			}
			if (!options.mask) return dataLength ? [target, data] : [target];
			target[1] |= 128;
			target[offset - 4] = mask[0];
			target[offset - 3] = mask[1];
			target[offset - 2] = mask[2];
			target[offset - 1] = mask[3];
			if (!dataLength) return [target];
			if (skipMasking) return [target, data];
			if (merge) {
				applyMask(data, mask, target, offset, dataLength);
				return [target];
			}
			applyMask(data, mask, data, 0, dataLength);
			return [target, data];
		}
		/**
		* Sends a close message to the other peer.
		*
		* @param {Number} [code] The status code component of the body
		* @param {(String|Buffer)} [data] The message component of the body
		* @param {Boolean} [mask=false] Specifies whether or not to mask the message
		* @param {Function} [cb] Callback
		* @public
		*/
		close(code, data, mask, cb) {
			let buf;
			if (code === void 0) buf = EMPTY_BUFFER;
			else if (typeof code !== "number" || !isValidStatusCode(code)) throw new TypeError("First argument must be a valid error code number");
			else if (data === void 0 || !data.length) {
				buf = Buffer.allocUnsafe(2);
				buf.writeUInt16BE(code, 0);
			} else {
				const length = Buffer.byteLength(data);
				if (length > 123) throw new RangeError("The message must not be greater than 123 bytes");
				buf = Buffer.allocUnsafe(2 + length);
				buf.writeUInt16BE(code, 0);
				if (typeof data === "string") buf.write(data, 2);
				else if (isUint8Array(data)) buf.set(data, 2);
				else throw new TypeError("Second argument must be a string or a Uint8Array");
			}
			const options = {
				[kByteLength]: buf.length,
				fin: true,
				generateMask: this._generateMask,
				mask,
				maskBuffer: this._maskBuffer,
				opcode: 8,
				readOnly: false,
				rsv1: false
			};
			if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				buf,
				false,
				options,
				cb
			]);
			else this.sendFrame(Sender.frame(buf, options), cb);
		}
		/**
		* Sends a ping message to the other peer.
		*
		* @param {*} data The message to send
		* @param {Boolean} [mask=false] Specifies whether or not to mask `data`
		* @param {Function} [cb] Callback
		* @public
		*/
		ping(data, mask, cb) {
			let byteLength;
			let readOnly;
			if (typeof data === "string") {
				byteLength = Buffer.byteLength(data);
				readOnly = false;
			} else if (isBlob(data)) {
				byteLength = data.size;
				readOnly = false;
			} else {
				data = toBuffer(data);
				byteLength = data.length;
				readOnly = toBuffer.readOnly;
			}
			if (byteLength > 125) throw new RangeError("The data size must not be greater than 125 bytes");
			const options = {
				[kByteLength]: byteLength,
				fin: true,
				generateMask: this._generateMask,
				mask,
				maskBuffer: this._maskBuffer,
				opcode: 9,
				readOnly,
				rsv1: false
			};
			if (isBlob(data)) {
				if (this._state !== DEFAULT) this.enqueue([
					this.getBlobData,
					data,
					false,
					options,
					cb
				]);
				else this.getBlobData(data, false, options, cb);
			} else if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				data,
				false,
				options,
				cb
			]);
			else this.sendFrame(Sender.frame(data, options), cb);
		}
		/**
		* Sends a pong message to the other peer.
		*
		* @param {*} data The message to send
		* @param {Boolean} [mask=false] Specifies whether or not to mask `data`
		* @param {Function} [cb] Callback
		* @public
		*/
		pong(data, mask, cb) {
			let byteLength;
			let readOnly;
			if (typeof data === "string") {
				byteLength = Buffer.byteLength(data);
				readOnly = false;
			} else if (isBlob(data)) {
				byteLength = data.size;
				readOnly = false;
			} else {
				data = toBuffer(data);
				byteLength = data.length;
				readOnly = toBuffer.readOnly;
			}
			if (byteLength > 125) throw new RangeError("The data size must not be greater than 125 bytes");
			const options = {
				[kByteLength]: byteLength,
				fin: true,
				generateMask: this._generateMask,
				mask,
				maskBuffer: this._maskBuffer,
				opcode: 10,
				readOnly,
				rsv1: false
			};
			if (isBlob(data)) {
				if (this._state !== DEFAULT) this.enqueue([
					this.getBlobData,
					data,
					false,
					options,
					cb
				]);
				else this.getBlobData(data, false, options, cb);
			} else if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				data,
				false,
				options,
				cb
			]);
			else this.sendFrame(Sender.frame(data, options), cb);
		}
		/**
		* Sends a data message to the other peer.
		*
		* @param {*} data The message to send
		* @param {Object} options Options object
		* @param {Boolean} [options.binary=false] Specifies whether `data` is binary
		*     or text
		* @param {Boolean} [options.compress=false] Specifies whether or not to
		*     compress `data`
		* @param {Boolean} [options.fin=false] Specifies whether the fragment is the
		*     last one
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Function} [cb] Callback
		* @public
		*/
		send(data, options, cb) {
			const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
			let opcode = options.binary ? 2 : 1;
			let rsv1 = options.compress;
			let byteLength;
			let readOnly;
			if (typeof data === "string") {
				byteLength = Buffer.byteLength(data);
				readOnly = false;
			} else if (isBlob(data)) {
				byteLength = data.size;
				readOnly = false;
			} else {
				data = toBuffer(data);
				byteLength = data.length;
				readOnly = toBuffer.readOnly;
			}
			if (this._firstFragment) {
				this._firstFragment = false;
				if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) rsv1 = byteLength >= perMessageDeflate._threshold;
				this._compress = rsv1;
			} else {
				rsv1 = false;
				opcode = 0;
			}
			if (options.fin) this._firstFragment = true;
			const opts = {
				[kByteLength]: byteLength,
				fin: options.fin,
				generateMask: this._generateMask,
				mask: options.mask,
				maskBuffer: this._maskBuffer,
				opcode,
				readOnly,
				rsv1
			};
			if (isBlob(data)) {
				if (this._state !== DEFAULT) this.enqueue([
					this.getBlobData,
					data,
					this._compress,
					opts,
					cb
				]);
				else this.getBlobData(data, this._compress, opts, cb);
			} else if (this._state !== DEFAULT) this.enqueue([
				this.dispatch,
				data,
				this._compress,
				opts,
				cb
			]);
			else this.dispatch(data, this._compress, opts, cb);
		}
		/**
		* Gets the contents of a blob as binary data.
		*
		* @param {Blob} blob The blob
		* @param {Boolean} [compress=false] Specifies whether or not to compress
		*     the data
		* @param {Object} options Options object
		* @param {Boolean} [options.fin=false] Specifies whether or not to set the
		*     FIN bit
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Buffer} [options.maskBuffer] The buffer used to store the masking
		*     key
		* @param {Number} options.opcode The opcode
		* @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
		*     modified
		* @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
		*     RSV1 bit
		* @param {Function} [cb] Callback
		* @private
		*/
		getBlobData(blob, compress, options, cb) {
			this._bufferedBytes += options[kByteLength];
			this._state = GET_BLOB_DATA;
			blob.arrayBuffer().then((arrayBuffer) => {
				if (this._socket.destroyed) {
					const err = /* @__PURE__ */ new Error("The socket was closed while the blob was being read");
					process.nextTick(callCallbacks, this, err, cb);
					return;
				}
				this._bufferedBytes -= options[kByteLength];
				const data = toBuffer(arrayBuffer);
				if (!compress) {
					this._state = DEFAULT;
					this.sendFrame(Sender.frame(data, options), cb);
					this.dequeue();
				} else this.dispatch(data, compress, options, cb);
			}).catch((err) => {
				process.nextTick(onError, this, err, cb);
			});
		}
		/**
		* Dispatches a message.
		*
		* @param {(Buffer|String)} data The message to send
		* @param {Boolean} [compress=false] Specifies whether or not to compress
		*     `data`
		* @param {Object} options Options object
		* @param {Boolean} [options.fin=false] Specifies whether or not to set the
		*     FIN bit
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Boolean} [options.mask=false] Specifies whether or not to mask
		*     `data`
		* @param {Buffer} [options.maskBuffer] The buffer used to store the masking
		*     key
		* @param {Number} options.opcode The opcode
		* @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
		*     modified
		* @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
		*     RSV1 bit
		* @param {Function} [cb] Callback
		* @private
		*/
		dispatch(data, compress, options, cb) {
			if (!compress) {
				this.sendFrame(Sender.frame(data, options), cb);
				return;
			}
			const perMessageDeflate = this._extensions[PerMessageDeflate.extensionName];
			this._bufferedBytes += options[kByteLength];
			this._state = DEFLATING;
			perMessageDeflate.compress(data, options.fin, (_, buf) => {
				if (this._socket.destroyed) {
					const err = /* @__PURE__ */ new Error("The socket was closed while data was being compressed");
					callCallbacks(this, err, cb);
					return;
				}
				this._bufferedBytes -= options[kByteLength];
				this._state = DEFAULT;
				options.readOnly = false;
				this.sendFrame(Sender.frame(buf, options), cb);
				this.dequeue();
			});
		}
		/**
		* Executes queued send operations.
		*
		* @private
		*/
		dequeue() {
			while (this._state === DEFAULT && this._queue.length) {
				const params = this._queue.shift();
				this._bufferedBytes -= params[3][kByteLength];
				Reflect.apply(params[0], this, params.slice(1));
			}
		}
		/**
		* Enqueues a send operation.
		*
		* @param {Array} params Send operation parameters.
		* @private
		*/
		enqueue(params) {
			this._bufferedBytes += params[3][kByteLength];
			this._queue.push(params);
		}
		/**
		* Sends a frame.
		*
		* @param {(Buffer | String)[]} list The frame to send
		* @param {Function} [cb] Callback
		* @private
		*/
		sendFrame(list, cb) {
			if (list.length === 2) {
				this._socket.cork();
				this._socket.write(list[0]);
				this._socket.write(list[1], cb);
				this._socket.uncork();
			} else this._socket.write(list[0], cb);
		}
	};
	/**
	* Calls queued callbacks with an error.
	*
	* @param {Sender} sender The `Sender` instance
	* @param {Error} err The error to call the callbacks with
	* @param {Function} [cb] The first callback
	* @private
	*/
	function callCallbacks(sender, err, cb) {
		if (typeof cb === "function") cb(err);
		for (let i = 0; i < sender._queue.length; i++) {
			const params = sender._queue[i];
			const callback = params[params.length - 1];
			if (typeof callback === "function") callback(err);
		}
	}
	/**
	* Handles a `Sender` error.
	*
	* @param {Sender} sender The `Sender` instance
	* @param {Error} err The error
	* @param {Function} [cb] The first pending callback
	* @private
	*/
	function onError(sender, err, cb) {
		callCallbacks(sender, err, cb);
		sender.onerror(err);
	}
}));
// node_modules/ws/lib/event-target.js
var require_event_target = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { kForOnEventAttribute, kListener } = require_constants();
	var kCode = Symbol("kCode");
	var kData = Symbol("kData");
	var kError = Symbol("kError");
	var kMessage = Symbol("kMessage");
	var kReason = Symbol("kReason");
	var kTarget = Symbol("kTarget");
	var kType = Symbol("kType");
	var kWasClean = Symbol("kWasClean");
	/**
	* Class representing an event.
	*/
	var Event = class {
		/**
		* Create a new `Event`.
		*
		* @param {String} type The name of the event
		* @throws {TypeError} If the `type` argument is not specified
		*/
		constructor(type) {
			this[kTarget] = null;
			this[kType] = type;
		}
		/**
		* @type {*}
		*/
		get target() {
			return this[kTarget];
		}
		/**
		* @type {String}
		*/
		get type() {
			return this[kType];
		}
	};
	Object.defineProperty(Event.prototype, "target", { enumerable: true });
	Object.defineProperty(Event.prototype, "type", { enumerable: true });
	/**
	* Class representing a close event.
	*
	* @extends Event
	*/
	var CloseEvent = class extends Event {
		/**
		* Create a new `CloseEvent`.
		*
		* @param {String} type The name of the event
		* @param {Object} [options] A dictionary object that allows for setting
		*     attributes via object members of the same name
		* @param {Number} [options.code=0] The status code explaining why the
		*     connection was closed
		* @param {String} [options.reason=''] A human-readable string explaining why
		*     the connection was closed
		* @param {Boolean} [options.wasClean=false] Indicates whether or not the
		*     connection was cleanly closed
		*/
		constructor(type, options = {}) {
			super(type);
			this[kCode] = options.code === void 0 ? 0 : options.code;
			this[kReason] = options.reason === void 0 ? "" : options.reason;
			this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
		}
		/**
		* @type {Number}
		*/
		get code() {
			return this[kCode];
		}
		/**
		* @type {String}
		*/
		get reason() {
			return this[kReason];
		}
		/**
		* @type {Boolean}
		*/
		get wasClean() {
			return this[kWasClean];
		}
	};
	Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
	Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
	Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
	/**
	* Class representing an error event.
	*
	* @extends Event
	*/
	var ErrorEvent = class extends Event {
		/**
		* Create a new `ErrorEvent`.
		*
		* @param {String} type The name of the event
		* @param {Object} [options] A dictionary object that allows for setting
		*     attributes via object members of the same name
		* @param {*} [options.error=null] The error that generated this event
		* @param {String} [options.message=''] The error message
		*/
		constructor(type, options = {}) {
			super(type);
			this[kError] = options.error === void 0 ? null : options.error;
			this[kMessage] = options.message === void 0 ? "" : options.message;
		}
		/**
		* @type {*}
		*/
		get error() {
			return this[kError];
		}
		/**
		* @type {String}
		*/
		get message() {
			return this[kMessage];
		}
	};
	Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
	Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
	/**
	* Class representing a message event.
	*
	* @extends Event
	*/
	var MessageEvent = class extends Event {
		/**
		* Create a new `MessageEvent`.
		*
		* @param {String} type The name of the event
		* @param {Object} [options] A dictionary object that allows for setting
		*     attributes via object members of the same name
		* @param {*} [options.data=null] The message content
		*/
		constructor(type, options = {}) {
			super(type);
			this[kData] = options.data === void 0 ? null : options.data;
		}
		/**
		* @type {*}
		*/
		get data() {
			return this[kData];
		}
	};
	Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
	module.exports = {
		CloseEvent,
		ErrorEvent,
		Event,
		EventTarget: {
			/**
			* Register an event listener.
			*
			* @param {String} type A string representing the event type to listen for
			* @param {(Function|Object)} handler The listener to add
			* @param {Object} [options] An options object specifies characteristics about
			*     the event listener
			* @param {Boolean} [options.once=false] A `Boolean` indicating that the
			*     listener should be invoked at most once after being added. If `true`,
			*     the listener would be automatically removed when invoked.
			* @public
			*/
			addEventListener(type, handler, options = {}) {
				for (const listener of this.listeners(type)) if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) return;
				let wrapper;
				if (type === "message") wrapper = function onMessage(data, isBinary) {
					const event = new MessageEvent("message", { data: isBinary ? data : data.toString() });
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else if (type === "close") wrapper = function onClose(code, message) {
					const event = new CloseEvent("close", {
						code,
						reason: message.toString(),
						wasClean: this._closeFrameReceived && this._closeFrameSent
					});
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else if (type === "error") wrapper = function onError(error) {
					const event = new ErrorEvent("error", {
						error,
						message: error.message
					});
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else if (type === "open") wrapper = function onOpen() {
					const event = new Event("open");
					event[kTarget] = this;
					callListener(handler, this, event);
				};
				else return;
				wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
				wrapper[kListener] = handler;
				if (options.once) this.once(type, wrapper);
				else this.on(type, wrapper);
			},
			/**
			* Remove an event listener.
			*
			* @param {String} type A string representing the event type to remove
			* @param {(Function|Object)} handler The listener to remove
			* @public
			*/
			removeEventListener(type, handler) {
				for (const listener of this.listeners(type)) if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
					this.removeListener(type, listener);
					break;
				}
			}
		},
		MessageEvent
	};
	/**
	* Call an event listener
	*
	* @param {(Function|Object)} listener The listener to call
	* @param {*} thisArg The value to use as `this`` when calling the listener
	* @param {Event} event The event to pass to the listener
	* @private
	*/
	function callListener(listener, thisArg, event) {
		if (typeof listener === "object" && listener.handleEvent) listener.handleEvent.call(listener, event);
		else listener.call(thisArg, event);
	}
}));
// node_modules/ws/lib/extension.js
var require_extension = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { tokenChars } = require_validation();
	/**
	* Adds an offer to the map of extension offers or a parameter to the map of
	* parameters.
	*
	* @param {Object} dest The map of extension offers or parameters
	* @param {String} name The extension or parameter name
	* @param {(Object|Boolean|String)} elem The extension parameters or the
	*     parameter value
	* @private
	*/
	function push(dest, name, elem) {
		if (dest[name] === void 0) dest[name] = [elem];
		else dest[name].push(elem);
	}
	/**
	* Parses the `Sec-WebSocket-Extensions` header into an object.
	*
	* @param {String} header The field value of the header
	* @return {Object} The parsed object
	* @public
	*/
	function parse(header) {
		const offers = Object.create(null);
		let params = Object.create(null);
		let mustUnescape = false;
		let isEscaping = false;
		let inQuotes = false;
		let extensionName;
		let paramName;
		let start = -1;
		let code = -1;
		let end = -1;
		let i = 0;
		for (; i < header.length; i++) {
			code = header.charCodeAt(i);
			if (extensionName === void 0) {
				if (end === -1 && tokenChars[code] === 1) {
					if (start === -1) start = i;
				} else if (i !== 0 && (code === 32 || code === 9)) {
					if (end === -1 && start !== -1) end = i;
				} else if (code === 59 || code === 44) {
					if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
					if (end === -1) end = i;
					const name = header.slice(start, end);
					if (code === 44) {
						push(offers, name, params);
						params = Object.create(null);
					} else extensionName = name;
					start = end = -1;
				} else throw new SyntaxError(`Unexpected character at index ${i}`);
			} else if (paramName === void 0) {
				if (end === -1 && tokenChars[code] === 1) {
					if (start === -1) start = i;
				} else if (code === 32 || code === 9) {
					if (end === -1 && start !== -1) end = i;
				} else if (code === 59 || code === 44) {
					if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
					if (end === -1) end = i;
					push(params, header.slice(start, end), true);
					if (code === 44) {
						push(offers, extensionName, params);
						params = Object.create(null);
						extensionName = void 0;
					}
					start = end = -1;
				} else if (code === 61 && start !== -1 && end === -1) {
					paramName = header.slice(start, i);
					start = end = -1;
				} else throw new SyntaxError(`Unexpected character at index ${i}`);
			} else if (isEscaping) {
				if (tokenChars[code] !== 1) throw new SyntaxError(`Unexpected character at index ${i}`);
				if (start === -1) start = i;
				else if (!mustUnescape) mustUnescape = true;
				isEscaping = false;
			} else if (inQuotes) {
				if (tokenChars[code] === 1) {
					if (start === -1) start = i;
				} else if (code === 34 && start !== -1) {
					inQuotes = false;
					end = i;
				} else if (code === 92) isEscaping = true;
				else throw new SyntaxError(`Unexpected character at index ${i}`);
			} else if (code === 34 && header.charCodeAt(i - 1) === 61) inQuotes = true;
			else if (end === -1 && tokenChars[code] === 1) {
				if (start === -1) start = i;
			} else if (start !== -1 && (code === 32 || code === 9)) {
				if (end === -1) end = i;
			} else if (code === 59 || code === 44) {
				if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
				if (end === -1) end = i;
				let value = header.slice(start, end);
				if (mustUnescape) {
					value = value.replace(/\\/g, "");
					mustUnescape = false;
				}
				push(params, paramName, value);
				if (code === 44) {
					push(offers, extensionName, params);
					params = Object.create(null);
					extensionName = void 0;
				}
				paramName = void 0;
				start = end = -1;
			} else throw new SyntaxError(`Unexpected character at index ${i}`);
		}
		if (start === -1 || inQuotes || code === 32 || code === 9) throw new SyntaxError("Unexpected end of input");
		if (end === -1) end = i;
		const token = header.slice(start, end);
		if (extensionName === void 0) push(offers, token, params);
		else {
			if (paramName === void 0) push(params, token, true);
			else if (mustUnescape) push(params, paramName, token.replace(/\\/g, ""));
			else push(params, paramName, token);
			push(offers, extensionName, params);
		}
		return offers;
	}
	/**
	* Builds the `Sec-WebSocket-Extensions` header field value.
	*
	* @param {Object} extensions The map of extensions and parameters to format
	* @return {String} A string representing the given object
	* @public
	*/
	function format(extensions) {
		return Object.keys(extensions).map((extension) => {
			let configurations = extensions[extension];
			if (!Array.isArray(configurations)) configurations = [configurations];
			return configurations.map((params) => {
				return [extension].concat(Object.keys(params).map((k) => {
					let values = params[k];
					if (!Array.isArray(values)) values = [values];
					return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
				})).join("; ");
			}).join(", ");
		}).join(", ");
	}
	module.exports = {
		format,
		parse
	};
}));
// node_modules/ws/lib/websocket.js
var require_websocket = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter = __require("events");
	var https = __require("https");
	var http = __require("http");
	var net = __require("net");
	var querystring = __require("querystring");
	var tls = __require("tls");
	var { randomBytes, createHash } = __require("crypto");
	var { Duplex, Readable } = __require("stream");
	var { URL } = __require("url");
	var PerMessageDeflate = require_permessage_deflate();
	var Receiver = require_receiver();
	var Sender = require_sender();
	var { isBlob } = require_validation();
	var { BINARY_TYPES, CLOSE_TIMEOUT, EMPTY_BUFFER, GUID, kForOnEventAttribute, kListener, kStatusCode, kWebSocket, NOOP } = require_constants();
	var { EventTarget: { addEventListener, removeEventListener } } = require_event_target();
	var { format, parse } = require_extension();
	var { toBuffer } = require_buffer_util();
	var kAborted = Symbol("kAborted");
	var protocolVersions = [8, 13];
	var readyStates = [
		"CONNECTING",
		"OPEN",
		"CLOSING",
		"CLOSED"
	];
	var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
	/**
	* Class representing a WebSocket.
	*
	* @extends EventEmitter
	*/
	var WebSocket = class WebSocket extends EventEmitter {
		/**
		* Create a new `WebSocket`.
		*
		* @param {(String|URL)} address The URL to which to connect
		* @param {(String|String[])} [protocols] The subprotocols
		* @param {Object} [options] Connection options
		*/
		constructor(address, protocols, options) {
			super();
			this._binaryType = BINARY_TYPES[0];
			this._closeCode = 1006;
			this._closeFrameReceived = false;
			this._closeFrameSent = false;
			this._closeMessage = EMPTY_BUFFER;
			this._closeTimer = null;
			this._errorEmitted = false;
			this._extensions = {};
			this._paused = false;
			this._protocol = "";
			this._readyState = WebSocket.CONNECTING;
			this._receiver = null;
			this._sender = null;
			this._socket = null;
			if (address !== null) {
				this._bufferedAmount = 0;
				this._isServer = false;
				this._redirects = 0;
				if (protocols === void 0) {
					if (!options || options.protocols === void 0) protocols = [];
					else if (Array.isArray(options.protocols)) protocols = options.protocols;
					else protocols = [options.protocols];
				} else if (!Array.isArray(protocols)) {
					if (typeof protocols === "object" && protocols !== null) {
						options = protocols;
						if (options.protocols === void 0) protocols = [];
						else if (Array.isArray(options.protocols)) protocols = options.protocols;
						else protocols = [options.protocols];
					} else protocols = [protocols];
				}
				options = initAsClient(this, address, protocols, options);
			} else this._isServer = true;
			if (options.autoPong) {
				this._autoPong = true;
				this._autoPongComplete = () => autoPongComplete(this);
				this._pendingAutoPongs = 0;
				this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
			}
			this._closeTimeout = options.closeTimeout;
		}
		/**
		* For historical reasons, the custom "nodebuffer" type is used by the default
		* instead of "blob".
		*
		* @type {String}
		*/
		get binaryType() {
			return this._binaryType;
		}
		set binaryType(type) {
			if (!BINARY_TYPES.includes(type)) return;
			this._binaryType = type;
			if (this._receiver) this._receiver._binaryType = type;
		}
		/**
		* @type {Number}
		*/
		get bufferedAmount() {
			if (!this._socket) return this._bufferedAmount;
			return this._socket._writableState.length + this._sender._bufferedBytes;
		}
		/**
		* @type {String}
		*/
		get extensions() {
			return Object.keys(this._extensions).join();
		}
		/**
		* @type {Boolean}
		*/
		get isPaused() {
			return this._paused;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onclose() {
			return null;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onerror() {
			return null;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onopen() {
			return null;
		}
		/**
		* @type {Function}
		*/
		/* istanbul ignore next */
		get onmessage() {
			return null;
		}
		/**
		* @type {String}
		*/
		get protocol() {
			return this._protocol;
		}
		/**
		* @type {Number}
		*/
		get readyState() {
			return this._readyState;
		}
		/**
		* @type {String}
		*/
		get url() {
			return this._url;
		}
		/**
		* Set up the socket and the internal resources.
		*
		* @param {Duplex} socket The network socket between the server and client
		* @param {Buffer} head The first packet of the upgraded stream
		* @param {Object} options Options object
		* @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
		*     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
		*     multiple times in the same tick
		* @param {Function} [options.generateMask] The function used to generate the
		*     masking key
		* @param {Number} [options.maxBufferedChunks=0] The maximum number of
		*     buffered data chunks
		* @param {Number} [options.maxFragments=0] The maximum number of message
		*     fragments
		* @param {Number} [options.maxPayload=0] The maximum allowed message size
		* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
		*     not to skip UTF-8 validation for text and close messages
		* @private
		*/
		setSocket(socket, head, options) {
			const receiver = new Receiver({
				allowSynchronousEvents: options.allowSynchronousEvents,
				binaryType: this.binaryType,
				extensions: this._extensions,
				isServer: this._isServer,
				maxBufferedChunks: options.maxBufferedChunks,
				maxFragments: options.maxFragments,
				maxPayload: options.maxPayload,
				skipUTF8Validation: options.skipUTF8Validation
			});
			const sender = new Sender(socket, this._extensions, options.generateMask);
			this._receiver = receiver;
			this._sender = sender;
			this._socket = socket;
			receiver[kWebSocket] = this;
			sender[kWebSocket] = this;
			socket[kWebSocket] = this;
			receiver.on("conclude", receiverOnConclude);
			receiver.on("drain", receiverOnDrain);
			receiver.on("error", receiverOnError);
			receiver.on("message", receiverOnMessage);
			receiver.on("ping", receiverOnPing);
			receiver.on("pong", receiverOnPong);
			sender.onerror = senderOnError;
			if (socket.setTimeout) socket.setTimeout(0);
			if (socket.setNoDelay) socket.setNoDelay();
			if (head.length > 0) socket.unshift(head);
			socket.on("close", socketOnClose);
			socket.on("data", socketOnData);
			socket.on("end", socketOnEnd);
			socket.on("error", socketOnError);
			this._readyState = WebSocket.OPEN;
			this.emit("open");
		}
		/**
		* Emit the `'close'` event.
		*
		* @private
		*/
		emitClose() {
			if (!this._socket) {
				this._readyState = WebSocket.CLOSED;
				this.emit("close", this._closeCode, this._closeMessage);
				return;
			}
			if (this._extensions[PerMessageDeflate.extensionName]) this._extensions[PerMessageDeflate.extensionName].cleanup();
			this._receiver.removeAllListeners();
			this._readyState = WebSocket.CLOSED;
			this.emit("close", this._closeCode, this._closeMessage);
		}
		/**
		* Start a closing handshake.
		*
		*          +----------+   +-----------+   +----------+
		*     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
		*    |     +----------+   +-----------+   +----------+     |
		*          +----------+   +-----------+         |
		* CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
		*          +----------+   +-----------+   |
		*    |           |                        |   +---+        |
		*                +------------------------+-->|fin| - - - -
		*    |         +---+                      |   +---+
		*     - - - - -|fin|<---------------------+
		*              +---+
		*
		* @param {Number} [code] Status code explaining why the connection is closing
		* @param {(String|Buffer)} [data] The reason why the connection is
		*     closing
		* @public
		*/
		close(code, data) {
			if (this.readyState === WebSocket.CLOSED) return;
			if (this.readyState === WebSocket.CONNECTING) {
				abortHandshake(this, this._req, "WebSocket was closed before the connection was established");
				return;
			}
			if (this.readyState === WebSocket.CLOSING) {
				if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) this._socket.end();
				return;
			}
			this._sender.close(code, data, !this._isServer, (err) => {
				if (err) return;
				this._closeFrameSent = true;
				if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) this._socket.end();
			});
			this._readyState = WebSocket.CLOSING;
			setCloseTimer(this);
		}
		/**
		* Pause the socket.
		*
		* @public
		*/
		pause() {
			if (this.readyState === WebSocket.CONNECTING || this.readyState === WebSocket.CLOSED) return;
			this._paused = true;
			this._socket.pause();
		}
		/**
		* Send a ping.
		*
		* @param {*} [data] The data to send
		* @param {Boolean} [mask] Indicates whether or not to mask `data`
		* @param {Function} [cb] Callback which is executed when the ping is sent
		* @public
		*/
		ping(data, mask, cb) {
			if (this.readyState === WebSocket.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
			if (typeof data === "function") {
				cb = data;
				data = mask = void 0;
			} else if (typeof mask === "function") {
				cb = mask;
				mask = void 0;
			}
			if (typeof data === "number") data = data.toString();
			if (this.readyState !== WebSocket.OPEN) {
				sendAfterClose(this, data, cb);
				return;
			}
			if (mask === void 0) mask = !this._isServer;
			this._sender.ping(data || EMPTY_BUFFER, mask, cb);
		}
		/**
		* Send a pong.
		*
		* @param {*} [data] The data to send
		* @param {Boolean} [mask] Indicates whether or not to mask `data`
		* @param {Function} [cb] Callback which is executed when the pong is sent
		* @public
		*/
		pong(data, mask, cb) {
			if (this.readyState === WebSocket.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
			if (typeof data === "function") {
				cb = data;
				data = mask = void 0;
			} else if (typeof mask === "function") {
				cb = mask;
				mask = void 0;
			}
			if (typeof data === "number") data = data.toString();
			if (this.readyState !== WebSocket.OPEN) {
				sendAfterClose(this, data, cb);
				return;
			}
			if (mask === void 0) mask = !this._isServer;
			this._sender.pong(data || EMPTY_BUFFER, mask, cb);
		}
		/**
		* Resume the socket.
		*
		* @public
		*/
		resume() {
			if (this.readyState === WebSocket.CONNECTING || this.readyState === WebSocket.CLOSED) return;
			this._paused = false;
			if (!this._receiver._writableState.needDrain) this._socket.resume();
		}
		/**
		* Send a data message.
		*
		* @param {*} data The message to send
		* @param {Object} [options] Options object
		* @param {Boolean} [options.binary] Specifies whether `data` is binary or
		*     text
		* @param {Boolean} [options.compress] Specifies whether or not to compress
		*     `data`
		* @param {Boolean} [options.fin=true] Specifies whether the fragment is the
		*     last one
		* @param {Boolean} [options.mask] Specifies whether or not to mask `data`
		* @param {Function} [cb] Callback which is executed when data is written out
		* @public
		*/
		send(data, options, cb) {
			if (this.readyState === WebSocket.CONNECTING) throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
			if (typeof options === "function") {
				cb = options;
				options = {};
			}
			if (typeof data === "number") data = data.toString();
			if (this.readyState !== WebSocket.OPEN) {
				sendAfterClose(this, data, cb);
				return;
			}
			const opts = {
				binary: typeof data !== "string",
				mask: !this._isServer,
				compress: true,
				fin: true,
				...options
			};
			if (!this._extensions[PerMessageDeflate.extensionName]) opts.compress = false;
			this._sender.send(data || EMPTY_BUFFER, opts, cb);
		}
		/**
		* Forcibly close the connection.
		*
		* @public
		*/
		terminate() {
			if (this.readyState === WebSocket.CLOSED) return;
			if (this.readyState === WebSocket.CONNECTING) {
				abortHandshake(this, this._req, "WebSocket was closed before the connection was established");
				return;
			}
			if (this._socket) {
				this._readyState = WebSocket.CLOSING;
				this._socket.destroy();
			}
		}
	};
	/**
	* @constant {Number} CONNECTING
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "CONNECTING", {
		enumerable: true,
		value: readyStates.indexOf("CONNECTING")
	});
	/**
	* @constant {Number} CONNECTING
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "CONNECTING", {
		enumerable: true,
		value: readyStates.indexOf("CONNECTING")
	});
	/**
	* @constant {Number} OPEN
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "OPEN", {
		enumerable: true,
		value: readyStates.indexOf("OPEN")
	});
	/**
	* @constant {Number} OPEN
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "OPEN", {
		enumerable: true,
		value: readyStates.indexOf("OPEN")
	});
	/**
	* @constant {Number} CLOSING
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "CLOSING", {
		enumerable: true,
		value: readyStates.indexOf("CLOSING")
	});
	/**
	* @constant {Number} CLOSING
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "CLOSING", {
		enumerable: true,
		value: readyStates.indexOf("CLOSING")
	});
	/**
	* @constant {Number} CLOSED
	* @memberof WebSocket
	*/
	Object.defineProperty(WebSocket, "CLOSED", {
		enumerable: true,
		value: readyStates.indexOf("CLOSED")
	});
	/**
	* @constant {Number} CLOSED
	* @memberof WebSocket.prototype
	*/
	Object.defineProperty(WebSocket.prototype, "CLOSED", {
		enumerable: true,
		value: readyStates.indexOf("CLOSED")
	});
	[
		"binaryType",
		"bufferedAmount",
		"extensions",
		"isPaused",
		"protocol",
		"readyState",
		"url"
	].forEach((property) => {
		Object.defineProperty(WebSocket.prototype, property, { enumerable: true });
	});
	[
		"open",
		"error",
		"close",
		"message"
	].forEach((method) => {
		Object.defineProperty(WebSocket.prototype, `on${method}`, {
			enumerable: true,
			get() {
				for (const listener of this.listeners(method)) if (listener[kForOnEventAttribute]) return listener[kListener];
				return null;
			},
			set(handler) {
				for (const listener of this.listeners(method)) if (listener[kForOnEventAttribute]) {
					this.removeListener(method, listener);
					break;
				}
				if (typeof handler !== "function") return;
				this.addEventListener(method, handler, { [kForOnEventAttribute]: true });
			}
		});
	});
	WebSocket.prototype.addEventListener = addEventListener;
	WebSocket.prototype.removeEventListener = removeEventListener;
	module.exports = WebSocket;
	/**
	* Initialize a WebSocket client.
	*
	* @param {WebSocket} websocket The client to initialize
	* @param {(String|URL)} address The URL to which to connect
	* @param {Array} protocols The subprotocols
	* @param {Object} [options] Connection options
	* @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether any
	*     of the `'message'`, `'ping'`, and `'pong'` events can be emitted multiple
	*     times in the same tick
	* @param {Boolean} [options.autoPong=true] Specifies whether or not to
	*     automatically send a pong in response to a ping
	* @param {Number} [options.closeTimeout=30000] Duration in milliseconds to wait
	*     for the closing handshake to finish after `websocket.close()` is called
	* @param {Function} [options.finishRequest] A function which can be used to
	*     customize the headers of each http request before it is sent
	* @param {Boolean} [options.followRedirects=false] Whether or not to follow
	*     redirects
	* @param {Function} [options.generateMask] The function used to generate the
	*     masking key
	* @param {Number} [options.handshakeTimeout] Timeout in milliseconds for the
	*     handshake request
	* @param {Number} [options.maxBufferedChunks=262144] The maximum number of
	*     buffered data chunks
	* @param {Number} [options.maxFragments=16384] The maximum number of message
	*     fragments
	* @param {Number} [options.maxPayload=104857600] The maximum allowed message
	*     size
	* @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
	*     pending automatic pongs
	* @param {Number} [options.maxRedirects=10] The maximum number of redirects
	*     allowed
	* @param {String} [options.origin] Value of the `Origin` or
	*     `Sec-WebSocket-Origin` header
	* @param {(Boolean|Object)} [options.perMessageDeflate=true] Enable/disable
	*     permessage-deflate
	* @param {Number} [options.protocolVersion=13] Value of the
	*     `Sec-WebSocket-Version` header
	* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
	*     not to skip UTF-8 validation for text and close messages
	* @return {Object} The resolved options object used for initialization
	* @private
	*/
	function initAsClient(websocket, address, protocols, options) {
		const opts = {
			allowSynchronousEvents: true,
			autoPong: true,
			closeTimeout: CLOSE_TIMEOUT,
			protocolVersion: protocolVersions[1],
			maxBufferedChunks: 262144,
			maxFragments: 16384,
			maxPayload: 0x6400000,
			maxPendingAutoPongs: 60,
			skipUTF8Validation: false,
			perMessageDeflate: true,
			followRedirects: false,
			maxRedirects: 10,
			...options,
			socketPath: void 0,
			hostname: void 0,
			protocol: void 0,
			protocols: void 0,
			timeout: void 0,
			method: "GET",
			host: void 0,
			path: void 0,
			port: void 0
		};
		if (!protocolVersions.includes(opts.protocolVersion)) throw new RangeError(`Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`);
		let parsedUrl;
		if (address instanceof URL) parsedUrl = address;
		else try {
			parsedUrl = new URL(address);
		} catch {
			throw new SyntaxError(`Invalid URL: ${address}`);
		}
		if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
			parsedUrl = new URL(parsedUrl);
			parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
		}
		websocket._url = parsedUrl.href;
		const isSecure = parsedUrl.protocol === "wss:";
		const isIpcUrl = parsedUrl.protocol === "ws+unix:";
		let invalidUrlMessage;
		if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) invalidUrlMessage = "The URL's protocol must be one of \"ws:\", \"wss:\", \"http:\", \"https:\", or \"ws+unix:\"";
		else if (isIpcUrl && !parsedUrl.pathname) invalidUrlMessage = "The URL's pathname is empty";
		else if (parsedUrl.hash) invalidUrlMessage = "The URL contains a fragment identifier";
		if (invalidUrlMessage) {
			const err = new SyntaxError(invalidUrlMessage);
			if (websocket._redirects === 0) throw err;
			else {
				emitErrorAndClose(websocket, err);
				return;
			}
		}
		const defaultPort = isSecure ? 443 : 80;
		const key = randomBytes(16).toString("base64");
		const request = isSecure ? https.request : http.request;
		const protocolSet = /* @__PURE__ */ new Set();
		let perMessageDeflate;
		opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
		opts.defaultPort = opts.defaultPort || defaultPort;
		opts.port = parsedUrl.port || defaultPort;
		opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
		opts.headers = {
			...opts.headers,
			"Sec-WebSocket-Version": opts.protocolVersion,
			"Sec-WebSocket-Key": key,
			Connection: "Upgrade",
			Upgrade: "websocket"
		};
		opts.path = parsedUrl.pathname + parsedUrl.search;
		opts.timeout = opts.handshakeTimeout;
		if (opts.perMessageDeflate) {
			perMessageDeflate = new PerMessageDeflate({
				...opts.perMessageDeflate,
				isServer: false,
				maxPayload: opts.maxPayload
			});
			opts.headers["Sec-WebSocket-Extensions"] = format({ [PerMessageDeflate.extensionName]: perMessageDeflate.offer() });
		}
		if (protocols.length) {
			for (const protocol of protocols) {
				if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) throw new SyntaxError("An invalid or duplicated subprotocol was specified");
				protocolSet.add(protocol);
			}
			opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
		}
		if (opts.origin) {
			if (opts.protocolVersion < 13) opts.headers["Sec-WebSocket-Origin"] = opts.origin;
			else opts.headers.Origin = opts.origin;
		}
		if (parsedUrl.username || parsedUrl.password) opts.auth = `${querystring.unescape(parsedUrl.username)}:${querystring.unescape(parsedUrl.password)}`;
		if (isIpcUrl) {
			const i = opts.path.indexOf(":");
			if (i === -1) {
				opts.socketPath = opts.path;
				opts.path = "";
			} else {
				opts.socketPath = opts.path.slice(0, i);
				opts.path = opts.path.slice(i + 1);
			}
		}
		let req;
		if (opts.followRedirects) {
			if (websocket._redirects === 0) {
				websocket._originalIpc = isIpcUrl;
				websocket._originalSecure = isSecure;
				websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
				const headers = options && options.headers;
				options = {
					...options,
					headers: {}
				};
				if (headers) for (const [key, value] of Object.entries(headers)) options.headers[key.toLowerCase()] = value;
			} else if (websocket.listenerCount("redirect") === 0) {
				const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
				if (!isSameHost || websocket._originalSecure && !isSecure) {
					delete opts.headers.authorization;
					delete opts.headers.cookie;
					if (!isSameHost) delete opts.headers.host;
					opts.auth = void 0;
				}
			}
			if (opts.auth && !options.headers.authorization) options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
			try {
				req = websocket._req = request(opts);
			} catch (err) {
				if (websocket._redirects === 0) throw err;
				emitErrorAndClose(websocket, err);
				return;
			}
			if (websocket._redirects) websocket.emit("redirect", websocket.url, req);
		} else req = websocket._req = request(opts);
		if (opts.timeout) req.on("timeout", () => {
			abortHandshake(websocket, req, "Opening handshake has timed out");
		});
		req.on("error", (err) => {
			if (req === null || req[kAborted]) return;
			req = websocket._req = null;
			emitErrorAndClose(websocket, err);
		});
		req.on("information", (info) => {
			if (req[kAborted]) return;
			abortHandshake(websocket, req, `Unexpected server response: ${info.statusCode}`);
		});
		req.on("response", (res) => {
			if (req[kAborted]) return;
			const location = res.headers.location;
			const statusCode = res.statusCode;
			if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
				if (++websocket._redirects > opts.maxRedirects) {
					abortHandshake(websocket, req, "Maximum redirects exceeded");
					return;
				}
				req.abort();
				let addr;
				try {
					addr = new URL(location, address);
				} catch (e) {
					emitErrorAndClose(websocket, /* @__PURE__ */ new SyntaxError(`Invalid URL: ${location}`));
					return;
				}
				initAsClient(websocket, addr, protocols, options);
			} else if (!websocket.emit("unexpected-response", req, res)) abortHandshake(websocket, req, `Unexpected server response: ${res.statusCode}`);
		});
		req.on("upgrade", (res, socket, head) => {
			if (req[kAborted]) return;
			websocket.emit("upgrade", res);
			if (websocket.readyState !== WebSocket.CONNECTING) return;
			req = websocket._req = null;
			const upgrade = res.headers.upgrade;
			if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
				abortHandshake(websocket, socket, "Invalid Upgrade header");
				return;
			}
			const digest = createHash("sha1").update(key + GUID).digest("base64");
			if (res.headers["sec-websocket-accept"] !== digest) {
				abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
				return;
			}
			const serverProt = res.headers["sec-websocket-protocol"];
			let protError;
			if (serverProt !== void 0) {
				if (!protocolSet.size) protError = "Server sent a subprotocol but none was requested";
				else if (!protocolSet.has(serverProt)) protError = "Server sent an invalid subprotocol";
			} else if (protocolSet.size) protError = "Server sent no subprotocol";
			if (protError) {
				abortHandshake(websocket, socket, protError);
				return;
			}
			if (serverProt) websocket._protocol = serverProt;
			const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
			if (secWebSocketExtensions !== void 0) {
				if (!perMessageDeflate) {
					abortHandshake(websocket, socket, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
					return;
				}
				let extensions;
				try {
					extensions = parse(secWebSocketExtensions);
				} catch (err) {
					abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Extensions header");
					return;
				}
				const extensionNames = Object.keys(extensions);
				if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate.extensionName) {
					abortHandshake(websocket, socket, "Server indicated an extension that was not requested");
					return;
				}
				try {
					perMessageDeflate.accept(extensions[PerMessageDeflate.extensionName]);
				} catch (err) {
					abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Extensions header");
					return;
				}
				websocket._extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
			}
			websocket.setSocket(socket, head, {
				allowSynchronousEvents: opts.allowSynchronousEvents,
				generateMask: opts.generateMask,
				maxBufferedChunks: opts.maxBufferedChunks,
				maxFragments: opts.maxFragments,
				maxPayload: opts.maxPayload,
				skipUTF8Validation: opts.skipUTF8Validation
			});
		});
		if (opts.finishRequest) opts.finishRequest(req, websocket);
		else req.end();
		return opts;
	}
	/**
	* Emit the `'error'` and `'close'` events.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @param {Error} err The error to emit
	* @private
	*/
	function emitErrorAndClose(websocket, err) {
		websocket._readyState = WebSocket.CLOSING;
		websocket._errorEmitted = true;
		websocket.emit("error", err);
		websocket.emitClose();
	}
	/**
	* Create a `net.Socket` and initiate a connection.
	*
	* @param {Object} options Connection options
	* @return {net.Socket} The newly created socket used to start the connection
	* @private
	*/
	function netConnect(options) {
		options.path = options.socketPath;
		return net.connect(options);
	}
	/**
	* Create a `tls.TLSSocket` and initiate a connection.
	*
	* @param {Object} options Connection options
	* @return {tls.TLSSocket} The newly created socket used to start the connection
	* @private
	*/
	function tlsConnect(options) {
		options.path = void 0;
		if (!options.servername && options.servername !== "") options.servername = net.isIP(options.host) ? "" : options.host;
		return tls.connect(options);
	}
	/**
	* Abort the handshake and emit an error.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @param {(http.ClientRequest|net.Socket|tls.Socket)} stream The request to
	*     abort or the socket to destroy
	* @param {String} message The error message
	* @private
	*/
	function abortHandshake(websocket, stream, message) {
		websocket._readyState = WebSocket.CLOSING;
		const err = new Error(message);
		Error.captureStackTrace(err, abortHandshake);
		if (stream.setHeader) {
			stream[kAborted] = true;
			stream.abort();
			if (stream.socket && !stream.socket.destroyed) stream.socket.destroy();
			process.nextTick(emitErrorAndClose, websocket, err);
		} else {
			stream.destroy(err);
			stream.once("error", websocket.emit.bind(websocket, "error"));
			stream.once("close", websocket.emitClose.bind(websocket));
		}
	}
	/**
	* Handle cases where the `ping()`, `pong()`, or `send()` methods are called
	* when the `readyState` attribute is `CLOSING` or `CLOSED`.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @param {*} [data] The data to send
	* @param {Function} [cb] Callback
	* @private
	*/
	function sendAfterClose(websocket, data, cb) {
		if (data) {
			const length = isBlob(data) ? data.size : toBuffer(data).length;
			if (websocket._socket) websocket._sender._bufferedBytes += length;
			else websocket._bufferedAmount += length;
		}
		if (cb) {
			const err = /* @__PURE__ */ new Error(`WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`);
			process.nextTick(cb, err);
		}
	}
	/**
	* The listener of the `Receiver` `'conclude'` event.
	*
	* @param {Number} code The status code
	* @param {Buffer} reason The reason for closing
	* @private
	*/
	function receiverOnConclude(code, reason) {
		const websocket = this[kWebSocket];
		websocket._closeFrameReceived = true;
		websocket._closeCode = code;
		if (reason.length === 0) websocket._closeMessage = EMPTY_BUFFER;
		else {
			websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
			websocket._closeMessage.set(reason);
		}
		if (websocket._socket[kWebSocket] === void 0) return;
		websocket._socket.removeListener("data", socketOnData);
		process.nextTick(resume, websocket._socket);
		if (code === 1005) websocket.close();
		else websocket.close(code, reason);
	}
	/**
	* The listener of the `Receiver` `'drain'` event.
	*
	* @private
	*/
	function receiverOnDrain() {
		const websocket = this[kWebSocket];
		if (!websocket.isPaused) websocket._socket.resume();
	}
	/**
	* The listener of the `Receiver` `'error'` event.
	*
	* @param {(RangeError|Error)} err The emitted error
	* @private
	*/
	function receiverOnError(err) {
		const websocket = this[kWebSocket];
		if (websocket._socket[kWebSocket] !== void 0) {
			websocket._socket.removeListener("data", socketOnData);
			process.nextTick(resume, websocket._socket);
			websocket.close(err[kStatusCode]);
		}
		if (!websocket._errorEmitted) {
			websocket._errorEmitted = true;
			websocket.emit("error", err);
		}
	}
	/**
	* The listener of the `Receiver` `'finish'` event.
	*
	* @private
	*/
	function receiverOnFinish() {
		this[kWebSocket].emitClose();
	}
	/**
	* The listener of the `Receiver` `'message'` event.
	*
	* @param {Buffer|ArrayBuffer|Buffer[])} data The message
	* @param {Boolean} isBinary Specifies whether the message is binary or not
	* @private
	*/
	function receiverOnMessage(data, isBinary) {
		this[kWebSocket].emit("message", data, isBinary);
	}
	/**
	* The listener of the `Receiver` `'ping'` event.
	*
	* @param {Buffer} data The data included in the ping frame
	* @private
	*/
	function receiverOnPing(data) {
		const websocket = this[kWebSocket];
		if (websocket._autoPong && websocket.readyState === WebSocket.OPEN) {
			if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) websocket.terminate();
			else {
				websocket._pendingAutoPongs++;
				websocket.pong(data, !this._isServer, websocket._autoPongComplete);
			}
		}
		websocket.emit("ping", data);
	}
	/**
	* The callback for automatic pong responses.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @private
	*/
	function autoPongComplete(websocket) {
		websocket._pendingAutoPongs--;
	}
	/**
	* The listener of the `Receiver` `'pong'` event.
	*
	* @param {Buffer} data The data included in the pong frame
	* @private
	*/
	function receiverOnPong(data) {
		this[kWebSocket].emit("pong", data);
	}
	/**
	* Resume a readable stream
	*
	* @param {Readable} stream The readable stream
	* @private
	*/
	function resume(stream) {
		stream.resume();
	}
	/**
	* The `Sender` error event handler.
	*
	* @param {Error} err The error
	* @private
	*/
	function senderOnError(err) {
		const websocket = this[kWebSocket];
		if (websocket.readyState === WebSocket.CLOSED) return;
		if (websocket.readyState === WebSocket.OPEN) {
			websocket._readyState = WebSocket.CLOSING;
			setCloseTimer(websocket);
		}
		this._socket.end();
		if (!websocket._errorEmitted) {
			websocket._errorEmitted = true;
			websocket.emit("error", err);
		}
	}
	/**
	* Set a timer to destroy the underlying raw socket of a WebSocket.
	*
	* @param {WebSocket} websocket The WebSocket instance
	* @private
	*/
	function setCloseTimer(websocket) {
		websocket._closeTimer = setTimeout(websocket._socket.destroy.bind(websocket._socket), websocket._closeTimeout);
	}
	/**
	* The listener of the socket `'close'` event.
	*
	* @private
	*/
	function socketOnClose() {
		const websocket = this[kWebSocket];
		this.removeListener("close", socketOnClose);
		this.removeListener("data", socketOnData);
		this.removeListener("end", socketOnEnd);
		websocket._readyState = WebSocket.CLOSING;
		if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
			const chunk = this.read(this._readableState.length);
			websocket._receiver.write(chunk);
		}
		websocket._receiver.end();
		this[kWebSocket] = void 0;
		clearTimeout(websocket._closeTimer);
		if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) websocket.emitClose();
		else {
			websocket._receiver.on("error", receiverOnFinish);
			websocket._receiver.on("finish", receiverOnFinish);
		}
	}
	/**
	* The listener of the socket `'data'` event.
	*
	* @param {Buffer} chunk A chunk of data
	* @private
	*/
	function socketOnData(chunk) {
		if (!this[kWebSocket]._receiver.write(chunk)) this.pause();
	}
	/**
	* The listener of the socket `'end'` event.
	*
	* @private
	*/
	function socketOnEnd() {
		const websocket = this[kWebSocket];
		websocket._readyState = WebSocket.CLOSING;
		websocket._receiver.end();
		this.end();
	}
	/**
	* The listener of the socket `'error'` event.
	*
	* @private
	*/
	function socketOnError() {
		const websocket = this[kWebSocket];
		this.removeListener("error", socketOnError);
		this.on("error", NOOP);
		if (websocket) {
			websocket._readyState = WebSocket.CLOSING;
			this.destroy();
		}
	}
}));
// node_modules/ws/lib/stream.js
var require_stream = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	require_websocket();
	var { Duplex } = __require("stream");
	/**
	* Emits the `'close'` event on a stream.
	*
	* @param {Duplex} stream The stream.
	* @private
	*/
	function emitClose(stream) {
		stream.emit("close");
	}
	/**
	* The listener of the `'end'` event.
	*
	* @private
	*/
	function duplexOnEnd() {
		if (!this.destroyed && this._writableState.finished) this.destroy();
	}
	/**
	* The listener of the `'error'` event.
	*
	* @param {Error} err The error
	* @private
	*/
	function duplexOnError(err) {
		this.removeListener("error", duplexOnError);
		this.destroy();
		if (this.listenerCount("error") === 0) this.emit("error", err);
	}
	/**
	* Wraps a `WebSocket` in a duplex stream.
	*
	* @param {WebSocket} ws The `WebSocket` to wrap
	* @param {Object} [options] The options for the `Duplex` constructor
	* @return {Duplex} The duplex stream
	* @public
	*/
	function createWebSocketStream(ws, options) {
		let terminateOnDestroy = true;
		const duplex = new Duplex({
			...options,
			autoDestroy: false,
			emitClose: false,
			objectMode: false,
			writableObjectMode: false
		});
		ws.on("message", function message(msg, isBinary) {
			const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
			if (!duplex.push(data)) ws.pause();
		});
		ws.once("error", function error(err) {
			if (duplex.destroyed) return;
			terminateOnDestroy = false;
			duplex.destroy(err);
		});
		ws.once("close", function close() {
			if (duplex.destroyed) return;
			duplex.push(null);
		});
		duplex._destroy = function(err, callback) {
			if (ws.readyState === ws.CLOSED) {
				callback(err);
				process.nextTick(emitClose, duplex);
				return;
			}
			let called = false;
			ws.once("error", function error(err) {
				called = true;
				callback(err);
			});
			ws.once("close", function close() {
				if (!called) callback(err);
				process.nextTick(emitClose, duplex);
			});
			if (terminateOnDestroy) ws.terminate();
		};
		duplex._final = function(callback) {
			if (ws.readyState === ws.CONNECTING) {
				ws.once("open", function open() {
					duplex._final(callback);
				});
				return;
			}
			if (ws._socket === null) return;
			if (ws._socket._writableState.finished) {
				callback();
				if (duplex._readableState.endEmitted) duplex.destroy();
			} else {
				ws._socket.once("finish", function finish() {
					callback();
				});
				ws.close();
			}
		};
		duplex._read = function() {
			if (ws.isPaused) ws.resume();
		};
		duplex._write = function(chunk, encoding, callback) {
			if (ws.readyState === ws.CONNECTING) {
				ws.once("open", function open() {
					duplex._write(chunk, encoding, callback);
				});
				return;
			}
			ws.send(chunk, callback);
		};
		duplex.on("end", duplexOnEnd);
		duplex.on("error", duplexOnError);
		return duplex;
	}
	module.exports = createWebSocketStream;
}));
// node_modules/ws/lib/subprotocol.js
var require_subprotocol = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var { tokenChars } = require_validation();
	/**
	* Parses the `Sec-WebSocket-Protocol` header into a set of subprotocol names.
	*
	* @param {String} header The field value of the header
	* @return {Set} The subprotocol names
	* @public
	*/
	function parse(header) {
		const protocols = /* @__PURE__ */ new Set();
		let start = -1;
		let end = -1;
		let i = 0;
		for (; i < header.length; i++) {
			const code = header.charCodeAt(i);
			if (end === -1 && tokenChars[code] === 1) {
				if (start === -1) start = i;
			} else if (i !== 0 && (code === 32 || code === 9)) {
				if (end === -1 && start !== -1) end = i;
			} else if (code === 44) {
				if (start === -1) throw new SyntaxError(`Unexpected character at index ${i}`);
				if (end === -1) end = i;
				const protocol = header.slice(start, end);
				if (protocols.has(protocol)) throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
				protocols.add(protocol);
				start = end = -1;
			} else throw new SyntaxError(`Unexpected character at index ${i}`);
		}
		if (start === -1 || end !== -1) throw new SyntaxError("Unexpected end of input");
		const protocol = header.slice(start, i);
		if (protocols.has(protocol)) throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
		protocols.add(protocol);
		return protocols;
	}
	module.exports = { parse };
}));
// node_modules/ws/lib/websocket-server.js
var require_websocket_server = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var EventEmitter = __require("events");
	var http = __require("http");
	var { Duplex } = __require("stream");
	var { createHash } = __require("crypto");
	var extension = require_extension();
	var PerMessageDeflate = require_permessage_deflate();
	var subprotocol = require_subprotocol();
	var WebSocket = require_websocket();
	var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
	var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
	var RUNNING = 0;
	var CLOSING = 1;
	var CLOSED = 2;
	/**
	* Class representing a WebSocket server.
	*
	* @extends EventEmitter
	*/
	var WebSocketServer = class extends EventEmitter {
		/**
		* Create a `WebSocketServer` instance.
		*
		* @param {Object} options Configuration options
		* @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
		*     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
		*     multiple times in the same tick
		* @param {Boolean} [options.autoPong=true] Specifies whether or not to
		*     automatically send a pong in response to a ping
		* @param {Number} [options.backlog=511] The maximum length of the queue of
		*     pending connections
		* @param {Boolean} [options.clientTracking=true] Specifies whether or not to
		*     track clients
		* @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
		*     wait for the closing handshake to finish after `websocket.close()` is
		*     called
		* @param {Function} [options.handleProtocols] A hook to handle protocols
		* @param {String} [options.host] The hostname where to bind the server
		* @param {Number} [options.maxBufferedChunks=262144] The maximum number of
		*     buffered data chunks
		* @param {Number} [options.maxFragments=16384] The maximum number of message
		*     fragments
		* @param {Number} [options.maxPayload=104857600] The maximum allowed message
		*     size
		* @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
		*     pending automatic pongs
		* @param {Boolean} [options.noServer=false] Enable no server mode
		* @param {String} [options.path] Accept only connections matching this path
		* @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
		*     permessage-deflate
		* @param {Number} [options.port] The port where to bind the server
		* @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
		*     server to use
		* @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
		*     not to skip UTF-8 validation for text and close messages
		* @param {Function} [options.verifyClient] A hook to reject connections
		* @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
		*     class to use. It must be the `WebSocket` class or class that extends it
		* @param {Function} [callback] A listener for the `listening` event
		*/
		constructor(options, callback) {
			super();
			options = {
				allowSynchronousEvents: true,
				autoPong: true,
				maxBufferedChunks: 262144,
				maxFragments: 16384,
				maxPayload: 0x6400000,
				maxPendingAutoPongs: 60,
				skipUTF8Validation: false,
				perMessageDeflate: false,
				handleProtocols: null,
				clientTracking: true,
				closeTimeout: CLOSE_TIMEOUT,
				verifyClient: null,
				noServer: false,
				backlog: null,
				server: null,
				host: null,
				path: null,
				port: null,
				WebSocket,
				...options
			};
			if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) throw new TypeError("One and only one of the \"port\", \"server\", or \"noServer\" options must be specified");
			if (options.port != null) {
				this._server = http.createServer((req, res) => {
					const body = http.STATUS_CODES[426];
					res.writeHead(426, {
						Connection: "Upgrade",
						"Content-Length": body.length,
						"Content-Type": "text/plain",
						Upgrade: "websocket"
					});
					res.end(body);
				});
				this._server.listen(options.port, options.host, options.backlog, callback);
			} else if (options.server) this._server = options.server;
			if (this._server) {
				const emitConnection = this.emit.bind(this, "connection");
				this._removeListeners = addListeners(this._server, {
					listening: this.emit.bind(this, "listening"),
					error: this.emit.bind(this, "error"),
					upgrade: (req, socket, head) => {
						this.handleUpgrade(req, socket, head, emitConnection);
					}
				});
			}
			if (options.perMessageDeflate === true) options.perMessageDeflate = {};
			if (options.clientTracking) {
				this.clients = /* @__PURE__ */ new Set();
				this._shouldEmitClose = false;
			}
			this.options = options;
			this._state = RUNNING;
		}
		/**
		* Returns the bound address, the address family name, and port of the server
		* as reported by the operating system if listening on an IP socket.
		* If the server is listening on a pipe or UNIX domain socket, the name is
		* returned as a string.
		*
		* @return {(Object|String|null)} The address of the server
		* @public
		*/
		address() {
			if (this.options.noServer) throw new Error("The server is operating in \"noServer\" mode");
			if (!this._server) return null;
			return this._server.address();
		}
		/**
		* Stop the server from accepting new connections and emit the `'close'` event
		* when all existing connections are closed.
		*
		* @param {Function} [cb] A one-time listener for the `'close'` event
		* @public
		*/
		close(cb) {
			if (this._state === CLOSED) {
				if (cb) this.once("close", () => {
					cb(/* @__PURE__ */ new Error("The server is not running"));
				});
				process.nextTick(emitClose, this);
				return;
			}
			if (cb) this.once("close", cb);
			if (this._state === CLOSING) return;
			this._state = CLOSING;
			if (this.options.noServer || this.options.server) {
				if (this._server) {
					this._removeListeners();
					this._removeListeners = this._server = null;
				}
				if (this.clients) {
					if (!this.clients.size) process.nextTick(emitClose, this);
					else this._shouldEmitClose = true;
				} else process.nextTick(emitClose, this);
			} else {
				const server = this._server;
				this._removeListeners();
				this._removeListeners = this._server = null;
				server.close(() => {
					emitClose(this);
				});
			}
		}
		/**
		* See if a given request should be handled by this server instance.
		*
		* @param {http.IncomingMessage} req Request object to inspect
		* @return {Boolean} `true` if the request is valid, else `false`
		* @public
		*/
		shouldHandle(req) {
			if (this.options.path) {
				const index = req.url.indexOf("?");
				if ((index !== -1 ? req.url.slice(0, index) : req.url) !== this.options.path) return false;
			}
			return true;
		}
		/**
		* Handle a HTTP Upgrade request.
		*
		* @param {http.IncomingMessage} req The request object
		* @param {Duplex} socket The network socket between the server and client
		* @param {Buffer} head The first packet of the upgraded stream
		* @param {Function} cb Callback
		* @public
		*/
		handleUpgrade(req, socket, head, cb) {
			socket.on("error", socketOnError);
			const key = req.headers["sec-websocket-key"];
			const upgrade = req.headers.upgrade;
			const version = req.headers["sec-websocket-version"];
			if (req.method !== "GET") {
				abortHandshakeOrEmitwsClientError(this, req, socket, 405, "Invalid HTTP method", { Allow: "GET" });
				return;
			}
			if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Invalid Upgrade header");
				return;
			}
			if (key === void 0 || !keyRegex.test(key)) {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Missing or invalid Sec-WebSocket-Key header");
				return;
			}
			if (version !== "13" && version !== "8") {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Missing or invalid Sec-WebSocket-Version header", { "Sec-WebSocket-Version": "13, 8" });
				return;
			}
			if (!this.shouldHandle(req)) {
				abortHandshake(socket, 400);
				return;
			}
			const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
			let protocols = /* @__PURE__ */ new Set();
			if (secWebSocketProtocol !== void 0) try {
				protocols = subprotocol.parse(secWebSocketProtocol);
			} catch (err) {
				abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Invalid Sec-WebSocket-Protocol header");
				return;
			}
			const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
			const extensions = {};
			if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
				const perMessageDeflate = new PerMessageDeflate({
					...this.options.perMessageDeflate,
					isServer: true,
					maxPayload: this.options.maxPayload
				});
				try {
					const offers = extension.parse(secWebSocketExtensions);
					if (offers[PerMessageDeflate.extensionName]) {
						perMessageDeflate.accept(offers[PerMessageDeflate.extensionName]);
						extensions[PerMessageDeflate.extensionName] = perMessageDeflate;
					}
				} catch (err) {
					abortHandshakeOrEmitwsClientError(this, req, socket, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
					return;
				}
			}
			if (this.options.verifyClient) {
				const info = {
					origin: req.headers[`${version === "8" ? "sec-websocket-origin" : "origin"}`],
					secure: !!(req.socket.authorized || req.socket.encrypted),
					req
				};
				if (this.options.verifyClient.length === 2) {
					this.options.verifyClient(info, (verified, code, message, headers) => {
						if (!verified) return abortHandshake(socket, code || 401, message, headers);
						this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
					});
					return;
				}
				if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
			}
			this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
		}
		/**
		* Upgrade the connection to WebSocket.
		*
		* @param {Object} extensions The accepted extensions
		* @param {String} key The value of the `Sec-WebSocket-Key` header
		* @param {Set} protocols The subprotocols
		* @param {http.IncomingMessage} req The request object
		* @param {Duplex} socket The network socket between the server and client
		* @param {Buffer} head The first packet of the upgraded stream
		* @param {Function} cb Callback
		* @throws {Error} If called more than once with the same socket
		* @private
		*/
		completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
			if (!socket.readable || !socket.writable) return socket.destroy();
			if (socket[kWebSocket]) throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
			if (this._state > RUNNING) return abortHandshake(socket, 503);
			const headers = [
				"HTTP/1.1 101 Switching Protocols",
				"Upgrade: websocket",
				"Connection: Upgrade",
				`Sec-WebSocket-Accept: ${createHash("sha1").update(key + GUID).digest("base64")}`
			];
			const ws = new this.options.WebSocket(null, void 0, this.options);
			if (protocols.size) {
				const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
				if (protocol) {
					headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
					ws._protocol = protocol;
				}
			}
			if (extensions[PerMessageDeflate.extensionName]) {
				const params = extensions[PerMessageDeflate.extensionName].params;
				const value = extension.format({ [PerMessageDeflate.extensionName]: [params] });
				headers.push(`Sec-WebSocket-Extensions: ${value}`);
				ws._extensions = extensions;
			}
			this.emit("headers", headers, req);
			socket.write(headers.concat("\r\n").join("\r\n"));
			socket.removeListener("error", socketOnError);
			ws.setSocket(socket, head, {
				allowSynchronousEvents: this.options.allowSynchronousEvents,
				maxBufferedChunks: this.options.maxBufferedChunks,
				maxFragments: this.options.maxFragments,
				maxPayload: this.options.maxPayload,
				skipUTF8Validation: this.options.skipUTF8Validation
			});
			if (this.clients) {
				this.clients.add(ws);
				ws.on("close", () => {
					this.clients.delete(ws);
					if (this._shouldEmitClose && !this.clients.size) process.nextTick(emitClose, this);
				});
			}
			cb(ws, req);
		}
	};
	module.exports = WebSocketServer;
	/**
	* Add event listeners on an `EventEmitter` using a map of <event, listener>
	* pairs.
	*
	* @param {EventEmitter} server The event emitter
	* @param {Object.<String, Function>} map The listeners to add
	* @return {Function} A function that will remove the added listeners when
	*     called
	* @private
	*/
	function addListeners(server, map) {
		for (const event of Object.keys(map)) server.on(event, map[event]);
		return function removeListeners() {
			for (const event of Object.keys(map)) server.removeListener(event, map[event]);
		};
	}
	/**
	* Emit a `'close'` event on an `EventEmitter`.
	*
	* @param {EventEmitter} server The event emitter
	* @private
	*/
	function emitClose(server) {
		server._state = CLOSED;
		server.emit("close");
	}
	/**
	* Handle socket errors.
	*
	* @private
	*/
	function socketOnError() {
		this.destroy();
	}
	/**
	* Close the connection when preconditions are not fulfilled.
	*
	* @param {Duplex} socket The socket of the upgrade request
	* @param {Number} code The HTTP response status code
	* @param {String} [message] The HTTP response body
	* @param {Object} [headers] Additional HTTP response headers
	* @private
	*/
	function abortHandshake(socket, code, message, headers) {
		message = message || http.STATUS_CODES[code];
		headers = {
			Connection: "close",
			"Content-Type": "text/html",
			"Content-Length": Buffer.byteLength(message),
			...headers
		};
		socket.once("finish", socket.destroy);
		socket.end(`HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r\n` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message);
	}
	/**
	* Emit a `'wsClientError'` event on a `WebSocketServer` if there is at least
	* one listener for it, otherwise call `abortHandshake()`.
	*
	* @param {WebSocketServer} server The WebSocket server
	* @param {http.IncomingMessage} req The request object
	* @param {Duplex} socket The socket of the upgrade request
	* @param {Number} code The HTTP response status code
	* @param {String} message The HTTP response body
	* @param {Object} [headers] The HTTP response headers
	* @private
	*/
	function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
		if (server.listenerCount("wsClientError")) {
			const err = new Error(message);
			Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
			server.emit("wsClientError", err, socket, req);
		} else abortHandshake(socket, code, message, headers);
	}
}));
require_stream();
require_extension();
require_permessage_deflate();
require_receiver();
require_sender();
require_subprotocol();
require_websocket();
var import_websocket_server = /* @__PURE__ */ __toESM(require_websocket_server(), 1);
// src/core/math.ts
var clamp = (v, a, b) => v < a ? a : v > b ? b : v;
var clamp01 = (v) => clamp(v, 0, 1);
var lerp = (a, b, t) => a + (b - a) * t;
var smooth = (t) => {
	const k = clamp01(t);
	return k * k * (3 - 2 * k);
};
var approach = (v, target, step) => v < target ? Math.min(v + step, target) : Math.max(v - step, target);
var wrapPi = (a) => {
	let r = a;
	while (r > Math.PI) r -= Math.PI * 2;
	while (r < -Math.PI) r += Math.PI * 2;
	return r;
};
var V3 = class V3 {
	x;
	y;
	z;
	constructor(x = 0, y = 0, z = 0) {
		this.x = x;
		this.y = y;
		this.z = z;
	}
	set(x, y, z) {
		this.x = x;
		this.y = y;
		this.z = z;
		return this;
	}
	copy(a) {
		return this.set(a.x, a.y, a.z);
	}
	clone() {
		return new V3(this.x, this.y, this.z);
	}
	add(a) {
		return this.set(this.x + a.x, this.y + a.y, this.z + a.z);
	}
	sub(a) {
		return this.set(this.x - a.x, this.y - a.y, this.z - a.z);
	}
	addS(a, s) {
		return this.set(this.x + a.x * s, this.y + a.y * s, this.z + a.z * s);
	}
	mul(s) {
		return this.set(this.x * s, this.y * s, this.z * s);
	}
	dot(a) {
		return this.x * a.x + this.y * a.y + this.z * a.z;
	}
	len() {
		return Math.hypot(this.x, this.y, this.z);
	}
	norm() {
		const l = this.len();
		return l > 1e-6 ? this.mul(1 / l) : this;
	}
	/** this = a x b (aman kalau a atau b adalah this) */
	cross(a, b) {
		return this.set(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
	}
	dist(a) {
		return Math.hypot(this.x - a.x, this.y - a.y, this.z - a.z);
	}
	flatDist(a) {
		return Math.hypot(this.x - a.x, this.z - a.z);
	}
};
var Q4 = class {
	x = 0;
	y = 0;
	z = 0;
	w = 1;
	set(x, y, z, w) {
		this.x = x;
		this.y = y;
		this.z = z;
		this.w = w;
		return this;
	}
	copy(q) {
		return this.set(q.x, q.y, q.z, q.w);
	}
	setYaw(yaw) {
		return this.set(0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2));
	}
	norm() {
		const l = Math.hypot(this.x, this.y, this.z, this.w) || 1;
		return this.set(this.x / l, this.y / l, this.z / l, this.w / l);
	}
	/** Putar dengan kecepatan sudut dunia w selama dt detik. */
	integrate(w, dt) {
		const h = dt * .5;
		const { x, y, z, w: s } = this;
		this.x += h * (w.x * s + w.y * z - w.z * y);
		this.y += h * (w.y * s + w.z * x - w.x * z);
		this.z += h * (w.z * s + w.x * y - w.y * x);
		this.w += h * (-w.x * x - w.y * y - w.z * z);
		return this.norm();
	}
	rot(v, out) {
		const { x, y, z, w } = this;
		const tx = 2 * (y * v.z - z * v.y);
		const ty = 2 * (z * v.x - x * v.z);
		const tz = 2 * (x * v.y - y * v.x);
		return out.set(v.x + w * tx + y * tz - z * ty, v.y + w * ty + z * tx - x * tz, v.z + w * tz + x * ty - y * tx);
	}
	invRot(v, out) {
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		this.rot(v, out);
		this.x = -this.x;
		this.y = -this.y;
		this.z = -this.z;
		return out;
	}
	fwd(out) {
		const { x, y, z, w } = this;
		return out.set(2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y));
	}
	up(out) {
		const { x, y, z, w } = this;
		return out.set(2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x));
	}
	yaw() {
		const { x, y, z, w } = this;
		return Math.atan2(2 * (x * z + w * y), 1 - 2 * (x * x + y * y));
	}
	nlerp(b, t) {
		const s = this.x * b.x + this.y * b.y + this.z * b.z + this.w * b.w < 0 ? -1 : 1;
		return this.set(lerp(this.x, b.x * s, t), lerp(this.y, b.y * s, t), lerp(this.z, b.z * s, t), lerp(this.w, b.w * s, t)).norm();
	}
};
/** Acak deterministik; semua keacakan gameplay lewat sini supaya pertandingan bisa diulang persis. */
var Rng = class {
	s;
	constructor(seed) {
		this.s = seed >>> 0 || 0x9e3779b9;
	}
	next() {
		let s = this.s;
		s ^= s << 13;
		s ^= s >>> 17;
		s ^= s << 5;
		this.s = s >>> 0;
		return (this.s & 0xffffff) / 16777216;
	}
	range(a, b) {
		return a + (b - a) * this.next();
	}
	int(n) {
		return Math.floor(this.next() * n);
	}
	pick(list) {
		return list[this.int(list.length)];
	}
};
var BRIDGES = [
	{
		x: 0,
		hw: 6.5
	},
	{
		x: -88.5,
		hw: 5
	},
	{
		x: 88.5,
		hw: 5
	}
];
var RIVER_Z = -58.5;
var Arena = class Arena {
	heights = /* @__PURE__ */ new Float32Array(6561);
	props = [];
	spawns = [];
	pickups = [];
	/** Normal tanah dari panggilan ground() terakhir */
	gn = new V3(0, 1, 0);
	/** Indeks prop dari ground() terakhir, -1 = tanah */
	groundProp = -1;
	cells = [];
	static HASH = 12;
	static HN = Math.ceil(20);
	constructor() {
		for (let j = 0; j < 81; j++) for (let i = 0; i < 81; i++) this.heights[j * 81 + i] = terrainShape(-120 + i * 3, -120 + j * 3);
		this.layout();
		this.buildHash();
		this.aimSpawns();
	}
	/** Putar tiap titik muncul ke arah yang lega, sedekat mungkin dengan arah ke tengah arena. */
	aimSpawns() {
		const alive = new Uint8Array(this.props.length).fill(1);
		const a = new V3();
		const b = new V3();
		const reach = 45;
		for (const s of this.spawns) {
			let best = s.yaw;
			let score = -1e400;
			for (let k = -12; k <= 12; k++) {
				const yaw = s.yaw + k / 12 * Math.PI;
				let free = 1;
				for (const o of [
					-.35,
					-.15,
					0,
					.15,
					.35
				]) for (const side of [-1.6, 1.6]) {
					const h = yaw + o;
					a.set(s.x + Math.cos(yaw) * side, this.terrain(s.x, s.z) + 1.1, s.z - Math.sin(yaw) * side);
					b.set(a.x + Math.sin(h) * reach, 0, a.z + Math.cos(h) * reach);
					b.y = Math.max(a.y, this.terrain(b.x, b.z) + 1.1);
					const out = Math.max(Math.abs(b.x), Math.abs(b.z)) > 101 ? .45 : 1;
					free = Math.min(free, this.raycast(a, b, alive, true) * out);
				}
				const sc = free - Math.abs(k) * .035;
				if (sc > score) {
					score = sc;
					best = yaw;
				}
			}
			s.yaw = best;
		}
	}
	/** Tinggi tanah, memakai pembagian segitiga yang sama dengan mesh supaya roda pas menempel. */
	terrain(x, z) {
		const fx = clamp((x + 120) / 3, 0, 79.999);
		const fz = clamp((z + 120) / 3, 0, 79.999);
		const i = Math.floor(fx);
		const j = Math.floor(fz);
		const u = fx - i;
		const v = fz - j;
		const k = j * 81 + i;
		const h = this.heights;
		const a = h[k];
		const b = h[k + 1];
		const c = h[k + 81];
		const d = h[k + 81 + 1];
		if (u + v <= 1) return a + (b - a) * u + (c - a) * v;
		return d + (c - d) * (1 - u) + (b - d) * (1 - v);
	}
	/** Permukaan tertinggi di (x,z) yang tidak lebih tinggi dari refY (tanah, atap, jembatan, ramp). */
	ground(x, z, refY) {
		const e = .9;
		let best = this.terrain(x, z);
		this.groundProp = -1;
		this.gn.set(this.terrain(x - e, z) - this.terrain(x + e, z), 2 * e, this.terrain(x, z - e) - this.terrain(x, z + e)).norm();
		const list = this.near(x, z);
		for (const i of list) {
			const p = this.props[i];
			if (!p.walk) continue;
			const dx = x - p.x;
			const dz = z - p.z;
			const lx = dx * p.cos - dz * p.sin;
			const lz = dx * p.sin + dz * p.cos;
			if (Math.abs(lx) > p.hx || Math.abs(lz) > p.hz) continue;
			const t = (lz + p.hz) / (2 * p.hz);
			const s = p.y + p.s0 + (p.s1 - p.s0) * t;
			if (s > refY || s <= best) continue;
			best = s;
			this.groundProp = i;
			const slope = (p.s1 - p.s0) / (2 * p.hz);
			this.gn.set(-slope * p.sin, 1, -slope * p.cos).norm();
		}
		return best;
	}
	zone(x, z) {
		const ax = Math.abs(x);
		const az = Math.abs(z);
		const r = Math.hypot(x, z);
		if (r < 6) return "grass";
		if (ax < 6 || az < 6 || r < 19) return "road";
		if (z > -66 && z < -51) return "river";
		if (ax > 84 && ax < 93 && az < 93 || az > 84 && az < 93 && ax < 93) return "road";
		if (x > 36 && x < 81 && z > 30 && z < 81) return "sawah";
		if (x > -57 && x < -18 && z > 6 && z < 48) return "concrete";
		if (x > 9 && x < 81 && z > -48 && z < -9) return "paving";
		if (x < -9 && x > -81 && z > -48 && z < -9) return "concrete";
		if (z < -69 && z > -84) return "dirt";
		if (x < -18 && x > -81 && z > 48 && z < 84) return "dirt";
		return "grass";
	}
	near(x, z) {
		const i = clamp(Math.floor((x + 120) / Arena.HASH), 0, Arena.HN - 1);
		const j = clamp(Math.floor((z + 120) / Arena.HASH), 0, Arena.HN - 1);
		return this.cells[j * Arena.HN + i];
	}
	buildHash() {
		const n = Arena.HN;
		const pad = 3.2;
		for (let k = 0; k < n * n; k++) this.cells.push([]);
		this.props.forEach((p, idx) => {
			if (p.ghost) return;
			const ex = Math.abs(p.cos) * p.hx + Math.abs(p.sin) * p.hz + pad;
			const ez = Math.abs(p.sin) * p.hx + Math.abs(p.cos) * p.hz + pad;
			const i0 = clamp(Math.floor((p.x - ex + 120) / Arena.HASH), 0, n - 1);
			const i1 = clamp(Math.floor((p.x + ex + 120) / Arena.HASH), 0, n - 1);
			const j0 = clamp(Math.floor((p.z - ez + 120) / Arena.HASH), 0, n - 1);
			const j1 = clamp(Math.floor((p.z + ez + 120) / Arena.HASH), 0, n - 1);
			for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) this.cells[j * n + i].push(idx);
		});
	}
	/**
	* Garis dari a ke b. Mengembalikan 0..1 titik tabrak pertama, 1 = bebas.
	* hitProp diisi indeks prop, -1 kalau tanah, -2 kalau bebas.
	*/
	hitProp = -2;
	raycast(a, b, alive, skipSmash = false) {
		let best = 1;
		this.hitProp = -2;
		const dx = b.x - a.x;
		const dy = b.y - a.y;
		const dz = b.z - a.z;
		for (let i = 0; i < this.props.length; i++) {
			const p = this.props[i];
			if (p.ghost || !alive[i] || skipSmash && p.smash) continue;
			const ox = a.x - p.x;
			const oz = a.z - p.z;
			const lx = ox * p.cos - oz * p.sin;
			const lz = ox * p.sin + oz * p.cos;
			const rx = dx * p.cos - dz * p.sin;
			const rz = dx * p.sin + dz * p.cos;
			const top = Math.max(p.h, p.s0, p.s1);
			const t = slab(lx, a.y - p.y - top / 2, lz, rx, dy, rz, p.hx, top / 2, p.hz);
			if (t >= 0 && t < best) {
				if (p.s0 !== p.s1) {
					const lzh = lz + rz * t;
					if (a.y + dy * t - p.y > p.s0 + (p.s1 - p.s0) * (lzh + p.hz) / (2 * p.hz) + .2) continue;
				}
				best = t;
				this.hitProp = i;
			}
		}
		const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 2.5));
		for (let s = 1; s <= steps; s++) {
			const t = s / steps;
			if (t > best) break;
			if (a.y + dy * t < this.terrain(a.x + dx * t, a.z + dz * t)) {
				best = t;
				this.hitProp = -1;
				break;
			}
		}
		return best;
	}
	add(kind, x, z, o = {}) {
		const yaw = o.yaw ?? 0;
		const h = o.h ?? 2;
		const p = {
			kind,
			x,
			z,
			yaw,
			hx: o.hx ?? 1,
			hz: o.hz ?? 1,
			y: o.y ?? this.terrain(x, z),
			h,
			s0: o.s0 ?? h,
			s1: o.s1 ?? h,
			round: o.round ?? false,
			walk: o.walk ?? false,
			smash: o.smash ?? false,
			hp: o.hp ?? 0,
			explosive: o.explosive ?? false,
			ghost: o.ghost ?? false,
			variant: o.variant ?? 0,
			sin: Math.sin(yaw),
			cos: Math.cos(yaw)
		};
		this.props.push(p);
		return p;
	}
	layout() {
		const rng = new Rng(77123);
		const S = Math.PI;
		const E = Math.PI / 2;
		this.add("monument", 0, 0, {
			hx: 3.4,
			hz: 3.4,
			h: 14,
			round: true
		});
		BRIDGES.forEach((b, i) => {
			this.add("bridge", b.x, RIVER_Z, {
				hx: b.hw,
				hz: 9.5,
				y: -.55,
				h: .6,
				s0: .6,
				s1: .6,
				walk: true,
				variant: i
			});
		});
		this.add("canopy", -38, 22, {
			hx: 11,
			hz: 6,
			y: 5.2,
			h: .9,
			walk: true
		});
		for (const [cx, cz] of [
			[-47, 18],
			[-29, 18],
			[-47, 26],
			[-29, 26]
		]) this.add("column", cx, cz, {
			hx: .35,
			hz: .35,
			h: 5.2
		});
		for (const cx of [
			-43,
			-38,
			-33
		]) this.add("pump", cx, 22, {
			hx: .8,
			hz: 1.3,
			h: 2,
			hp: 30,
			explosive: true
		});
		this.add("shop", -38, 39, {
			hx: 9,
			hz: 4.5,
			h: 3.6,
			walk: true,
			yaw: S
		});
		this.add("ramp", -52, 39, {
			hx: 3,
			hz: 5.5,
			h: 3.6,
			s0: 0,
			s1: 3.6,
			walk: true,
			yaw: E
		});
		[
			[
				-76,
				57,
				S
			],
			[
				-60,
				56,
				S
			],
			[
				-44,
				58,
				S
			],
			[
				-28,
				57,
				S
			],
			[
				-70,
				75,
				S
			],
			[
				-52,
				76,
				S
			],
			[
				-34,
				75,
				S
			],
			[
				-74,
				20,
				E
			],
			[
				-74,
				36,
				E
			],
			[
				26,
				15.5,
				S
			],
			[
				44,
				15.5,
				S
			],
			[
				63,
				15.5,
				S
			],
			[
				22,
				40,
				-E
			],
			[
				22,
				58,
				-E
			],
			[
				22,
				75,
				-E
			]
		].forEach(([x, z, yaw], i) => this.add("house", x, z, {
			hx: 5,
			hz: 4.2,
			h: 4.4,
			yaw,
			variant: i
		}));
		this.add("pos", -66, 47, {
			hx: 1.6,
			hz: 1.6,
			h: 3,
			yaw: S
		});
		for (const x of [-7.6, 7.6]) this.add("gapura", x, 46, {
			hx: .9,
			hz: .9,
			h: 6.5,
			variant: x < 0 ? 0 : 1
		});
		this.add("saung", 58, 55, {
			hx: 2.6,
			hz: 2.6,
			h: 3.2,
			yaw: .3
		});
		let v = 0;
		for (const z of [
			-17,
			-29,
			-41
		]) for (const x of [
			25,
			37,
			49,
			61,
			73
		]) {
			if (rng.next() < .08) continue;
			this.add("stall", x + rng.range(-.8, .8), z, {
				hx: 2.6,
				hz: 1.6,
				h: 2.8,
				smash: true,
				hp: 18,
				variant: v++,
				yaw: z === -29 ? 0 : S
			});
		}
		for (const [x, z] of [
			[31, -23],
			[44, -35],
			[56, -23],
			[67, -35],
			[14, -35],
			[79, -23]
		]) this.add("cart", x, z, {
			hx: .8,
			hz: 1.2,
			h: 2.1,
			smash: true,
			hp: 8,
			yaw: rng.range(0, 6),
			variant: v++
		});
		for (const z of [-19, -27]) this.add("gapura", 13, z, {
			hx: .7,
			hz: .7,
			h: 6,
			variant: 2
		});
		this.add("watertower", 79, -44, {
			hx: 2.2,
			hz: 2.2,
			h: 11,
			hp: 0
		});
		for (const [x, z] of [
			[20, 21],
			[35, 20],
			[53, 20]
		]) this.add("warung", x, z + 3.5, {
			hx: 2.6,
			hz: 1.8,
			h: 3,
			smash: true,
			hp: 30,
			yaw: S,
			variant: v++
		});
		this.add("halte", -26, -14, {
			hx: 7,
			hz: 1.8,
			h: 3.4,
			walk: true,
			yaw: 0
		});
		this.add("container", -44, -26, {
			hx: 6.2,
			hz: 1.6,
			h: 2.8,
			walk: true,
			variant: 0
		});
		this.add("container", -44, -29.3, {
			hx: 6.2,
			hz: 1.6,
			h: 2.8,
			walk: true,
			variant: 1
		});
		this.add("container", -28, -40, {
			hx: 6.2,
			hz: 1.6,
			h: 2.8,
			walk: true,
			variant: 2,
			yaw: .2
		});
		this.add("container", -62, -43, {
			hx: 6.2,
			hz: 1.6,
			h: 2.8,
			walk: true,
			variant: 3,
			yaw: -.1
		});
		this.add("ramp", -54.7, -27.6, {
			hx: 3,
			hz: 4.5,
			h: 2.8,
			s0: 0,
			s1: 2.8,
			walk: true,
			yaw: E
		});
		this.add("ramp", -33.3, -27.6, {
			hx: 3,
			hz: 4.5,
			h: 2.8,
			s0: 0,
			s1: 2.8,
			walk: true,
			yaw: -E
		});
		this.add("wreck", -73, -17, {
			hx: 1.4,
			hz: 4.6,
			h: 3,
			yaw: .35
		});
		this.add("wreck", -18, -30, {
			hx: 1.4,
			hz: 4.6,
			h: 3,
			yaw: .05,
			variant: 1
		});
		this.add("ramp", -40, -46.5, {
			hx: 3.4,
			hz: 4.5,
			h: 2.6,
			s0: 0,
			s1: 2.6,
			walk: true,
			yaw: S,
			variant: 1
		});
		this.add("ramp", 40, -70.5, {
			hx: 3.4,
			hz: 4.5,
			h: 2.6,
			s0: 0,
			s1: 2.6,
			walk: true,
			yaw: 0,
			variant: 1
		});
		this.add("slab", 46, -97, {
			hx: 10,
			hz: 6,
			y: 2.8,
			h: .5,
			walk: true
		});
		for (const [x, z] of [
			[37, -92],
			[55, -92],
			[37, -102],
			[55, -102]
		]) this.add("column", x, z, {
			hx: .45,
			hz: .45,
			h: 2.9
		});
		this.add("ramp", 31, -97, {
			hx: 3,
			hz: 5.2,
			h: 3.3,
			s0: 0,
			s1: 3.3,
			walk: true,
			yaw: E,
			variant: 1
		});
		this.add("crane", 70, -98, {
			hx: 1.6,
			hz: 1.6,
			h: 26
		});
		this.add("sandpile", 16, -99, {
			hx: 3,
			hz: 3,
			h: 2.2,
			round: true
		});
		for (const [x, z] of [
			[62, -80],
			[64, -81.5],
			[20, -80],
			[-22, -96],
			[-24, -95]
		]) this.add("drum", x, z, {
			hx: .45,
			hz: .45,
			h: 1.3,
			round: true,
			smash: true,
			hp: 4,
			explosive: true
		});
		for (const [x, z] of [
			[-36, -44],
			[-37.5, -43],
			[-64, -30],
			[-22, 30],
			[-52, 28],
			[30, -46],
			[76, 24]
		]) this.add("drum", x, z, {
			hx: .45,
			hz: .45,
			h: 1.3,
			round: true,
			smash: true,
			hp: 4,
			explosive: true
		});
		for (let i = 0; i < 9; i++) this.add("cone", -8 + i * 2, -77, {
			hx: .3,
			hz: .3,
			h: .8,
			round: true,
			smash: true,
			hp: 1
		});
		this.add("billboard", -24, -72, {
			hx: .5,
			hz: .5,
			h: 9,
			yaw: .25,
			variant: 0
		});
		this.add("billboard", 30, -8.6, {
			hx: .5,
			hz: .5,
			h: 9,
			yaw: -.5,
			variant: 1
		});
		this.add("billboard", -80, 7.8, {
			hx: .5,
			hz: .5,
			h: 9,
			yaw: 1.2,
			variant: 2
		});
		for (let t = -80; t <= 80; t += 20) {
			if (Math.abs(t) < 21) continue;
			if (Math.abs(t - RIVER_Z) > 11) this.add("pole", -7.4, t, {
				hx: .2,
				hz: .2,
				h: 8,
				round: true,
				smash: true,
				hp: 12
			});
			this.add("pole", t, -7.4, {
				hx: .2,
				hz: .2,
				h: 8,
				round: true,
				smash: true,
				hp: 12,
				yaw: E
			});
		}
		for (const [x, z] of [
			[36, 28],
			[46, 27.5],
			[57, 27],
			[70, 28],
			[34, 44],
			[34, 60],
			[34, 76],
			[82, 40],
			[82, 62],
			[60, 82.5],
			[46, 82.5],
			[-14, 66],
			[-14, 80],
			[-84, 47],
			[-16, 40],
			[-60, 10],
			[66, -50],
			[20, -50],
			[-14, -50],
			[-70, -49],
			[-30, -84],
			[-64, -84],
			[8.5, -88],
			[8.5, -102],
			[78, -84]
		]) this.add("palm", x, z, {
			hx: .28,
			hz: .28,
			h: 8,
			round: true,
			smash: true,
			hp: 25,
			yaw: rng.range(0, 6),
			variant: rng.int(3)
		});
		for (const [x, z] of [
			[14, 30],
			[-64, 29],
			[-63, 66],
			[-20, 70],
			[14, 84],
			[-78, -44],
			[84, -80],
			[-8.5, -94],
			[-86, 78],
			[76, 84]
		]) this.add("tree", x, z, {
			hx: .5,
			hz: .5,
			h: 6,
			round: true,
			hp: 0,
			yaw: rng.range(0, 6),
			variant: rng.int(3)
		});
		for (let k = 0; k < 96; k++) {
			const a = k / 96 * Math.PI * 2 + rng.range(-.02, .02);
			const m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
			const d = rng.range(109.5, 117) / m;
			this.add(rng.next() < .45 ? "palm" : "tree", Math.cos(a) * d, Math.sin(a) * d, {
				ghost: true,
				yaw: rng.range(0, 6),
				variant: rng.int(3)
			});
		}
		for (const [x, z] of [
			[0, 78],
			[-88, 62],
			[-88, -30],
			[-66, -76],
			[0, -84],
			[88, -74],
			[88, -28],
			[88, 52],
			[-58, 6.5],
			[40, -9]
		]) this.spawns.push({
			x,
			z,
			yaw: Math.atan2(-x, -z)
		});
		for (const [x, z] of [
			[14, 14],
			[-14, -14],
			[0, 34],
			[-38, 39],
			[-38, 30],
			[-60, 67],
			[-66, 0],
			[58, 66],
			[44, 42],
			[66, 0],
			[43, -23],
			[67, -29],
			[-44, -27.6],
			[-70, -34],
			[0, -58.5],
			[-52, -92],
			[46, -97],
			[0, -96],
			[88, 0],
			[-88, 0],
			[-26, -20],
			[88, -90]
		]) this.pickups.push({
			x,
			y: 0,
			z
		});
		this.buildPickupHeights();
	}
	buildPickupHeights() {
		for (const p of this.pickups) {
			let best = this.terrain(p.x, p.z);
			for (const o of this.props) {
				if (!o.walk || o.kind === "canopy") continue;
				const dx = p.x - o.x;
				const dz = p.z - o.z;
				const lx = dx * o.cos - dz * o.sin;
				const lz = dx * o.sin + dz * o.cos;
				if (Math.abs(lx) > o.hx || Math.abs(lz) > o.hz) continue;
				best = Math.max(best, o.y + o.s0 + (o.s1 - o.s0) * (lz + o.hz) / (2 * o.hz));
			}
			p.y = best;
		}
	}
};
/** Irisan garis dengan kotak berpusat di origin. -1 kalau tidak kena. */
function slab(ox, oy, oz, dx, dy, dz, hx, hy, hz) {
	let t0 = 0;
	let t1 = 1;
	const o = [
		ox,
		oy,
		oz
	];
	const d = [
		dx,
		dy,
		dz
	];
	const h = [
		hx,
		hy,
		hz
	];
	for (let i = 0; i < 3; i++) {
		if (Math.abs(d[i]) < 1e-7) {
			if (Math.abs(o[i]) > h[i]) return -1;
			continue;
		}
		let a = (-h[i] - o[i]) / d[i];
		let b = (h[i] - o[i]) / d[i];
		if (a > b) [a, b] = [b, a];
		t0 = Math.max(t0, a);
		t1 = Math.min(t1, b);
		if (t0 > t1) return -1;
	}
	return t0;
}
function terrainShape(x, z) {
	let h = 0;
	const ax = Math.abs(x);
	const edge = Math.max(ax, Math.abs(z));
	h += smooth((edge - 99) / 18) * 13;
	if (edge > 100) h += Math.sin(x * .21) * Math.cos(z * .17) * 1.6 * smooth((edge - 100) / 12);
	if (ax < 102) {
		const d = Math.abs(z - RIVER_Z);
		h -= (1 - smooth((d - 2.5) / 5)) * 2.7 * (1 - smooth((ax - 93) / 9));
	}
	if (x > 36 && x < 81 && z > 30 && z < 81) {
		const step = Math.floor((x - 36) / 9);
		const inner = Math.min(smooth((x - 36) / 3), smooth((81 - x) / 6), smooth((z - 30) / 6), smooth((81 - z) / 6));
		const dike = (x - 36) % 9 < 1.5 || (z - 30) % 15 < 1.5 ? .42 : 0;
		h += (step * .42 + dike) * inner - .35 * inner;
	}
	const d1 = Math.hypot(x + 52, z + 92);
	h += (1 - smooth(d1 / 19)) * 5.2;
	h += (z > 12 && z < 82 && x > -16 && x < 16 && ax > 9 ? 1 : 0) * .25 * Math.sin(x * .5) * Math.sin(z * .35);
	return h;
}
// src/core/defs.ts
var DT = 1 / 60;
var RULES = {
	gravity: 20,
	countdown: 3.5,
	matchTime: 300,
	killGoal: 10,
	endTime: 12,
	respawn: 3,
	spawnShield: 2.5,
	gunRange: 75,
	gunDamage: 1.7,
	gunInterval: .1,
	gunCone: .24,
	gunHeat: .042,
	gunCool: .24,
	pickupRespawn: 12,
	repair: 35,
	specialPerSec: 3.2,
	specialPerDamage: .7,
	turboDrain: 30,
	turboRegen: 11
};
var WEAPON = {
	rocket: 0,
	homing: 1,
	mine: 2
};
var WEAPONS = [
	{
		name: "Roket petasan",
		short: "Roket",
		pickup: 5,
		max: 15,
		start: 3,
		cooldown: .45
	},
	{
		name: "Petasan kejar",
		short: "Kejar",
		pickup: 3,
		max: 9,
		start: 1,
		cooldown: .7
	},
	{
		name: "Tabung melon",
		short: "Ranjau",
		pickup: 3,
		max: 9,
		start: 1,
		cooldown: .6
	}
];
var PICKUP = {
	rocket: 0,
	homing: 1,
	mine: 2,
	repair: 3,
	turbo: 4
};
var PROJ = {
	rocket: 0,
	homing: 1,
	mine: 2,
	tire: 3,
	barrel: 4,
	durian: 5,
	smoke: 6,
	scrap: 7,
	rooster: 8
};
/** Penyebab hancurnya kendaraan; dikirim di EV.kill untuk teks dan tantangan. */
var CAUSE = {
	none: 0,
	gun: 1,
	ram: 2,
	rocket: 3,
	homing: 4,
	mine: 5,
	special: 6,
	boom: 7,
	crash: 8
};
var VEHICLES = [
	{
		name: "Angkot",
		driver: "Bang Jali",
		blurb: "Serba bisa. Ngetem di mana saja, nyerang dari mana saja.",
		special: "tire",
		specialName: "Ban serep",
		specialHint: "Ban menggelinding mengejar musuh",
		mass: 1.5,
		hp: 123,
		accel: 19,
		maxSpeed: 31,
		turn: 2.35,
		grip: 6.5,
		hw: .95,
		hh: .95,
		hl: 2.1,
		ride: 1.05,
		wheelR: .38,
		wheelX: .82,
		wheelF: 1.3,
		wheelB: -1.3,
		pitch: 1,
		stats: {
			speed: 3,
			armor: 3,
			power: 3
		}
	},
	{
		name: "Bajaj",
		driver: "Mpok Siti",
		blurb: "Kecil dan lincah. Beloknya cuma dia dan Tuhan yang tahu.",
		special: "smoke",
		specialName: "Asap knalpot",
		specialHint: "Jejak asap yang melukai dan memperlambat",
		mass: .8,
		hp: 114,
		accel: 25,
		maxSpeed: 36,
		turn: 3,
		grip: 7.5,
		hw: .72,
		hh: .88,
		hl: 1.4,
		ride: .98,
		wheelR: .3,
		wheelX: .6,
		wheelF: .95,
		wheelB: -.85,
		pitch: 1.55,
		stats: {
			speed: 5,
			armor: 1,
			power: 3
		}
	},
	{
		name: "Truk oleng",
		driver: "Cak Ndut",
		blurb: "Berat dan bandel. Muatannya sering jatuh ke muka orang.",
		special: "barrels",
		specialName: "Muatan tumpah",
		specialHint: "Menjatuhkan drum peledak ke belakang",
		mass: 3.1,
		hp: 134,
		accel: 15,
		maxSpeed: 27.5,
		turn: 1.95,
		grip: 5.2,
		hw: 1.25,
		hh: 1.45,
		hl: 3.5,
		ride: 1.5,
		wheelR: .52,
		wheelX: 1.06,
		wheelF: 2.25,
		wheelB: -2,
		pitch: .68,
		stats: {
			speed: 2,
			armor: 4,
			power: 5
		}
	},
	{
		name: "Bus malam",
		driver: "Uda Rizal",
		blurb: "Raja jalur lintas. Sekali klakson, satu kampung minggir.",
		special: "telolet",
		specialName: "Klakson telolet",
		specialHint: "Gelombang suara yang melempar musuh di sekitar",
		mass: 3.6,
		hp: 133,
		accel: 14,
		maxSpeed: 29,
		turn: 1.75,
		grip: 5.6,
		hw: 1.3,
		hh: 1.5,
		hl: 4.5,
		ride: 1.55,
		wheelR: .52,
		wheelX: 1.1,
		wheelF: 3,
		wheelB: -2.6,
		pitch: .6,
		stats: {
			speed: 2,
			armor: 5,
			power: 3
		}
	},
	{
		name: "Pikap sayur",
		driver: "Kang Dadang",
		blurb: "Berangkat subuh bawa durian, pulang bawa kemenangan.",
		special: "durian",
		specialName: "Hujan durian",
		specialHint: "Lima durian jatuh di sekitar target",
		mass: 1.8,
		hp: 143,
		accel: 20,
		maxSpeed: 32.5,
		turn: 2.25,
		grip: 5.9,
		hw: .95,
		hh: .9,
		hl: 2.35,
		ride: 1,
		wheelR: .4,
		wheelX: .84,
		wheelF: 1.5,
		wheelB: -1.4,
		pitch: .9,
		stats: {
			speed: 4,
			armor: 3,
			power: 4
		}
	},
	{
		name: "Bentor",
		driver: "Mbah Karto",
		blurb: "Becak pakai mesin motor. Kandang ayamnya ikut dibawa perang.",
		special: "rooster",
		specialName: "Ayam jago",
		specialHint: "Tiga ayam aduan mengejar musuh masing-masing",
		mass: .95,
		hp: 110,
		accel: 24,
		maxSpeed: 35,
		turn: 2.8,
		grip: 7,
		hw: .78,
		hh: .86,
		hl: 1.7,
		ride: .98,
		wheelR: .38,
		wheelX: .68,
		wheelF: 1.05,
		wheelB: -1.2,
		pitch: 1.35,
		stats: {
			speed: 5,
			armor: 2,
			power: 4
		}
	},
	{
		name: "Odong-odong",
		driver: "Teh Ninih",
		blurb: "Lagunya bikin anak senang, putarannya bikin lawan muntah.",
		special: "vortex",
		specialName: "Komidi putar",
		specialHint: "Menyedot musuh sekitar, memutar, lalu melempar",
		mass: 2.3,
		hp: 128,
		accel: 17.5,
		maxSpeed: 30,
		turn: 2.1,
		grip: 5.8,
		hw: 1.08,
		hh: 1.25,
		hl: 2.7,
		ride: 1.3,
		wheelR: .42,
		wheelX: .92,
		wheelF: 1.75,
		wheelB: -1.6,
		pitch: .8,
		stats: {
			speed: 3,
			armor: 4,
			power: 5
		}
	}
].map((d) => ({
	...d,
	dmg: 1,
	charge: 1,
	ammo: 0,
	scale: 1
}));
var NO_KIT = {
	engine: 0,
	body: 0,
	gun: 0,
	jurus: 0
};
var KIT_STEP = {
	accel: .06,
	speed: .035,
	hp: .1,
	dmg: .08,
	charge: .15,
	ammo: 1
};
/** Turunan definisi kendaraan: hasil upgrade pemain, atau musuh yang dilemahkan, dikuatkan, dan dibesarkan. */
function tune(d, o) {
	const k = o.kit ?? NO_KIT, s = o.scale ?? 1;
	return {
		...d,
		hp: Math.round(d.hp * (1 + k.body * KIT_STEP.hp) * (o.hp ?? 1)),
		accel: d.accel * (1 + k.engine * KIT_STEP.accel),
		maxSpeed: d.maxSpeed * (1 + k.engine * KIT_STEP.speed),
		dmg: (1 + k.gun * KIT_STEP.dmg) * (o.dmg ?? 1),
		charge: 1 + k.jurus * KIT_STEP.charge,
		ammo: k.gun * KIT_STEP.ammo,
		mass: d.mass * s * s,
		hw: d.hw * s,
		hh: d.hh * s,
		hl: d.hl * s,
		ride: d.ride * s,
		wheelR: d.wheelR * s,
		wheelX: d.wheelX * s,
		wheelF: d.wheelF * s,
		wheelB: d.wheelB * s,
		scale: s
	};
}
/** Aturan rongsokan dan mode Bertahan. */
var SCRAP = {
	value: 5,
	drop: 4,
	bossDrop: 10,
	ttl: 18,
	pull: 7
};
var WAVE = {
	lives: 3,
	first: 3,
	rest: 7,
	boss: 5,
	maxFoes: 5,
	respawn: 3
};
var BTN = {
	gun: 1,
	fire: 2,
	special: 4,
	turbo: 8,
	handbrake: 16,
	horn: 32
};
var emptyCmd = () => ({
	steer: 0,
	throttle: 0,
	btn: 0,
	weapon: 0
});
var packAxis = (v) => Number.isFinite(v) ? Math.round(Math.max(-1, Math.min(1, v)) * 127) : 0;
var EV = {
	shot: 0,
	launch: 1,
	explode: 2,
	hit: 3,
	kill: 4,
	pickup: 5,
	smash: 6,
	telolet: 7,
	respawn: 8,
	land: 9,
	clang: 10,
	special: 11,
	horn: 12,
	empty: 13,
	start: 14,
	end: 15,
	scrap: 16,
	wave: 17,
	fling: 18
};
var DIFFICULTY = [
	{
		name: "Santai",
		aim: .16,
		react: .9,
		damage: .55,
		fireRate: .45
	},
	{
		name: "Jago",
		aim: .09,
		react: .5,
		damage: .8,
		fireRate: .75
	},
	{
		name: "Ganas",
		aim: .04,
		react: .25,
		damage: 1,
		fireRate: 1
	}
];
var BOT_NAMES = [
	"Mas Bro",
	"Pakde Kumis",
	"Neng Ayu",
	"Ucok",
	"Daeng",
	"Mbah Gas",
	"Aa Gondrong",
	"Cik Lela"
];
var BOSS_NAMES = [
	"Juragan Truk",
	"Raja Telolet",
	"Mandor Odong",
	"Preman Pasar",
	"Bandar Durian"
];
var Writer = class {
	b = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(8192));
	o = 0;
	u8(v) {
		this.b.setUint8(this.o++, v);
	}
	i8(v) {
		this.b.setInt8(this.o++, v);
	}
	u16(v) {
		this.b.setUint16(this.o, v, true);
		this.o += 2;
	}
	i16(v) {
		this.b.setInt16(this.o, clamp(Math.round(v), -32767, 32767), true);
		this.o += 2;
	}
	u32(v) {
		this.b.setUint32(this.o, v >>> 0, true);
		this.o += 4;
	}
	f32(v) {
		this.b.setFloat32(this.o, v, true);
		this.o += 4;
	}
	bytes() {
		return new Uint8Array(this.b.buffer, 0, this.o).slice();
	}
};
var Reader = class {
	b;
	o = 0;
	constructor(b) {
		this.b = b;
	}
	u8() {
		return this.b.getUint8(this.o++);
	}
	i8() {
		return this.b.getInt8(this.o++);
	}
	u16() {
		const v = this.b.getUint16(this.o, true);
		this.o += 2;
		return v;
	}
	i16() {
		const v = this.b.getInt16(this.o, true);
		this.o += 2;
		return v;
	}
	u32() {
		const v = this.b.getUint32(this.o, true);
		this.o += 4;
		return v;
	}
	f32() {
		const v = this.b.getFloat32(this.o, true);
		this.o += 4;
		return v;
	}
	get left() {
		return this.b.byteLength - this.o;
	}
};
function decodeInputs(data) {
	if (data.byteLength < 6) return null;
	const r = new Reader(new DataView(data.buffer, data.byteOffset, data.byteLength));
	if (r.u8() !== 1) return null;
	const seq = r.u32();
	const n = r.u8();
	if (n > 24 || r.left < n * 4) return null;
	const cmds = [];
	for (let i = 0; i < n; i++) {
		const steer = Math.max(-127, r.i8()) / 127;
		const throttle = Math.max(-127, r.i8()) / 127;
		const btn = r.u8();
		const weapon = r.u8();
		cmds.push({
			steer,
			throttle,
			btn,
			weapon: weapon < WEAPONS.length ? weapon : 0
		});
	}
	return {
		seq,
		cmds
	};
}
var F = {
	alive: 1,
	bot: 2,
	over: 4,
	turbo: 8,
	smoke: 16,
	ground: 32,
	vortex: 64
};
var byId = (n) => n < 0 ? 255 : n;
/** Bagian yang sama untuk semua klien; ack ditulis belakangan lewat patchAck. */
function encodeSnapshot(w, events) {
	const b = new Writer();
	b.u8(2);
	b.u32(0);
	b.u32(w.tick);
	b.u8(w.phase);
	b.f32(w.phaseT);
	b.u8(byId(w.winner));
	const act = w.vehicles.filter((v) => v.active);
	b.u8(act.length);
	for (const v of act) {
		b.u8(v.id);
		b.u8((v.alive ? F.alive : 0) | (v.isBot ? F.bot : 0) | (v.overheated ? F.over : 0) | (v.turboOn ? F.turbo : 0) | (v.smokeT > 0 ? F.smoke : 0) | (v.grounded > 1 ? F.ground : 0) | (v.vortexT > 0 ? F.vortex : 0));
		b.u8(v.defIdx);
		b.f32(v.p.x);
		b.f32(v.p.y);
		b.f32(v.p.z);
		b.i16(v.v.x * 200);
		b.i16(v.v.y * 200);
		b.i16(v.v.z * 200);
		b.i16(v.q.x * 32767);
		b.i16(v.q.y * 32767);
		b.i16(v.q.z * 32767);
		b.i16(v.q.w * 32767);
		b.i16(v.w.x * 2e3);
		b.i16(v.w.y * 2e3);
		b.i16(v.w.z * 2e3);
		b.i8(packAxis(v.steer));
		b.i8(packAxis(v.throttle));
		b.u16(Math.max(0, Math.round(v.hp * 20)));
		b.u16(Math.round(v.turbo * 200));
		b.u8(Math.round(v.special * 2));
		b.u8(Math.round(v.heat * 255));
		b.u8(v.ammo[0]);
		b.u8(v.ammo[1]);
		b.u8(v.ammo[2]);
		b.u8(v.weapon);
		b.u8(clamp(Math.round(v.respawnT * 40), 0, 255));
		b.u8(clamp(Math.round(v.shieldT * 40), 0, 255));
		b.u8(clamp(Math.round(v.slowT * 60), 0, 255));
		b.u8(clamp(Math.round(v.flipT * 100), 0, 255));
		b.u8(Math.min(255, v.kills));
		b.u8(Math.min(255, v.deaths));
		b.u8(byId(v.lockId));
		b.i16(v.fwdSpeed * 200);
		b.i16(v.slip * 200);
	}
	const pr = w.projectiles.slice(-80);
	b.u8(pr.length);
	for (const p of pr) {
		b.u16(p.id);
		b.u8(p.type);
		b.u8(byId(p.owner));
		b.i16(p.p.x * 100);
		b.i16(p.p.y * 100);
		b.i16(p.p.z * 100);
		b.i16(p.v.x * 200);
		b.i16(p.v.y * 200);
		b.i16(p.v.z * 200);
	}
	b.u8(w.propAlive.length);
	for (let i = 0; i < w.propAlive.length; i += 8) {
		let m = 0;
		for (let k = 0; k < 8; k++) if (w.propAlive[i + k]) m |= 1 << k;
		b.u8(m);
	}
	b.u8(w.pickupType.length);
	for (let i = 0; i < w.pickupType.length; i++) b.u8(w.pickupType[i] | (w.pickupT[i] > 0 ? 0 : 128));
	const ev = events.slice(0, 120);
	b.u8(ev.length);
	for (const e of ev) {
		b.u8(e.t);
		b.u8(e.a);
		b.u8(e.b);
		b.u8(clamp(Math.round(e.v * 4), 0, 255));
		b.i16(e.x * 100);
		b.i16(e.y * 100);
		b.i16(e.z * 100);
		b.i16(e.x2 * 100);
		b.i16(e.y2 * 100);
		b.i16(e.z2 * 100);
	}
	return b.bytes();
}
function patchAck(snap, ack) {
	const c = snap.slice();
	new DataView(c.buffer).setUint32(1, ack >>> 0, true);
	return c;
}
// src/core/bot.ts
/** Ingatan bot antar langkah. */
var BotBrain = class {
	target = -1;
	goalX = 0;
	goalZ = 0;
	pickup = -1;
	thinkT = 0;
	steerT = 0;
	steerYaw = 0;
	stuckT = 0;
	reverseT = 0;
	reverseDir = 1;
	burstT = 0;
	reactT = 0;
	lastX = 0;
	lastZ = 0;
	moveT = 0;
	weapon = 0;
	offset = 0;
};
var from = new V3();
var to = new V3();
var OFFS = [
	0,
	.3,
	-.3,
	.62,
	-.62,
	1,
	-1,
	1.5,
	-1.5
];
function stepBot(w, v, b, cmd, dt) {
	const diff = DIFFICULTY[w.difficulty];
	b.thinkT -= dt;
	b.steerT -= dt;
	b.burstT -= dt;
	if (b.thinkT <= 0) {
		b.thinkT = w.rng.range(.5, .9);
		think(w, v, b);
	}
	const t = b.target >= 0 ? w.vehicles[b.target] : null;
	if (t && b.pickup < 0) {
		const d = v.p.flatDist(t.p);
		const lead = clamp(d / 45, 0, .9);
		b.goalX = t.p.x + t.v.x * lead;
		b.goalZ = t.p.z + t.v.z * lead;
		if (d < 9) {
			const a = Math.atan2(v.p.x - t.p.x, v.p.z - t.p.z) + 1.1 * (b.offset > 0 ? 1 : -1);
			b.goalX = t.p.x + Math.sin(a) * 22;
			b.goalZ = t.p.z + Math.cos(a) * 22;
		}
	}
	const yaw = v.q.yaw();
	const speed = Math.hypot(v.v.x, v.v.z);
	const goalYaw = Math.atan2(b.goalX - v.p.x, b.goalZ - v.p.z);
	const goalDist = Math.hypot(b.goalX - v.p.x, b.goalZ - v.p.z);
	if (b.steerT <= 0) {
		b.steerT = .11;
		b.steerYaw = pickHeading(w, v, yaw, goalYaw, speed, goalDist);
	}
	cmd.btn = 0;
	const err = wrapPi(b.steerYaw - yaw);
	cmd.steer = clamp(-err * 2.1, -1, 1);
	cmd.throttle = 1;
	if (Math.abs(err) > 1.3 && speed > 9) cmd.throttle = .35;
	if (Math.abs(err) > 1.9 && speed > 14) cmd.btn |= BTN.handbrake;
	if (Math.abs(err) < .18 && goalDist > 45 && v.turbo > 55) cmd.btn |= BTN.turbo;
	b.moveT += dt;
	if (b.moveT > .9) {
		if (Math.hypot(v.p.x - b.lastX, v.p.z - b.lastZ) < 1.6 && b.reverseT <= 0) {
			b.reverseT = w.rng.range(.8, 1.4);
			b.reverseDir = w.rng.next() < .5 ? 1 : -1;
			b.offset = -b.offset || 1;
		}
		b.moveT = 0;
		b.lastX = v.p.x;
		b.lastZ = v.p.z;
	}
	if (b.reverseT > 0) {
		b.reverseT -= dt;
		b.moveT = 0;
		cmd.throttle = -1;
		cmd.steer = b.reverseDir;
		cmd.btn &= ~(BTN.turbo | BTN.handbrake);
	}
	shoot(w, v, b, cmd, diff, dt, yaw);
	cmd.weapon = b.weapon;
}
function think(w, v, b) {
	if (b.offset === 0) b.offset = w.rng.next() < .5 ? 1 : -1;
	const hurt = v.hp / v.def.hp;
	const ammo = v.ammo[0] + v.ammo[1] + v.ammo[2];
	let best = -1;
	let score = 1e400;
	const lead = w.ranking()[0];
	for (const o of w.vehicles) {
		if (o.team === v.team || !o.active || !o.alive) continue;
		let s = v.p.flatDist(o.p);
		s *= .65 + .35 * (o.hp / o.def.hp);
		if (o.id === v.lastHitBy && v.lastHitT > 2) s *= .7;
		if (o === lead && o.kills > 2) s *= .85;
		if (o.id === b.target) s *= .85;
		for (const q of w.vehicles) if (q !== v && q.isBot && q.active && w.brains[q.id].target === o.id) s += 14;
		if (o.shieldT > .5) s += 40;
		if (s < score) {
			score = s;
			best = o.id;
		}
	}
	b.target = best;
	b.pickup = -1;
	if (v.boss) return;
	let ps = hurt < .45 ? 95 : ammo < 3 ? 60 : 16;
	for (let i = 0; i < w.pickupType.length; i++) {
		if (w.pickupT[i] > 0) continue;
		const k = w.arena.pickups[i];
		if (k.y > w.arena.terrain(k.x, k.z) + 1.2) continue;
		const type = w.pickupType[i];
		let d = Math.hypot(k.x - v.p.x, k.z - v.p.z);
		if (type === PICKUP.repair) {
			if (hurt > .85) continue;
			d *= .35 + hurt;
		} else if (type === PICKUP.turbo) d *= 1.6;
		else if (v.ammo[type] > 6) d *= 2;
		if (d < ps) {
			ps = d;
			b.pickup = i;
		}
	}
	if (b.pickup >= 0) {
		b.goalX = w.arena.pickups[b.pickup].x;
		b.goalZ = w.arena.pickups[b.pickup].z;
	} else if (b.target < 0) {
		b.goalX = w.rng.range(-60, 60);
		b.goalZ = w.rng.range(-40, 60);
	}
}
/** Coba beberapa arah, pilih yang paling lega dan paling dekat ke tujuan. */
function pickHeading(w, v, yaw, goalYaw, speed, goalDist) {
	const look = clamp(speed * .95, 9, 26);
	const base = wrapPi(goalYaw - yaw);
	let best = goalYaw;
	let score = 1e400;
	const half = v.def.hw + .5;
	for (const o of OFFS) {
		const h = yaw + clamp(base, -1.7, 1.7) + o;
		const sx = Math.sin(h);
		const sz = Math.cos(h);
		let free = 1;
		const reach = Math.min(look, Math.max(6, goalDist));
		for (const side of [-half, half]) {
			from.set(v.p.x + sz * side, v.p.y + .1, v.p.z - sx * side);
			to.set(from.x + sx * reach, 0, from.z + sz * reach);
			to.y = Math.max(w.arena.terrain(to.x, to.z) + v.def.ride * .8, v.p.y - reach * .3);
			const k = w.arena.raycast(from, to, w.propAlive, true);
			const hit = w.arena.hitProp;
			if (k < 1 && !(hit >= 0 && w.arena.props[hit].kind === "ramp" && facesRamp(w, hit, h))) free = Math.min(free, k);
		}
		const ex = v.p.x + sx * reach;
		const ez = v.p.z + sz * reach;
		let s = (1 - free) * 4.5 + Math.abs(o) * .9 + Math.abs(wrapPi(h - yaw)) * .12;
		if (Math.abs(ex) > 99 || Math.abs(ez) > 99) s += 2;
		for (const p of w.projectiles) {
			if (p.type !== 2 && p.type !== 4) continue;
			const dx = p.p.x - v.p.x;
			const dz = p.p.z - v.p.z;
			const along = dx * sx + dz * sz;
			if (along > 0 && along < reach + 4 && Math.abs(dx * sz - dz * sx) < half + 1) s += 1.4;
		}
		if (s < score) {
			score = s;
			best = h;
		}
	}
	return best;
}
function facesRamp(w, i, heading) {
	const p = w.arena.props[i];
	return Math.cos(heading - p.yaw) > .8;
}
function shoot(w, v, b, cmd, diff, dt, yaw) {
	const lock = v.lockId >= 0 ? w.vehicles[v.lockId] : null;
	if (lock && lock.alive) b.reactT += dt;
	else b.reactT = 0;
	if (b.reactT > diff.react && lock) {
		if (b.burstT < -.9 / diff.fireRate) b.burstT = w.rng.range(.6, 1.3);
		if (b.burstT > 0 && v.heat < .85) cmd.btn |= BTN.gun;
	}
	if (v.cdFire <= 0 && w.rng.next() < dt * 2.6 * diff.fireRate) {
		const t = b.target >= 0 ? w.vehicles[b.target] : null;
		if (t && t.alive && t.shieldT <= 0) {
			const d = v.p.flatDist(t.p);
			const off = Math.abs(wrapPi(Math.atan2(t.p.x - v.p.x, t.p.z - v.p.z) - yaw));
			if (v.ammo[WEAPON.rocket] > 0 && off < .1 && d < 60 && d > 6 && b.reactT > diff.react) fire(WEAPON.rocket);
			else if (v.ammo[WEAPON.homing] > 0 && off < .5 && d < 70 && d > 12) fire(WEAPON.homing);
			else if (v.ammo[WEAPON.mine] > 0 && off > 2.3 && d < 24) fire(WEAPON.mine);
		}
	}
	function fire(k) {
		b.weapon = k;
		cmd.btn |= BTN.fire;
	}
	if (v.special >= 100 && w.rng.next() < dt * 2) {
		let near = 999;
		let ahead = 999;
		let behind = 999;
		for (const o of w.vehicles) {
			if (o.team === v.team || !o.active || !o.alive) continue;
			const d = v.p.flatDist(o.p);
			const off = Math.abs(wrapPi(Math.atan2(o.p.x - v.p.x, o.p.z - v.p.z) - yaw));
			near = Math.min(near, d);
			if (off < 1) ahead = Math.min(ahead, d);
			if (off > 2) behind = Math.min(behind, d);
		}
		const k = v.def.special;
		if (k === "telolet" ? near < 15 : k === "tire" ? ahead < 60 : k === "durian" ? ahead < 50 && ahead > 8 : k === "barrels" ? behind < 25 : k === "vortex" ? near < 13 : k === "rooster" ? near < 55 : behind < 18 || near < 8) cmd.btn |= BTN.special;
	}
}
// src/core/vehicle.ts
var SUSP = .15;
var SPRING = RULES.gravity / SUSP / 4;
var DAMPER = 2.75;
var STEP_UP = .75;
var Vehicle = class {
	id;
	def = VEHICLES[0];
	defIdx = 0;
	name = "";
	isBot = true;
	active = false;
	/** Satu tim tidak saling melukai; di duel tiap kursi satu tim sendiri */
	team;
	boss = false;
	kit = NO_KIT;
	p = new V3();
	v = new V3();
	q = new Q4();
	w = new V3();
	hp = 100;
	turbo = 100;
	special = 35;
	heat = 0;
	overheated = false;
	ammo = [
		0,
		0,
		0
	];
	weapon = 0;
	alive = true;
	respawnT = 0;
	shieldT = 0;
	cdGun = 0;
	cdFire = 0;
	cdSpecial = 0;
	smokeT = 0;
	smokeTick = 0;
	vortexT = 0;
	slowT = 0;
	hornT = 0;
	flipT = 0;
	kills = 0;
	deaths = 0;
	lastHitBy = -1;
	lastHitT = 0;
	lockId = -1;
	grounded = 0;
	airT = 0;
	steer = 0;
	throttle = 0;
	turboOn = false;
	slip = 0;
	fwdSpeed = 0;
	comp = [
		0,
		0,
		0,
		0
	];
	constructor(id) {
		this.id = id;
		this.team = id;
	}
	/** tuned: hasil tune() untuk upgrade atau bos; tanpa itu kendaraan standar. */
	setDef(i, tuned, kit = NO_KIT) {
		this.defIdx = clamp(i | 0, 0, VEHICLES.length - 1);
		this.def = tuned ?? VEHICLES[this.defIdx];
		this.kit = kit;
	}
	spawn(x, z, yaw, arena) {
		this.p.set(x, arena.ground(x, z, 50) + this.def.ride + .4, z);
		this.v.set(0, 0, 0);
		this.w.set(0, 0, 0);
		this.q.setYaw(yaw);
		this.hp = this.def.hp;
		this.turbo = 100;
		this.heat = 0;
		this.overheated = false;
		this.ammo = WEAPONS.map((w) => w.start + this.def.ammo);
		this.weapon = 0;
		this.alive = true;
		this.respawnT = 0;
		this.shieldT = RULES.spawnShield;
		this.cdGun = this.cdFire = this.cdSpecial = this.smokeT = this.vortexT = this.slowT = this.flipT = this.airT = 0;
		this.lastHitBy = -1;
		this.lockId = -1;
	}
	radius() {
		return Math.max(1.3, (this.def.hw + this.def.hl) * .55);
	}
};
var up = new V3();
var fw = new V3();
var f = new V3();
var r = new V3();
var n = new V3();
var arm = new V3();
var tq = new V3();
var tmp = new V3();
var loc = new V3();
var wp = new V3();
/** Lingkaran tabrakan sepanjang bodi: jari-jari dan jarak tiap titik dari pusat. */
function bodyCircles(d) {
	const rad = d.hw * 1.02;
	const span = d.hl - rad;
	const count = Math.max(2, Math.ceil(span * 2 / (rad * 1.5)) + 1);
	const off = [];
	for (let i = 0; i < count; i++) off.push(-span + 2 * span * i / (count - 1));
	return {
		r: rad,
		off
	};
}
var circleCache = /* @__PURE__ */ new WeakMap();
function circles(d) {
	let c = circleCache.get(d);
	if (!c) circleCache.set(d, c = bodyCircles(d));
	return c;
}
function stepVehicle(v, cmd, arena, propAlive, dt, hooks) {
	const d = v.def;
	const throttle = clamp(cmd.throttle, -1, 1);
	const hand = (cmd.btn & BTN.handbrake) !== 0;
	v.steer = approach(v.steer, clamp(cmd.steer, -1, 1), dt * 7);
	v.throttle = throttle;
	v.turboOn = (cmd.btn & BTN.turbo) !== 0 && v.turbo > .5 && throttle >= 0;
	v.turbo = clamp(v.turbo + (v.turboOn ? -RULES.turboDrain : RULES.turboRegen) * dt, 0, 100);
	const slow = v.slowT > 0 ? .55 : 1;
	v.q.up(up);
	v.q.fwd(fw);
	v.v.y -= RULES.gravity * dt;
	tq.set(0, 0, 0);
	n.set(0, 0, 0);
	const wasAir = v.airT;
	const fallSpeed = v.v.y;
	let grounded = 0;
	const rest = d.ride + SUSP;
	for (let i = 0; i < 4; i++) {
		loc.set(i & 1 ? d.wheelX : -d.wheelX, 0, i < 2 ? d.wheelF : d.wheelB);
		v.q.rot(loc, arm);
		wp.copy(v.p).add(arm);
		const g = arena.ground(wp.x, wp.z, wp.y - rest + STEP_UP + Math.max(0, -v.v.y * dt * 2));
		const c = up.y > .25 ? rest - (wp.y - g) : 0;
		v.comp[i] = clamp(c, -.25, .45);
		if (c <= 0) continue;
		grounded++;
		const gn = arena.gn;
		n.add(gn);
		tmp.cross(v.w, arm).add(v.v);
		const vn = tmp.dot(gn);
		let force = SPRING * c - DAMPER * vn;
		if (c > .4) force += SPRING * 5 * (c - .4);
		force = clamp(force, 0, 160);
		v.v.addS(gn, force * dt);
		tmp.cross(arm, gn);
		tq.addS(tmp, force);
		if (c > .75) v.p.y += (c - .75) * .5;
	}
	v.grounded = grounded;
	if (grounded > 0) {
		if (wasAir > .35 && hooks) hooks.land(v, -fallSpeed);
		v.airT = 0;
	} else v.airT += dt;
	if (grounded >= 2) {
		n.norm();
		f.copy(fw).addS(n, -fw.dot(n)).norm();
		r.cross(f, n);
		let vf = v.v.dot(f);
		let vs = v.v.dot(r);
		const maxV = d.maxSpeed * (v.turboOn ? 1.42 : 1) * slow;
		let a = 0;
		if (v.turboOn) a = d.accel * 1.9;
		else if (throttle > 0) a = vf < -.5 ? 32 : d.accel * throttle;
		else if (throttle < 0) a = vf > .8 ? -32 * -throttle : d.accel * .75 * throttle;
		const limit = a >= 0 ? maxV : maxV * .42;
		const ratio = Math.abs(vf) / limit;
		if (a * vf > 0) a *= ratio < 1 ? 1 - ratio * ratio * ratio : 0;
		const before = vf;
		vf += a * dt;
		if (Math.abs(throttle) < .05 && !v.turboOn) vf = approach(vf, 0, 5 * dt);
		if (ratio > 1) vf = approach(vf, Math.sign(vf) * limit, 14 * dt);
		if (hand) vf = approach(vf, 0, 15 * dt);
		const grip = d.grip * (hand ? .28 : 1) * (v.turboOn ? .8 : 1);
		const vs2 = vs * Math.exp(-grip * dt);
		const lost = Math.abs(vs) - Math.abs(vs2);
		if (!hand && Math.abs(vf) > 4) vf += Math.sign(vf) * lost * .45;
		v.v.addS(f, vf - before).addS(r, vs2 - vs);
		vs = vs2;
		v.slip = Math.abs(vs);
		v.fwdSpeed = vf;
		const sf = clamp(vf / 7, -1, 1) * (1 - .34 * clamp01(Math.abs(vf) / d.maxSpeed));
		const target = -v.steer * d.turn * sf * (hand ? 1.4 : 1);
		const wn = v.w.dot(n);
		const nw = target + (wn - target) * Math.exp(-9 * dt);
		v.w.addS(n, nw - wn);
		const lat = -nw * vf;
		tq.addS(f, clamp(-lat * .035, -1.6, 1.6) * 6);
		tq.addS(r, clamp((vf - before) / Math.max(dt, 1e-4), -30, 30) * .16);
	} else {
		v.slip *= .95;
		v.fwdSpeed = v.v.dot(fw);
		v.w.y += (-v.steer * 1.1 - v.w.y * .6) * dt;
		tmp.cross(up, tmp.set(0, 1, 0));
		const k = up.y < .3 ? 26 : 7;
		tq.addS(tmp, k * ((d.hh * d.hh + d.hl * d.hl) / 3));
	}
	v.q.invRot(tq, loc);
	const ix = (d.hh * d.hh + d.hl * d.hl) / 3;
	const iy = (d.hw * d.hw + d.hl * d.hl) / 3;
	const iz = (d.hw * d.hw + d.hh * d.hh) / 3;
	loc.set(loc.x / ix, loc.y / iy, loc.z / Math.max(iz, .35));
	v.q.rot(loc, tmp);
	v.w.addS(tmp, dt);
	const ad = Math.exp(-(grounded >= 2 ? 1.6 : 1.1) * dt);
	const wu = v.w.dot(up);
	v.w.addS(up, -wu).mul(ad).addS(up, wu);
	const wl = v.w.len();
	if (wl > 9) v.w.mul(9 / wl);
	v.p.addS(v.v, dt);
	v.q.integrate(v.w, dt);
	collideHull(v, arena, dt);
	collideProps(v, arena, propAlive, hooks);
	const lim = 107 - d.hw;
	if (v.p.x > lim) {
		v.p.x = lim;
		if (v.v.x > 0) v.v.x *= -.4;
	}
	if (v.p.x < -lim) {
		v.p.x = -lim;
		if (v.v.x < 0) v.v.x *= -.4;
	}
	if (v.p.z > lim) {
		v.p.z = lim;
		if (v.v.z > 0) v.v.z *= -.4;
	}
	if (v.p.z < -lim) {
		v.p.z = -lim;
		if (v.v.z < 0) v.v.z *= -.4;
	}
	v.q.up(up);
	if (up.y < .35 && v.v.len() < 6) v.flipT += dt;
	else v.flipT = Math.max(0, v.flipT - dt * 2);
	if (v.flipT > 1.1) {
		v.flipT = 0;
		v.q.setYaw(v.q.yaw());
		v.p.y = arena.ground(v.p.x, v.p.z, v.p.y + 1) + d.ride + .8;
		v.w.set(0, 0, 0);
		v.v.y = 2;
	}
	if (!Number.isFinite(v.p.x + v.p.y + v.p.z + v.v.x + v.v.y + v.v.z + v.q.w)) v.spawn(0, 30, Math.PI, arena);
}
/** Sudut-sudut bodi terhadap tanah, supaya mobil terbalik tetap tergeletak wajar. */
function collideHull(v, arena, dt) {
	const d = v.def;
	const iAvg = (d.hh * d.hh + d.hl * d.hl) / 3;
	for (let i = 0; i < 8; i++) {
		loc.set(i & 1 ? d.hw : -d.hw, i & 2 ? d.hh : -d.hh * .62, i & 4 ? d.hl : -d.hl);
		v.q.rot(loc, arm);
		wp.copy(v.p).add(arm);
		const pen = arena.ground(wp.x, wp.z, wp.y + .6 + Math.max(0, -v.v.y * dt)) - wp.y;
		if (pen <= 0) continue;
		const gn = arena.gn;
		v.p.addS(gn, Math.min(pen, .4) * .5);
		tmp.cross(v.w, arm).add(v.v);
		const vn = tmp.dot(gn);
		if (vn >= 0) continue;
		const rn = new V3().cross(arm, gn);
		const j = -1.15 * vn / (1 + rn.dot(rn) / iAvg);
		v.v.addS(gn, j);
		v.w.addS(rn, j / iAvg);
		v.v.mul(.985);
		v.w.mul(.97);
	}
}
function collideProps(v, arena, alive, hooks) {
	const d = v.def;
	const c = circles(v.def);
	v.q.fwd(fw);
	const foot = v.p.y - d.ride;
	const head = v.p.y + d.hh;
	const iy = (d.hw * d.hw + d.hl * d.hl) / 3;
	for (const off of c.off) {
		const cx = v.p.x + fw.x * off;
		const cz = v.p.z + fw.z * off;
		const cy = fw.y * off;
		for (const i of arena.near(cx, cz)) {
			if (!alive[i]) continue;
			const p = arena.props[i];
			const dx = cx - p.x;
			const dz = cz - p.z;
			let mx = 0;
			let mz = 0;
			let depth = 0;
			if (p.round) {
				const dist = Math.hypot(dx, dz);
				depth = p.hx + c.r - dist;
				if (depth <= 0) continue;
				mx = dist > 1e-4 ? dx / dist : 1;
				mz = dist > 1e-4 ? dz / dist : 0;
				if (foot + cy > p.y + p.h || head + cy < p.y) continue;
			} else {
				const lx = dx * p.cos - dz * p.sin;
				const lz = dx * p.sin + dz * p.cos;
				const qx = clamp(lx, -p.hx, p.hx);
				const qz = clamp(lz, -p.hz, p.hz);
				const surf = p.y + p.s0 + (p.s1 - p.s0) * (qz + p.hz) / (2 * p.hz);
				if (p.walk && surf <= foot + cy + STEP_UP) continue;
				if (foot + cy > surf || head + cy < p.y) continue;
				let ex = lx - qx;
				let ez = lz - qz;
				const dist = Math.hypot(ex, ez);
				if (dist > c.r) continue;
				if (dist > 1e-4) {
					ex /= dist;
					ez /= dist;
					depth = c.r - dist;
				} else {
					const px = p.hx - Math.abs(lx);
					const pz = p.hz - Math.abs(lz);
					if (px < pz) {
						ex = Math.sign(lx) || 1;
						ez = 0;
						depth = px + c.r;
					} else {
						ex = 0;
						ez = Math.sign(lz) || 1;
						depth = pz + c.r;
					}
				}
				mx = ex * p.cos + ez * p.sin;
				mz = -ex * p.sin + ez * p.cos;
			}
			const ax = fw.x * off;
			const az = fw.z * off;
			const pvx = v.v.x + v.w.y * az;
			const pvz = v.v.z - v.w.y * ax;
			const vn = pvx * mx + pvz * mz;
			if (p.smash) {
				const sp = Math.hypot(v.v.x, v.v.z);
				if (sp * d.mass > 4.5 || sp > 6) {
					if (hooks) hooks.smash(i, v, sp);
					v.v.mul(.985);
					continue;
				}
			}
			v.p.x += mx * Math.min(depth, .8);
			v.p.z += mz * Math.min(depth, .8);
			if (vn >= 0) continue;
			const rn = az * mx - ax * mz;
			const j = -1.22 * vn / (1 + rn * rn / iy);
			v.v.x += mx * j;
			v.v.z += mz * j;
			v.w.y += rn * j / iy * .7;
			if (hooks && vn < -7) hooks.bump(v, -vn, cx - mx * c.r, v.p.y, cz - mz * c.r);
		}
	}
}
/** Tabrakan antar kendaraan. onRam(a, b, speed) dipanggil kalau keras. */
function collideVehicles(a, b, onRam) {
	if (Math.abs(a.p.y - b.p.y) > a.def.hh + b.def.hh + .2) return;
	const reach = a.def.hl + b.def.hl + 1;
	if (Math.abs(a.p.x - b.p.x) > reach || Math.abs(a.p.z - b.p.z) > reach) return;
	const ca = circles(a.def);
	const cb = circles(b.def);
	a.q.fwd(fw);
	b.q.fwd(f);
	let best = 0;
	let mx = 0;
	let mz = 0;
	let oa = 0;
	let ob = 0;
	for (const i of ca.off) for (const j of cb.off) {
		const dx = a.p.x + fw.x * i - (b.p.x + f.x * j);
		const dz = a.p.z + fw.z * i - (b.p.z + f.z * j);
		const dist = Math.hypot(dx, dz);
		const depth = ca.r + cb.r - dist;
		if (depth > best) {
			best = depth;
			mx = dist > 1e-4 ? dx / dist : 1;
			mz = dist > 1e-4 ? dz / dist : 0;
			oa = i;
			ob = j;
		}
	}
	if (best <= 0) return;
	const ma = a.def.mass;
	const mb = b.def.mass;
	const tot = ma + mb;
	a.p.x += mx * best * (mb / tot);
	a.p.z += mz * best * (mb / tot);
	b.p.x -= mx * best * (ma / tot);
	b.p.z -= mz * best * (ma / tot);
	const ax = fw.x * oa, az = fw.z * oa, bx = f.x * ob, bz = f.z * ob;
	const rvx = a.v.x + a.w.y * az - (b.v.x + b.w.y * bz);
	const rvz = a.v.z - a.w.y * ax - (b.v.z - b.w.y * bx);
	const vn = rvx * mx + rvz * mz;
	if (vn >= 0) return;
	const ia = (a.def.hw ** 2 + a.def.hl ** 2) / 3 * ma;
	const ib = (b.def.hw ** 2 + b.def.hl ** 2) / 3 * mb;
	const ra = az * mx - ax * mz;
	const rb = bz * mx - bx * mz;
	const j = -1.35 * vn / (1 / ma + 1 / mb + ra * ra / ia + rb * rb / ib);
	a.v.x += mx * j / ma;
	a.v.z += mz * j / ma;
	b.v.x -= mx * j / mb;
	b.v.z -= mz * j / mb;
	a.w.y += ra * j / ia * .8;
	b.w.y -= rb * j / ib * .8;
	if (onRam && vn < -7) onRam(a, b, -vn, a.p.x + ax - mx * ca.r, (a.p.y + b.p.y) / 2, a.p.z + az - mz * ca.r);
}
// src/core/waves.ts
/** Jumlah musuh yang boleh ada di arena sekaligus. */
var crowd = (n) => Math.min(WAVE.maxFoes, 2 + Math.floor((n - 1) / 3));
var isBoss = (n) => n % WAVE.boss === 0;
var zero = new V3();
/** Mode Bertahan: satu pemain lawan gelombang musuh yang makin banyak dan makin keras. */
var Waves = class {
	w;
	n = 0;
	/** Sisa waktu jeda sebelum gelombang berikutnya; 0 = sedang bertempur */
	restT = WAVE.first;
	lives = WAVE.lives;
	/** Musuh yang belum masuk arena */
	queue = [];
	total = 0;
	spawnT = 0;
	endT = 0;
	constructor(w) {
		this.w = w;
	}
	reset() {
		this.n = 0;
		this.restT = WAVE.first;
		this.lives = WAVE.lives;
		this.queue = [];
		this.endT = 0;
		for (const v of this.w.vehicles) if (v.isBot && v.id) v.active = false;
	}
	/** Musuh yang masih hidup di arena. */
	get alive() {
		let k = 0;
		for (const v of this.w.vehicles) if (v.team === 1 && v.active && v.alive) k++;
		return k;
	}
	get left() {
		return this.alive + this.queue.length;
	}
	get boss() {
		return this.w.vehicles.find((v) => v.boss && v.active && v.alive) ?? null;
	}
	mayRespawn(v) {
		return !v.isBot || v.team === 0 ? this.lives > 0 : false;
	}
	plan(n) {
		const r = this.w.rng, out = [];
		const hp = Math.min(1.25, .32 + n * .05), dmg = Math.min(1.25, .34 + n * .05);
		const pool = n < 4 ? 5 : VEHICLES.length;
		const names = [...BOT_NAMES];
		const add = (boss) => {
			if (boss) {
				const k = (n / WAVE.boss - 1) % BOSS_NAMES.length;
				out.push({
					def: [
						2,
						3,
						6,
						0,
						4
					][k],
					hp: 1.7 + n * .1,
					dmg: dmg * 1.25,
					scale: 1.3,
					boss,
					name: BOSS_NAMES[k]
				});
				return;
			}
			if (!names.length) names.push(...BOT_NAMES);
			out.push({
				def: r.int(pool),
				hp,
				dmg,
				scale: 1,
				boss,
				name: names.splice(r.int(names.length), 1)[0]
			});
		};
		if (isBoss(n)) add(true);
		const count = isBoss(n) ? Math.min(8, Math.floor(n * .5)) : Math.min(14, 3 + Math.floor((n - 1) * .75));
		for (let i = 0; i < count; i++) add(false);
		return out;
	}
	begin() {
		this.n++;
		this.queue = this.plan(this.n);
		this.total = this.queue.length;
		this.restT = 0;
		this.spawnT = 0;
		this.w.emit(EV.wave, this.n, isBoss(this.n) ? 2 : 0, Math.min(60, this.total), zero);
	}
	enter(f) {
		const v = this.w.vehicles.find((x) => x.id > 0 && !x.active);
		if (!v) return;
		this.queue.shift();
		this.w.addPlayer(v.id, f.name, f.def, true);
		v.team = 1;
		v.boss = f.boss;
		v.setDef(f.def, tune(VEHICLES[f.def], {
			hp: f.hp,
			dmg: f.dmg,
			scale: f.scale
		}));
		v.special = f.boss ? 60 : 10;
		v.hp = v.def.hp;
		this.w.respawn(v);
		v.shieldT = 1;
	}
	onDeath(v) {
		if (v.team === 1) {
			v.respawnT = 1;
			return;
		}
		v.respawnT = WAVE.respawn;
		this.lives--;
		if (this.lives <= 0) this.endT = 2.2;
	}
	step(dt) {
		if (this.endT > 0) {
			this.endT -= dt;
			if (this.endT <= 0) this.w.finish();
			return;
		}
		if (this.restT > 0) {
			this.restT -= dt;
			if (this.restT <= 0) this.begin();
			return;
		}
		this.spawnT -= dt;
		if (this.queue.length && this.spawnT <= 0 && this.alive < crowd(this.n)) {
			this.spawnT = 1.1;
			this.enter(this.queue[0]);
		}
		if (this.left === 0) this.clear();
	}
	/** Gelombang beres: bodi diperbaiki sebagian, amunisi ditambah, bos memberi nyawa. */
	clear() {
		const w = this.w;
		this.restT = WAVE.rest;
		for (const v of w.vehicles) {
			if (!v.active || v.team === 1 || !v.alive) continue;
			v.hp = Math.min(v.def.hp, v.hp + v.def.hp * .45);
			v.turbo = 100;
			v.ammo[0] += 2;
			v.ammo[1] += 1;
		}
		if (isBoss(this.n)) this.lives = Math.min(WAVE.lives, this.lives + 1);
		w.emit(EV.wave, this.n, 1, 0, zero);
	}
};
// src/core/world.ts
var SPLASH = {
	[PROJ.rocket]: {
		dmg: 17,
		radius: 4.5,
		push: 8
	},
	[PROJ.homing]: {
		dmg: 14,
		radius: 4,
		push: 7
	},
	[PROJ.mine]: {
		dmg: 24,
		radius: 5.5,
		push: 12
	},
	[PROJ.tire]: {
		dmg: 36,
		radius: 4.5,
		push: 14
	},
	[PROJ.barrel]: {
		dmg: 22,
		radius: 6,
		push: 11
	},
	[PROJ.durian]: {
		dmg: 22,
		radius: 5.4,
		push: 8
	},
	[PROJ.rooster]: {
		dmg: 14,
		radius: 3.6,
		push: 8
	}
};
var CAUSE_OF = {
	[PROJ.rocket]: CAUSE.rocket,
	[PROJ.homing]: CAUSE.homing,
	[PROJ.mine]: CAUSE.mine
};
var a = new V3();
var b = new V3();
var dir = new V3();
var fwd = new V3();
var World = class {
	arena;
	vehicles = [];
	projectiles = [];
	propAlive;
	propHp;
	pickupType;
	pickupT;
	brains = [];
	events = [];
	tick = 0;
	phase = 0;
	phaseT = RULES.countdown;
	winner = -1;
	difficulty = 1;
	/** Mode Bertahan; null = duel biasa */
	waves = null;
	rng;
	nextId = 1;
	cmds = [];
	constructor(seed = 1, arena) {
		this.arena = arena ?? new Arena();
		this.rng = new Rng(seed);
		const n = this.arena.props.length;
		this.propAlive = new Uint8Array(n);
		this.propHp = new Float32Array(n);
		this.pickupType = new Uint8Array(this.arena.pickups.length);
		this.pickupT = new Float32Array(this.arena.pickups.length);
		for (let i = 0; i < 6; i++) {
			this.vehicles.push(new Vehicle(i));
			this.brains.push(new BotBrain());
			this.cmds.push(emptyCmd());
		}
		this.resetProps();
	}
	addPlayer(id, name, def, isBot, kit) {
		const v = this.vehicles[id];
		v.active = true;
		v.isBot = isBot;
		v.name = name;
		v.team = id;
		v.boss = false;
		if (kit) v.setDef(def, tune(VEHICLES[def], { kit }), kit);
		else v.setDef(def);
		v.kills = v.deaths = 0;
		v.special = 35;
		this.respawn(v, true);
		return v;
	}
	/** Isi kursi kosong dengan bot, kendaraan dibuat sebervariasi mungkin. */
	fillBots(total) {
		const used = new Set(this.vehicles.filter((v) => v.active).map((v) => v.defIdx));
		const names = [...BOT_NAMES];
		for (const v of this.vehicles) {
			const k = names.indexOf(v.name);
			if (v.active && k >= 0) names.splice(k, 1);
		}
		let count = this.vehicles.filter((v) => v.active).length;
		for (const v of this.vehicles) {
			if (count >= total) break;
			if (v.active) continue;
			const free = VEHICLES.map((_, i) => i).filter((i) => i < 5 && !used.has(i));
			const def = free.length ? this.rng.pick(free) : this.rng.int(5);
			used.add(def);
			const name = names.splice(this.rng.int(names.length), 1)[0] ?? "Bot";
			this.addPlayer(v.id, name, def, true);
			count++;
		}
	}
	removePlayer(id) {
		this.vehicles[id].active = false;
	}
	startMatch() {
		this.resetProps();
		this.projectiles = [];
		this.phase = 0;
		this.phaseT = RULES.countdown;
		this.winner = -1;
		for (const v of this.vehicles) {
			if (!v.active) continue;
			v.kills = v.deaths = 0;
			v.special = 35;
			v.alive = false;
		}
		for (const v of this.vehicles) if (v.active) this.respawn(v, true);
		this.waves?.reset();
	}
	/** Mode Bertahan: semua kursi selain pemain dipakai gelombang musuh. */
	startWaves() {
		this.waves = new Waves(this);
		for (const v of this.vehicles) if (v.id) v.active = false;
		this.startMatch();
	}
	resetProps() {
		this.arena.props.forEach((p, i) => {
			this.propAlive[i] = 1;
			this.propHp[i] = p.hp;
		});
		const bag = [
			0,
			1,
			2,
			3,
			0,
			3,
			4,
			1
		];
		for (let i = 0; i < this.pickupType.length; i++) {
			this.pickupType[i] = bag[i % bag.length];
			this.pickupT[i] = 0;
		}
	}
	ranking() {
		return this.vehicles.filter((v) => v.active).sort((x, y) => y.kills - x.kills || x.deaths - y.deaths || x.id - y.id);
	}
	respawn(v, silent = false) {
		let best = -1;
		let score = -1;
		this.arena.spawns.forEach((s, i) => {
			let near = 200;
			for (const o of this.vehicles) {
				if (o === v || !o.active || !o.alive) continue;
				near = Math.min(near, Math.hypot(o.p.x - s.x, o.p.z - s.z));
			}
			const sc = near + this.rng.range(0, 25);
			if (sc > score) {
				score = sc;
				best = i;
			}
		});
		const s = this.arena.spawns[best];
		v.spawn(s.x, s.z, s.yaw, this.arena);
		if (!silent) this.emit(EV.respawn, v.id, 0, 0, v.p);
	}
	emit(t, aId, bId, v, p, q) {
		this.events.push({
			t,
			a: aId,
			b: bId,
			v,
			x: p.x,
			y: p.y,
			z: p.z,
			x2: q?.x ?? 0,
			y2: q?.y ?? 0,
			z2: q?.z ?? 0
		});
	}
	step(inputs) {
		const dt = DT;
		this.tick++;
		this.phaseT -= dt;
		if (this.phase === 0 && this.phaseT <= 0) {
			this.phase = 1;
			this.phaseT = this.waves ? 1e6 : RULES.matchTime;
			this.emit(EV.start, 0, 0, 0, a.set(0, 0, 0));
		} else if (this.phase === 1 && this.phaseT <= 0) this.finish();
		const play = this.phase === 1;
		for (const v of this.vehicles) {
			if (!v.active) continue;
			let cmd = inputs[v.id] ?? null;
			if (v.isBot) {
				cmd = this.cmds[v.id];
				if (play && v.alive) stepBot(this, v, this.brains[v.id], cmd, dt);
			}
			if (!cmd || !play) {
				const idle = this.cmds[v.id];
				if (!v.isBot || !play) {
					idle.steer = play ? 0 : cmd?.steer ?? 0;
					idle.throttle = 0;
					idle.btn = this.phase === 0 ? 0 : BTN.handbrake;
					idle.weapon = cmd?.weapon ?? 0;
					cmd = idle;
				}
			}
			if (!cmd) continue;
			this.tickTimers(v, dt);
			if (!v.alive) {
				v.respawnT -= dt;
				if (v.respawnT <= 0 && this.phase === 1) {
					if (!this.waves || this.waves.mayRespawn(v)) this.respawn(v);
					else if (v.team === 1) v.active = false;
				}
				continue;
			}
			stepVehicle(v, cmd, this.arena, this.propAlive, dt, this.hooks);
			if (play) this.stepWeapons(v, cmd, dt);
		}
		for (let i = 0; i < 6; i++) {
			const va = this.vehicles[i];
			if (!va.active || !va.alive) continue;
			for (let j = i + 1; j < 6; j++) {
				const vb = this.vehicles[j];
				if (vb.active && vb.alive) collideVehicles(va, vb, this.onRam);
			}
		}
		this.stepProjectiles(dt);
		this.stepPickups(dt);
		if (play) this.waves?.step(dt);
	}
	finish() {
		if (this.phase === 2) return;
		this.phase = 2;
		this.phaseT = RULES.endTime;
		this.winner = this.waves ? -1 : this.ranking()[0]?.id ?? -1;
		this.emit(EV.end, Math.max(0, this.winner), 0, 0, a.set(0, 0, 0));
	}
	tickTimers(v, dt) {
		v.cdGun = Math.max(0, v.cdGun - dt);
		v.cdFire = Math.max(0, v.cdFire - dt);
		v.cdSpecial = Math.max(0, v.cdSpecial - dt);
		v.shieldT = Math.max(0, v.shieldT - dt);
		v.slowT = Math.max(0, v.slowT - dt);
		v.hornT = Math.max(0, v.hornT - dt);
		v.lastHitT = Math.max(0, v.lastHitT - dt);
		v.heat = clamp01(v.heat - RULES.gunCool * dt);
		if (v.overheated && v.heat < .25) v.overheated = false;
		if (this.phase === 1) v.special = Math.min(100, v.special + RULES.specialPerSec * v.def.charge * dt);
	}
	hooks = {
		smash: (i, v, speed) => this.breakProp(i, v.id, speed),
		bump: (v, speed, x, y, z) => {
			this.emit(EV.clang, v.id, 0, speed, a.set(x, y, z));
			if (speed > 17) this.damage(v, (speed - 17) * .35, -1, a, CAUSE.crash);
		},
		land: (v, speed) => {
			if (speed > 5) this.emit(EV.land, v.id, 0, speed, v.p);
		}
	};
	onRam = (x, y, speed, px, py, pz) => {
		this.emit(EV.clang, x.id, y.id, speed, a.set(px, py, pz));
		if (speed < 10 || x.team === y.team) return;
		const base = (speed - 8) * .75;
		const mx = Math.sqrt(x.def.mass);
		const my = Math.sqrt(y.def.mass);
		const tot = mx + my;
		const n = b.copy(y.p).sub(x.p).norm();
		const ax = Math.max(0, x.v.dot(n));
		const ay = Math.max(0, -y.v.dot(n));
		const share = (ax + 1) / (ax + ay + 2);
		this.damage(y, base * 2 * (mx / tot) * (.35 + share) * x.def.dmg, x.id, x.p, CAUSE.ram);
		this.damage(x, base * 2 * (my / tot) * (1.35 - share) * y.def.dmg, y.id, y.p, CAUSE.ram);
	};
	/** Musuh terdekat dalam kerucut depan yang tidak terhalang. */
	findTarget(v, cone, range, needSight) {
		v.q.fwd(fwd);
		const yaw = Math.atan2(fwd.x, fwd.z);
		let best = -1;
		let score = 1e400;
		for (const o of this.vehicles) {
			if (o.team === v.team || !o.active || !o.alive) continue;
			const dx = o.p.x - v.p.x;
			const dz = o.p.z - v.p.z;
			const dist = Math.hypot(dx, dz);
			if (dist > range) continue;
			const wide = cone + Math.atan2(o.def.hw + .6, Math.max(dist, 2));
			const off = Math.abs(wrapPi(Math.atan2(dx, dz) - yaw));
			if (off > wide) continue;
			if (Math.abs(o.p.y - v.p.y) > 4 + dist * .35) continue;
			const sc = dist * (1 + off * 2.5);
			if (sc >= score) continue;
			if (needSight && !this.sight(v.p, o.p)) continue;
			score = sc;
			best = o.id;
		}
		return best;
	}
	sight(from, to) {
		a.copy(from);
		b.copy(to);
		a.y += .7;
		b.y += .5;
		return this.arena.raycast(a, b, this.propAlive, true) >= 1;
	}
	stepWeapons(v, cmd, dt) {
		if ((this.tick + v.id) % 4 === 0) v.lockId = this.findTarget(v, RULES.gunCone, RULES.gunRange, true);
		if (cmd.weapon !== v.weapon && cmd.weapon < WEAPONS.length) v.weapon = cmd.weapon;
		if (cmd.btn & (BTN.gun | BTN.fire | BTN.special) && v.shieldT > 0 && v.shieldT < RULES.spawnShield - .5) v.shieldT = 0;
		if (cmd.btn & BTN.horn && v.hornT <= 0) {
			v.hornT = .7;
			this.emit(EV.horn, v.id, v.defIdx, 0, v.p);
		}
		if (cmd.btn & BTN.gun && v.cdGun <= 0 && !v.overheated) this.fireGun(v);
		if (cmd.btn & BTN.fire && v.cdFire <= 0) {
			const w = v.weapon;
			if (v.ammo[w] > 0) {
				v.ammo[w]--;
				v.cdFire = WEAPONS[w].cooldown;
				this.launch(v, w === WEAPON.rocket ? PROJ.rocket : w === WEAPON.homing ? PROJ.homing : PROJ.mine);
			} else {
				v.cdFire = .4;
				this.emit(EV.empty, v.id, w, 0, v.p);
			}
		}
		if (cmd.btn & BTN.special && v.special >= 100 && v.cdSpecial <= 0) {
			v.special = 0;
			v.cdSpecial = 1;
			this.fireSpecial(v);
		}
		if (v.smokeT > 0) {
			v.smokeT -= dt;
			v.smokeTick -= dt;
			if (v.smokeTick <= 0) {
				v.smokeTick = .16;
				v.q.fwd(fwd);
				a.copy(v.p).addS(fwd, -v.def.hl - .8);
				this.spawnProj(PROJ.smoke, v.id, a, dir.set(0, .25, 0), 5);
			}
		}
		if (v.vortexT > 0) this.stepVortex(v, dt);
	}
	/** Komidi putar: sedot musuh sambil memutar mereka, lalu lempar di akhir. */
	stepVortex(v, dt) {
		v.vortexT -= dt;
		const last = v.vortexT <= 0;
		if (last) this.emit(EV.fling, v.id, 0, 12, v.p);
		for (const o of this.vehicles) {
			if (o.team === v.team || !o.active || !o.alive) continue;
			dir.copy(v.p).sub(o.p);
			dir.y = 0;
			const dist = dir.len();
			if (dist > 20) continue;
			dir.norm();
			const soft = 1 / Math.sqrt(o.def.mass);
			if (last) {
				if (dist > 12) continue;
				o.v.addS(dir, -19 * soft);
				o.v.y += 7.5 * soft;
				o.w.y += this.rng.range(-4, 4);
				this.damage(o, 15 * v.def.dmg * this.botDamage(v.id), v.id, v.p, CAUSE.special);
				continue;
			}
			const pull = 62 * soft * clamp01((dist - 4) / 9);
			o.v.addS(dir, pull * dt);
			const k = clamp01(1 - dist / 14);
			o.v.x += dir.z * 46 * k * soft * dt;
			o.v.z -= dir.x * 46 * k * soft * dt;
			o.w.y += 9 * k * dt;
			o.slowT = Math.max(o.slowT, .25);
			if (dist < 11 && (this.tick + o.id) % 15 === 0) this.damage(o, 4.2 * v.def.dmg * this.botDamage(v.id), v.id, v.p, CAUSE.special);
		}
	}
	/** Pengali kerusakan dari bot sesuai tingkat kesulitan. */
	botDamage(id) {
		return id >= 0 && this.vehicles[id].isBot ? DIFFICULTY[this.difficulty].damage : 1;
	}
	fireGun(v) {
		v.cdGun = RULES.gunInterval;
		v.heat += RULES.gunHeat;
		if (v.heat >= 1) v.overheated = true;
		v.q.fwd(fwd);
		a.copy(v.p).addS(fwd, v.def.hl);
		a.y += v.def.hh * .55;
		const muzzle = a.clone();
		const diff = v.isBot ? DIFFICULTY[this.difficulty] : null;
		const spread = diff ? diff.aim : .012;
		const t = v.lockId >= 0 ? this.vehicles[v.lockId] : null;
		if (t && t.alive) {
			dir.copy(t.p).sub(muzzle);
			const dist = dir.len();
			dir.norm();
			dir.x += this.rng.range(-spread, spread);
			dir.y += this.rng.range(-spread, spread) * .5;
			dir.z += this.rng.range(-spread, spread);
			dir.norm();
			const end = muzzle.clone().addS(dir, dist);
			const hit = end.dist(t.p) < Math.max(t.def.hw, t.def.hh) + .35;
			if (!hit) end.addS(dir, 20);
			this.emit(EV.shot, v.id, hit ? t.id : 255, hit ? 1 : 0, muzzle, end);
			if (hit) {
				const fall = 1 - .45 * clamp01((dist - 25) / 50);
				this.damage(t, RULES.gunDamage * fall * (diff ? diff.damage : 1) * v.def.dmg, v.id, v.p, CAUSE.gun);
				t.v.addS(dir, .25 / t.def.mass);
			}
			return;
		}
		dir.copy(fwd);
		dir.x += this.rng.range(-.015, .015);
		dir.z += this.rng.range(-.015, .015);
		dir.norm();
		const end = muzzle.clone().addS(dir, RULES.gunRange);
		const k = this.arena.raycast(muzzle, end, this.propAlive);
		const prop = this.arena.hitProp;
		end.copy(muzzle).addS(dir, RULES.gunRange * k);
		this.emit(EV.shot, v.id, 255, k < 1 ? 1 : 0, muzzle, end);
		if (prop >= 0) this.hitProp(prop, RULES.gunDamage * 1.6 * v.def.dmg, v.id);
	}
	spawnProj(type, owner, p, v, ttl, target = -1) {
		const pr = {
			id: this.nextId,
			type,
			owner,
			p: p.clone(),
			v: v.clone(),
			ttl,
			age: 0,
			target,
			grounded: false
		};
		this.nextId = this.nextId % 65e3 + 1;
		this.projectiles.push(pr);
		return pr;
	}
	launch(v, type) {
		v.q.fwd(fwd);
		if (type === PROJ.mine) {
			a.copy(v.p).addS(fwd, -v.def.hl - 1);
			this.spawnProj(type, v.id, a, dir.copy(v.v).mul(.25).addS(fwd, -2), 45);
			this.emit(EV.launch, v.id, type, 0, a);
			return;
		}
		a.copy(v.p).addS(fwd, v.def.hl + .4);
		a.y += v.def.hh * .5;
		dir.copy(fwd);
		const along = Math.max(0, v.v.dot(fwd));
		if (type === PROJ.rocket) {
			const id = this.findTarget(v, .11, 90, false);
			if (id >= 0) {
				const t = this.vehicles[id];
				const speed = 62 + along * .6;
				const time = a.dist(t.p) / speed;
				dir.copy(t.p).addS(t.v, time * .85).sub(a).norm();
				if (v.isBot) {
					const s = DIFFICULTY[this.difficulty].aim * .7;
					dir.x += this.rng.range(-s, s);
					dir.z += this.rng.range(-s, s);
					dir.norm();
				}
			} else dir.y = Math.max(dir.y, 0);
			this.spawnProj(type, v.id, a, dir.mul(62 + along * .6), 2.2);
		} else {
			const id = this.findTarget(v, .75, 95, false);
			dir.y += .12;
			this.spawnProj(type, v.id, a, dir.norm().mul(40 + along * .4), 4, id);
		}
		this.emit(EV.launch, v.id, type, 0, a);
	}
	fireSpecial(v) {
		v.q.fwd(fwd);
		const kind = v.def.special;
		this.emit(EV.special, v.id, v.defIdx, 0, v.p);
		if (kind === "tire") {
			const id = this.findTarget(v, 1.3, 110, false);
			a.copy(v.p).addS(fwd, v.def.hl + 1);
			this.spawnProj(PROJ.tire, v.id, a, dir.copy(fwd).mul(20 + Math.max(0, v.v.dot(fwd))), 7, id);
		} else if (kind === "smoke") {
			v.smokeT = 3.2;
			v.smokeTick = 0;
		} else if (kind === "barrels") for (let i = 0; i < 5; i++) {
			a.copy(v.p).addS(fwd, -v.def.hl - .9);
			a.y += .9;
			const s = (i - 2) * 2.6 + this.rng.range(-.6, .6);
			dir.copy(v.v).mul(.35).addS(fwd, -7 - i % 2 * 3);
			dir.x += fwd.z * s;
			dir.z -= fwd.x * s;
			dir.y = 4 + this.rng.range(0, 2);
			this.spawnProj(PROJ.barrel, v.id, a, dir, 7 + i * .2);
		}
		else if (kind === "telolet") {
			this.emit(EV.telolet, v.id, 0, 22, v.p);
			for (const o of this.vehicles) {
				if (o.team === v.team || !o.active || !o.alive) continue;
				const dist = o.p.dist(v.p);
				if (dist > 22) continue;
				const k = 1 - dist / 22 * .6;
				dir.copy(o.p).sub(v.p);
				dir.y = 0;
				dir.norm();
				o.v.addS(dir, 22 * k / Math.sqrt(o.def.mass));
				o.v.y += 7 * k;
				o.w.y += this.rng.range(-3, 3);
				o.slowT = Math.max(o.slowT, 1.2);
				this.damage(o, 25 * k * v.def.dmg * this.botDamage(v.id), v.id, v.p, CAUSE.special);
			}
			for (let i = 0; i < this.arena.props.length; i++) {
				const p = this.arena.props[i];
				if (p.smash && this.propAlive[i] && Math.hypot(p.x - v.p.x, p.z - v.p.z) < 15) this.breakProp(i, v.id, 14);
			}
		} else if (kind === "vortex") v.vortexT = 2.6;
		else if (kind === "rooster") {
			const foes = this.vehicles.filter((o) => o.team !== v.team && o.active && o.alive).sort((x, y) => x.p.dist(v.p) - y.p.dist(v.p));
			for (let i = 0; i < 3; i++) {
				const s = (i - 1) * .55;
				dir.set(fwd.x * Math.cos(s) + fwd.z * Math.sin(s), 0, fwd.z * Math.cos(s) - fwd.x * Math.sin(s));
				a.copy(v.p).addS(dir, v.def.hl + .5);
				a.y += .5;
				dir.mul(17 + Math.max(0, v.v.dot(fwd)) * .7);
				dir.y = 6;
				this.spawnProj(PROJ.rooster, v.id, a, dir, 6.5 + i * .3, foes.length ? foes[i % foes.length].id : -1);
			}
		} else {
			const id = this.findTarget(v, 1.6, 75, false);
			const t = id >= 0 ? this.vehicles[id] : null;
			for (let i = 0; i < 5; i++) {
				const time = 1.05 + i * .13;
				a.copy(v.p);
				a.y += v.def.hh + .6;
				if (t) b.copy(t.p).addS(t.v, time * .75);
				else b.copy(v.p).addS(fwd, 34);
				const spread = i === 0 ? 0 : 4.5;
				b.x += this.rng.range(-spread, spread);
				b.z += this.rng.range(-spread, spread);
				b.y = this.arena.ground(b.x, b.z, 50);
				dir.set((b.x - a.x) / time, (b.y - a.y) / time + .5 * RULES.gravity * time, (b.z - a.z) / time);
				this.spawnProj(PROJ.durian, v.id, a, dir, 5);
			}
		}
	}
	stepProjectiles(dt) {
		const keep = [];
		const list = this.projectiles;
		this.projectiles = [];
		for (const p of list) if (this.stepProj(p, dt)) keep.push(p);
		this.projectiles = keep.concat(this.projectiles);
		if (this.projectiles.length > 90) this.projectiles.splice(0, this.projectiles.length - 90);
	}
	/** true = masih hidup */
	stepProj(p, dt) {
		p.age += dt;
		p.ttl -= dt;
		if (p.type === PROJ.smoke) {
			p.p.addS(p.v, dt);
			if (p.age > .25) for (const o of this.vehicles) {
				if (!o.active || !o.alive || this.sameTeam(p.owner, o)) continue;
				if (o.p.dist(p.p) < 3.2 + o.def.hw) {
					o.slowT = Math.max(o.slowT, .5);
					if ((this.tick + p.id) % 12 === 0) this.damage(o, 3.6 * this.vehicles[p.owner].def.dmg * this.botDamage(p.owner), p.owner, p.p, CAUSE.special);
				}
			}
			return p.ttl > 0;
		}
		if (p.type === PROJ.scrap) return this.stepScrap(p, dt);
		const armed = p.age > (p.type === PROJ.mine ? .7 : p.type === PROJ.barrel ? .35 : 0);
		const ground = this.arena.ground(p.p.x, p.p.z, p.p.y + 1);
		const target = p.target >= 0 ? this.vehicles[p.target] : null;
		if (p.type === PROJ.homing && target?.alive && target.active) {
			const speed = p.v.len();
			a.copy(target.p).sub(p.p).norm();
			dir.copy(p.v).mul(1 / speed);
			const turn = 2.9 * dt;
			const ang = Math.acos(clamp(dir.dot(a), -1, 1));
			if (ang > .001) {
				const k = Math.min(1, turn / ang);
				dir.mul(1 - k).addS(a, k).norm();
			}
			p.v.copy(dir).mul(speed);
		} else if (p.type === PROJ.tire || p.type === PROJ.rooster) {
			const hen = p.type === PROJ.rooster;
			if (target?.alive && target.active) {
				const want = Math.atan2(target.p.x - p.p.x, target.p.z - p.p.z);
				const cur = Math.atan2(p.v.x, p.v.z);
				const next = cur + clamp(wrapPi(want - cur), hen ? -5 * dt : -3.2 * dt, hen ? 5 * dt : 3.2 * dt);
				const sp = Math.min(hen ? 33 : 36, Math.hypot(p.v.x, p.v.z) + 16 * dt);
				p.v.x = Math.sin(next) * sp;
				p.v.z = Math.cos(next) * sp;
			}
			p.v.y -= RULES.gravity * dt;
			if (p.p.y < ground + .5) {
				p.p.y = ground + .5;
				p.v.y = hen ? 3.6 : Math.max(p.v.y * -.35, 0);
			}
		} else if (p.type === PROJ.mine || p.type === PROJ.barrel) {
			p.v.y -= RULES.gravity * dt;
			const rest = p.type === PROJ.mine ? .35 : .45;
			if (p.p.y <= ground + rest) {
				p.p.y = ground + rest;
				if (p.v.y < 0) p.v.y = p.type === PROJ.barrel && p.v.y < -2 ? -p.v.y * .4 : 0;
				const fr = Math.exp(-(p.type === PROJ.mine ? 6 : .9) * dt);
				p.v.x *= fr;
				p.v.z *= fr;
				p.grounded = true;
			}
		} else if (p.type === PROJ.durian) p.v.y -= RULES.gravity * dt;
		a.copy(p.p);
		b.copy(p.p).addS(p.v, dt);
		for (const o of this.vehicles) {
			if (!o.active || !o.alive) continue;
			if (o.id !== p.owner && this.sameTeam(p.owner, o)) continue;
			if (o.id === p.owner && (!armed || p.age < (p.type === PROJ.mine ? 1.6 : .8) || p.type === PROJ.homing || p.type === PROJ.tire || p.type === PROJ.rooster || p.type === PROJ.rocket)) continue;
			if (!armed) continue;
			if (hitsBody(o, a, b, p.type === PROJ.mine ? .9 : p.type === PROJ.tire || p.type === PROJ.barrel ? .55 : .3)) {
				this.explode(p, o.id);
				return false;
			}
		}
		if (p.type !== PROJ.mine || !p.grounded) {
			const k = this.arena.raycast(a, b, this.propAlive);
			if (k < 1) {
				const prop = this.arena.hitProp;
				if (p.type === PROJ.tire || p.type === PROJ.rooster || p.type === PROJ.barrel || p.type === PROJ.mine) {
					if (prop >= 0) {
						if (this.arena.props[prop].smash) this.breakProp(prop, p.owner, 10);
						else if (p.type === PROJ.rooster) {
							const s = this.rng.next() < .5 ? 1 : -1, vx = p.v.x;
							p.v.x = vx * -.35 + p.v.z * .7 * s;
							p.v.z = p.v.z * -.35 - vx * .7 * s;
							p.v.y = 9;
							b.copy(a);
						} else if (p.type === PROJ.tire) {
							p.p.copy(a).addS(p.v, dt * k);
							this.explode(p, -1);
							return false;
						} else {
							p.v.x *= -.5;
							p.v.z *= -.5;
							b.copy(a);
						}
					}
				} else {
					p.p.copy(a).addS(p.v, dt * k);
					if (prop >= 0) this.hitProp(prop, 30, p.owner);
					this.explode(p, -1);
					return false;
				}
			}
		}
		p.p.copy(b);
		if (p.type === PROJ.durian && p.p.y < ground + .3) {
			this.explode(p, -1);
			return false;
		}
		if (p.ttl <= 0) {
			if (p.type !== PROJ.mine) this.explode(p, -1);
			return false;
		}
		return true;
	}
	explode(p, direct) {
		const s = SPLASH[p.type];
		this.emit(EV.explode, p.owner, p.type, s.radius, p.p);
		this.blast(p.p, s.radius, s.dmg, s.push, p.owner, direct, CAUSE_OF[p.type] ?? CAUSE.special);
	}
	sameTeam(owner, o) {
		return owner >= 0 && this.vehicles[owner].team === o.team;
	}
	/** Rongsokan: terpental, tergeletak, lalu tertarik ke kendaraan yang lewat dekat. */
	stepScrap(p, dt) {
		const ground = this.arena.ground(p.p.x, p.p.z, p.p.y + 1);
		let near = null;
		let nd = SCRAP.pull;
		if (p.age > .7) for (const o of this.vehicles) {
			if (!o.active || !o.alive || this.waves && o.team === 1) continue;
			const d = o.p.dist(p.p) - o.def.hl * .5;
			if (d < nd) {
				nd = d;
				near = o;
			}
		}
		if (near) {
			if (nd < 1.5) {
				this.emit(EV.scrap, near.id, 0, SCRAP.value, p.p);
				return false;
			}
			a.copy(near.p).sub(p.p).norm();
			const k = 1 - Math.exp(-9 * dt);
			p.v.mul(1 - k).addS(a, k * (14 + Math.hypot(near.v.x, near.v.z)));
			p.p.addS(p.v, dt);
			p.p.y = Math.max(p.p.y, ground + .3);
			return true;
		}
		p.v.y -= RULES.gravity * dt;
		p.p.addS(p.v, dt);
		if (p.p.y <= ground + .3) {
			p.p.y = ground + .3;
			p.v.y = p.v.y < -2 ? -p.v.y * .42 : 0;
			const fr = Math.exp(-3.2 * dt);
			p.v.x *= fr;
			p.v.z *= fr;
		}
		return p.ttl > 0;
	}
	dropScrap(v) {
		const n = v.boss ? SCRAP.bossDrop : this.waves ? SCRAP.drop - 1 : SCRAP.drop;
		for (let i = 0; i < n; i++) {
			const t = i / n * Math.PI * 2 + this.rng.range(0, 1), s = this.rng.range(3, 7);
			a.copy(v.p);
			a.y += .6;
			this.spawnProj(PROJ.scrap, -1, a, dir.set(Math.sin(t) * s + v.v.x * .25, this.rng.range(6, 11), Math.cos(t) * s + v.v.z * .25), SCRAP.ttl + i * .3);
		}
	}
	blast(pos, radius, dmg, push, owner, direct, cause) {
		const c = pos.clone();
		const botScale = this.botDamage(owner) * (owner >= 0 ? this.vehicles[owner].def.dmg : 1);
		for (const o of this.vehicles) {
			if (!o.active || !o.alive || o.id !== owner && this.sameTeam(owner, o)) continue;
			const dist = Math.max(0, o.p.dist(c) - o.def.hw);
			const reach = radius + o.def.hl * .4;
			if (o.id !== direct && dist > reach) continue;
			const k = o.id === direct ? 1 : 1 - dist / reach * .75;
			const self = o.id === owner ? .35 : 1;
			dir.copy(o.p).sub(c);
			dir.y = Math.max(dir.y, 0) + 1.2;
			dir.norm();
			const imp = push * k / Math.sqrt(o.def.mass);
			o.v.addS(dir, imp);
			o.w.x += this.rng.range(-1, 1) * imp * .18;
			o.w.z += this.rng.range(-1, 1) * imp * .18;
			this.damage(o, dmg * k * self * botScale, owner, c, cause);
		}
		for (let i = 0; i < this.arena.props.length; i++) {
			const p = this.arena.props[i];
			if (p.hp <= 0 || !this.propAlive[i]) continue;
			if (Math.hypot(p.x - c.x, p.z - c.z) - Math.min(p.hx, p.hz) < radius && Math.abs(p.y - c.y) < 7) this.hitProp(i, dmg * .9, owner);
		}
	}
	hitProp(i, dmg, owner) {
		if (this.arena.props[i].hp <= 0 || !this.propAlive[i]) return;
		this.propHp[i] -= dmg;
		if (this.propHp[i] <= 0) this.breakProp(i, owner, 8);
	}
	breakProp(i, owner, speed) {
		if (!this.propAlive[i]) return;
		this.propAlive[i] = 0;
		const p = this.arena.props[i];
		const at = new V3(p.x, p.y + .6, p.z);
		const by = owner >= 0 ? this.vehicles[owner].v : at;
		this.emit(EV.smash, i & 255, i >> 8, speed, at, by);
		if (p.explosive) {
			const big = p.kind === "pump";
			this.emit(EV.explode, Math.max(0, owner), 100, big ? 9 : 6, at);
			this.blast(at, big ? 9 : 6, big ? 42 : 24, big ? 17 : 11, owner, -1, CAUSE.boom);
		}
	}
	damage(v, dmg, by, from, cause = CAUSE.none) {
		if (!v.alive || dmg <= 0 || this.phase !== 1) return;
		if (v.shieldT > 0) dmg *= .1;
		v.hp -= dmg;
		if (by >= 0 && by !== v.id) {
			v.lastHitBy = by;
			v.lastHitT = 6;
			const s = this.vehicles[by];
			s.special = Math.min(100, s.special + dmg * RULES.specialPerDamage * s.def.charge);
		}
		this.emit(EV.hit, v.id, by < 0 ? 255 : by, dmg, v.p, from);
		if (v.hp > 0) return;
		v.hp = 0;
		v.alive = false;
		v.respawnT = RULES.respawn;
		v.deaths++;
		const killer = by >= 0 && by !== v.id ? by : v.lastHitT > 0 ? v.lastHitBy : -1;
		if (killer >= 0) this.vehicles[killer].kills++;
		else v.kills = Math.max(0, v.kills - 1);
		this.emit(EV.kill, killer < 0 ? 255 : killer, v.id, cause, v.p, v.v);
		this.dropScrap(v);
		if (this.waves) this.waves.onDeath(v);
		else if (killer >= 0 && this.vehicles[killer].kills >= RULES.killGoal) this.finish();
	}
	stepPickups(dt) {
		for (let i = 0; i < this.pickupType.length; i++) {
			if (this.pickupT[i] > 0) {
				this.pickupT[i] -= dt;
				if (this.pickupT[i] <= 0) {
					this.pickupT[i] = 0;
					const r = this.rng.next();
					this.pickupType[i] = r < .28 ? 0 : r < .48 ? 1 : r < .66 ? 2 : r < .88 ? 3 : 4;
				}
				continue;
			}
			const k = this.arena.pickups[i];
			for (const v of this.vehicles) {
				if (!v.active || !v.alive || v.boss) continue;
				if (Math.hypot(v.p.x - k.x, v.p.z - k.z) > 1.6 + v.def.hl * .55 || Math.abs(v.p.y - v.def.ride - k.y) > 2.2) continue;
				const t = this.pickupType[i];
				if (t === PICKUP.repair) {
					if (v.hp >= v.def.hp) continue;
					v.hp = Math.min(v.def.hp, v.hp + RULES.repair);
				} else if (t === PICKUP.turbo) {
					v.turbo = 100;
					v.special = Math.min(100, v.special + 30);
				} else {
					if (v.ammo[t] >= WEAPONS[t].max) continue;
					v.ammo[t] = Math.min(WEAPONS[t].max + v.def.ammo, v.ammo[t] + WEAPONS[t].pickup);
				}
				this.pickupT[i] = RULES.pickupRespawn;
				this.emit(EV.pickup, v.id, t, 0, v.p);
				break;
			}
		}
	}
};
var la = new V3();
var lb = new V3();
/** Ruas garis a-b terhadap kotak bodi kendaraan (diperbesar pad). */
function hitsBody(o, p0, p1, pad) {
	const reach = o.def.hl + pad + 2;
	if (Math.abs(o.p.x - p1.x) > reach + 3 || Math.abs(o.p.z - p1.z) > reach + 3) return false;
	o.q.invRot(la.copy(p0).sub(o.p), la);
	o.q.invRot(lb.copy(p1).sub(o.p), lb);
	const hx = o.def.hw + pad;
	const hy = o.def.hh + pad + .25;
	const hz = o.def.hl + pad;
	let t0 = 0;
	let t1 = 1;
	const ax = [
		[
			la.x,
			lb.x - la.x,
			hx
		],
		[
			la.y,
			lb.y - la.y,
			hy
		],
		[
			la.z,
			lb.z - la.z,
			hz
		]
	];
	for (const [s, d, h] of ax) {
		if (Math.abs(d) < 1e-7) {
			if (Math.abs(s) > h) return false;
			continue;
		}
		const x = (-h - s) / d;
		const y = (h - s) / d;
		t0 = Math.max(t0, Math.min(x, y));
		t1 = Math.min(t1, Math.max(x, y));
		if (t0 > t1) return false;
	}
	return true;
}
// server/room.ts
/** Satu room: dunia berjalan di server, pemain hanya mengirim input. */
var Room = class {
	code;
	world;
	clients = /* @__PURE__ */ new Map();
	emptyFor = 0;
	events = [];
	inputs = [];
	constructor(code, arena, level) {
		this.code = code;
		this.world = new World(Math.random() * 2 ** 31 | 0, arena);
		this.world.difficulty = level;
		this.world.fillBots(6);
		this.world.startMatch();
		this.inputs = this.world.vehicles.map(() => null);
	}
	get full() {
		return this.clients.size >= 6;
	}
	join(ws, name, def) {
		if (this.full) return false;
		const taken = new Set([...this.clients.values()].map((c) => c.id));
		const seat = this.world.vehicles.filter((v) => !taken.has(v.id)).sort((a, b) => a.kills - b.kills)[0];
		const client = {
			ws,
			id: seat.id,
			name,
			queue: [],
			lastSeq: 0,
			ack: 0,
			last: emptyCmd(),
			nextDef: def,
			starved: 0
		};
		this.clients.set(ws, client);
		this.world.addPlayer(seat.id, name, def, false);
		if (this.clients.size === 1) this.world.startMatch();
		this.emptyFor = 0;
		this.sendTo(ws, {
			t: "welcome",
			id: seat.id,
			code: this.code
		});
		this.roster();
		return true;
	}
	leave(ws) {
		const c = this.clients.get(ws);
		if (!c) return;
		this.clients.delete(ws);
		this.inputs[c.id] = null;
		this.world.removePlayer(c.id);
		this.world.fillBots(6);
		this.roster();
	}
	setDef(ws, def) {
		const c = this.clients.get(ws);
		if (c && Number.isInteger(def) && def >= 0 && def < VEHICLES.length) c.nextDef = def;
	}
	input(ws, seq, cmds) {
		const c = this.clients.get(ws);
		if (!c) return;
		cmds.forEach((cmd, i) => {
			const s = seq + i;
			if (s <= c.lastSeq) return;
			c.lastSeq = s;
			c.queue.push({
				seq: s,
				cmd
			});
		});
		while (c.queue.length > 10) c.queue.shift();
	}
	step() {
		const w = this.world;
		for (const c of this.clients.values()) {
			const next = c.queue.shift();
			if (next) {
				c.last = next.cmd;
				c.ack = next.seq;
				c.starved = 0;
			} else if (++c.starved > 30) c.last = emptyCmd();
			this.inputs[c.id] = c.last;
			const v = w.vehicles[c.id];
			if (v.defIdx !== c.nextDef && (!v.alive || w.phase === 0)) {
				v.setDef(c.nextDef);
				if (v.alive) v.spawn(v.p.x, v.p.z, v.q.yaw(), w.arena);
				this.roster();
			}
		}
		w.step(this.inputs);
		if (w.phase === 2 && w.phaseT <= 0) w.startMatch();
		if (w.events.length) {
			this.events.push(...w.events);
			w.events = [];
		}
		if (w.tick % 2 === 0) {
			const snap = encodeSnapshot(w, this.events);
			this.events = [];
			for (const c of this.clients.values()) if (c.ws.readyState === 1 && c.ws.bufferedAmount < 6e4) c.ws.send(patchAck(snap, c.ack));
		}
		if (this.clients.size === 0) this.emptyFor += DT;
	}
	roster() {
		const players = this.world.vehicles.filter((v) => v.active).map((v) => ({
			id: v.id,
			name: v.name,
			def: v.defIdx,
			bot: v.isBot
		}));
		for (const c of this.clients.values()) this.sendTo(c.ws, {
			t: "roster",
			players
		});
	}
	sendTo(ws, m) {
		if (ws.readyState === 1) ws.send(JSON.stringify(m));
	}
};
// server/app.ts
var MIME = {
	".html": "text/html; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".json": "application/json",
	".webmanifest": "application/manifest+json",
	".png": "image/png",
	".svg": "image/svg+xml",
	".woff2": "font/woff2",
	".ico": "image/x-icon",
	".txt": "text/plain; charset=utf-8"
};
var LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
var MAX_ROOMS = 40;
/** Alamat LAN PC ini, yang paling mungkin dipakai HP ditaruh di depan. */
function lanAddresses() {
	const out = [];
	for (const [name, list] of Object.entries(networkInterfaces())) for (const i of list ?? []) {
		if (i.family !== "IPv4" || i.internal || i.address.startsWith("169.254.")) continue;
		let score = i.address.startsWith("192.168.") ? 0 : i.address.startsWith("10.") ? 1 : 2;
		if (/vethernet|wsl|docker|virtual|vmware|hyper-v|forti|vpn|tailscale|zerotier|br-|veth/i.test(name)) score += 10;
		if (/wi-?fi|wlan|wireless/i.test(name)) score -= .5;
		out.push({
			ip: i.address,
			score
		});
	}
	return out.sort((a, b) => a.score - b.score).map((x) => x.ip);
}
var cleanName = (s) => {
	return (typeof s === "string" ? s.replace(/[\p{C}<>]/gu, "").trim().slice(0, 14) : "") || "Pemain";
};
var cleanInt = (n, max) => Number.isInteger(n) && n >= 0 && n < max ? n : 0;
function startServer(opts) {
	const arena = new Arena();
	const rooms = /* @__PURE__ */ new Map();
	let port = opts.port;
	const http = createServer((req, res) => {
		const path = decodeURIComponentSafe((req.url ?? "/").split("?")[0]);
		if (path === "/info") {
			res.writeHead(200, {
				"content-type": "application/json",
				"cache-control": "no-store"
			});
			res.end(JSON.stringify({
				game: "vigilate",
				protocol: 2,
				port,
				lan: lanAddresses(),
				rooms: rooms.size
			}));
			return;
		}
		const rel = normalize(path === "/" ? "/index.html" : path);
		const file = join(opts.root, rel);
		if (!file.startsWith(normalize(opts.root) + sep) || !existsSync(file) || !statSync(file).isFile()) {
			res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
			res.end("Tidak ditemukan");
			return;
		}
		res.writeHead(200, {
			"content-type": MIME[extname(file)] ?? "application/octet-stream",
			"cache-control": rel.startsWith(`${sep}assets`) ? "public, max-age=31536000, immutable" : "no-cache"
		});
		createReadStream(file).pipe(res);
	});
	const wss = new import_websocket_server.default({
		server: http,
		path: "/ws",
		maxPayload: 2048
	});
	const newCode = () => {
		for (;;) {
			let c = "";
			for (let i = 0; i < 4; i++) c += LETTERS[Math.random() * 24 | 0];
			if (!rooms.has(c)) return c;
		}
	};
	const fail = (ws, msg) => {
		ws.send(JSON.stringify({
			t: "err",
			msg
		}));
		ws.close();
	};
	wss.on("connection", (ws) => {
		let room = null;
		let budget = 400;
		let stamp = Date.now();
		const idle = setTimeout(() => {
			if (!room) ws.close();
		}, 1e4);
		ws.on("error", () => ws.terminate());
		ws.on("close", () => {
			clearTimeout(idle);
			room?.leave(ws);
		});
		ws.on("message", (raw, isBinary) => {
			const now = Date.now();
			budget = Math.min(400, budget + (now - stamp) * .2);
			stamp = now;
			if (--budget < 0) return ws.terminate();
			if (isBinary) {
				const d = decodeInputs(raw);
				if (d && room) room.input(ws, d.seq, d.cmds);
				return;
			}
			let m;
			try {
				m = JSON.parse(String(raw));
			} catch {
				return;
			}
			if (!m || typeof m !== "object") return;
			if (m.t === "ping") return ws.send(JSON.stringify({
				t: "pong",
				n: Number(m.n) || 0
			}));
			if (m.t === "def") return room?.setDef(ws, m.def);
			if (room) return;
			if (m.v !== 2) return fail(ws, "Versi game berbeda dengan server. Muat ulang halaman.");
			const name = cleanName(m.name);
			const def = cleanInt(m.def, VEHICLES.length);
			if (m.t === "join") {
				const r = rooms.get(String(m.code ?? "").toUpperCase().trim());
				if (!r) return fail(ws, "Kode room tidak ditemukan. Cek lagi kodenya.");
				if (r.full) return fail(ws, "Room sudah penuh (6 pemain).");
				room = r;
			} else if (m.t === "quick") room = [...rooms.values()].filter((r) => !r.full).sort((a, b) => b.clients.size - a.clients.size)[0] ?? null;
			if (!room) {
				if (m.t !== "create" && m.t !== "quick") return;
				if (rooms.size >= MAX_ROOMS) return fail(ws, "Server sedang penuh. Coba lagi sebentar.");
				const code = newCode();
				room = new Room(code, arena, m.t === "create" ? cleanInt(m.level, DIFFICULTY.length) : 1);
				rooms.set(code, room);
			}
			room.join(ws, name, def);
		});
	});
	let last = performance.now();
	let acc = 0;
	const timer = setInterval(() => {
		const now = performance.now();
		acc += Math.min(.25, (now - last) / 1e3);
		last = now;
		while (acc >= DT) {
			acc -= DT;
			for (const [code, r] of rooms) {
				r.step();
				if (r.emptyFor > 15) rooms.delete(code);
			}
		}
	}, 8);
	return new Promise((resolve, reject) => {
		http.on("error", reject);
		http.listen(opts.port, opts.host ?? "0.0.0.0", () => {
			const a = http.address();
			if (a && typeof a === "object") port = a.port;
			resolve({
				http,
				rooms,
				close: () => {
					clearInterval(timer);
					wss.clients.forEach((c) => c.terminate());
					wss.close();
					http.close();
				}
			});
		});
	});
}
function decodeURIComponentSafe(s) {
	try {
		return decodeURIComponent(s);
	} catch {
		return "/";
	}
}
// server/index.ts
var root = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
var want = Number(process.env.PORT) || 8080;
async function main() {
	for (let port = want; port < want + 10; port++) try {
		await startServer({
			port,
			root
		});
		const local = `http://localhost:${port}`;
		const lan = lanAddresses();
		console.log("\n  VIGILATE sudah jalan.\n");
		console.log(`  Di PC ini    : ${local}`);
		for (const ip of lan.slice(0, 3)) console.log(`  Di HP (WiFi) : http://${ip}:${port}`);
		console.log("\n  Biarkan jendela ini terbuka selama main. Tekan Ctrl+C untuk berhenti.\n");
		if (process.argv.includes("--open")) {
			const cmd = process.platform === "win32" ? `start "" "${local}"` : process.platform === "darwin" ? `open "${local}"` : `xdg-open "${local}"`;
			exec(cmd, () => void 0);
		}
		return;
	} catch (e) {
		if (e.code !== "EADDRINUSE") throw e;
	}
	console.error(`Port ${want}-${want + 9} semuanya terpakai. Tutup program lain atau jalankan dengan PORT=9000.`);
	process.exit(1);
}
main();
export {};
