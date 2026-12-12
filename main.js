"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports2, module2) {
    module2.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports2) {
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports2.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports2.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports2.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports2.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports2.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports2.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports2) {
    exports2.L = { bit: 1 };
    exports2.M = { bit: 0 };
    exports2.Q = { bit: 3 };
    exports2.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports2.L;
        case "m":
        case "medium":
          return exports2.M;
        case "q":
        case "quartile":
          return exports2.Q;
        case "h":
        case "high":
          return exports2.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports2.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports2.from = function from(value, defaultValue) {
      if (exports2.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports2, module2) {
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module2.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports2, module2) {
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module2.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports2) {
    var getSymbolSize = require_utils().getSymbolSize;
    exports2.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports2.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports2.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports2) {
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports2.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports2) {
    exports2.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports2.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports2.from = function from(value) {
      return exports2.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports2.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module3 = data.get(row, col);
          if (module3 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module3;
            sameCountCol = 1;
          }
          module3 = data.get(col, row);
          if (module3 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module3;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports2.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports2.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports2.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports2.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports2.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports2.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports2.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports2.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports2.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports2.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports2.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports2.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports2.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports2.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports2.applyMask(p, data);
        const penalty = exports2.getPenaltyN1(data) + exports2.getPenaltyN2(data) + exports2.getPenaltyN3(data) + exports2.getPenaltyN4(data);
        exports2.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports2) {
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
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
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports2.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports2.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports2) {
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports2.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports2.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports2.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports2) {
    var GF = require_galois_field();
    exports2.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports2.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports2.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports2.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports2, module2) {
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module2.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports2) {
    exports2.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports2) {
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports2.KANJI = new RegExp(kanji, "g");
    exports2.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports2.BYTE = new RegExp(byte, "g");
    exports2.NUMERIC = new RegExp(numeric, "g");
    exports2.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports2.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports2.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports2.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports2) {
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports2.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports2.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports2.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports2.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports2.MIXED = {
      bit: -1
    };
    exports2.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports2.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports2.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports2.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports2.KANJI;
      else return exports2.BYTE;
    };
    exports2.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports2.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports2.NUMERIC;
        case "alphanumeric":
          return exports2.ALPHANUMERIC;
        case "kanji":
          return exports2.KANJI;
        case "byte":
          return exports2.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports2.from = function from(value, defaultValue) {
      if (exports2.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports2) {
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports2.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports2.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports2.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports2.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports2.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports2.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports2) {
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports2.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports2, module2) {
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module2.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports2, module2) {
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module2.exports = AlphanumericData;
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports2, module2) {
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module2.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports2, module2) {
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module2.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports2, module2) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t2 = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t2[key] = T[key];
            }
          }
          t2.queue = [];
          t2.sorter = opts.sorter || T.default_sorter;
          return t2;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module2 !== "undefined") {
      module2.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports2) {
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports2.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports2.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path11 = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path11.length - 1; i++) {
        optimizedSegs.push(graph.table[path11[i]].node);
      }
      return exports2.fromArray(mergeSegments(optimizedSegs));
    };
    exports2.rawSplit = function rawSplit(data) {
      return exports2.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports2) {
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports2.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/qrcode/lib/renderer/utils.js
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports2) {
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports2.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports2.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports2.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports2.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports2.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports2.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports2) {
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports2.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports2.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports2.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports2) {
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path11 = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path11 += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path11 += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path11;
    }
    exports2.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path11 = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path11 + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/qrcode/lib/browser.js
var require_browser = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports2) {
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports2.create = QRCode2.create;
    exports2.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports2.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports2.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});

// main.ts
var main_exports = {};
__export(main_exports, {
  default: () => FlareInsPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian8 = require("obsidian");

// src/i18n.ts
var en = {
  "ribbon.openTasks": "Open FlareIns tasks",
  "command.openTasks": "Open FlareIns tasks",
  "command.openCheckins": "Open FlareIns check-ins",
  "command.openAccounting": "Open FlareIns accounting",
  "command.startLan": "Start FlareIns LAN companion",
  "command.showQr": "Show pairing QR code",
  "command.stopLan": "Stop FlareIns LAN companion",
  "command.generatePreviews": "Generate Excalidraw SVG previews",
  "view.tasks": "Tasks",
  "view.checkins": "Check-ins",
  "view.accounting": "Accounting",
  "view.refresh": "Refresh",
  "view.loadFailed": "Could not load Flare data",
  "common.edit": "Edit",
  "common.delete": "Delete",
  "common.save": "Save",
  "common.close": "Close",
  "pair.confirmTitle": "Confirm FlareIns device",
  "pair.wantsSync": "{device} ({host}) wants to sync this vault.",
  "pair.onlyApprove": "Only approve if you started this connection from your own device.",
  "pair.deny": "Deny",
  "pair.approve": "Approve device",
  "pair.title": "Pair a phone",
  "pair.instructions": "Open FlareIns \u2192 Notes sync \u2192 Scan QR. This code expires in 5 minutes.",
  "pair.qrError": "Could not render the QR code: {error}",
  "pair.expired": "FlareIns: pairing code expired \u2014 show a new QR",
  "pair.expiredShort": "FlareIns: pairing code expired",
  "pair.useQr": "FlareIns: use Show pairing QR to pair a phone",
  "pair.noAddress": "FlareIns: no private LAN address found. Check Wi-Fi or Ethernet.",
  "pair.notListening": "FlareIns: LAN server is not listening",
  "pair.noVault": "FlareIns: cannot resolve vault path",
  "pair.listening": "FlareIns LAN listening on {port}",
  "pair.deviceApproved": "FlareIns device approved",
  "pair.idle": "Pairing is idle; show a pairing QR to connect a phone",
  "pair.serverFailed": "LAN server failed to start",
  "status.idle": "Idle",
  "status.stopped": "Stopped",
  "status.waitingWorkspace": "Waiting for workspace",
  "status.stoppedReason": "Stopped: {reason}",
  "status.listening": "Listening on {port}",
  "status.serverError": "Server error: {error}",
  "error.failedTo": "FlareIns: failed to {action}: {message}",
  "error.saveSettings": "FlareIns: failed to save settings: {message}",
  "error.savePaired": "save paired device",
  "settings.pairPhone": "Pair a phone",
  "settings.pairDesc": "Show a QR code. Scan it in FlareIns \u2192 Notes sync. The code expires in 5 minutes.",
  "settings.showQr": "Show pairing QR",
  "settings.deviceName": "Device name",
  "settings.deviceNameDesc": "Name shown on the phone during nearby device discovery.",
  "settings.hostname": "computer hostname",
  "settings.autoStart": "Auto-start on load",
  "settings.autoStartDesc": "Start the LAN server when Obsidian opens, including after QR pairing.",
  "settings.history": "Sync recovery history",
  "settings.historyDesc": "Share bounded page snapshots with the paired phone. Takes effect on the next connection.",
  "settings.excalidraw": "Generate Excalidraw SVG previews",
  "settings.excalidrawDesc": "Store lightweight SVG previews under attachments/excalidraw-previews.",
  "settings.pairedDevices": "Paired devices",
  "settings.pairedCount": "{count} confirmed device(s)",
  "settings.remove": "Remove",
  "settings.blockedDevices": "Blocked devices",
  "settings.blockedDesc": "Removed devices must pair again with a new QR code.",
  "settings.unblock": "Unblock",
  "settings.status": "Status",
  "tasks.title": "Tasks",
  "tasks.subtitle": "{open} open \xB7 {done} done",
  "tasks.add": "+ Task",
  "tasks.search": "Search tasks\u2026",
  "tasks.open": "Open",
  "tasks.all": "All",
  "tasks.done": "Done",
  "tasks.emptyTitle": "No tasks yet",
  "tasks.emptyDetail": "Create one here, or let the phone add a TODO heading.",
  "tasks.noMatch": "No tasks match",
  "tasks.noMatchDetail": "Try another search or filter.",
  "tasks.overdue": "Overdue",
  "tasks.today": "Today",
  "tasks.upcoming": "Upcoming",
  "tasks.noDate": "No date",
  "tasks.due": "Due {date}",
  "tasks.start": "Start {date}",
  "tasks.closed": "Closed {date}",
  "tasks.deleteConfirm": "Delete \u201C{title}\u201D?",
  "task.newTitle": "New task",
  "task.editTitle": "Edit task",
  "task.title": "Title",
  "task.priority": "Priority",
  "task.scheduled": "Scheduled",
  "task.deadline": "Deadline",
  "task.tags": "Tags",
  "task.priorityPlaceholder": "A/B/C",
  "task.datePlaceholder": "YYYY-MM-DD",
  "task.tagsPlaceholder": "home, work",
  "task.titleRequired": "Enter a task title",
  "checkins.title": "Check-ins",
  "checkins.subtitle": "Small habits, visible progress",
  "checkins.add": "+ Project",
  "checkins.emptyTitle": "No check-in projects yet",
  "checkins.emptyDetail": "Create one and start with today's check-in.",
  "checkins.total": "Total",
  "checkins.currentStreak": "Current streak",
  "checkins.best": "Best",
  "checkins.today": "Today",
  "checkins.checkinToday": "Check in today",
  "checkins.deleteConfirm": "Delete check-in project \u201C{title}\u201D?",
  "checkin.newTitle": "New check-in project",
  "checkin.editTitle": "Edit check-in project",
  "checkin.title": "Title",
  "checkin.description": "Description",
  "checkin.titleRequired": "Give the project a title",
  "account.title": "Accounting",
  "account.subtitle": "{month} \xB7 local book",
  "account.add": "+ Record",
  "account.thisMonth": "This month",
  "account.allTime": "All time",
  "account.records": "Records",
  "account.emptyTitle": "No expenses yet",
  "account.emptyDetail": "Add a record here or keep using the phone; both stay in one book.",
  "account.categories": "Categories",
  "account.noRecordsMonth": "No records this month.",
  "account.lastSixMonths": "Last 6 months",
  "account.search": "Search this month\u2026",
  "account.noMatch": "No records match",
  "account.noMatchDetail": "Try another search.",
  "account.amount": "Amount",
  "account.deleteConfirm": "Delete {amount} \xB7 {category}?",
  "account.newTitle": "Add expense",
  "account.editTitle": "Edit expense",
  "account.date": "Date",
  "account.amountLabel": "Amount",
  "account.category": "Category",
  "account.note": "Note",
  "account.amountRequired": "Enter a positive amount",
  "account.dateRequired": "Use YYYY-MM-DD for the date"
};
var zhCN = {
  "ribbon.openTasks": "\u6253\u5F00 FlareIns \u4EFB\u52A1",
  "command.openTasks": "\u6253\u5F00 FlareIns \u4EFB\u52A1",
  "command.openCheckins": "\u6253\u5F00 FlareIns \u6253\u5361",
  "command.openAccounting": "\u6253\u5F00 FlareIns \u8BB0\u8D26",
  "command.startLan": "\u542F\u52A8 FlareIns \u5C40\u57DF\u7F51\u670D\u52A1",
  "command.showQr": "\u663E\u793A\u914D\u5BF9\u4E8C\u7EF4\u7801",
  "command.stopLan": "\u505C\u6B62 FlareIns \u5C40\u57DF\u7F51\u670D\u52A1",
  "command.generatePreviews": "\u751F\u6210 Excalidraw SVG \u9884\u89C8",
  "view.tasks": "\u4EFB\u52A1",
  "view.checkins": "\u6253\u5361",
  "view.accounting": "\u8BB0\u8D26",
  "view.refresh": "\u5237\u65B0",
  "view.loadFailed": "\u65E0\u6CD5\u52A0\u8F7D Flare \u6570\u636E",
  "common.edit": "\u7F16\u8F91",
  "common.delete": "\u5220\u9664",
  "common.save": "\u4FDD\u5B58",
  "common.close": "\u5173\u95ED",
  "pair.confirmTitle": "\u786E\u8BA4 FlareIns \u8BBE\u5907",
  "pair.wantsSync": "{device}\uFF08{host}\uFF09\u60F3\u540C\u6B65\u6B64\u4ED3\u5E93\u3002",
  "pair.onlyApprove": "\u4EC5\u5F53\u4F60\u81EA\u5DF1\u53D1\u8D77\u4E86\u6B64\u8FDE\u63A5\u65F6\u624D\u6279\u51C6\u3002",
  "pair.deny": "\u62D2\u7EDD",
  "pair.approve": "\u6279\u51C6\u8BBE\u5907",
  "pair.title": "\u914D\u5BF9\u624B\u673A",
  "pair.instructions": "\u6253\u5F00 FlareIns \u2192 \u7B14\u8BB0\u540C\u6B65 \u2192 \u626B\u63CF\u4E8C\u7EF4\u7801\u3002\u6B64\u7801 5 \u5206\u949F\u540E\u8FC7\u671F\u3002",
  "pair.qrError": "\u65E0\u6CD5\u751F\u6210\u4E8C\u7EF4\u7801\uFF1A{error}",
  "pair.expired": "FlareIns\uFF1A\u914D\u5BF9\u7801\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u91CD\u65B0\u663E\u793A\u4E8C\u7EF4\u7801",
  "pair.expiredShort": "FlareIns\uFF1A\u914D\u5BF9\u7801\u5DF2\u8FC7\u671F",
  "pair.useQr": "FlareIns\uFF1A\u8BF7\u4F7F\u7528\u201C\u663E\u793A\u914D\u5BF9\u4E8C\u7EF4\u7801\u201D\u6765\u914D\u5BF9\u624B\u673A",
  "pair.noAddress": "FlareIns\uFF1A\u672A\u627E\u5230\u5C40\u57DF\u7F51\u5730\u5740\uFF0C\u8BF7\u68C0\u67E5 Wi-Fi \u6216\u7F51\u7EBF\u3002",
  "pair.notListening": "FlareIns\uFF1A\u5C40\u57DF\u7F51\u670D\u52A1\u672A\u76D1\u542C",
  "pair.noVault": "FlareIns\uFF1A\u65E0\u6CD5\u89E3\u6790\u4ED3\u5E93\u8DEF\u5F84",
  "pair.listening": "FlareIns \u5C40\u57DF\u7F51\u670D\u52A1\u5DF2\u76D1\u542C {port}",
  "pair.deviceApproved": "FlareIns \u8BBE\u5907\u5DF2\u6279\u51C6",
  "pair.idle": "\u914D\u5BF9\u5F85\u673A\u4E2D\uFF0C\u8BF7\u663E\u793A\u4E8C\u7EF4\u7801\u8FDE\u63A5\u624B\u673A",
  "pair.serverFailed": "\u5C40\u57DF\u7F51\u670D\u52A1\u542F\u52A8\u5931\u8D25",
  "status.idle": "\u7A7A\u95F2",
  "status.stopped": "\u5DF2\u505C\u6B62",
  "status.waitingWorkspace": "\u7B49\u5F85\u5DE5\u4F5C\u533A",
  "status.stoppedReason": "\u5DF2\u505C\u6B62\uFF1A{reason}",
  "status.listening": "\u6B63\u5728\u76D1\u542C {port}",
  "status.serverError": "\u670D\u52A1\u9519\u8BEF\uFF1A{error}",
  "error.failedTo": "FlareIns\uFF1A{action}\u5931\u8D25\uFF1A{message}",
  "error.saveSettings": "FlareIns\uFF1A\u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25\uFF1A{message}",
  "error.savePaired": "\u4FDD\u5B58\u914D\u5BF9\u8BBE\u5907",
  "settings.pairPhone": "\u914D\u5BF9\u624B\u673A",
  "settings.pairDesc": "\u663E\u793A\u4E8C\u7EF4\u7801\u3002\u5728 FlareIns \u2192 \u7B14\u8BB0\u540C\u6B65\u4E2D\u626B\u63CF\uFF0C5 \u5206\u949F\u540E\u8FC7\u671F\u3002",
  "settings.showQr": "\u663E\u793A\u914D\u5BF9\u4E8C\u7EF4\u7801",
  "settings.deviceName": "\u8BBE\u5907\u540D\u79F0",
  "settings.deviceNameDesc": "\u624B\u673A\u5728\u9644\u8FD1\u8BBE\u5907\u53D1\u73B0\u65F6\u770B\u5230\u7684\u540D\u79F0\u3002",
  "settings.hostname": "\u7535\u8111\u4E3B\u673A\u540D",
  "settings.autoStart": "\u542F\u52A8\u65F6\u81EA\u52A8\u8FD0\u884C",
  "settings.autoStartDesc": "Obsidian \u6253\u5F00\u65F6\u542F\u52A8\u5C40\u57DF\u7F51\u670D\u52A1\uFF0C\u5305\u62EC\u4E8C\u7EF4\u7801\u914D\u5BF9\u540E\u3002",
  "settings.history": "\u540C\u6B65\u6062\u590D\u5386\u53F2",
  "settings.historyDesc": "\u4E0E\u5DF2\u914D\u5BF9\u624B\u673A\u5171\u4EAB\u6709\u754C\u9875\u9762\u5FEB\u7167\uFF0C\u4E0B\u6B21\u8FDE\u63A5\u751F\u6548\u3002",
  "settings.excalidraw": "\u751F\u6210 Excalidraw SVG \u9884\u89C8",
  "settings.excalidrawDesc": "\u5C06\u8F7B\u91CF SVG \u9884\u89C8\u4FDD\u5B58\u5230 attachments/excalidraw-previews\u3002",
  "settings.pairedDevices": "\u5DF2\u914D\u5BF9\u8BBE\u5907",
  "settings.pairedCount": "\u5DF2\u786E\u8BA4 {count} \u53F0\u8BBE\u5907",
  "settings.remove": "\u79FB\u9664",
  "settings.blockedDevices": "\u5DF2\u963B\u6B62\u8BBE\u5907",
  "settings.blockedDesc": "\u88AB\u79FB\u9664\u7684\u8BBE\u5907\u9700\u8981\u91CD\u65B0\u626B\u63CF\u4E8C\u7EF4\u7801\u914D\u5BF9\u3002",
  "settings.unblock": "\u89E3\u9664\u963B\u6B62",
  "settings.status": "\u72B6\u6001",
  "tasks.title": "\u4EFB\u52A1",
  "tasks.subtitle": "{open} \u4E2A\u672A\u5B8C\u6210 \xB7 {done} \u4E2A\u5DF2\u5B8C\u6210",
  "tasks.add": "+ \u4EFB\u52A1",
  "tasks.search": "\u641C\u7D22\u4EFB\u52A1\u2026",
  "tasks.open": "\u672A\u5B8C\u6210",
  "tasks.all": "\u5168\u90E8",
  "tasks.done": "\u5DF2\u5B8C\u6210",
  "tasks.emptyTitle": "\u8FD8\u6CA1\u6709\u4EFB\u52A1",
  "tasks.emptyDetail": "\u5728\u8FD9\u91CC\u65B0\u5EFA\uFF0C\u6216\u8BA9\u624B\u673A\u6DFB\u52A0 TODO \u6807\u9898\u3002",
  "tasks.noMatch": "\u6CA1\u6709\u5339\u914D\u7684\u4EFB\u52A1",
  "tasks.noMatchDetail": "\u8BD5\u8BD5\u5176\u4ED6\u641C\u7D22\u6216\u7B5B\u9009\u3002",
  "tasks.overdue": "\u5DF2\u903E\u671F",
  "tasks.today": "\u4ECA\u5929",
  "tasks.upcoming": "\u5373\u5C06\u5230\u6765",
  "tasks.noDate": "\u65E0\u65E5\u671F",
  "tasks.due": "\u622A\u6B62 {date}",
  "tasks.start": "\u5F00\u59CB {date}",
  "tasks.closed": "\u5B8C\u6210\u4E8E {date}",
  "tasks.deleteConfirm": "\u5220\u9664\u201C{title}\u201D\uFF1F",
  "task.newTitle": "\u65B0\u5EFA\u4EFB\u52A1",
  "task.editTitle": "\u7F16\u8F91\u4EFB\u52A1",
  "task.title": "\u6807\u9898",
  "task.priority": "\u4F18\u5148\u7EA7",
  "task.scheduled": "\u8BA1\u5212\u65F6\u95F4",
  "task.deadline": "\u622A\u6B62\u65F6\u95F4",
  "task.tags": "\u6807\u7B7E",
  "task.priorityPlaceholder": "A/B/C",
  "task.datePlaceholder": "YYYY-MM-DD",
  "task.tagsPlaceholder": "\u5BB6\u5EAD, \u5DE5\u4F5C",
  "task.titleRequired": "\u8BF7\u8F93\u5165\u4EFB\u52A1\u6807\u9898",
  "checkins.title": "\u6253\u5361",
  "checkins.subtitle": "\u5C0F\u4E60\u60EF\uFF0C\u770B\u5F97\u89C1\u7684\u8FDB\u5EA6",
  "checkins.add": "+ \u9879\u76EE",
  "checkins.emptyTitle": "\u8FD8\u6CA1\u6709\u6253\u5361\u9879\u76EE",
  "checkins.emptyDetail": "\u65B0\u5EFA\u4E00\u4E2A\u9879\u76EE\uFF0C\u4ECE\u4ECA\u5929\u5F00\u59CB\u6253\u5361\u3002",
  "checkins.total": "\u603B\u8BA1",
  "checkins.currentStreak": "\u5F53\u524D\u8FDE\u7EED",
  "checkins.best": "\u6700\u4F73",
  "checkins.today": "\u4ECA\u5929",
  "checkins.checkinToday": "\u4ECA\u65E5\u6253\u5361",
  "checkins.deleteConfirm": "\u5220\u9664\u6253\u5361\u9879\u76EE\u201C{title}\u201D\uFF1F",
  "checkin.newTitle": "\u65B0\u5EFA\u6253\u5361\u9879\u76EE",
  "checkin.editTitle": "\u7F16\u8F91\u6253\u5361\u9879\u76EE",
  "checkin.title": "\u6807\u9898",
  "checkin.description": "\u63CF\u8FF0",
  "checkin.titleRequired": "\u8BF7\u7ED9\u9879\u76EE\u8D77\u4E2A\u6807\u9898",
  "account.title": "\u8BB0\u8D26",
  "account.subtitle": "{month} \xB7 \u672C\u5730\u8D26\u672C",
  "account.add": "+ \u8BB0\u5F55",
  "account.thisMonth": "\u672C\u6708",
  "account.allTime": "\u7D2F\u8BA1",
  "account.records": "\u8BB0\u5F55",
  "account.emptyTitle": "\u8FD8\u6CA1\u6709\u652F\u51FA\u8BB0\u5F55",
  "account.emptyDetail": "\u5728\u8FD9\u91CC\u6DFB\u52A0\uFF0C\u6216\u7EE7\u7EED\u7528\u624B\u673A\u8BB0\u5F55\uFF0C\u4E24\u8FB9\u4F7F\u7528\u540C\u4E00\u8D26\u672C\u3002",
  "account.categories": "\u5206\u7C7B",
  "account.noRecordsMonth": "\u672C\u6708\u8FD8\u6CA1\u6709\u8BB0\u5F55\u3002",
  "account.lastSixMonths": "\u6700\u8FD1 6 \u4E2A\u6708",
  "account.search": "\u641C\u7D22\u672C\u6708\u8BB0\u5F55\u2026",
  "account.noMatch": "\u6CA1\u6709\u5339\u914D\u7684\u8BB0\u5F55",
  "account.noMatchDetail": "\u8BD5\u8BD5\u5176\u4ED6\u641C\u7D22\u3002",
  "account.amount": "\u91D1\u989D",
  "account.deleteConfirm": "\u5220\u9664 {amount} \xB7 {category}\uFF1F",
  "account.newTitle": "\u6DFB\u52A0\u652F\u51FA",
  "account.editTitle": "\u7F16\u8F91\u652F\u51FA",
  "account.date": "\u65E5\u671F",
  "account.amountLabel": "\u91D1\u989D",
  "account.category": "\u5206\u7C7B",
  "account.note": "\u5907\u6CE8",
  "account.amountRequired": "\u8BF7\u8F93\u5165\u6B63\u6570\u91D1\u989D",
  "account.dateRequired": "\u65E5\u671F\u8BF7\u4F7F\u7528 YYYY-MM-DD"
};
var zhTW = {
  ...zhCN,
  "view.tasks": "\u4EFB\u52D9",
  "view.checkins": "\u6253\u5361",
  "view.accounting": "\u8A18\u5E33",
  "tasks.title": "\u4EFB\u52D9",
  "tasks.emptyTitle": "\u9084\u6C92\u6709\u4EFB\u52D9",
  "tasks.add": "+ \u4EFB\u52D9",
  "tasks.search": "\u641C\u5C0B\u4EFB\u52D9\u2026",
  "tasks.open": "\u672A\u5B8C\u6210",
  "tasks.all": "\u5168\u90E8",
  "tasks.done": "\u5DF2\u5B8C\u6210",
  "tasks.overdue": "\u5DF2\u903E\u671F",
  "tasks.today": "\u4ECA\u5929",
  "tasks.upcoming": "\u5373\u5C07\u5230\u4F86",
  "tasks.noDate": "\u7121\u65E5\u671F",
  "tasks.due": "\u622A\u6B62 {date}",
  "tasks.start": "\u958B\u59CB {date}",
  "tasks.closed": "\u5B8C\u6210\u65BC {date}",
  "task.newTitle": "\u65B0\u589E\u4EFB\u52D9",
  "task.editTitle": "\u7DE8\u8F2F\u4EFB\u52D9",
  "account.title": "\u8A18\u5E33",
  "account.subtitle": "{month} \xB7 \u672C\u6A5F\u5E33\u672C",
  "account.thisMonth": "\u672C\u6708",
  "account.allTime": "\u7D2F\u8A08",
  "account.records": "\u8A18\u9304",
  "account.categories": "\u5206\u985E",
  "account.lastSixMonths": "\u6700\u8FD1 6 \u500B\u6708",
  "account.amountLabel": "\u91D1\u984D",
  "account.note": "\u5099\u8A3B",
  "checkins.subtitle": "\u5C0F\u7FD2\u6163\uFF0C\u770B\u5F97\u898B\u7684\u9032\u5EA6",
  "checkins.currentStreak": "\u76EE\u524D\u9023\u7E8C",
  "checkins.best": "\u6700\u4F73",
  "checkins.checkinToday": "\u4ECA\u65E5\u6253\u5361"
};
var ja = {
  ...en,
  "view.tasks": "\u30BF\u30B9\u30AF",
  "view.checkins": "\u30C1\u30A7\u30C3\u30AF\u30A4\u30F3",
  "view.accounting": "\u5BB6\u8A08\u7C3F",
  "tasks.title": "\u30BF\u30B9\u30AF",
  "tasks.subtitle": "\u672A\u5B8C\u4E86 {open} \xB7 \u5B8C\u4E86 {done}",
  "tasks.add": "+ \u30BF\u30B9\u30AF",
  "tasks.search": "\u30BF\u30B9\u30AF\u3092\u691C\u7D22\u2026",
  "tasks.open": "\u672A\u5B8C\u4E86",
  "tasks.all": "\u3059\u3079\u3066",
  "tasks.done": "\u5B8C\u4E86",
  "tasks.emptyTitle": "\u30BF\u30B9\u30AF\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
  "tasks.emptyDetail": "\u3053\u3053\u3067\u4F5C\u6210\u3059\u308B\u304B\u3001\u30B9\u30DE\u30DB\u304B\u3089 TODO \u3092\u8FFD\u52A0\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "tasks.noMatch": "\u4E00\u81F4\u3059\u308B\u30BF\u30B9\u30AF\u304C\u3042\u308A\u307E\u305B\u3093",
  "tasks.noMatchDetail": "\u691C\u7D22\u3084\u30D5\u30A3\u30EB\u30BF\u30FC\u3092\u5909\u3048\u3066\u304F\u3060\u3055\u3044\u3002",
  "tasks.overdue": "\u671F\u9650\u5207\u308C",
  "tasks.today": "\u4ECA\u65E5",
  "tasks.upcoming": "\u4ECA\u5F8C",
  "tasks.noDate": "\u65E5\u4ED8\u306A\u3057",
  "tasks.due": "\u671F\u9650 {date}",
  "tasks.start": "\u958B\u59CB {date}",
  "tasks.closed": "\u5B8C\u4E86 {date}",
  "task.newTitle": "\u65B0\u3057\u3044\u30BF\u30B9\u30AF",
  "task.editTitle": "\u30BF\u30B9\u30AF\u3092\u7DE8\u96C6",
  "task.title": "\u30BF\u30A4\u30C8\u30EB",
  "task.priority": "\u512A\u5148\u5EA6",
  "task.scheduled": "\u958B\u59CB\u65E5",
  "task.deadline": "\u671F\u9650",
  "task.tags": "\u30BF\u30B0",
  "checkins.title": "\u30C1\u30A7\u30C3\u30AF\u30A4\u30F3",
  "checkins.subtitle": "\u5C0F\u3055\u306A\u7FD2\u6163\u3092\u53EF\u8996\u5316",
  "checkins.add": "+ \u30D7\u30ED\u30B8\u30A7\u30AF\u30C8",
  "checkins.emptyTitle": "\u30C1\u30A7\u30C3\u30AF\u30A4\u30F3\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
  "checkins.emptyDetail": "\u4F5C\u6210\u3057\u3066\u4ECA\u65E5\u304B\u3089\u8A18\u9332\u3057\u307E\u3057\u3087\u3046\u3002",
  "checkins.total": "\u5408\u8A08",
  "checkins.currentStreak": "\u9023\u7D9A",
  "checkins.best": "\u6700\u9AD8",
  "checkins.today": "\u4ECA\u65E5",
  "checkins.checkinToday": "\u4ECA\u65E5\u30C1\u30A7\u30C3\u30AF\u30A4\u30F3",
  "account.title": "\u5BB6\u8A08\u7C3F",
  "account.subtitle": "{month} \xB7 \u30ED\u30FC\u30AB\u30EB\u5E33\u7C3F",
  "account.add": "+ \u8A18\u9332",
  "account.thisMonth": "\u4ECA\u6708",
  "account.allTime": "\u7D2F\u8A08",
  "account.records": "\u8A18\u9332",
  "account.categories": "\u30AB\u30C6\u30B4\u30EA",
  "account.lastSixMonths": "\u76F4\u8FD16\u304B\u6708",
  "account.search": "\u4ECA\u6708\u3092\u691C\u7D22\u2026",
  "account.date": "\u65E5\u4ED8",
  "account.amountLabel": "\u91D1\u984D",
  "account.category": "\u30AB\u30C6\u30B4\u30EA",
  "account.note": "\u30E1\u30E2",
  "common.edit": "\u7DE8\u96C6",
  "common.delete": "\u524A\u9664",
  "common.save": "\u4FDD\u5B58",
  "common.close": "\u9589\u3058\u308B"
};
var de = {
  ...en,
  "view.tasks": "Aufgaben",
  "view.checkins": "Check-ins",
  "view.accounting": "Buchhaltung",
  "tasks.title": "Aufgaben",
  "tasks.subtitle": "{open} offen \xB7 {done} erledigt",
  "tasks.add": "+ Aufgabe",
  "tasks.search": "Aufgaben suchen\u2026",
  "tasks.open": "Offen",
  "tasks.all": "Alle",
  "tasks.done": "Erledigt",
  "tasks.emptyTitle": "Noch keine Aufgaben",
  "tasks.emptyDetail": "Hier anlegen oder vom Handy ein TODO hinzuf\xFCgen.",
  "tasks.noMatch": "Keine Aufgaben gefunden",
  "tasks.noMatchDetail": "Andere Suche oder Filter versuchen.",
  "tasks.overdue": "\xDCberf\xE4llig",
  "tasks.today": "Heute",
  "tasks.upcoming": "Demn\xE4chst",
  "tasks.noDate": "Ohne Datum",
  "tasks.due": "F\xE4llig {date}",
  "tasks.start": "Start {date}",
  "tasks.closed": "Abgeschlossen {date}",
  "task.newTitle": "Neue Aufgabe",
  "task.editTitle": "Aufgabe bearbeiten",
  "task.title": "Titel",
  "task.priority": "Priorit\xE4t",
  "task.scheduled": "Geplant",
  "task.deadline": "F\xE4llig",
  "task.tags": "Tags",
  "checkins.title": "Check-ins",
  "checkins.subtitle": "Kleine Gewohnheiten, sichtbarer Fortschritt",
  "checkins.add": "+ Projekt",
  "checkins.emptyTitle": "Noch keine Check-in-Projekte",
  "checkins.emptyDetail": "Projekt anlegen und heute starten.",
  "checkins.total": "Gesamt",
  "checkins.currentStreak": "Aktuelle Serie",
  "checkins.best": "Bestwert",
  "checkins.today": "Heute",
  "checkins.checkinToday": "Heute einchecken",
  "account.title": "Buchhaltung",
  "account.subtitle": "{month} \xB7 lokales Buch",
  "account.add": "+ Eintrag",
  "account.thisMonth": "Dieser Monat",
  "account.allTime": "Gesamt",
  "account.records": "Eintr\xE4ge",
  "account.categories": "Kategorien",
  "account.lastSixMonths": "Letzte 6 Monate",
  "account.search": "Diesen Monat suchen\u2026",
  "account.date": "Datum",
  "account.amountLabel": "Betrag",
  "account.category": "Kategorie",
  "account.note": "Notiz",
  "common.edit": "Bearbeiten",
  "common.delete": "L\xF6schen",
  "common.save": "Speichern",
  "common.close": "Schlie\xDFen"
};
var es = {
  ...en,
  "view.tasks": "Tareas",
  "view.checkins": "Registros",
  "view.accounting": "Contabilidad",
  "tasks.title": "Tareas",
  "tasks.subtitle": "{open} abiertas \xB7 {done} hechas",
  "tasks.add": "+ Tarea",
  "tasks.search": "Buscar tareas\u2026",
  "tasks.open": "Abiertas",
  "tasks.all": "Todas",
  "tasks.done": "Hechas",
  "tasks.emptyTitle": "A\xFAn no hay tareas",
  "tasks.emptyDetail": "Crea una aqu\xED o a\xF1ade un TODO desde el m\xF3vil.",
  "tasks.noMatch": "No hay tareas coincidentes",
  "tasks.noMatchDetail": "Prueba otra b\xFAsqueda o filtro.",
  "tasks.overdue": "Vencidas",
  "tasks.today": "Hoy",
  "tasks.upcoming": "Pr\xF3ximas",
  "tasks.noDate": "Sin fecha",
  "tasks.due": "Vence {date}",
  "tasks.start": "Inicio {date}",
  "tasks.closed": "Cerrada {date}",
  "task.newTitle": "Nueva tarea",
  "task.editTitle": "Editar tarea",
  "task.title": "T\xEDtulo",
  "task.priority": "Prioridad",
  "task.scheduled": "Programada",
  "task.deadline": "Fecha l\xEDmite",
  "task.tags": "Etiquetas",
  "checkins.title": "Registros",
  "checkins.subtitle": "Peque\xF1os h\xE1bitos, progreso visible",
  "checkins.add": "+ Proyecto",
  "checkins.emptyTitle": "A\xFAn no hay proyectos",
  "checkins.emptyDetail": "Crea uno y empieza hoy.",
  "checkins.total": "Total",
  "checkins.currentStreak": "Racha actual",
  "checkins.best": "Mejor",
  "checkins.today": "Hoy",
  "checkins.checkinToday": "Registrar hoy",
  "account.title": "Contabilidad",
  "account.subtitle": "{month} \xB7 libro local",
  "account.add": "+ Registro",
  "account.thisMonth": "Este mes",
  "account.allTime": "Total",
  "account.records": "Registros",
  "account.categories": "Categor\xEDas",
  "account.lastSixMonths": "\xDAltimos 6 meses",
  "account.search": "Buscar este mes\u2026",
  "account.date": "Fecha",
  "account.amountLabel": "Importe",
  "account.category": "Categor\xEDa",
  "account.note": "Nota",
  "common.edit": "Editar",
  "common.delete": "Eliminar",
  "common.save": "Guardar",
  "common.close": "Cerrar"
};
var fr = {
  ...en,
  "view.tasks": "T\xE2ches",
  "view.checkins": "Suivis",
  "view.accounting": "Comptabilit\xE9",
  "tasks.title": "T\xE2ches",
  "tasks.subtitle": "{open} ouvertes \xB7 {done} termin\xE9es",
  "tasks.add": "+ T\xE2che",
  "tasks.search": "Rechercher des t\xE2ches\u2026",
  "tasks.open": "Ouvertes",
  "tasks.all": "Toutes",
  "tasks.done": "Termin\xE9es",
  "tasks.emptyTitle": "Aucune t\xE2che pour l'instant",
  "tasks.emptyDetail": "Cr\xE9ez-en une ici ou ajoutez un TODO depuis le t\xE9l\xE9phone.",
  "tasks.noMatch": "Aucune t\xE2che correspondante",
  "tasks.noMatchDetail": "Essayez une autre recherche ou un autre filtre.",
  "tasks.overdue": "En retard",
  "tasks.today": "Aujourd'hui",
  "tasks.upcoming": "\xC0 venir",
  "tasks.noDate": "Sans date",
  "tasks.due": "\xC9ch\xE9ance {date}",
  "tasks.start": "D\xE9but {date}",
  "tasks.closed": "Termin\xE9e {date}",
  "task.newTitle": "Nouvelle t\xE2che",
  "task.editTitle": "Modifier la t\xE2che",
  "task.title": "Titre",
  "task.priority": "Priorit\xE9",
  "task.scheduled": "Planifi\xE9e",
  "task.deadline": "\xC9ch\xE9ance",
  "task.tags": "\xC9tiquettes",
  "checkins.title": "Suivis",
  "checkins.subtitle": "Petites habitudes, progr\xE8s visibles",
  "checkins.add": "+ Projet",
  "checkins.emptyTitle": "Aucun projet de suivi",
  "checkins.emptyDetail": "Cr\xE9ez-en un et commencez aujourd'hui.",
  "checkins.total": "Total",
  "checkins.currentStreak": "S\xE9rie actuelle",
  "checkins.best": "Record",
  "checkins.today": "Aujourd'hui",
  "checkins.checkinToday": "Valider aujourd'hui",
  "account.title": "Comptabilit\xE9",
  "account.subtitle": "{month} \xB7 livre local",
  "account.add": "+ Entr\xE9e",
  "account.thisMonth": "Ce mois",
  "account.allTime": "Total",
  "account.records": "Entr\xE9es",
  "account.categories": "Cat\xE9gories",
  "account.lastSixMonths": "6 derniers mois",
  "account.search": "Rechercher ce mois\u2026",
  "account.date": "Date",
  "account.amountLabel": "Montant",
  "account.category": "Cat\xE9gorie",
  "account.note": "Note",
  "common.edit": "Modifier",
  "common.delete": "Supprimer",
  "common.save": "Enregistrer",
  "common.close": "Fermer"
};
var dictionaries = {
  en,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  ja,
  de,
  es,
  fr
};
function normalizeLanguage(value) {
  const raw = value.toLowerCase();
  if (raw.startsWith("zh")) {
    return raw.includes("tw") || raw.includes("hk") || raw.includes("hant") ? "zh-TW" : "zh-CN";
  }
  if (raw.startsWith("ja")) return "ja";
  if (raw.startsWith("de")) return "de";
  if (raw.startsWith("es")) return "es";
  if (raw.startsWith("fr")) return "fr";
  return "en";
}
function detectedLanguage() {
  return normalizeLanguage(typeof navigator !== "undefined" ? navigator.language : "en");
}
var language = detectedLanguage();
var dictionary = dictionaries[language] ?? en;
function setLanguage(value) {
  language = normalizeLanguage(value);
  dictionary = dictionaries[language] ?? en;
}
function t(key, values) {
  let text = dictionary[key] ?? en[key];
  if (values) {
    for (const [name, value] of Object.entries(values)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}

// src/diagnostics.ts
var import_node_fs = require("node:fs");
var import_node_path = require("node:path");
var MAX_LOG_BYTES = 512 * 1024;
var PluginLog = class {
  constructor(vaultRoot, configDir, pluginId) {
    this.vaultRoot = vaultRoot;
    this.configDir = configDir;
    this.pluginId = pluginId;
  }
  write(message) {
    const line = `${(/* @__PURE__ */ new Date()).toISOString()} ${message}`;
    try {
      const base = this.vaultRoot();
      if (!base) return;
      const logPath = (0, import_node_path.join)(base, this.configDir(), "plugins", this.pluginId, "flareins.log");
      try {
        if ((0, import_node_fs.statSync)(logPath).size > MAX_LOG_BYTES) {
          const previous = `${logPath}.1`;
          try {
            (0, import_node_fs.rmSync)(previous, { force: true });
          } catch {
          }
          (0, import_node_fs.renameSync)(logPath, previous);
        }
      } catch {
      }
      (0, import_node_fs.appendFileSync)(logPath, `${line}
`);
    } catch {
    }
  }
};

// src/settings.ts
var import_obsidian2 = require("obsidian");

// src/obsidianCompat.ts
var import_obsidian = require("obsidian");
function markDestructive(button) {
  if ((0, import_obsidian.requireApiVersion)("1.13.0")) {
    button.setDestructive();
    return button;
  }
  button.buttonEl.addClass("mod-warning");
  return button;
}

// src/settingsSchema.ts
var DEFAULT_SETTINGS = {
  deviceName: "",
  syncCode: "",
  autoStart: true,
  syncRecoveryHistory: false,
  generateExcalidrawPreviews: true,
  pairedDevices: [],
  syncCodeIssuedAt: 0,
  syncCodeExpiresAt: 0,
  lanPort: 0,
  blockedDevices: []
};
function isSyncCodeExpired(settings, now = Date.now()) {
  return settings.syncCodeExpiresAt > 0 && now >= settings.syncCodeExpiresAt;
}

// src/settings.ts
var FlareInsSettingTab = class extends import_obsidian2.PluginSettingTab {
  constructor(plugin, host) {
    super(host.app, plugin);
    this.host = host;
  }
  removeStatusListener;
  // Obsidian 1.13+ renders getSettingDefinitions; this override is only the
  // legacy entry point kept for the plugin's 1.7.2 minimum version.
  display() {
    this.render();
  }
  render() {
    this.removeStatusListener?.();
    this.removeStatusListener = void 0;
    this.containerEl.empty();
    this.pairPhoneRow(new import_obsidian2.Setting(this.containerEl));
    this.deviceNameRow(new import_obsidian2.Setting(this.containerEl));
    this.autoStartRow(new import_obsidian2.Setting(this.containerEl));
    this.historyRow(new import_obsidian2.Setting(this.containerEl));
    this.excalidrawRow(new import_obsidian2.Setting(this.containerEl));
    const settings = this.host.getSettings();
    if (settings.pairedDevices.length > 0) {
      new import_obsidian2.Setting(this.containerEl).setName(t("settings.pairedDevices")).setDesc(t("settings.pairedCount", { count: settings.pairedDevices.length }));
      for (const device of settings.pairedDevices) {
        this.pairedDeviceRow(new import_obsidian2.Setting(this.containerEl), device.clientId);
      }
    }
    if (settings.blockedDevices.length > 0) {
      new import_obsidian2.Setting(this.containerEl).setName(t("settings.blockedDevices")).setDesc(t("settings.blockedDesc"));
      for (const id of settings.blockedDevices) {
        this.blockedDeviceRow(new import_obsidian2.Setting(this.containerEl), id);
      }
    }
    this.statusRow(new import_obsidian2.Setting(this.containerEl));
  }
  getSettingDefinitions() {
    const settings = this.host.getSettings();
    const definitions = [
      {
        name: t("settings.pairPhone"),
        desc: t("settings.pairDesc"),
        render: (setting) => {
          this.pairPhoneRow(setting);
        }
      },
      {
        name: t("settings.deviceName"),
        desc: t("settings.deviceNameDesc"),
        render: (setting) => {
          this.deviceNameRow(setting);
        }
      },
      {
        name: t("settings.autoStart"),
        desc: t("settings.autoStartDesc"),
        render: (setting) => {
          this.autoStartRow(setting);
        }
      },
      {
        name: t("settings.history"),
        desc: t("settings.historyDesc"),
        render: (setting) => {
          this.historyRow(setting);
        }
      },
      {
        name: t("settings.excalidraw"),
        desc: t("settings.excalidrawDesc"),
        render: (setting) => {
          this.excalidrawRow(setting);
        }
      }
    ];
    if (settings.pairedDevices.length > 0) {
      definitions.push({
        name: t("settings.pairedDevices"),
        desc: t("settings.pairedCount", { count: settings.pairedDevices.length })
      });
      for (const device of settings.pairedDevices) {
        definitions.push({
          name: device.deviceName,
          desc: device.host,
          render: (setting) => {
            this.pairedDeviceRow(setting, device.clientId);
          }
        });
      }
    }
    if (settings.blockedDevices.length > 0) {
      definitions.push({ name: t("settings.blockedDevices"), desc: t("settings.blockedDesc") });
      for (const id of settings.blockedDevices) {
        definitions.push({
          name: id,
          render: (setting) => {
            this.blockedDeviceRow(setting, id);
          }
        });
      }
    }
    definitions.push({
      name: t("settings.status"),
      desc: this.host.lanStatus(),
      render: (setting) => {
        this.statusRow(setting);
      }
    });
    return definitions;
  }
  hide() {
    this.removeStatusListener?.();
    this.removeStatusListener = void 0;
    super.hide();
  }
  pairPhoneRow(setting) {
    setting.setName(t("settings.pairPhone")).setDesc(t("settings.pairDesc")).addButton(
      (button) => button.setButtonText(t("settings.showQr")).setCta().onClick(() => void this.host.openPairingQr())
    );
  }
  deviceNameRow(setting) {
    const settings = this.host.getSettings();
    setting.setName(t("settings.deviceName")).setDesc(t("settings.deviceNameDesc")).addText(
      (text) => text.setPlaceholder(t("settings.hostname")).setValue(settings.deviceName).onChange((value) => {
        settings.deviceName = value;
        this.host.scheduleSettingsSave(true);
      })
    );
  }
  autoStartRow(setting) {
    const settings = this.host.getSettings();
    setting.setName(t("settings.autoStart")).setDesc(t("settings.autoStartDesc")).addToggle(
      (toggle) => toggle.setValue(settings.autoStart).onChange((value) => {
        settings.autoStart = value;
        void this.host.saveSettings();
      })
    );
  }
  historyRow(setting) {
    const settings = this.host.getSettings();
    setting.setName(t("settings.history")).setDesc(t("settings.historyDesc")).addToggle(
      (toggle) => toggle.setValue(settings.syncRecoveryHistory).onChange((value) => {
        settings.syncRecoveryHistory = value;
        void this.host.saveSettings(true);
      })
    );
  }
  excalidrawRow(setting) {
    const settings = this.host.getSettings();
    setting.setName(t("settings.excalidraw")).setDesc(t("settings.excalidrawDesc")).addToggle(
      (toggle) => toggle.setValue(settings.generateExcalidrawPreviews).onChange((value) => {
        settings.generateExcalidrawPreviews = value;
        void this.host.saveSettings().then(() => {
          if (value) void this.host.refreshExcalidrawPreviews();
        });
      })
    );
  }
  pairedDeviceRow(setting, clientId) {
    const settings = this.host.getSettings();
    const device = settings.pairedDevices.find((item) => item.clientId === clientId);
    if (!device) return;
    setting.setName(device.deviceName).setDesc(device.host).addButton(
      (button) => markDestructive(button.setButtonText(t("settings.remove"))).onClick(async () => {
        const previousDevices = settings.pairedDevices.map((item) => ({ ...item }));
        const previousBlocked = [...settings.blockedDevices];
        settings.pairedDevices = settings.pairedDevices.filter((item) => item.clientId !== clientId);
        settings.blockedDevices = [...previousBlocked, clientId];
        try {
          await this.host.saveSettings(true);
          this.refresh();
        } catch (error) {
          settings.pairedDevices = previousDevices;
          settings.blockedDevices = previousBlocked;
          new import_obsidian2.Notice(`FlareIns: failed to save paired devices: ${String(error.message ?? error)}`);
        }
      })
    );
  }
  blockedDeviceRow(setting, id) {
    const settings = this.host.getSettings();
    setting.setName(id).addButton(
      (button) => button.setButtonText(t("settings.unblock")).onClick(async () => {
        const previousBlocked = [...settings.blockedDevices];
        settings.blockedDevices = settings.blockedDevices.filter((item) => item !== id);
        try {
          await this.host.saveSettings(true);
          this.refresh();
        } catch (error) {
          settings.blockedDevices = previousBlocked;
          new import_obsidian2.Notice(`FlareIns: failed to save blocked devices: ${String(error.message ?? error)}`);
        }
      })
    );
  }
  statusRow(setting) {
    setting.setName(t("settings.status")).setDesc(this.host.lanStatus());
    this.removeStatusListener?.();
    this.removeStatusListener = this.host.onStatusChange((value) => {
      setting.setDesc(value);
    });
  }
  refresh() {
    const updatable = this;
    if (typeof updatable.update === "function") {
      updatable.update.call(this);
      return;
    }
    this.render();
  }
};

// src/settingsStore.ts
var import_node_timers = require("node:timers");

// src/lanProtocolGenerated.ts
var GENERATED_PROTOCOL_VERSION = 1;
var GENERATED_CAPABILITY_ATTACHMENTS = "attachments-v1";
var GENERATED_CAPABILITY_BIDIRECTIONAL = "bidirectional-v1";
var GENERATED_CAPABILITY_DEVICE_CONFIRMATION = "device-confirmation-v1";
var GENERATED_CAPABILITY_HISTORY = "history-v1";
var GENERATED_CAPABILITY_CLOCKS = "clocks-v1";
var GENERATED_CAPABILITY_AAD = "aad-v1";
var GENERATED_CAPABILITY_RENAME = "rename-v1";
var GENERATED_CAPABILITY_CHUNKS = "chunks-v1";
var GENERATED_CAPABILITY_PAIR_KEY = "pair-key-v1";
var GENERATED_CAPABILITY_KEY_ID = "key-id-v1";
var GENERATED_CAPABILITY_REPLAY = "replay-v1";
var GENERATED_CAPABILITY_PAGED_LIST = "paged-list-v1";

// src/protocolFrames.ts
var import_node_crypto = require("node:crypto");
var MIN_FRAME_BYTES = 12 + 16;
var MAX_FRAME_BYTES = 256 * 1024 * 1024;
var KID_FLAG = 2147483648;
var HKDF_SALT = "flareins-lan-v1";
var HKDF_INFO = "session-key";
function sessionKey(syncCode) {
  const derived = (0, import_node_crypto.hkdfSync)(
    "sha256",
    Buffer.from(syncCode, "utf8"),
    Buffer.from(HKDF_SALT, "utf8"),
    Buffer.from(HKDF_INFO, "utf8"),
    32
  );
  return Buffer.from(derived);
}
function codeTag(syncCode) {
  return (0, import_node_crypto.createHmac)("sha256", sessionKey(syncCode)).update(Buffer.from("flareins/pair-tag/v1", "utf8")).digest("base64");
}
function keyId(secret) {
  return `p:${(0, import_node_crypto.createHash)("sha256").update(`flareins-key-id|${secret}`, "utf8").digest("hex").slice(0, 8)}`;
}
function isValidPermanentKey(value) {
  return value.length >= 32 && value.length <= 128 && /^[0-9a-fA-F]+$/.test(value);
}
function challengeResponse(challenge, syncCode) {
  return (0, import_node_crypto.createHash)("sha256").update(Buffer.from(challenge, "utf8")).update(Buffer.from(syncCode, "utf8")).digest("hex");
}
function frameContext() {
  return ["flareins", "frame", String(GENERATED_PROTOCOL_VERSION), "v1"].join("");
}
function sealFrame(message, key, aad, kid) {
  const payload = Buffer.from(JSON.stringify(message), "utf8");
  const nonce = (0, import_node_crypto.randomBytes)(12);
  const cipher = (0, import_node_crypto.createCipheriv)("aes-256-gcm", key, nonce);
  if (aad) cipher.setAAD(Buffer.from(aad, "utf8"));
  const ciphertext = Buffer.concat([cipher.update(payload), cipher.final()]);
  const tag = cipher.getAuthTag();
  const idBytes = kid ? Buffer.from(kid, "utf8") : Buffer.alloc(0);
  if (idBytes.length > 255) throw new Error("invalid key id");
  const combined = Buffer.concat([
    idBytes.length > 0 ? Buffer.from([idBytes.length]) : Buffer.alloc(0),
    idBytes,
    nonce,
    ciphertext,
    tag
  ]);
  if (combined.length > MAX_FRAME_BYTES) {
    throw new Error("outgoing encrypted frame exceeds size limit");
  }
  const length = Buffer.alloc(4);
  length.writeUInt32BE((combined.length | (idBytes.length > 0 ? KID_FLAG : 0)) >>> 0, 0);
  return Buffer.concat([length, combined]);
}
function openFrame(combined, key, aad) {
  if (combined.length < MIN_FRAME_BYTES || combined.length > MAX_FRAME_BYTES) {
    throw new Error("invalid encrypted frame length");
  }
  const nonce = combined.subarray(0, 12);
  const tag = combined.subarray(combined.length - 16);
  const ciphertext = combined.subarray(12, combined.length - 16);
  const decipher = (0, import_node_crypto.createDecipheriv)("aes-256-gcm", key, nonce);
  if (aad) decipher.setAAD(Buffer.from(aad, "utf8"));
  decipher.setAuthTag(tag);
  const payload = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return JSON.parse(payload.toString("utf8"));
}
var FrameDecoder = class {
  constructor(key, maxFrameBytes = MAX_FRAME_BYTES, aad, keyResolver) {
    this.aad = aad;
    this.keyResolver = keyResolver ?? ((kid) => kid ? void 0 : { key, secret: "", kid: "" });
    this.maxFrameBytes = validMaxFrameBytes(maxFrameBytes);
  }
  header = Buffer.alloc(0);
  chunks = [];
  frameBytes = 0;
  frameLength = null;
  maxFrameBytes;
  activeKid;
  keyResolver;
  sequenced = false;
  sequenceDirection = "";
  receiveSequence = 0;
  /** Key id carried by the most recent frame; undefined for legacy frames. */
  get kid() {
    return this.activeKid;
  }
  setKeyResolver(resolver) {
    this.keyResolver = resolver;
  }
  push(chunk) {
    const out = [];
    let offset = 0;
    while (offset < chunk.length) {
      if (this.frameLength === null) {
        const needed2 = 4 - this.header.length;
        const taken2 = Math.min(needed2, chunk.length - offset);
        this.header = this.header.length === 0 ? chunk.subarray(offset, offset + taken2) : Buffer.concat([this.header, chunk.subarray(offset, offset + taken2)]);
        offset += taken2;
        if (this.header.length < 4) break;
        const rawLength = this.header.readUInt32BE(0);
        const hasKid = (rawLength & KID_FLAG) !== 0;
        const length = rawLength & KID_FLAG - 1;
        if (length < MIN_FRAME_BYTES || length > this.maxFrameBytes) {
          throw new Error("invalid encrypted frame length");
        }
        this.frameLength = hasKid ? -length : length;
        this.frameBytes = 0;
        this.chunks = [];
      }
      const target = Math.abs(this.frameLength);
      const needed = target - this.frameBytes;
      const taken = Math.min(needed, chunk.length - offset);
      if (taken <= 0) break;
      this.chunks.push(chunk.subarray(offset, offset + taken));
      this.frameBytes += taken;
      offset += taken;
      if (this.frameBytes < target) break;
      let combined = this.chunks.length === 1 ? this.chunks[0] : Buffer.concat(this.chunks, target);
      let kid;
      if (this.frameLength < 0) {
        const kidLength = combined[0];
        if (kidLength === 0 || combined.length < 1 + kidLength + MIN_FRAME_BYTES) {
          throw new Error("invalid key id frame");
        }
        kid = combined.subarray(1, 1 + kidLength).toString("utf8");
        combined = combined.subarray(1 + kidLength);
      }
      const entry = this.keyResolver(kid);
      if (!entry) throw new Error(kid === void 0 ? "no usable session key" : "unknown key id");
      this.activeKid = kid;
      const frameAad = this.sequenced && this.aad !== void 0 ? `${this.aad}${this.sequenceDirection}${this.receiveSequence}` : this.aad;
      const message = openFrame(combined, entry.key, frameAad);
      if (this.sequenced) this.receiveSequence++;
      out.push(message);
      this.header = Buffer.alloc(0);
      this.chunks = [];
      this.frameBytes = 0;
      this.frameLength = null;
    }
    return out;
  }
  reset() {
    this.header = Buffer.alloc(0);
    this.chunks = [];
    this.frameBytes = 0;
    this.frameLength = null;
  }
  setMaxFrameBytes(maxFrameBytes) {
    this.maxFrameBytes = validMaxFrameBytes(maxFrameBytes);
  }
  setAad(aad) {
    this.aad = aad;
    this.sequenced = false;
  }
  /** Enables replay protection: each frame is bound to a direction and counter. */
  setSequencedAad(aad, direction) {
    this.aad = aad;
    this.sequenceDirection = direction;
    this.receiveSequence = 0;
    this.sequenced = true;
  }
};
function validMaxFrameBytes(value) {
  if (!Number.isSafeInteger(value) || value < MIN_FRAME_BYTES || value > MAX_FRAME_BYTES) {
    throw new Error("invalid maximum frame size");
  }
  return value;
}

// src/protocol.ts
var PROTOCOL_VERSION = GENERATED_PROTOCOL_VERSION;
var SERVICE_TYPE = "_flareins._tcp";
var SERVICE_DOMAIN = "local.";
var CAPABILITY_ATTACHMENTS = GENERATED_CAPABILITY_ATTACHMENTS;
var CAPABILITY_BIDIRECTIONAL = GENERATED_CAPABILITY_BIDIRECTIONAL;
var CAPABILITY_DEVICE_CONFIRMATION = GENERATED_CAPABILITY_DEVICE_CONFIRMATION;
var CAPABILITY_HISTORY = GENERATED_CAPABILITY_HISTORY;
var CAPABILITY_CLOCKS = GENERATED_CAPABILITY_CLOCKS;
var CAPABILITY_AAD = GENERATED_CAPABILITY_AAD;
var CAPABILITY_RENAME = GENERATED_CAPABILITY_RENAME;
var CAPABILITY_CHUNKS = GENERATED_CAPABILITY_CHUNKS;
var CAPABILITY_PAIR_KEY = GENERATED_CAPABILITY_PAIR_KEY;
var CAPABILITY_KEY_ID = GENERATED_CAPABILITY_KEY_ID;
var CAPABILITY_REPLAY = GENERATED_CAPABILITY_REPLAY;
var CAPABILITY_PAGED_LIST = GENERATED_CAPABILITY_PAGED_LIST;

// src/settingsStore.ts
function normalizeSettings(raw) {
  const { port: _legacyPort, ...loaded } = raw ?? {};
  const settings = { ...DEFAULT_SETTINGS, ...loaded };
  settings.deviceName = typeof settings.deviceName === "string" ? settings.deviceName : "";
  settings.syncCode = typeof settings.syncCode === "string" ? settings.syncCode : "";
  settings.autoStart = settings.autoStart === true;
  settings.syncRecoveryHistory = settings.syncRecoveryHistory === true;
  settings.generateExcalidrawPreviews = settings.generateExcalidrawPreviews !== false;
  settings.pairedDevices = Array.isArray(settings.pairedDevices) ? settings.pairedDevices.filter(
    (device) => typeof device?.clientId === "string" && device.clientId.length > 0 && device.clientId.length <= 256 && typeof device.deviceName === "string" && device.deviceName.length <= 256 && typeof device.host === "string" && device.host.length <= 256 && Number.isFinite(device.approvedAt) && device.approvedAt >= 0 && (!device.permanentKey || typeof device.permanentKey === "string" && isValidPermanentKey(device.permanentKey))
  ) : [];
  settings.syncCodeIssuedAt = Number.isFinite(settings.syncCodeIssuedAt) ? settings.syncCodeIssuedAt : 0;
  settings.syncCodeExpiresAt = Number.isFinite(settings.syncCodeExpiresAt) ? settings.syncCodeExpiresAt : 0;
  settings.lanPort = Number.isInteger(settings.lanPort) && settings.lanPort > 0 && settings.lanPort <= 65535 ? settings.lanPort : 0;
  settings.blockedDevices = Array.isArray(settings.blockedDevices) ? settings.blockedDevices.filter((id) => typeof id === "string" && id.length > 0) : [];
  return settings;
}
var SettingsStore = class {
  constructor(host, delayMs = 500) {
    this.host = host;
    this.delayMs = delayMs;
  }
  value = normalizeSettings(void 0);
  timer;
  pendingRestart = false;
  persistQueue = Promise.resolve();
  get settings() {
    return this.value;
  }
  async load() {
    this.value = normalizeSettings(await this.host.loadData());
  }
  /** Debounced save; repeated calls within the delay collapse into one write. */
  scheduleSave(restartLan = false) {
    this.pendingRestart = this.pendingRestart || restartLan;
    if (this.timer !== void 0) (0, import_node_timers.clearTimeout)(this.timer);
    this.timer = (0, import_node_timers.setTimeout)(() => {
      this.timer = void 0;
      const shouldRestart = this.pendingRestart;
      this.pendingRestart = false;
      void this.save(shouldRestart).catch((error) => this.host.onError(error));
    }, this.delayMs);
  }
  async save(restartLan = false) {
    if (restartLan && this.timer !== void 0) {
      (0, import_node_timers.clearTimeout)(this.timer);
      this.timer = void 0;
      this.pendingRestart = false;
    }
    await this.flush();
    if (restartLan) await this.host.restartLan?.();
  }
  /** Writes the current snapshot even when a debounce is still pending. */
  flush() {
    const snapshot = this.snapshot();
    const save = this.persistQueue.then(
      () => this.host.saveData(snapshot),
      () => this.host.saveData(snapshot)
    );
    this.persistQueue = save.catch(() => void 0);
    return save;
  }
  /** Cancels timers on unload; callers still flush explicitly when they care. */
  dispose() {
    if (this.timer !== void 0) (0, import_node_timers.clearTimeout)(this.timer);
    this.timer = void 0;
    this.pendingRestart = false;
  }
  snapshot() {
    return {
      ...this.value,
      pairedDevices: this.value.pairedDevices.map((device) => ({ ...device })),
      blockedDevices: [...this.value.blockedDevices]
    };
  }
};

// src/excalidrawPreview.ts
var import_node_fs3 = __toESM(require("node:fs"));
var import_node_path3 = __toESM(require("node:path"));

// src/boundedLz.ts
var BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
var BASE64_VALUES = /* @__PURE__ */ new Map();
for (let index = 0; index < BASE64_ALPHABET.length; index++) {
  BASE64_VALUES.set(BASE64_ALPHABET[index], index);
}
function decompressFromBase64Bounded(input, maxOutputChars) {
  if (input === "") return null;
  if (!Number.isSafeInteger(maxOutputChars) || maxOutputChars < 1) {
    throw new Error("invalid decompression limit");
  }
  return decompress(
    input.length,
    32,
    (index) => {
      const value = BASE64_VALUES.get(input.charAt(index));
      if (value === void 0) throw new Error("invalid LZString base64 input");
      return value;
    },
    maxOutputChars
  );
}
function decompress(length, resetValue, getNextValue, maxOutputChars) {
  const dictionary2 = [];
  const result = [];
  const data = { val: getNextValue(0), position: resetValue, index: 1 };
  let outputLength = 0;
  let enlargeIn = 4;
  let dictSize = 4;
  let numBits = 3;
  let w = "";
  let entry = "";
  const push = (value) => {
    if (outputLength + value.length > maxOutputChars) {
      throw new Error("decompressed data exceeds limit");
    }
    result.push(value);
    outputLength += value.length;
  };
  const readBits = (count) => {
    let value = 0;
    let power = 1;
    const maxpower = Math.pow(2, count);
    while (power !== maxpower) {
      const bit = data.val & data.position;
      data.position >>= 1;
      if (data.position === 0) {
        data.position = resetValue;
        data.val = getNextValue(data.index++);
      }
      value |= (bit > 0 ? 1 : 0) * power;
      power <<= 1;
    }
    return value;
  };
  for (let index = 0; index < 3; index++) dictionary2[index] = String(index);
  let code;
  switch (code = readBits(2)) {
    case 0:
      w = String.fromCharCode(readBits(8));
      break;
    case 1:
      w = String.fromCharCode(readBits(16));
      break;
    case 2:
      return "";
    default:
      return null;
  }
  dictionary2[3] = w;
  push(w);
  while (true) {
    if (data.index > length) return null;
    code = readBits(numBits);
    switch (code) {
      case 0:
        dictionary2[dictSize++] = String.fromCharCode(readBits(8));
        code = dictSize - 1;
        enlargeIn--;
        break;
      case 1:
        dictionary2[dictSize++] = String.fromCharCode(readBits(16));
        code = dictSize - 1;
        enlargeIn--;
        break;
      case 2:
        return result.join("");
    }
    if (enlargeIn === 0) {
      enlargeIn = Math.pow(2, numBits);
      numBits++;
    }
    if (dictionary2[code] !== void 0) {
      entry = dictionary2[code];
    } else if (code === dictSize) {
      entry = w + w.charAt(0);
    } else {
      return null;
    }
    push(entry);
    dictionary2[dictSize++] = w + entry.charAt(0);
    enlargeIn--;
    w = entry;
    if (enlargeIn === 0) {
      enlargeIn = Math.pow(2, numBits);
      numBits++;
    }
  }
}

// src/pathSafety.ts
var import_node_fs2 = __toESM(require("node:fs"));
var import_node_path2 = __toESM(require("node:path"));
function assertPathInside(root, target, label) {
  const relative = import_node_path2.default.relative(import_node_path2.default.resolve(root), import_node_path2.default.resolve(target));
  if (relative === ".." || relative.startsWith(`..${import_node_path2.default.sep}`) || import_node_path2.default.isAbsolute(relative)) {
    throw new Error(`${label} path outside vault`);
  }
}
function assertNoSymbolicLinks(root, target, label) {
  assertPathInside(root, target, label);
  const base = import_node_path2.default.resolve(root);
  const relative = import_node_path2.default.relative(base, import_node_path2.default.resolve(target));
  let cursor = base;
  for (const part of relative.split(import_node_path2.default.sep).filter(Boolean)) {
    cursor = import_node_path2.default.join(cursor, part);
    let stat;
    try {
      stat = import_node_fs2.default.lstatSync(cursor);
    } catch (error) {
      if (isMissing(error)) break;
      throw error;
    }
    if (stat.isSymbolicLink()) throw new Error(`${label} path contains a symbolic link`);
  }
}
function ensureSafeDirectory(root, directory, label = "storage") {
  assertNoSymbolicLinks(root, directory, label);
  import_node_fs2.default.mkdirSync(directory, { recursive: true });
  assertNoSymbolicLinks(root, directory, label);
}
function safeExistingDirectory(root, directory, label = "storage") {
  let stat;
  try {
    stat = import_node_fs2.default.lstatSync(directory);
  } catch (error) {
    if (isMissing(error)) return false;
    throw error;
  }
  assertNoSymbolicLinks(root, directory, label);
  if (!stat.isDirectory()) throw new Error(`${label} path is not a directory`);
  return true;
}
function assertRegularFile(root, file, label = "storage") {
  assertNoSymbolicLinks(root, file, label);
  const stat = import_node_fs2.default.lstatSync(file);
  if (!stat.isFile()) throw new Error(`${label} path is not a regular file`);
  return stat;
}
function replaceFileSync(source, target) {
  try {
    import_node_fs2.default.renameSync(source, target);
    return;
  } catch (originalError) {
    let targetStat;
    try {
      targetStat = import_node_fs2.default.lstatSync(target);
    } catch (error) {
      if (isMissing(error)) throw originalError;
      throw error;
    }
    if (!targetStat.isFile()) throw originalError;
    const backup = import_node_path2.default.join(
      import_node_path2.default.dirname(target),
      `.flareins-replace-${Date.now()}-${Math.random().toString(16).slice(2)}.bak`
    );
    import_node_fs2.default.renameSync(target, backup);
    try {
      import_node_fs2.default.renameSync(source, target);
    } catch (error) {
      try {
        import_node_fs2.default.renameSync(backup, target);
      } catch {
      }
      throw error;
    }
    try {
      import_node_fs2.default.unlinkSync(backup);
    } catch {
    }
  }
}
function isMissing(error) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}

// src/excalidrawPreview.ts
var DRAWING_BLOCK = /```(compressed-json|json)\s*\n([\s\S]*?)\n```/i;
var MAX_SOURCE_BYTES = 20 * 1024 * 1024;
var MAX_COMPRESSED_BYTES = 8 * 1024 * 1024;
var MAX_ELEMENTS = 1e4;
var MAX_TOTAL_POINTS = 2e5;
var MAX_SVG_BYTES = 32 * 1024 * 1024;
var MAX_EMBEDDED_IMAGE_CHARS = 8 * 1024 * 1024;
var MAX_TOTAL_EMBEDDED_IMAGE_CHARS = 16 * 1024 * 1024;
var MAX_COORDINATE = 1e6;
var SAFE_IMAGE_DATA_URL = /^data:image\/(?:png|jpe?g|gif|webp|avif|bmp);base64,/i;
var ExcalidrawPreviewGenerator = class {
  constructor(vaultRoot) {
    this.vaultRoot = vaultRoot;
  }
  async generate(relativePath, content) {
    if (!isExcalidrawPath(relativePath)) return null;
    if (Buffer.byteLength(content, "utf8") > MAX_SOURCE_BYTES) {
      throw new Error("Excalidraw file exceeds preview size limit");
    }
    const match = DRAWING_BLOCK.exec(content);
    if (!match) return null;
    const encoding = match[1].toLowerCase();
    const raw = match[2].replace(/\s+/g, "");
    if (Buffer.byteLength(raw, "utf8") > MAX_COMPRESSED_BYTES) {
      throw new Error("Excalidraw compressed scene exceeds size limit");
    }
    const json = encoding === "json" ? match[2].trim() : decompressFromBase64Bounded(raw, MAX_SOURCE_BYTES);
    if (!json) throw new Error("cannot decompress Excalidraw drawing");
    if (Buffer.byteLength(json, "utf8") > MAX_SOURCE_BYTES) {
      throw new Error("Excalidraw scene exceeds preview size limit");
    }
    const scene = JSON.parse(json);
    if ((scene.elements?.length ?? 0) > MAX_ELEMENTS) {
      throw new Error("Excalidraw scene contains too many elements");
    }
    let totalPoints = 0;
    for (const element of scene.elements ?? []) {
      totalPoints += Array.isArray(element.points) ? element.points.length : 0;
      if (totalPoints > MAX_TOTAL_POINTS) {
        throw new Error("Excalidraw scene contains too many points");
      }
    }
    const svg = renderScene(scene);
    if (Buffer.byteLength(svg, "utf8") > MAX_SVG_BYTES) {
      throw new Error("Excalidraw preview exceeds output size limit");
    }
    const previewPath = previewPathFor(relativePath);
    const absolute = this.resolve(previewPath);
    ensureSafeDirectory(this.vaultRoot, import_node_path3.default.dirname(absolute), "preview");
    if (import_node_fs3.default.existsSync(absolute) && import_node_fs3.default.readFileSync(absolute, "utf8") === svg) return previewPath;
    const temporary = `${absolute}.${Date.now()}.tmp`;
    try {
      import_node_fs3.default.writeFileSync(temporary, svg, "utf8");
      replaceFileSync(temporary, absolute);
    } catch (error) {
      try {
        import_node_fs3.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
    return previewPath;
  }
  async delete(relativePath) {
    if (!isExcalidrawPath(relativePath)) return;
    try {
      const preview = this.resolve(previewPathFor(relativePath));
      await import_node_fs3.default.promises.unlink(preview);
    } catch {
    }
  }
  resolve(relative) {
    const root = import_node_path3.default.resolve(this.vaultRoot);
    const absolute = import_node_path3.default.resolve(root, relative);
    assertNoSymbolicLinks(root, absolute, "preview");
    return absolute;
  }
};
function previewPathFor(sourcePath) {
  const normalized = sourcePath.replace(/\\/g, "/").replace(/^\/+/, "");
  const parts = normalized.split("/");
  if (!isExcalidrawPath(normalized) || parts.some((part) => part === ".." || part === ".")) {
    throw new Error("invalid Excalidraw path");
  }
  return `attachments/excalidraw-previews/${normalized.replace(/\.excalidraw\.md$/i, ".svg")}`;
}
function isExcalidrawPath(value) {
  return value.toLowerCase().endsWith(".excalidraw.md");
}
function renderScene(scene) {
  const elements = (scene.elements ?? []).filter((element) => !element.isDeleted);
  const bounds = sceneBounds(elements);
  const padding = 24;
  const width = Math.max(320, bounds.maxX - bounds.minX + padding * 2);
  const height = Math.max(180, bounds.maxY - bounds.minY + padding * 2);
  const background = safeColor(scene.appState?.viewBackgroundColor, "#ffffff");
  const budget = { embeddedImageChars: MAX_TOTAL_EMBEDDED_IMAGE_CHARS };
  const body = elements.map((element) => renderElement(element, scene.files ?? {}, budget)).join("");
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(width)}" height="${Math.ceil(height)}" `,
    `viewBox="${bounds.minX - padding} ${bounds.minY - padding} ${width} ${height}">`,
    `<defs>`,
    `<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke"/></marker>`,
    `</defs>`,
    `<rect x="${bounds.minX - padding}" y="${bounds.minY - padding}" width="${width}" height="${height}" fill="${background}"/>`,
    body,
    `</svg>`
  ].join("");
}
function renderElement(element, files, budget) {
  const width = positive(element.width);
  const height = positive(element.height);
  if (width <= 0 || height <= 0) {
    if (element.type === "line" || element.type === "arrow" || element.type === "freedraw") {
      return renderLinear(element);
    }
    if (element.type === "text" && element.text) return renderText(element);
    return "";
  }
  const x = finite(element.x);
  const y = finite(element.y);
  const angle = finite(element.angle);
  const degrees = angle * 180 / Math.PI;
  const transform = angle === 0 ? "" : ` transform="rotate(${degrees} ${x + width / 2} ${y + height / 2})"`;
  const style = commonStyle(element);
  const opacity = ` opacity="${clamp(finite(element.opacity, 100), 0, 100) / 100}"`;
  switch (element.type) {
    case "rectangle":
      return `<rect x="${x}" y="${y}" width="${width}" height="${height}"${style}${opacity}${transform}/>`;
    case "diamond": {
      const points = [
        `${x + width / 2},${y}`,
        `${x + width},${y + height / 2}`,
        `${x + width / 2},${y + height}`,
        `${x},${y + height / 2}`
      ].join(" ");
      return `<polygon points="${points}"${style}${opacity}${transform}/>`;
    }
    case "ellipse":
      return `<ellipse cx="${x + width / 2}" cy="${y + height / 2}" rx="${width / 2}" ry="${height / 2}"${style}${opacity}${transform}/>`;
    case "image": {
      const dataUrl = element.fileId ? files[element.fileId]?.dataURL : void 0;
      if (!dataUrl || dataUrl.length > MAX_EMBEDDED_IMAGE_CHARS || dataUrl.length > budget.embeddedImageChars || !SAFE_IMAGE_DATA_URL.test(dataUrl)) {
        return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#f3f3f3" stroke="#999"${opacity}${transform}/>`;
      }
      budget.embeddedImageChars -= dataUrl.length;
      return `<image x="${x}" y="${y}" width="${width}" height="${height}" href="${escapeXml(dataUrl)}" preserveAspectRatio="xMidYMid meet"${opacity}${transform}/>`;
    }
    case "text":
      return renderText(element);
    case "line":
    case "arrow":
    case "freedraw":
      return renderLinear(element);
    default:
      return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="none" stroke="#999" stroke-dasharray="4 4"${opacity}${transform}/>`;
  }
}
function renderText(element) {
  const text = element.text ?? "";
  if (!text) return "";
  const x = finite(element.x);
  const y = finite(element.y);
  const fontSize = clamp(positive(element.fontSize) || 16, 8, 512);
  const anchor = element.textAlign === "center" ? "middle" : element.textAlign === "right" ? "end" : "start";
  const anchorX = element.textAlign === "center" ? positive(element.width) / 2 : element.textAlign === "right" ? positive(element.width) : 0;
  const angle = finite(element.angle);
  const transform = `translate(${x} ${y})${angle === 0 ? "" : ` rotate(${angle * 180 / Math.PI} ${positive(element.width) / 2} ${positive(element.height) / 2})`}`;
  const lines = text.split("\n");
  const tspans = lines.map(
    (line, index) => `<tspan x="${anchorX}" dy="${index === 0 ? fontSize : fontSize * 1.25}">${escapeXml(line)}</tspan>`
  ).join("");
  const color = safeColor(element.strokeColor, "#1e1e1e");
  const opacity = clamp(finite(element.opacity, 100), 0, 100) / 100;
  return `<text transform="${transform}" font-family="Segoe UI, sans-serif" font-size="${fontSize}" text-anchor="${anchor}" fill="${color}" opacity="${opacity}">${tspans}</text>`;
}
function renderLinear(element) {
  const points = (element.points ?? []).filter((point) => point.length >= 2);
  if (points.length < 2) return "";
  const x = finite(element.x);
  const y = finite(element.y);
  const angle = finite(element.angle);
  const transform = `translate(${x} ${y})${angle === 0 ? "" : ` rotate(${angle * 180 / Math.PI} ${positive(element.width) / 2} ${positive(element.height) / 2})`}`;
  const color = safeColor(element.strokeColor, "#1e1e1e");
  const width = clamp(positive(element.strokeWidth) || 2, 1, 64);
  const opacity = clamp(finite(element.opacity, 100), 0, 100) / 100;
  const dash = element.strokeStyle === "dashed" ? ` stroke-dasharray="8 6"` : element.strokeStyle === "dotted" ? ` stroke-dasharray="2 4"` : "";
  const marker = element.type === "arrow" ? ` marker-end="url(#arrow)"` : "";
  const pathPoints = points.map((point) => `${finite(point[0])},${finite(point[1])}`).join(" ");
  return `<polyline transform="${transform}" points="${pathPoints}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${dash}${marker} opacity="${opacity}"/>`;
}
function commonStyle(element) {
  const fill = element.backgroundColor === "transparent" || !element.backgroundColor ? "none" : safeColor(element.backgroundColor, "none");
  const stroke = safeColor(element.strokeColor, "#1e1e1e");
  const strokeWidth = clamp(positive(element.strokeWidth) || 2, 1, 64);
  const dash = element.strokeStyle === "dashed" ? ` stroke-dasharray="8 6"` : element.strokeStyle === "dotted" ? ` stroke-dasharray="2 4"` : "";
  return ` fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"${dash}`;
}
function sceneBounds(elements) {
  if (elements.length === 0) return { minX: 0, minY: 0, maxX: 320, maxY: 180 };
  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  for (const element of elements) {
    const x = finite(element.x);
    const y = finite(element.y);
    const width = positive(element.width);
    const height = positive(element.height);
    const angle = finite(element.angle);
    const centerX = x + width / 2;
    const centerY = y + height / 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const corners = [
      [x, y],
      [x + width, y],
      [x + width, y + height],
      [x, y + height]
    ].map(([pointX, pointY]) => {
      const dx = pointX - centerX;
      const dy = pointY - centerY;
      return [
        centerX + dx * cos - dy * sin,
        centerY + dx * sin + dy * cos
      ];
    });
    for (const [cornerX, cornerY] of corners) {
      minX = Math.min(minX, cornerX);
      minY = Math.min(minY, cornerY);
      maxX = Math.max(maxX, cornerX);
      maxY = Math.max(maxY, cornerY);
    }
  }
  if (!Number.isFinite(minX)) return { minX: 0, minY: 0, maxX: 320, maxY: 180 };
  return { minX, minY, maxX: Math.max(maxX, minX + 1), maxY: Math.max(maxY, minY + 1) };
}
function safeColor(value, fallback) {
  return value && /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value) ? value : fallback;
}
function positive(value) {
  return Number.isFinite(value) && Number(value) > 0 ? Math.min(MAX_COORDINATE, Number(value)) : 0;
}
function finite(value, fallback = 0) {
  return Number.isFinite(value) ? Math.max(-MAX_COORDINATE, Math.min(MAX_COORDINATE, Number(value))) : fallback;
}
function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function stripControlCharacters(value) {
  let cleaned = "";
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    if (code <= 8 || code === 11 || code === 12 || code >= 14 && code <= 31) continue;
    cleaned += character;
  }
  return cleaned;
}
function escapeXml(value) {
  return stripControlCharacters(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

// src/vaultWalk.ts
var import_node_fs4 = __toESM(require("node:fs"));
var import_node_path4 = __toESM(require("node:path"));
function listVaultFiles(root) {
  const resolvedRoot = import_node_path4.default.resolve(root);
  const out = [];
  const pending = [resolvedRoot];
  while (pending.length > 0) {
    const dir = pending.pop();
    let entries;
    try {
      entries = import_node_fs4.default.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      if (entry.isSymbolicLink()) continue;
      const absolute = import_node_path4.default.join(dir, entry.name);
      if (entry.isDirectory()) {
        pending.push(absolute);
        continue;
      }
      if (!entry.isFile()) continue;
      out.push(import_node_path4.default.relative(resolvedRoot, absolute).split(import_node_path4.default.sep).join("/"));
    }
  }
  return out.sort((a, b) => a.localeCompare(b));
}

// src/previewController.ts
var windowTimers = {
  set: (callback, delayMs) => window.setTimeout(callback, delayMs),
  clear: (handle) => window.clearTimeout(handle)
};
var PreviewController = class {
  constructor(options) {
    this.options = options;
    this.generator = options.generator ?? (options.vaultRoot ? new ExcalidrawPreviewGenerator(options.vaultRoot) : null);
    this.debounceMs = options.debounceMs ?? 500;
    this.timers = options.timers ?? windowTimers;
  }
  generator;
  timers;
  pendingTimers = /* @__PURE__ */ new Map();
  revisions = /* @__PURE__ */ new Map();
  queue = Promise.resolve();
  disposed = false;
  debounceMs;
  get available() {
    return this.generator !== null;
  }
  /**
   * Queues every existing Excalidraw note, preserving the original traversal
   * order. Paths come from the on-disk vault scan the sync engine uses, so the
   * two layers always agree on which files exist.
   */
  async refreshAll() {
    const root = this.options.vaultRoot;
    if (this.disposed || !this.generator || !root || !this.options.enabled()) return;
    for (const filePath of listVaultFiles(root)) {
      if (isExcalidrawPath(filePath)) this.enqueue(filePath);
    }
  }
  schedule(filePath, immediate = false) {
    if (this.disposed || !this.options.enabled() || !isExcalidrawPath(filePath)) return;
    this.bumpRevision(filePath);
    const existing = this.pendingTimers.get(filePath);
    if (existing !== void 0) this.timers.clear(existing);
    if (immediate) {
      this.pendingTimers.delete(filePath);
      this.enqueue(filePath);
      return;
    }
    this.pendingTimers.set(filePath, this.timers.set(() => {
      this.pendingTimers.delete(filePath);
      this.enqueue(filePath);
    }, this.debounceMs));
  }
  /** Removes pending work and any generated preview after all earlier writes. */
  delete(filePath) {
    const existing = this.pendingTimers.get(filePath);
    if (existing !== void 0) {
      this.timers.clear(existing);
      this.pendingTimers.delete(filePath);
    }
    this.bumpRevision(filePath);
    const generator = this.generator;
    if (!generator) return;
    this.enqueueCleanup(() => generator.delete(filePath));
  }
  dispose() {
    this.disposed = true;
    for (const timer of this.pendingTimers.values()) this.timers.clear(timer);
    this.pendingTimers.clear();
  }
  bumpRevision(filePath) {
    const revision = (this.revisions.get(filePath) ?? 0) + 1;
    this.revisions.set(filePath, revision);
    return revision;
  }
  isCurrent(filePath, revision) {
    return !this.disposed && this.options.enabled() && (this.revisions.get(filePath) ?? 0) === revision;
  }
  enqueue(filePath) {
    const generator = this.generator;
    if (!generator || !this.options.enabled()) return;
    const revision = this.revisions.get(filePath) ?? 0;
    this.queue = this.queue.then(async () => {
      if (!this.isCurrent(filePath, revision)) return;
      const content = await this.options.app.vault.adapter.read(filePath);
      if (!this.isCurrent(filePath, revision)) return;
      await generator.generate(filePath, content);
    }).catch((error) => {
      console.warn(`FlareIns: failed to generate Excalidraw preview for ${filePath}`, error);
    });
  }
  enqueueCleanup(cleanup) {
    this.queue = this.queue.then(cleanup).catch((error) => {
      console.warn("FlareIns: failed to clean up Excalidraw preview", error);
    });
  }
};

// src/pairingController.ts
var import_obsidian4 = require("obsidian");

// src/pairing.ts
var import_obsidian3 = require("obsidian");
var import_browser = __toESM(require_browser());
var PAIRING_TTL_MS = 5 * 60 * 1e3;
var PairingApprovalModal = class extends import_obsidian3.Modal {
  constructor(app, request, onDecision) {
    super(app);
    this.request = request;
    this.onDecision = onDecision;
  }
  settled = false;
  onOpen() {
    this.titleEl.setText(t("pair.confirmTitle"));
    this.contentEl.createEl("p", {
      text: t("pair.wantsSync", { device: this.request.deviceName, host: this.request.host })
    });
    this.contentEl.createEl("p", {
      text: t("pair.onlyApprove")
    });
    new import_obsidian3.Setting(this.contentEl).addButton(
      (button) => button.setButtonText(t("pair.deny")).onClick(() => this.finish(false))
    ).addButton(
      (button) => button.setButtonText(t("pair.approve")).setCta().onClick(() => this.finish(true))
    );
  }
  onClose() {
    if (!this.settled) this.onDecision(false);
    this.contentEl.empty();
  }
  finish(approved) {
    if (this.settled) return;
    this.settled = true;
    this.onDecision(approved);
    this.close();
  }
};
var PairingQrModal = class extends import_obsidian3.Modal {
  constructor(app, url, host, port, device, onClosed) {
    super(app);
    this.url = url;
    this.host = host;
    this.port = port;
    this.device = device;
    this.onClosed = onClosed;
  }
  closed = false;
  onOpen() {
    void this.render();
  }
  async render() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: t("pair.title") });
    contentEl.createEl("p", { text: t("pair.instructions") });
    let dataUrl = "";
    try {
      dataUrl = await import_browser.default.toDataURL(this.url, {
        width: 320,
        margin: 2,
        errorCorrectionLevel: "M"
      });
    } catch (error) {
      contentEl.createEl("p", { text: t("pair.qrError", { error: String(error) }) });
      return;
    }
    if (this.closed) return;
    contentEl.createEl("img", {
      cls: "flareins-pairing-qr",
      attr: { src: dataUrl, alt: t("pair.title") }
    });
    contentEl.createEl("p", { text: `${this.host}:${this.port} \xB7 ${this.device}` });
  }
  onClose() {
    if (!this.closed) {
      this.closed = true;
      this.onClosed();
    }
    this.contentEl.empty();
  }
};

// src/pairingCode.ts
var import_node_crypto2 = require("node:crypto");
function generatePairingCode() {
  return `qr-${(0, import_node_crypto2.randomBytes)(18).toString("base64url")}`;
}
function createPairingUrl(host, port, name, code) {
  const query = new URLSearchParams({
    v: "1",
    host,
    port: String(port),
    name,
    code
  });
  return `flareins://pair?${query.toString()}`;
}

// src/deviceName.ts
var import_node_os = __toESM(require("node:os"));
var DEVICE_PREFIX = "FlareIns on ";
var MAX_DNS_LABEL_BYTES = 63;
function resolvedDeviceName(input) {
  const supplied = sanitizeDeviceName(input ?? "");
  const withoutPrefix = supplied.startsWith(DEVICE_PREFIX) ? supplied.slice(DEVICE_PREFIX.length) : supplied;
  const base = truncateUtf8(withoutPrefix.trim(), MAX_DNS_LABEL_BYTES - Buffer.byteLength(DEVICE_PREFIX)) || truncateUtf8(sanitizeDeviceName(import_node_os.default.hostname().split(".")[0]), MAX_DNS_LABEL_BYTES - Buffer.byteLength(DEVICE_PREFIX)) || "Computer";
  return `${DEVICE_PREFIX}${base}`;
}
function sanitizeDeviceName(value) {
  let sanitized = "";
  for (const character of value) {
    const code = character.codePointAt(0) ?? 0;
    sanitized += character === "." || code <= 31 || code === 127 ? "-" : character;
  }
  return sanitized.replace(/\s+/g, " ").trim();
}
function truncateUtf8(value, maxBytes) {
  let result = "";
  let bytes = 0;
  for (const character of value) {
    const size = Buffer.byteLength(character);
    if (bytes + size > maxBytes) break;
    result += character;
    bytes += size;
  }
  return result;
}

// src/lanAddress.ts
var import_node_os2 = __toESM(require("node:os"));
function isPrivateIpv4(address) {
  const parts = address.split(".");
  if (parts.length !== 4) return false;
  const octets = parts.map((part) => {
    const value = Number(part);
    return Number.isInteger(value) && value >= 0 && value <= 255 ? value : NaN;
  });
  if (octets.some((value) => Number.isNaN(value))) return false;
  return octets[0] === 10 || octets[0] === 192 && octets[1] === 168 || octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31;
}
var VIRTUAL_ADAPTER = /^(utun|tun|tap|ppp|vpn|docker|veth|br-|bridge|vmnet|vbox|virtualbox|vmware|tailscale|zerotier|hamachi|awdl|llw|lo\d*)/i;
function adapterPriority(name) {
  if (/^(en0|en1|wlan|wifi|wi-fi|eth\d*|ethernet)/i.test(name)) return 0;
  if (/^(en\d+|wlan\d+|eth\d+)/i.test(name)) return 1;
  return 10;
}
function lanAddressCandidates(interfaces = import_node_os2.default.networkInterfaces()) {
  const candidates = [];
  for (const [name, list] of Object.entries(interfaces)) {
    if (VIRTUAL_ADAPTER.test(name)) continue;
    for (const info of list ?? []) {
      if (info.internal || info.family !== "IPv4") continue;
      if (!isPrivateIpv4(info.address)) continue;
      candidates.push({ name, address: info.address });
    }
  }
  return candidates.sort(
    (left, right) => adapterPriority(left.name) - adapterPriority(right.name) || left.name.localeCompare(right.name) || left.address.localeCompare(right.address)
  );
}
function selectLanAddress(interfaces = import_node_os2.default.networkInterfaces()) {
  return lanAddressCandidates(interfaces)[0]?.address ?? null;
}

// src/pairingController.ts
var PairingController = class {
  constructor(host) {
    this.host = host;
  }
  queue = Promise.resolve(false);
  activeModal = null;
  qrModal = null;
  codeTimer;
  qrBusy = false;
  generation = 0;
  manager = {
    isTrusted: (clientId) => this.isTrusted(clientId),
    requestApproval: (request, signal) => this.requestApproval(request, signal)
  };
  /** Desktop side of QR-only pairing: show a short-lived address and code. */
  async openQr() {
    if (this.qrBusy) return;
    this.qrBusy = true;
    try {
      await this.openQrInternal();
    } catch (error) {
      this.host.reportError("show pairing QR", error);
    } finally {
      this.qrBusy = false;
    }
  }
  clearCode(closeModal) {
    if (this.codeTimer !== void 0) {
      window.clearTimeout(this.codeTimer);
      this.codeTimer = void 0;
    }
    const settings = this.host.getSettings();
    settings.syncCode = "";
    settings.syncCodeIssuedAt = 0;
    settings.syncCodeExpiresAt = Date.now();
    void this.host.saveSettings().catch((error) => this.host.reportSettingsError(error));
    if (closeModal && this.qrModal) {
      const modal = this.qrModal;
      this.qrModal = null;
      modal.close();
    }
  }
  /** Invalidates queued/visible approval prompts without clearing the QR code. */
  cancelApprovals() {
    this.generation++;
    const modal = this.activeModal;
    this.activeModal = null;
    if (!modal) return;
    try {
      modal.close();
    } catch {
    }
  }
  dispose() {
    if (this.codeTimer !== void 0) {
      window.clearTimeout(this.codeTimer);
      this.codeTimer = void 0;
    }
    this.cancelApprovals();
  }
  isTrusted(clientId) {
    const settings = this.host.getSettings();
    return !settings.blockedDevices.includes(clientId) && settings.pairedDevices.some(
      (device) => device.clientId === clientId && (!!device.permanentKey || !device.approvedAt || !isSyncCodeExpired({ ...settings, syncCodeExpiresAt: device.approvedAt + 2 * 60 * 60 * 1e3 }))
    );
  }
  async openQrInternal() {
    const host = selectLanAddress();
    this.host.debugLog(`openPairingQr host=${host ?? "none"}`);
    if (!host) {
      new import_obsidian4.Notice(t("pair.noAddress"));
      return;
    }
    this.clearCode(true);
    const code = generatePairingCode();
    const settings = this.host.getSettings();
    settings.syncCode = code;
    settings.syncCodeIssuedAt = Date.now();
    settings.syncCodeExpiresAt = Date.now() + PAIRING_TTL_MS;
    await this.host.saveSettings();
    try {
      await this.host.ensureLanStarted();
    } catch (error) {
      this.clearCode(true);
      this.host.reportError("start LAN server for QR pairing", error);
      return;
    }
    this.host.resetLanAuthRateLimit();
    const port = this.host.lanPort() ?? 0;
    if (!port) {
      this.clearCode(true);
      new import_obsidian4.Notice(t("pair.notListening"));
      return;
    }
    const device = resolvedDeviceName(settings.deviceName);
    const url = createPairingUrl(host, port, device, code);
    this.host.debugLog(`pairing QR ready host=${host} port=${port} device=${device} codeLength=${code.length}`);
    let modal;
    modal = new PairingQrModal(this.host.app, url, host, port, device, () => {
      if (this.qrModal === modal) {
        this.qrModal = null;
      }
    });
    this.qrModal = modal;
    modal.open();
    this.codeTimer = window.setTimeout(() => {
      this.clearCode(true);
      new import_obsidian4.Notice(t("pair.expiredShort"));
    }, PAIRING_TTL_MS);
  }
  requestApproval(request, signal) {
    this.host.debugLog(
      `approval request client=${request.clientId} device=${request.deviceName} host=${request.host} trusted=${this.isTrusted(request.clientId)}`
    );
    if (!this.host.acceptsPairings() || signal?.aborted) return Promise.resolve(false);
    if (this.isTrusted(request.clientId)) return Promise.resolve(true);
    const qrModal = this.qrModal;
    this.qrModal = null;
    qrModal?.close();
    const generation = this.generation;
    const next = this.queue.then(
      () => this.showApproval(request, generation, signal),
      () => this.showApproval(request, generation, signal)
    );
    this.queue = next.catch(() => false);
    return next;
  }
  showApproval(request, generation, signal) {
    if (!this.host.acceptsPairings() || signal?.aborted || generation !== this.generation) {
      return Promise.resolve(false);
    }
    return new Promise((resolve) => {
      let modal;
      const abort = () => {
        if (this.activeModal === modal) this.activeModal = null;
        try {
          modal.close();
        } catch {
        }
        resolve(false);
      };
      modal = new PairingApprovalModal(this.host.app, request, (approved) => {
        void (async () => {
          signal?.removeEventListener("abort", abort);
          if (this.activeModal === modal) this.activeModal = null;
          const accepted = approved && this.host.acceptsPairings() && !signal?.aborted && generation === this.generation;
          this.host.debugLog(`approval result approved=${approved} accepted=${accepted}`);
          if (accepted) {
            const settings = this.host.getSettings();
            const previousDevices = settings.pairedDevices;
            settings.pairedDevices = [
              ...settings.pairedDevices.filter((device) => device.clientId !== request.clientId),
              {
                clientId: request.clientId,
                deviceName: request.deviceName,
                host: request.host,
                approvedAt: Date.now()
              }
            ];
            try {
              await this.host.flushSettings();
              new import_obsidian4.Notice(t("pair.deviceApproved"));
            } catch (error) {
              settings.pairedDevices = previousDevices;
              this.host.reportError("save paired device", error);
              resolve(false);
              return;
            }
          }
          resolve(accepted);
        })();
      });
      this.activeModal = modal;
      signal?.addEventListener("abort", abort, { once: true });
      modal.open();
    });
  }
};

// src/lanController.ts
var import_obsidian5 = require("obsidian");

// src/lanServer.ts
var import_node_net = __toESM(require("node:net"));
var import_node_timers4 = require("node:timers");

// src/lanHandshake.ts
var import_node_crypto6 = require("node:crypto");
var import_node_timers2 = require("node:timers");

// src/lanTransfers.ts
var import_node_crypto5 = require("node:crypto");

// src/vaultSync.ts
var import_node_fs8 = __toESM(require("node:fs"));
var import_node_crypto4 = require("node:crypto");
var import_node_path7 = __toESM(require("node:path"));

// src/vaultPolicy.ts
var EXCLUDED_DIRECTORIES = /* @__PURE__ */ new Set([
  // Keep the default config directory excluded even when Obsidian is configured
  // to use a custom one; a stale .obsidian folder is still configuration data.
  ".obsidian",
  ".trash",
  ".git",
  ".flareins",
  "node_modules",
  ".stfolder"
]);
var EXCLUDED_FILES = /* @__PURE__ */ new Set([
  ".ds_store",
  "thumbs.db",
  "desktop.ini"
]);
var EXCLUDED_SUFFIXES = [".tmp", ".part", ".crdownload", ".swp"];
function isConfigDirPath(segments, configDir) {
  const configured = configDir.split("/").filter(Boolean).map((segment) => segment.toLowerCase());
  return configured.length > 0 && configured.length <= segments.length && configured.every((segment, index) => segments[index] === segment);
}
function isExcludedVaultPath(relativePath, configDir) {
  const segments = relativePath.split("/").filter(Boolean).map((segment) => segment.toLowerCase());
  if (segments.length === 0) return true;
  if (isConfigDirPath(segments, configDir)) return true;
  const directories = segments.slice(0, -1);
  if (directories.some((segment) => EXCLUDED_DIRECTORIES.has(segment))) return true;
  const leaf = segments[segments.length - 1];
  if (EXCLUDED_DIRECTORIES.has(leaf) || EXCLUDED_FILES.has(leaf)) return true;
  return EXCLUDED_SUFFIXES.some((suffix) => leaf.endsWith(suffix)) || leaf.endsWith("~");
}
function isSafeVaultPath(relativePath) {
  if (relativePath.trim().length === 0) return false;
  if (relativePath.startsWith("/")) return false;
  if (relativePath.includes("\\")) return false;
  if (relativePath.includes("\0")) return false;
  return relativePath.split("/").every((segment) => segment.length > 0 && segment !== "." && segment !== "..");
}
function isSyncableVaultPath(relativePath, configDir) {
  return isSafeVaultPath(relativePath) && !isExcludedVaultPath(relativePath, configDir);
}
function isTextVaultPath(relativePath) {
  const lower = relativePath.toLowerCase();
  return lower.endsWith(".md") || lower.endsWith(".org") || lower.endsWith(".json");
}

// src/vaultHashIndex.ts
var import_node_fs5 = __toESM(require("node:fs"));
var import_node_crypto3 = require("node:crypto");
var MAX_TRANSFER_FILE_BYTES = 64 * 1024 * 1024;
var VaultHashIndex = class {
  cache = /* @__PURE__ */ new Map();
  read(absolute, stat) {
    const cached = this.cache.get(absolute);
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.ctimeMs === stat.ctimeMs && cached.size === stat.size) {
      return cached.hash;
    }
    return this.hash(absolute, stat);
  }
  /** Recomputes content even when the cache has a matching fingerprint. */
  hash(absolute, stat) {
    const hash2 = hashFile(absolute);
    this.remember(absolute, stat, hash2);
    return hash2;
  }
  async readAsync(absolute, stat) {
    const cached = this.cache.get(absolute);
    if (cached && cached.mtimeMs === stat.mtimeMs && cached.ctimeMs === stat.ctimeMs && cached.size === stat.size) {
      return cached.hash;
    }
    return await this.hashAsync(absolute, stat);
  }
  /** Asynchronous counterpart of hash(); bypasses the cache by design. */
  async hashAsync(absolute, stat) {
    const hash2 = await hashFileAsync(absolute);
    this.remember(absolute, stat, hash2);
    return hash2;
  }
  remember(absolute, stat, hash2) {
    this.cache.set(absolute, {
      mtimeMs: stat.mtimeMs,
      ctimeMs: stat.ctimeMs,
      size: stat.size,
      hash: hash2
    });
  }
  delete(absolute) {
    this.cache.delete(absolute);
  }
  /** Drops entries for files that were not observed during the latest scan. */
  retain(paths) {
    for (const cachedPath of this.cache.keys()) {
      if (!paths.has(cachedPath)) this.cache.delete(cachedPath);
    }
  }
};
function isMissingFileError(error) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}
function hashFile(absolute) {
  const hash2 = (0, import_node_crypto3.createHash)("sha256");
  const fd = import_node_fs5.default.openSync(absolute, "r");
  const buffer = Buffer.allocUnsafe(64 * 1024);
  try {
    while (true) {
      const read = import_node_fs5.default.readSync(fd, buffer, 0, buffer.length, null);
      if (read <= 0) break;
      hash2.update(buffer.subarray(0, read));
    }
  } finally {
    import_node_fs5.default.closeSync(fd);
  }
  return hash2.digest("hex");
}
async function hashFileAsync(absolute) {
  const hash2 = (0, import_node_crypto3.createHash)("sha256");
  const handle = await import_node_fs5.default.promises.open(absolute, "r");
  const buffer = Buffer.allocUnsafe(64 * 1024);
  let position = 0;
  try {
    while (true) {
      const { bytesRead } = await handle.read(buffer, 0, buffer.length, position);
      if (bytesRead <= 0) break;
      hash2.update(buffer.subarray(0, bytesRead));
      position += bytesRead;
    }
  } finally {
    await handle.close();
  }
  return hash2.digest("hex");
}

// src/vaultConflicts.ts
var import_node_fs6 = __toESM(require("node:fs"));
var import_node_path5 = __toESM(require("node:path"));
var CONFLICT_TYPE = "flareins-conflict";
function isConflictPayload(value) {
  if (!value || typeof value !== "object") return false;
  return value["type"] === CONFLICT_TYPE;
}
function isConflictCopy(absolute) {
  try {
    return isConflictPayload(JSON.parse(import_node_fs6.default.readFileSync(absolute, "utf8")));
  } catch {
    return false;
  }
}
async function isConflictCopyAsync(absolute) {
  try {
    return isConflictPayload(JSON.parse(await import_node_fs6.default.promises.readFile(absolute, "utf8")));
  } catch {
    return false;
  }
}
var VaultConflictStore = class {
  constructor(host) {
    this.host = host;
  }
  write(relative, content, device, mtime) {
    const { conflictPath, payload } = this.payload(relative, content, device, mtime);
    this.host.writeAtomic(conflictPath, payload, mtime);
    this.prune(relative);
    return conflictPath;
  }
  async writeAsync(relative, content, device, mtime) {
    const { conflictPath, payload } = this.payload(relative, content, device, mtime);
    await this.host.writeAtomicAsync(conflictPath, payload, mtime);
    this.prune(relative);
    return conflictPath;
  }
  /** Keeps the newest conflict copies per source so a replaying client cannot fill the disk. */
  prune(relative) {
    try {
      const slash = relative.lastIndexOf("/");
      const directory = slash >= 0 ? relative.slice(0, slash) : ".";
      const name = relative.slice(slash + 1);
      const dot = name.lastIndexOf(".");
      const stem = dot > 0 ? name.slice(0, dot) : name;
      const sourceDirectory = directory === "." ? "" : `${directory}/`;
      const absoluteDirectory = this.host.resolve(`.flareins/conflicts/${sourceDirectory}`);
      const prefix = `${stem}-conflict-`;
      const candidates = import_node_fs6.default.readdirSync(absoluteDirectory).filter((entry) => entry.startsWith(prefix) && entry.endsWith(".json")).sort().reverse();
      for (const stale of candidates.slice(20)) {
        try {
          import_node_fs6.default.unlinkSync(import_node_path5.default.join(absoluteDirectory, stale));
        } catch {
        }
      }
    } catch {
    }
  }
  /** Converts legacy conflict Markdown copies into JSON and removes the originals. */
  migrate() {
    let converted = 0;
    let failed = 0;
    const legacy = /-conflict-(?:mobile-[0-9]{8}-[0-9]{6}|[A-Za-z0-9_-]+-[0-9]{8}T[0-9]{6}(?:\d+)?Z?)(?:-\d+)?(?=\.[^./]+$)/;
    const walk = (directory) => {
      let entries;
      try {
        entries = import_node_fs6.default.readdirSync(directory, { withFileTypes: true });
      } catch {
        return;
      }
      for (const entry of entries) {
        if (entry.name.startsWith(".")) continue;
        const absolute = import_node_path5.default.join(directory, entry.name);
        if (entry.isDirectory()) {
          walk(absolute);
          continue;
        }
        if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".md")) continue;
        const relative = import_node_path5.default.relative(this.host.root, absolute).split(import_node_path5.default.sep).join("/");
        const match = legacy.exec(relative);
        if (!match) continue;
        try {
          const sourcePath = relative.replace(match[0], "");
          const content = import_node_fs6.default.readFileSync(absolute);
          const target = this.payload(sourcePath, content, "migration", import_node_fs6.default.statSync(absolute).mtimeMs);
          const targetFile = this.host.resolve(target.conflictPath);
          ensureSafeDirectory(this.host.root, import_node_path5.default.dirname(targetFile), "conflict");
          import_node_fs6.default.writeFileSync(targetFile, target.payload, "utf8");
          import_node_fs6.default.unlinkSync(absolute);
          converted++;
        } catch {
          failed++;
        }
      }
    };
    walk(this.host.root);
    return { converted, failed };
  }
  payload(relative, content, device, mtime) {
    const slash = relative.lastIndexOf("/");
    const directory = slash >= 0 ? relative.slice(0, slash + 1) : "";
    const name = relative.slice(slash + 1);
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const stamp = new Date(mtime ?? Date.now()).toISOString().replace(/[-:]/g, "").slice(0, 15).replace("T", "-");
    let conflictPath = `.flareins/conflicts/${directory}${stem}-conflict-${stamp}.json`;
    let suffix = 2;
    while (import_node_fs6.default.existsSync(this.host.resolve(conflictPath))) {
      conflictPath = `.flareins/conflicts/${directory}${stem}-conflict-${stamp}-${suffix++}.json`;
    }
    const encoding = relative.toLowerCase().endsWith(".md") ? "utf8" : "base64";
    const payload = JSON.stringify({
      type: CONFLICT_TYPE,
      sourcePath: relative,
      createdAt: mtime ?? Date.now(),
      side: "remote",
      kind: "conflict",
      device,
      encoding,
      content: encoding === "utf8" ? typeof content === "string" ? content : content.toString("utf8") : typeof content === "string" ? Buffer.from(content, "utf8").toString("base64") : content.toString("base64")
    });
    return { conflictPath, payload };
  }
};

// src/vaultTrash.ts
var import_node_fs7 = __toESM(require("node:fs"));
var import_node_path6 = __toESM(require("node:path"));
var VaultTrashStore = class {
  constructor(host) {
    this.host = host;
  }
  delete(relative) {
    this.host.assertWritable(relative);
    const absolute = this.host.resolve(relative);
    if (!import_node_fs7.default.existsSync(absolute)) return;
    this.host.forgetHash(absolute);
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
    let backup = import_node_path6.default.join(this.host.root, ".flareins", "sync-trash", stamp, relative);
    let suffix = 2;
    while (import_node_fs7.default.existsSync(backup)) {
      backup = import_node_path6.default.join(this.host.root, ".flareins", "sync-trash", `${stamp}-${suffix++}`, relative);
    }
    ensureSafeDirectory(this.host.root, import_node_path6.default.dirname(backup), "sync backup");
    try {
      import_node_fs7.default.renameSync(absolute, backup);
    } catch {
      import_node_fs7.default.copyFileSync(absolute, backup);
      import_node_fs7.default.unlinkSync(absolute);
    }
    this.prune();
  }
  async deleteAsync(relative) {
    this.host.assertWritable(relative);
    const absolute = this.host.resolve(relative);
    try {
      await import_node_fs7.default.promises.access(absolute);
    } catch (error) {
      if (isMissingFileError(error)) return;
      throw error;
    }
    this.host.forgetHash(absolute);
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
    let backup = import_node_path6.default.join(this.host.root, ".flareins", "sync-trash", stamp, relative);
    let suffix = 2;
    while (import_node_fs7.default.existsSync(backup)) {
      backup = import_node_path6.default.join(this.host.root, ".flareins", "sync-trash", `${stamp}-${suffix++}`, relative);
    }
    ensureSafeDirectory(this.host.root, import_node_path6.default.dirname(backup), "sync backup");
    try {
      await import_node_fs7.default.promises.rename(absolute, backup);
    } catch {
      await import_node_fs7.default.promises.copyFile(absolute, backup);
      await import_node_fs7.default.promises.unlink(absolute);
    }
    this.prune();
  }
  async renameAsync(from, to) {
    this.host.assertWritable(from);
    this.host.assertWritable(to);
    const source = this.host.resolve(from);
    const target = this.host.resolve(to);
    let sourceStat;
    try {
      sourceStat = await import_node_fs7.default.promises.lstat(source);
    } catch (error) {
      if (isMissingFileError(error)) return;
      throw error;
    }
    if (!sourceStat.isFile()) throw new Error("rename source is not a regular file");
    if (import_node_fs7.default.existsSync(target)) {
      const targetStat = await import_node_fs7.default.promises.lstat(target);
      if (!targetStat.isFile()) throw new Error("rename target is not a regular file");
      const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
      const backup = import_node_path6.default.join(this.host.root, ".flareins", "sync-trash", `${stamp}-rename`, to);
      ensureSafeDirectory(this.host.root, import_node_path6.default.dirname(backup), "rename backup");
      await import_node_fs7.default.promises.rename(target, backup);
    }
    await import_node_fs7.default.promises.mkdir(import_node_path6.default.dirname(target), { recursive: true });
    await import_node_fs7.default.promises.rename(source, target);
    this.host.forgetHash(source);
    this.host.forgetHash(target);
    this.prune();
  }
  prune() {
    try {
      const root = import_node_path6.default.join(this.host.root, ".flareins", "sync-trash");
      if (!safeExistingDirectory(this.host.root, root, "sync trash")) return;
      const directories = import_node_fs7.default.readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => import_node_path6.default.join(root, entry.name)).sort((a, b) => import_node_path6.default.basename(b).localeCompare(import_node_path6.default.basename(a)));
      for (const directory of directories.slice(10)) {
        try {
          assertNoSymbolicLinks(this.host.root, directory, "sync trash");
          import_node_fs7.default.rmSync(directory, { recursive: true, force: true });
        } catch {
        }
      }
    } catch {
    }
  }
};

// src/vaultSync.ts
var CONFLICT_NAME = /-conflict-\d{8}-\d{6}/;
var VaultSync = class {
  constructor(root, configDir) {
    this.root = root;
    this.configDir = configDir;
    this.conflicts = new VaultConflictStore({
      root: this.root,
      resolve: (relative) => this.resolve(relative),
      writeAtomic: (relative, content, mtime) => this.writeAtomic(relative, content, mtime),
      writeAtomicAsync: (relative, content, mtime) => this.writeAtomicAsync(relative, content, mtime)
    });
    this.trash = new VaultTrashStore({
      root: this.root,
      resolve: (relative) => this.resolve(relative),
      assertWritable: (relative) => this.assertWritable(relative),
      forgetHash: (absolute) => this.hashes.delete(absolute)
    });
  }
  hashes = new VaultHashIndex();
  conflicts;
  trash;
  list(includeAttachments = false) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const pendingDirectories = [this.root];
    while (pendingDirectories.length > 0) {
      const dir = pendingDirectories.pop();
      let entries;
      try {
        entries = import_node_fs8.default.readdirSync(dir, { withFileTypes: true });
      } catch (error) {
        if (isMissingFileError(error)) continue;
        throw error;
      }
      for (const entry of entries) {
        if (entry.name.startsWith(".")) continue;
        const abs = import_node_path7.default.join(dir, entry.name);
        if (entry.isSymbolicLink()) continue;
        if (entry.isDirectory()) {
          pendingDirectories.push(abs);
        } else {
          const relative = import_node_path7.default.relative(this.root, abs).split(import_node_path7.default.sep).join("/");
          if (!isSyncableVaultPath(relative, this.configDir)) continue;
          const binary = !isTextVaultPath(relative);
          if (binary && !includeAttachments) continue;
          if (relative.endsWith(".json") && CONFLICT_NAME.test(relative) && isConflictCopy(abs)) continue;
          try {
            const stat = import_node_fs8.default.statSync(abs);
            const hash2 = this.hashes.read(abs, stat);
            seen.add(abs);
            out.push({
              path: relative,
              hash: hash2,
              mtime: Math.round(stat.mtimeMs),
              size: stat.size,
              absolute: abs,
              binary
            });
          } catch (error) {
            if (!isMissingFileError(error)) throw error;
          }
        }
      }
    }
    this.hashes.retain(seen);
    return out.sort((a, b) => a.path.localeCompare(b.path));
  }
  async listAsync(includeAttachments = false) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const pendingDirectories = [this.root];
    while (pendingDirectories.length > 0) {
      const dir = pendingDirectories.pop();
      let entries;
      try {
        entries = await import_node_fs8.default.promises.readdir(dir, { withFileTypes: true });
      } catch (error) {
        if (isMissingFileError(error)) continue;
        throw error;
      }
      for (const entry of entries) {
        if (entry.name.startsWith(".")) continue;
        const abs = import_node_path7.default.join(dir, entry.name);
        if (entry.isSymbolicLink()) continue;
        if (entry.isDirectory()) {
          pendingDirectories.push(abs);
          continue;
        }
        const relative = import_node_path7.default.relative(this.root, abs).split(import_node_path7.default.sep).join("/");
        if (!isSyncableVaultPath(relative, this.configDir)) continue;
        const binary = !isTextVaultPath(relative);
        if (binary && !includeAttachments) continue;
        if (relative.endsWith(".json") && CONFLICT_NAME.test(relative) && await isConflictCopyAsync(abs)) continue;
        try {
          const stat = await import_node_fs8.default.promises.stat(abs);
          const hash2 = await this.hashes.readAsync(abs, stat);
          seen.add(abs);
          out.push({
            path: relative,
            hash: hash2,
            mtime: Math.round(stat.mtimeMs),
            size: stat.size,
            absolute: abs,
            binary
          });
        } catch (error) {
          if (!isMissingFileError(error)) throw error;
        }
      }
    }
    this.hashes.retain(seen);
    return out.sort((a, b) => a.path.localeCompare(b.path));
  }
  readForTransfer(relative, includeAttachments = false) {
    this.assertWritable(relative);
    const normalized = relative.replace(/\\/g, "/");
    if (!isSyncableVaultPath(normalized, this.configDir)) return null;
    if (!includeAttachments && !isTextVaultPath(normalized)) return null;
    const absolute = this.resolve(relative);
    for (let attempt = 0; attempt < 2; attempt++) {
      let before;
      let bytes;
      let after;
      try {
        before = import_node_fs8.default.statSync(absolute);
        if (!before.isFile()) return null;
        if (before.size > MAX_TRANSFER_FILE_BYTES) {
          throw new Error(`file exceeds transfer limit: ${relative}`);
        }
        bytes = import_node_fs8.default.readFileSync(absolute);
        after = import_node_fs8.default.statSync(absolute);
      } catch (error) {
        if (isMissingFileError(error)) return null;
        throw error;
      }
      if (after.isFile() && before.mtimeMs === after.mtimeMs && before.ctimeMs === after.ctimeMs && before.size === after.size && bytes.length === after.size) {
        const hash2 = (0, import_node_crypto4.createHash)("sha256").update(bytes).digest("hex");
        this.hashes.remember(absolute, after, hash2);
        const binary = !isTextVaultPath(normalized);
        return {
          content: binary ? bytes.toString("base64") : bytes.toString("utf8"),
          encoding: binary ? "base64" : "utf8",
          hash: hash2,
          mtime: Math.round(after.mtimeMs)
        };
      }
    }
    throw new Error(`file changed while reading: ${relative}`);
  }
  async readForTransferAsync(relative, includeAttachments = false) {
    this.assertWritable(relative);
    const normalized = relative.replace(/\\/g, "/");
    if (!isSyncableVaultPath(normalized, this.configDir)) return null;
    if (!includeAttachments && !isTextVaultPath(normalized)) return null;
    const absolute = this.resolve(relative);
    for (let attempt = 0; attempt < 2; attempt++) {
      let before;
      let bytes;
      let after;
      try {
        before = await import_node_fs8.default.promises.stat(absolute);
        if (!before.isFile()) return null;
        if (before.size > MAX_TRANSFER_FILE_BYTES) {
          throw new Error(`file exceeds transfer limit: ${relative}`);
        }
        bytes = await import_node_fs8.default.promises.readFile(absolute);
        after = await import_node_fs8.default.promises.stat(absolute);
      } catch (error) {
        if (isMissingFileError(error)) return null;
        throw error;
      }
      if (after.isFile() && before.mtimeMs === after.mtimeMs && before.ctimeMs === after.ctimeMs && before.size === after.size && bytes.length === after.size) {
        const hash2 = (0, import_node_crypto4.createHash)("sha256").update(bytes).digest("hex");
        this.hashes.remember(absolute, after, hash2);
        const binary = !isTextVaultPath(normalized);
        return {
          content: binary ? bytes.toString("base64") : bytes.toString("utf8"),
          encoding: binary ? "base64" : "utf8",
          hash: hash2,
          mtime: Math.round(after.mtimeMs)
        };
      }
    }
    throw new Error(`file changed while reading: ${relative}`);
  }
  hash(relative) {
    this.assertWritable(relative);
    const absolute = this.resolve(relative);
    let stat;
    try {
      stat = import_node_fs8.default.statSync(absolute);
    } catch (error) {
      if (isMissingFileError(error)) return null;
      throw error;
    }
    if (!stat.isFile()) return null;
    if (stat.size > MAX_TRANSFER_FILE_BYTES) {
      throw new Error(`file exceeds transfer limit: ${relative}`);
    }
    return this.hashes.hash(absolute, stat);
  }
  async hashAsync(relative) {
    this.assertWritable(relative);
    const absolute = this.resolve(relative);
    try {
      const stat = await import_node_fs8.default.promises.stat(absolute);
      if (!stat.isFile()) return null;
      if (stat.size > MAX_TRANSFER_FILE_BYTES) {
        throw new Error(`file exceeds transfer limit: ${relative}`);
      }
      return await this.hashes.hashAsync(absolute, stat);
    } catch (error) {
      if (isMissingFileError(error)) return null;
      throw error;
    }
  }
  writeAtomic(relative, content, mtime) {
    this.assertWritable(relative);
    const abs = this.resolve(relative);
    ensureSafeDirectory(this.root, import_node_path7.default.dirname(abs), "sync");
    const temporary = import_node_path7.default.join(import_node_path7.default.dirname(abs), `.flareins-${Date.now()}-${Math.random().toString(16).slice(2)}.tmp`);
    try {
      import_node_fs8.default.writeFileSync(temporary, content);
      replaceFileSync(temporary, abs);
      if (mtime !== void 0 && Number.isFinite(mtime) && mtime >= 0) {
        const seconds = mtime / 1e3;
        try {
          import_node_fs8.default.utimesSync(abs, seconds, seconds);
        } catch {
        }
      }
      this.hashes.delete(abs);
    } catch (error) {
      try {
        import_node_fs8.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
  }
  async writeAtomicAsync(relative, content, mtime) {
    this.assertWritable(relative);
    const abs = this.resolve(relative);
    ensureSafeDirectory(this.root, import_node_path7.default.dirname(abs), "sync");
    const temporary = import_node_path7.default.join(import_node_path7.default.dirname(abs), `.flareins-${Date.now()}-${Math.random().toString(16).slice(2)}.tmp`);
    try {
      await import_node_fs8.default.promises.writeFile(temporary, content);
      replaceFileSync(temporary, abs);
      if (mtime !== void 0 && Number.isFinite(mtime) && mtime >= 0) {
        const seconds = mtime / 1e3;
        try {
          await import_node_fs8.default.promises.utimes(abs, seconds, seconds);
        } catch {
        }
      }
      this.hashes.delete(abs);
    } catch (error) {
      try {
        await import_node_fs8.default.promises.unlink(temporary);
      } catch {
      }
      throw error;
    }
  }
  writeConflict(relative, content, device, mtime) {
    return this.conflicts.write(relative, content, device, mtime);
  }
  async writeConflictAsync(relative, content, device, mtime) {
    return await this.conflicts.writeAsync(relative, content, device, mtime);
  }
  /** Converts legacy conflict Markdown copies into JSON and removes the originals. */
  migrateConflictCopies() {
    return this.conflicts.migrate();
  }
  deleteWithBackup(relative) {
    this.trash.delete(relative);
  }
  async deleteWithBackupAsync(relative) {
    await this.trash.deleteAsync(relative);
  }
  async renameWithBackupAsync(from, to) {
    await this.trash.renameAsync(from, to);
  }
  resolve(relative) {
    const abs = import_node_path7.default.resolve(this.root, relative);
    assertNoSymbolicLinks(this.root, abs, "sync");
    return abs;
  }
  assertWritable(relative) {
    const normalized = relative.replace(/\\/g, "/");
    if (normalized.startsWith(".flareins/conflicts/")) {
      if (!isSafeVaultPath(normalized)) throw new Error("path outside writable sync scope");
      return;
    }
    if (!isSyncableVaultPath(normalized, this.configDir)) {
      throw new Error("path outside writable sync scope");
    }
  }
};

// src/lanTransfers.ts
var MAX_ACTIVE_TRANSFERS = 16;
var MAX_BUFFERED_TRANSFER_BYTES = 2 * MAX_TRANSFER_FILE_BYTES;
var ChunkTransferStore = class {
  transfers = /* @__PURE__ */ new Map();
  stats = { bytes: 0 };
  has(id) {
    return this.transfers.has(id);
  }
  start(id, transfer) {
    this.transfers.set(id, transfer);
    if (this.transfers.size <= MAX_ACTIVE_TRANSFERS) return;
    const oldest = this.transfers.keys().next().value;
    if (oldest === void 0) return;
    const stale = this.transfers.get(oldest);
    if (stale) this.stats.bytes = Math.max(0, this.stats.bytes - stale.receivedBytes);
    this.transfers.delete(oldest);
  }
  accept(id, index, data) {
    const transfer = this.transfers.get(id);
    if (!transfer) return false;
    if (!Number.isSafeInteger(index) || index < 0 || index >= transfer.total || transfer.parts.has(index) || typeof data !== "string") {
      return false;
    }
    const chunk = Buffer.from(data, "base64");
    if (transfer.receivedBytes + chunk.length > transfer.size || this.stats.bytes + chunk.length > MAX_BUFFERED_TRANSFER_BYTES) {
      return false;
    }
    transfer.parts.set(index, chunk);
    transfer.receivedBytes += chunk.length;
    this.stats.bytes += chunk.length;
    return true;
  }
  /** Removes a transfer and validates that its declared shape and hash match. */
  complete(id) {
    const transfer = this.transfers.get(id);
    if (!transfer) return { ok: false, reason: "unknown" };
    this.transfers.delete(id);
    this.stats.bytes = Math.max(0, this.stats.bytes - transfer.receivedBytes);
    if (transfer.parts.size !== transfer.total) return { ok: false, reason: "incomplete" };
    const bytes = Buffer.concat(
      Array.from({ length: transfer.total }, (_, index) => transfer.parts.get(index) ?? Buffer.alloc(0))
    );
    if (bytes.length !== transfer.size || (0, import_node_crypto5.createHash)("sha256").update(bytes).digest("hex") !== transfer.hash) {
      return { ok: false, reason: "hash" };
    }
    return { ok: true, transfer, bytes };
  }
};

// src/lanMessageGuards.ts
function isPairingField(value, maxLength) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}
function estimateMessageBytes(message) {
  if ("content" in message && typeof message.content === "string") {
    return Buffer.byteLength(message.content, "utf8") + 512;
  }
  if ("snapshots" in message && Array.isArray(message.snapshots)) {
    let bytes = 512;
    for (const snapshot of message.snapshots) {
      if (typeof snapshot?.content === "string") {
        bytes += Buffer.byteLength(snapshot.content, "utf8") + 512;
      }
    }
    return bytes;
  }
  return Buffer.byteLength(JSON.stringify(message), "utf8");
}

// src/lanHandshake.ts
var MAX_PENDING_MESSAGES = 16;
var MAX_PENDING_BYTES = 16 * 1024 * 1024;
var MAX_HANDSHAKE_FRAME_BYTES = 64 * 1024;
var HANDSHAKE_TIMEOUT_MS = 15e3;
var MUTATING_MESSAGE_TYPES = /* @__PURE__ */ new Set([
  "requestFileList",
  "requestFileListPaged",
  "fileUpload",
  "fileDelete",
  "fileRename",
  "fileChunkEnd",
  "historyPush"
]);
var LanHandshake = class {
  constructor(options) {
    this.options = options;
    const socket = options.socket;
    const initialCode = options.currentSyncCode?.() ?? options.syncCode;
    const codeUsable = !!initialCode && !options.codeExpired?.();
    this.initialCode = initialCode;
    this.codeUsable = codeUsable;
    this.connectionKey = codeUsable ? sessionKey(initialCode) : (0, import_node_crypto6.randomBytes)(32);
    for (const { secret } of options.permanentSecrets?.() ?? []) {
      const id = keyId(secret);
      this.keysByKid.set(id, { key: sessionKey(secret), secret, kid: id });
    }
    this.decoder = new FrameDecoder(
      this.connectionKey,
      MAX_HANDSHAKE_FRAME_BYTES,
      void 0,
      (kid) => {
        if (kid) return this.keysByKid.get(kid);
        return codeUsable ? { key: this.connectionKey, secret: initialCode, kid: "" } : void 0;
      }
    );
    this.handshakeDeadline = (0, import_node_timers2.setTimeout)(() => {
      if (!this.authenticated) socket.destroy();
    }, HANDSHAKE_TIMEOUT_MS);
    this.handshakeDeadline.unref?.();
  }
  decoder;
  keysByKid = /* @__PURE__ */ new Map();
  initialCode;
  codeUsable;
  connectionKey;
  transfers = new ChunkTransferStore();
  pending = [];
  handshakeDeadline;
  authenticated = false;
  paired = false;
  pairingInFlight = false;
  supportsAttachments = false;
  supportsBidirectional = false;
  supportsDeviceConfirmation = false;
  supportsHistory = false;
  supportsRename = false;
  supportsChunks = false;
  supportsPagedList = false;
  replayEnabled = false;
  replayBaseAad = "";
  replaySendSequence = 0;
  activeAad;
  clientDeviceName;
  clientDeviceId = "";
  pendingBytes = 0;
  pairingAbort = null;
  send = (message) => {
    const socket = this.options.socket;
    if (socket.destroyed) return;
    const kid = this.decoder.kid;
    const key = kid ? this.keysByKid.get(kid)?.key ?? this.connectionKey : this.connectionKey;
    const aad = this.replayEnabled ? `${this.replayBaseAad}s2c${this.replaySendSequence++}` : this.activeAad;
    socket.write(sealFrame(message, key, aad, kid));
  };
  /** Feeds one TCP chunk through the serialized frame handler. */
  async push(chunk) {
    const socket = this.options.socket;
    if (socket.destroyed) return;
    let frames;
    try {
      frames = this.decoder.push(chunk);
    } catch {
      this.options.onRateLimitFailure();
      this.options.onDebug?.(`handshake decode failed from ${this.options.remoteKey}`);
      this.decoder.reset();
      socket.destroy();
      return;
    }
    for (const raw of frames) {
      try {
        await this.processFrame(raw);
      } catch (error) {
        this.sendError(error);
      }
    }
  }
  close() {
    (0, import_node_timers2.clearTimeout)(this.handshakeDeadline);
    this.pairingAbort?.abort();
    this.pairingAbort = null;
    this.decoder.reset();
  }
  async processFrame(message) {
    if (!this.authenticated) {
      await this.processHello(message);
      return;
    }
    if (!this.paired) {
      if (this.supportsDeviceConfirmation && message.type === "pairRequest") {
        if (this.options.blockedDeviceIds?.has(message.clientId)) {
          this.send({ type: "pairResult", approved: false, message: "device is blocked" });
          this.options.socket.end();
          return;
        }
        if (!isPairingField(message.clientId, 256) || !isPairingField(message.deviceName, 256)) {
          this.send({ type: "error", detail: "invalid pairing request" });
          return;
        }
        this.beginPairing({
          clientId: message.clientId,
          deviceName: message.deviceName,
          host: this.options.remoteKey
        }, false);
      } else {
        const messageBytes = estimateMessageBytes(message);
        if (this.pending.length >= MAX_PENDING_MESSAGES || this.pendingBytes + messageBytes > MAX_PENDING_BYTES) {
          this.send({ type: "error", detail: "too many queued messages" });
          this.options.socket.end();
          return;
        }
        this.pending.push(message);
        this.pendingBytes += messageBytes;
      }
      return;
    }
    await this.processMessage(message);
  }
  async processHello(message) {
    if (message.type !== "hello") {
      this.send({ type: "error", detail: "handshake required" });
      return;
    }
    const handshakeEntry = this.decoder.kid ? this.keysByKid.get(this.decoder.kid) : void 0;
    const currentCode = this.options.currentSyncCode?.() ?? this.options.syncCode;
    if (this.decoder.kid ? !handshakeEntry : !this.initialCode || this.options.codeExpired?.() || currentCode !== this.initialCode) {
      this.options.socket.end();
      return;
    }
    const handshakeSecret = handshakeEntry?.secret ?? this.initialCode;
    const expected = challengeResponse(message.challenge, handshakeSecret);
    if (message.version !== PROTOCOL_VERSION) {
      this.send({ type: "error", detail: "unsupported protocol version" });
      this.options.socket.end();
      return;
    }
    const wantsReplay = (message.capabilities?.includes(CAPABILITY_REPLAY) ?? false) && (message.capabilities?.includes(CAPABILITY_AAD) ?? false);
    let clientNonce;
    let serverNonce;
    if (wantsReplay) {
      if (typeof message.nonce !== "string" || message.nonce.length < 16 || message.nonce.length > 128) {
        this.send({ type: "error", detail: "invalid replay nonce" });
        this.options.socket.end();
        return;
      }
      clientNonce = message.nonce;
      serverNonce = (0, import_node_crypto6.randomBytes)(18).toString("base64url");
    }
    this.send({
      type: "helloResponse",
      version: PROTOCOL_VERSION,
      challengeResponse: expected,
      capabilities: [
        CAPABILITY_ATTACHMENTS,
        CAPABILITY_BIDIRECTIONAL,
        CAPABILITY_DEVICE_CONFIRMATION,
        ...this.options.syncRecoveryHistory ? [CAPABILITY_HISTORY] : [],
        ...message.capabilities?.includes(CAPABILITY_AAD) ? [CAPABILITY_AAD] : [],
        CAPABILITY_CLOCKS,
        ...message.capabilities?.includes(CAPABILITY_RENAME) ? [CAPABILITY_RENAME] : [],
        ...message.capabilities?.includes(CAPABILITY_CHUNKS) ? [CAPABILITY_CHUNKS] : [],
        ...message.capabilities?.includes(CAPABILITY_PAIR_KEY) ? [CAPABILITY_PAIR_KEY] : [],
        ...message.capabilities?.includes(CAPABILITY_KEY_ID) && (this.options.permanentSecrets?.().length ?? 0) > 0 ? [CAPABILITY_KEY_ID] : [],
        ...message.capabilities?.includes(CAPABILITY_PAGED_LIST) ? [CAPABILITY_PAGED_LIST] : [],
        ...wantsReplay ? [CAPABILITY_REPLAY] : []
      ],
      ...serverNonce ? { nonce: serverNonce } : {}
    });
    this.authenticated = true;
    (0, import_node_timers2.clearTimeout)(this.handshakeDeadline);
    this.decoder.setMaxFrameBytes(MAX_FRAME_BYTES);
    this.options.onRateLimitSuccess();
    this.supportsAttachments = message.capabilities?.includes(CAPABILITY_ATTACHMENTS) ?? false;
    this.supportsBidirectional = message.capabilities?.includes(CAPABILITY_BIDIRECTIONAL) ?? false;
    this.supportsDeviceConfirmation = message.capabilities?.includes(CAPABILITY_DEVICE_CONFIRMATION) ?? false;
    this.supportsHistory = message.capabilities?.includes(CAPABILITY_HISTORY) ?? false;
    this.supportsRename = message.capabilities?.includes(CAPABILITY_RENAME) ?? false;
    this.supportsChunks = message.capabilities?.includes(CAPABILITY_CHUNKS) ?? false;
    this.supportsPagedList = message.capabilities?.includes(CAPABILITY_PAGED_LIST) ?? false;
    if (message.capabilities?.includes(CAPABILITY_AAD)) {
      this.activeAad = frameContext();
      this.decoder.setAad(this.activeAad);
    }
    if (wantsReplay && clientNonce && serverNonce) {
      this.replayEnabled = true;
      this.replayBaseAad = `${frameContext()}${clientNonce}${serverNonce}`;
      this.replaySendSequence = 0;
      this.activeAad = this.replayBaseAad;
      this.decoder.setSequencedAad(this.replayBaseAad, "c2s");
    }
    this.options.onAuthenticated(this.send);
    if (!this.supportsDeviceConfirmation) {
      this.beginPairing({
        clientId: `legacy:${this.options.remoteKey}`,
        deviceName: `Device at ${this.options.remoteKey}`,
        host: this.options.remoteKey
      }, true);
    }
  }
  async processMessage(message) {
    if (message.type === "ping") {
      this.send({ type: "pong" });
      return;
    }
    if (message.type === "pairRequest") {
      if (!this.paired && this.options.codeExpired?.() && !this.options.pairing.isTrusted(message.clientId)) {
        this.send({ type: "pairResult", approved: false, message: "connection code expired" });
        return;
      }
      this.send({
        type: "pairResult",
        approved: this.paired,
        message: this.paired ? "" : "device is not paired"
      });
      return;
    }
    if (message.type === "pairKeyOffer") {
      if (!this.paired || !this.clientDeviceId || !isValidPermanentKey(message.secret)) {
        this.send({ type: "pairKeyAck", ok: false });
        return;
      }
      this.options.onPermanentKey?.(this.clientDeviceId, message.secret);
      this.send({ type: "pairKeyAck", ok: true });
      return;
    }
    const route = () => this.options.route(message, this.send, {
      supportsAttachments: this.supportsAttachments,
      supportsBidirectional: this.supportsBidirectional,
      supportsHistory: this.supportsHistory,
      clientDeviceName: this.clientDeviceName,
      supportsRename: this.supportsRename,
      supportsChunks: this.supportsChunks,
      supportsPagedList: this.supportsPagedList,
      transfers: this.transfers
    });
    if (MUTATING_MESSAGE_TYPES.has(message.type)) {
      await this.options.withMutationLock(route);
    } else {
      await route();
    }
  }
  sendError = (error) => {
    try {
      this.send({ type: "error", detail: String(error.message ?? error) });
    } catch {
      this.options.socket.destroy();
    }
  };
  async processPending() {
    while (this.paired && this.pending.length > 0) {
      const message = this.pending.shift();
      this.pendingBytes = Math.max(0, this.pendingBytes - estimateMessageBytes(message));
      try {
        await this.processMessage(message);
      } catch (error) {
        this.sendError(error);
      }
    }
  }
  beginPairing(request, legacy) {
    const socket = this.options.socket;
    if (this.pairingInFlight || this.paired) return;
    this.pairingInFlight = true;
    this.clientDeviceName = request.deviceName;
    this.clientDeviceId = request.clientId;
    const abort = new AbortController();
    this.pairingAbort = abort;
    const approval = this.options.pairing.isTrusted(request.clientId) ? Promise.resolve(true) : this.options.pairing.requestApproval(request, abort.signal);
    void approval.catch(() => false).then(async (approved) => {
      this.paired = approved && !socket.destroyed;
      if (!legacy) {
        this.send({
          type: "pairResult",
          approved: this.paired,
          message: this.paired ? "" : "device confirmation denied"
        });
      }
      if (this.paired) {
        await this.processPending();
      } else {
        if (legacy && !socket.destroyed) {
          this.send({ type: "error", detail: "device confirmation denied" });
        }
        socket.end();
      }
    }).catch(this.sendError).finally(() => {
      if (this.pairingAbort === abort) this.pairingAbort = null;
      this.pairingInFlight = false;
    });
  }
};

// src/lanConnections.ts
function acceptLanConnection(options) {
  const { socket, rateLimiter, onDebug } = options;
  if (options.connectionCount >= options.maxConnections) {
    socket.destroy();
    return null;
  }
  options.onOpen();
  let handshake;
  socket.once("close", () => {
    handshake?.close();
    options.onClose();
  });
  socket.on("error", () => socket.destroy());
  const remoteKey = (socket.remoteAddress ?? "unknown").replace(/^::ffff:/, "");
  if (rateLimiter.isBlocked(remoteKey)) {
    onDebug?.(`blocked connection from ${remoteKey} (auth rate limit)`);
    socket.destroy();
    return null;
  }
  const connection = new LanHandshake({
    ...options.handshake,
    socket,
    remoteKey,
    onDebug,
    onAuthenticated: (send) => options.onAuthenticated(socket, send),
    onRateLimitSuccess: () => rateLimiter.recordSuccess(remoteKey),
    onRateLimitFailure: () => rateLimiter.recordFailure(remoteKey)
  });
  handshake = connection;
  let inboundQueue = Promise.resolve();
  socket.on("data", (chunk) => {
    inboundQueue = inboundQueue.then(() => connection.push(chunk)).catch((error) => {
      onDebug?.(`LAN frame handling failed: ${String(error.message ?? error)}`);
      socket.destroy();
    });
  });
  socket.setTimeout(6e4, () => socket.destroy());
  return connection;
}
var LanConnectionRegistry = class {
  sockets = /* @__PURE__ */ new Set();
  senders = /* @__PURE__ */ new Map();
  get size() {
    return this.sockets.size;
  }
  add(socket) {
    this.sockets.add(socket);
  }
  remove(socket) {
    this.sockets.delete(socket);
    this.senders.delete(socket);
  }
  setSender(socket, send) {
    this.senders.set(socket, send);
  }
  broadcast(message) {
    for (const socket of this.sockets) {
      if (socket.destroyed) continue;
      const send = this.senders.get(socket);
      if (!send) continue;
      try {
        send(message);
      } catch {
      }
    }
  }
  destroyAll() {
    for (const socket of this.sockets) socket.destroy();
    this.sockets.clear();
    this.senders.clear();
  }
};

// src/mdnsAdvertiser.ts
var import_node_dgram = __toESM(require("node:dgram"));
var import_node_os3 = __toESM(require("node:os"));

// src/udpRateLimiter.ts
var UdpRateLimiter = class {
  constructor(limit, windowMs, maxSources = 512) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.maxSources = maxSources;
  }
  recent = /* @__PURE__ */ new Map();
  allow(address, now = Date.now()) {
    const existing = this.recent.get(address);
    if (!existing || now - existing.startedAt >= this.windowMs) {
      this.recent.set(address, { startedAt: now, count: 1 });
      this.prune(now);
      return true;
    }
    if (existing.count >= this.limit) return false;
    existing.count++;
    return true;
  }
  clear() {
    this.recent.clear();
  }
  prune(now) {
    if (this.recent.size <= this.maxSources) return;
    for (const [address, bucket] of this.recent) {
      if (now - bucket.startedAt >= this.windowMs) this.recent.delete(address);
    }
    while (this.recent.size > this.maxSources) {
      const oldest = this.recent.keys().next().value;
      if (oldest === void 0) break;
      this.recent.delete(oldest);
    }
  }
};

// src/mdnsAdvertiser.ts
var MDNS_ADDR = "224.0.0.251";
var MDNS_PORT = 5353;
var TYPE_A = 1;
var TYPE_PTR = 12;
var TYPE_TXT = 16;
var TYPE_SRV = 33;
var CLASS_IN = 1;
var CLASS_CACHE_FLUSH = 32769;
var MAX_QUESTIONS = 32;
function decodeName(buf, offset, depth = 0, visited = /* @__PURE__ */ new Set()) {
  if (depth > 8 || offset < 0 || offset >= buf.length || visited.has(offset)) {
    throw new Error("invalid DNS name");
  }
  visited.add(offset);
  const labels = [];
  let cursor = offset;
  while (cursor < buf.length) {
    const len = buf[cursor];
    if (len === 0) return { name: [...labels, ""].join("."), next: cursor + 1 };
    if ((len & 192) === 192) {
      if (cursor + 1 >= buf.length) throw new Error("truncated DNS pointer");
      const pointer = (len & 63) << 8 | buf[cursor + 1];
      const target = decodeName(buf, pointer, depth + 1, visited);
      return { name: [...labels, target.name].join("."), next: cursor + 2 };
    }
    if ((len & 192) !== 0 || len > 63 || cursor + 1 + len > buf.length) {
      throw new Error("invalid DNS label");
    }
    labels.push(buf.subarray(cursor + 1, cursor + 1 + len).toString("utf8"));
    cursor += 1 + len;
    if (labels.length > 128) throw new Error("DNS name too long");
  }
  throw new Error("truncated DNS name");
}
function encodeName(name) {
  const chunks = [];
  let encodedBytes = 1;
  for (const label of name.split(".")) {
    if (!label) continue;
    const bytes = Buffer.from(label, "utf8");
    if (bytes.length === 0 || bytes.length > 63) {
      throw new Error("invalid DNS label length");
    }
    encodedBytes += 1 + bytes.length;
    if (encodedBytes > 255) throw new Error("DNS name too long");
    chunks.push(Buffer.from([bytes.length]), bytes);
  }
  chunks.push(Buffer.from([0]));
  return Buffer.concat(chunks);
}
function parseQuestions(msg) {
  if (msg.length < 12) return { id: 0, questions: [] };
  const id = msg.readUInt16BE(0);
  const qdcount = msg.readUInt16BE(4);
  const questions = [];
  const seen = /* @__PURE__ */ new Set();
  let cursor = 12;
  for (let i = 0; i < qdcount && cursor < msg.length && questions.length < MAX_QUESTIONS; i++) {
    try {
      const parsed = decodeName(msg, cursor);
      cursor = parsed.next;
      if (cursor + 4 > msg.length) break;
      const type = msg.readUInt16BE(cursor);
      cursor += 4;
      const name = parsed.name.toLowerCase();
      const key = `${type}\0${name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      questions.push({ name, type });
    } catch {
      break;
    }
  }
  return { id, questions };
}
function record(name, type, ttl, rdata, flush = false) {
  const head = Buffer.alloc(10);
  head.writeUInt16BE(type, 0);
  head.writeUInt16BE(flush ? CLASS_CACHE_FLUSH : CLASS_IN, 2);
  head.writeUInt32BE(ttl, 4);
  head.writeUInt16BE(rdata.length, 8);
  return Buffer.concat([encodeName(name), head, rdata]);
}
function lanIPv4() {
  return selectLanAddress() ?? "127.0.0.1";
}
var MdnsAdvertiser = class {
  constructor(port, deviceName, codeTags = () => []) {
    this.port = port;
    this.codeTags = codeTags;
    this.instance = resolvedDeviceName(deviceName);
    this.hostname = `${import_node_os3.default.hostname().split(".")[0] || "flareins"}.local.`;
    this.serviceName = `${SERVICE_TYPE}.${SERVICE_DOMAIN}`;
  }
  socket = null;
  instance;
  hostname;
  serviceName;
  serviceTypeDiscovery = `_services._dns-sd._udp.${SERVICE_DOMAIN}`;
  rateLimiter = new UdpRateLimiter(200, 1e4);
  get instanceFqdn() {
    return `${this.instance}.${this.serviceName}`;
  }
  get hostFqdn() {
    return this.hostname;
  }
  async start() {
    if (this.socket) return true;
    const sock = import_node_dgram.default.createSocket({ type: "udp4", reuseAddr: true });
    sock.on("error", () => {
      if (this.socket === sock) this.socket = null;
      try {
        sock.close();
      } catch {
      }
    });
    sock.on("message", (msg, remote) => this.handle(msg, remote.address, sock));
    this.socket = sock;
    return await new Promise((resolve) => {
      let settled = false;
      const finish = (ready) => {
        if (settled) return;
        settled = true;
        resolve(ready);
      };
      sock.once("error", () => finish(false));
      sock.bind(MDNS_PORT, () => {
        if (this.socket !== sock) {
          finish(false);
          return;
        }
        try {
          sock.addMembership(MDNS_ADDR);
        } catch {
        }
        try {
          sock.setMulticastLoopback(true);
        } catch {
        }
        finish(true);
      });
    });
  }
  stop() {
    try {
      this.socket?.close();
    } catch {
    }
    this.socket = null;
  }
  /** Exposed for tests: build the answer record set for a set of questions. */
  buildAnswer(questions) {
    const parts = [];
    const answer = (q) => {
      const lower = q.name.toLowerCase();
      const meta = [];
      if (q.type === TYPE_PTR && lower === this.serviceTypeDiscovery) {
        meta.push(record(this.serviceTypeDiscovery, TYPE_PTR, 4500, encodeName(this.serviceName)));
      }
      if (q.type === TYPE_PTR && lower === this.serviceName) {
        meta.push(record(this.serviceName, TYPE_PTR, 4500, encodeName(this.instanceFqdn)));
      }
      if (lower === this.instanceFqdn.toLowerCase()) {
        if (q.type === TYPE_SRV) {
          const srv = Buffer.alloc(6);
          srv.writeUInt16BE(0, 0);
          srv.writeUInt16BE(0, 2);
          srv.writeUInt16BE(this.port, 4);
          meta.push(record(this.instanceFqdn, TYPE_SRV, 120, Buffer.concat([srv, encodeName(this.hostname)])));
        }
        if (q.type === TYPE_TXT) {
          const strings = [Buffer.from("v=1", "utf8")];
          const tags = this.codeTags();
          if (tags.length > 0) {
            const tag = Buffer.from(`c=${tags.join(",")}`, "utf8");
            if (tag.length <= 255) strings.push(tag);
          }
          const txt = Buffer.concat(strings.flatMap((value) => [Buffer.from([value.length]), value]));
          meta.push(record(this.instanceFqdn, TYPE_TXT, 4500, txt));
        }
        if (q.type === TYPE_A) {
          const ip = lanIPv4().split(".").map(Number);
          meta.push(record(this.hostname, TYPE_A, 120, Buffer.from(ip)));
        }
      }
      if (q.type === TYPE_A && lower === this.hostname.toLowerCase()) {
        const ip = lanIPv4().split(".").map(Number);
        meta.push(record(this.hostname, TYPE_A, 120, Buffer.from(ip)));
      }
      parts.push(...meta);
    };
    questions.forEach(answer);
    const header = Buffer.alloc(12);
    header.writeUInt16BE(0, 0);
    header.writeUInt16BE(33792, 2);
    header.writeUInt16BE(0, 4);
    header.writeUInt16BE(parts.length, 6);
    return Buffer.concat([header, ...parts]);
  }
  handle(msg, source, sock) {
    try {
      if (msg.length < 12 || !this.rateLimiter.allow(source)) return;
      const flags = msg.readUInt16BE(2);
      if ((flags & 32768) !== 0 || (flags >> 11 & 15) !== 0) return;
      const { questions } = parseQuestions(msg);
      if (questions.length === 0) return;
      const answer = this.buildAnswer(questions);
      if (answer.readUInt16BE(6) === 0) return;
      sock.send(answer, MDNS_PORT, MDNS_ADDR, () => {
      });
    } catch {
    }
  }
};

// src/discovery.ts
var import_node_dgram2 = __toESM(require("node:dgram"));
var DEFAULT_DISCOVERY_PORT = 53319;
var DISCOVERY_GROUP = "224.0.0.167";
var DiscoveryResponder = class {
  constructor(port, deviceName, discoveryPort = DEFAULT_DISCOVERY_PORT, codeTags = () => []) {
    this.port = port;
    this.discoveryPort = discoveryPort;
    this.codeTags = codeTags;
    this.deviceName = resolvedDeviceName(deviceName);
  }
  socket = null;
  deviceName;
  rateLimiter = new UdpRateLimiter(20, 1e4);
  resolveStartup = null;
  async start() {
    if (this.socket) return true;
    const socket = import_node_dgram2.default.createSocket({ type: "udp4", reuseAddr: true });
    this.socket = socket;
    socket.on("message", (message, remote) => {
      try {
        if (!this.rateLimiter.allow(remote.address)) return;
        const request = JSON.parse(message.toString("utf8"));
        if (request.app !== "flareins" || request.type !== "discover" || request.version !== 1) {
          return;
        }
        const tags = this.codeTags();
        const response = Buffer.from(JSON.stringify({
          app: "flareins",
          type: "device",
          version: 1,
          name: this.deviceName,
          port: this.port,
          ...tags.length > 0 ? { codeTag: tags[0], codeTags: tags } : {}
        }));
        socket.send(response, remote.port, remote.address, () => {
        });
      } catch {
      }
    });
    const ready = await new Promise((resolve) => {
      let settled = false;
      const finish = (ready2) => {
        if (settled) return;
        settled = true;
        if (this.resolveStartup === finish) this.resolveStartup = null;
        resolve(ready2);
      };
      this.resolveStartup = finish;
      socket.on("error", () => {
        if (this.socket === socket) this.socket = null;
        try {
          socket.close();
        } catch {
        }
        finish(false);
      });
      socket.once("listening", () => {
        if (this.socket !== socket) {
          finish(false);
          return;
        }
        try {
          socket.setBroadcast(true);
        } catch {
        }
        try {
          socket.setMulticastTTL(1);
        } catch {
        }
        try {
          socket.addMembership(DISCOVERY_GROUP);
        } catch {
        }
        finish(true);
      });
      socket.bind(this.discoveryPort);
    });
    return ready && this.socket === socket;
  }
  stop() {
    try {
      this.socket?.close();
    } catch {
    }
    this.socket = null;
    this.rateLimiter.clear();
    this.resolveStartup?.(false);
    this.resolveStartup = null;
  }
};

// src/rateLimiter.ts
var AuthRateLimiter = class {
  constructor(maxFailures = 5, windowMs = 5 * 6e4, blockMs = 6e4, now = Date.now) {
    this.maxFailures = maxFailures;
    this.windowMs = windowMs;
    this.blockMs = blockMs;
    this.now = now;
  }
  attempts = /* @__PURE__ */ new Map();
  isBlocked(key) {
    const entry = this.attempts.get(key);
    if (!entry) return false;
    if (entry.blockedUntil > this.now()) return true;
    this.prune(entry);
    return false;
  }
  recordFailure(key) {
    const now = this.now();
    const entry = this.attempts.get(key) ?? { failures: [], blockedUntil: 0 };
    entry.failures = entry.failures.filter((at) => at > now - this.windowMs);
    entry.failures.push(now);
    if (entry.failures.length >= this.maxFailures) {
      entry.blockedUntil = now + this.blockMs;
      entry.failures = [];
    }
    this.attempts.set(key, entry);
    this.cleanup(now);
    return entry.blockedUntil > now;
  }
  recordSuccess(key) {
    this.attempts.delete(key);
  }
  /** Forgets every failure, e.g. when the user starts a fresh pairing. */
  reset() {
    this.attempts.clear();
  }
  prune(entry) {
    const cutoff = this.now() - this.windowMs;
    entry.failures = entry.failures.filter((at) => at > cutoff);
  }
  cleanup(now) {
    for (const [key, entry] of this.attempts) {
      if (entry.blockedUntil <= now && entry.failures.every((at) => at <= now - this.windowMs)) {
        this.attempts.delete(key);
      }
    }
  }
};

// src/recoveryStore.ts
var import_node_fs12 = __toESM(require("node:fs"));
var import_node_path11 = __toESM(require("node:path"));
var import_node_crypto9 = require("node:crypto");

// src/recoveryMetadata.ts
var import_node_fs9 = __toESM(require("node:fs"));
var import_node_path8 = __toESM(require("node:path"));
var import_node_crypto7 = require("node:crypto");
var RECOVERY_PATH_FILE = "path.txt";
var MAX_RECOVERY_PATH_BYTES = 4 * 1024;
var MAX_RECOVERY_METADATA_BYTES = 64 * 1024;
var RecoveryMetadataStore = class {
  constructor(vaultRoot) {
    this.vaultRoot = vaultRoot;
  }
  readPath(directory) {
    try {
      const file = import_node_path8.default.join(directory, RECOVERY_PATH_FILE);
      const stat = assertRegularFile(this.vaultRoot, file, "recovery");
      if (stat.size > MAX_RECOVERY_PATH_BYTES) return void 0;
      return import_node_fs9.default.readFileSync(file, "utf8").trim() || void 0;
    } catch {
      return void 0;
    }
  }
  async readPathAsync(directory) {
    try {
      const file = import_node_path8.default.join(directory, RECOVERY_PATH_FILE);
      const stat = assertRegularFile(this.vaultRoot, file, "recovery");
      if (stat.size > MAX_RECOVERY_PATH_BYTES) return void 0;
      return (await import_node_fs9.default.promises.readFile(file, "utf8")).trim() || void 0;
    } catch {
      return void 0;
    }
  }
  read(directory, id) {
    try {
      const file = import_node_path8.default.join(directory, `${id}.json`);
      const stat = assertRegularFile(this.vaultRoot, file, "recovery metadata");
      if (stat.size > MAX_RECOVERY_METADATA_BYTES) return {};
      return JSON.parse(import_node_fs9.default.readFileSync(file, "utf8"));
    } catch {
      return {};
    }
  }
  async readAsync(directory, id) {
    try {
      const file = import_node_path8.default.join(directory, `${id}.json`);
      const stat = assertRegularFile(this.vaultRoot, file, "recovery metadata");
      if (stat.size > MAX_RECOVERY_METADATA_BYTES) return {};
      return JSON.parse(await import_node_fs9.default.promises.readFile(file, "utf8"));
    } catch {
      return {};
    }
  }
  writePath(directory, normalized) {
    const target = import_node_path8.default.join(directory, RECOVERY_PATH_FILE);
    const temporary = import_node_path8.default.join(directory, `.${(0, import_node_crypto7.randomBytes)(8).toString("hex")}.path.tmp`);
    try {
      import_node_fs9.default.writeFileSync(temporary, normalized, "utf8");
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        import_node_fs9.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
  }
  async writePathAsync(directory, normalized) {
    const target = import_node_path8.default.join(directory, RECOVERY_PATH_FILE);
    const temporary = import_node_path8.default.join(directory, `.${(0, import_node_crypto7.randomBytes)(8).toString("hex")}.path.tmp`);
    try {
      await import_node_fs9.default.promises.writeFile(temporary, normalized, "utf8");
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        await import_node_fs9.default.promises.unlink(temporary);
      } catch {
      }
      throw error;
    }
  }
  write(directory, id, device, sourceId, hash2) {
    const snapshot = import_node_path8.default.join(directory, `${id}.md`);
    const stat = assertRegularFile(this.vaultRoot, snapshot, "recovery");
    const target = import_node_path8.default.join(directory, `${id}.json`);
    const temporary = import_node_path8.default.join(directory, `.${id}.${(0, import_node_crypto7.randomBytes)(4).toString("hex")}.json.tmp`);
    try {
      import_node_fs9.default.writeFileSync(
        temporary,
        JSON.stringify({
          device: optionalMetadata(device, 256),
          sourceId: optionalMetadata(sourceId, 256),
          hash: hash2,
          size: stat.size,
          mtimeMs: stat.mtimeMs,
          ctimeMs: stat.ctimeMs
        }),
        "utf8"
      );
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        import_node_fs9.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
  }
  async writeAsync(directory, id, device, sourceId, hash2) {
    const snapshot = import_node_path8.default.join(directory, `${id}.md`);
    const stat = assertRegularFile(this.vaultRoot, snapshot, "recovery");
    const target = import_node_path8.default.join(directory, `${id}.json`);
    const temporary = import_node_path8.default.join(directory, `.${id}.${(0, import_node_crypto7.randomBytes)(4).toString("hex")}.json.tmp`);
    try {
      await import_node_fs9.default.promises.writeFile(
        temporary,
        JSON.stringify({
          device: optionalMetadata(device, 256),
          sourceId: optionalMetadata(sourceId, 256),
          hash: hash2,
          size: stat.size,
          mtimeMs: stat.mtimeMs,
          ctimeMs: stat.ctimeMs
        }),
        "utf8"
      );
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        await import_node_fs9.default.promises.unlink(temporary);
      } catch {
      }
      throw error;
    }
  }
  ensure(directory, id, hash2) {
    const metadata = this.read(directory, id);
    if (isDeclaredHash(metadata.hash)) return;
    this.write(directory, id, metadata.device, metadata.sourceId, hash2);
  }
  async ensureAsync(directory, id, hash2) {
    const metadata = await this.readAsync(directory, id);
    if (isDeclaredHash(metadata.hash)) return;
    await this.writeAsync(directory, id, metadata.device, metadata.sourceId, hash2);
  }
};
function verifiedSnapshotMetadata(metadata, stat) {
  const hash2 = isDeclaredHash(metadata.hash) ? metadata.hash : void 0;
  const size = typeof metadata.size === "number" && Number.isSafeInteger(metadata.size) && metadata.size === stat.size ? metadata.size : void 0;
  const mtimeMs = typeof metadata.mtimeMs === "number" && metadata.mtimeMs === stat.mtimeMs ? metadata.mtimeMs : void 0;
  const ctimeMs = typeof metadata.ctimeMs === "number" && metadata.ctimeMs === stat.ctimeMs ? metadata.ctimeMs : void 0;
  return hash2 && size !== void 0 && mtimeMs !== void 0 && ctimeMs !== void 0 ? { hash: hash2, size } : void 0;
}
function isDeclaredHash(value) {
  return typeof value === "string" && /^[a-f0-9]{64}$/.test(value);
}
function optionalMetadata(value, maxLength) {
  return typeof value === "string" ? value.slice(0, maxLength) : null;
}

// src/recoveryLimits.ts
var RECOVERY_ID_PATTERN = /^\d+_[a-f0-9]{8}$/;
var RECOVERY_RETENTION_MS = 7 * 24 * 60 * 60 * 1e3;
var MAX_RECOVERY_PAGE = 20;
var MAX_RECOVERY_SNAPSHOT_BYTES = 2 * 1024 * 1024;
var MAX_RECOVERY_PATHS = 256;
var MAX_RECOVERY_TOTAL_BYTES = 256 * 1024 * 1024;
function isRecoverySnapshotName(name) {
  return name.endsWith(".md") && RECOVERY_ID_PATTERN.test(name.slice(0, -".md".length));
}

// src/recoveryEntries.ts
var import_node_fs10 = __toESM(require("node:fs"));
var import_node_path9 = __toESM(require("node:path"));
var import_node_crypto8 = require("node:crypto");
function normalizeRecoveryTimestamp(value) {
  if (!Number.isFinite(value) || value < 0 || value > Number.MAX_SAFE_INTEGER) {
    throw new Error("invalid recovery timestamp");
  }
  return Math.floor(value);
}
function recoveryIdTimestamp(id) {
  const timestamp = Number(id.split("_")[0]);
  return Number.isSafeInteger(timestamp) && timestamp >= 0 ? timestamp : 0;
}
function compareSnapshotsNewestFirst(a, b) {
  return recoveryIdTimestamp(b) - recoveryIdTimestamp(a) || b.localeCompare(a);
}
function hash(value) {
  return (0, import_node_crypto8.createHash)("sha256").update(value).digest("hex");
}
function readHistoryEntry(vaultRoot, directory, id, relative, metadata) {
  const absolute = import_node_path9.default.join(directory, `${id}.md`);
  const stat = assertRegularFile(vaultRoot, absolute, "recovery");
  if (stat.size > MAX_RECOVERY_SNAPSHOT_BYTES) {
    throw new Error("recovery snapshot exceeds size limit");
  }
  const entryMetadata = metadata.read(directory, id);
  const verified = verifiedSnapshotMetadata(entryMetadata, stat);
  let size;
  let entryHash;
  if (verified) {
    size = verified.size;
    entryHash = verified.hash;
  } else {
    const content = import_node_fs10.default.readFileSync(absolute, "utf8");
    size = Buffer.byteLength(content, "utf8");
    entryHash = hash(content);
  }
  return {
    path: relative,
    id,
    createdAt: recoveryIdTimestamp(id) || stat.mtimeMs,
    size,
    hash: entryHash,
    device: typeof entryMetadata.device === "string" ? entryMetadata.device : void 0,
    sourceId: typeof entryMetadata.sourceId === "string" ? entryMetadata.sourceId : void 0
  };
}
async function readHistoryEntryAsync(vaultRoot, directory, id, relative, metadata) {
  const absolute = import_node_path9.default.join(directory, `${id}.md`);
  const stat = assertRegularFile(vaultRoot, absolute, "recovery");
  if (stat.size > MAX_RECOVERY_SNAPSHOT_BYTES) {
    throw new Error("recovery snapshot exceeds size limit");
  }
  const entryMetadata = await metadata.readAsync(directory, id);
  const verified = verifiedSnapshotMetadata(entryMetadata, stat);
  let size;
  let entryHash;
  if (verified) {
    size = verified.size;
    entryHash = verified.hash;
  } else {
    const content = await import_node_fs10.default.promises.readFile(absolute, "utf8");
    size = Buffer.byteLength(content, "utf8");
    entryHash = hash(content);
  }
  return {
    path: relative,
    id,
    createdAt: recoveryIdTimestamp(id) || stat.mtimeMs,
    size,
    hash: entryHash,
    device: typeof entryMetadata.device === "string" ? entryMetadata.device : void 0,
    sourceId: typeof entryMetadata.sourceId === "string" ? entryMetadata.sourceId : void 0
  };
}

// src/recoveryStorage.ts
var import_node_fs11 = __toESM(require("node:fs"));
var import_node_path10 = __toESM(require("node:path"));
var RecoveryStorage = class {
  constructor(options) {
    this.options = options;
  }
  ids(directory) {
    if (!safeExistingDirectory(this.options.vaultRoot, directory, "recovery")) return [];
    return import_node_fs11.default.readdirSync(directory).filter(isRecoverySnapshotName).map((name) => name.slice(0, -".md".length));
  }
  async idsAsync(directory) {
    if (!safeExistingDirectory(this.options.vaultRoot, directory, "recovery")) return [];
    return (await import_node_fs11.default.promises.readdir(directory)).filter(isRecoverySnapshotName).map((name) => name.slice(0, -".md".length));
  }
  trim(directory) {
    const excess = this.ids(directory).sort(compareSnapshotsNewestFirst).slice(MAX_RECOVERY_PAGE);
    for (const id of excess) {
      try {
        import_node_fs11.default.unlinkSync(import_node_path10.default.join(directory, `${id}.md`));
      } catch {
      }
      try {
        import_node_fs11.default.unlinkSync(import_node_path10.default.join(directory, `${id}.json`));
      } catch {
      }
    }
  }
  async trimAsync(directory) {
    const excess = (await this.idsAsync(directory)).sort(compareSnapshotsNewestFirst).slice(MAX_RECOVERY_PAGE);
    for (const id of excess) {
      try {
        await import_node_fs11.default.promises.unlink(import_node_path10.default.join(directory, `${id}.md`));
      } catch {
      }
      try {
        await import_node_fs11.default.promises.unlink(import_node_path10.default.join(directory, `${id}.json`));
      } catch {
      }
    }
  }
  /** Reports total recovery storage and known paths for quota enforcement. */
  async usageAsync() {
    const usage = { pathCount: 0, bytes: 0, paths: /* @__PURE__ */ new Set() };
    const { vaultRoot, root } = this.options;
    if (!safeExistingDirectory(vaultRoot, root, "recovery")) return usage;
    for (const entry of await import_node_fs11.default.promises.readdir(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const directory = import_node_path10.default.join(root, entry.name);
      let files;
      try {
        files = await import_node_fs11.default.promises.readdir(directory, { withFileTypes: true });
      } catch {
        continue;
      }
      let hasSnapshot = false;
      for (const file of files) {
        if (!file.isFile()) continue;
        try {
          const stat = await import_node_fs11.default.promises.stat(import_node_path10.default.join(directory, file.name));
          usage.bytes += stat.size;
          if (isRecoverySnapshotName(file.name)) hasSnapshot = true;
        } catch {
        }
      }
      if (!hasSnapshot) continue;
      usage.pathCount++;
      const value = await this.options.metadata.readPathAsync(directory);
      if (!value) continue;
      try {
        usage.paths.add(this.options.normalizePath(value));
      } catch {
      }
    }
    return usage;
  }
  purgeExpired(now = Date.now()) {
    const { vaultRoot, root } = this.options;
    if (!safeExistingDirectory(vaultRoot, root, "recovery")) return;
    const cutoff = now - RECOVERY_RETENTION_MS;
    for (const entry of import_node_fs11.default.readdirSync(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const directory = import_node_path10.default.join(root, entry.name);
      let files;
      try {
        files = import_node_fs11.default.readdirSync(directory, { withFileTypes: true });
      } catch {
        continue;
      }
      for (const file of files) {
        if (!file.isFile()) continue;
        const absolute = import_node_path10.default.join(directory, file.name);
        try {
          const stat = import_node_fs11.default.lstatSync(absolute);
          if (!stat.isFile()) continue;
          if (file.name.endsWith(".md") && stat.mtimeMs < cutoff) {
            import_node_fs11.default.unlinkSync(absolute);
          } else if (file.name.endsWith(".json")) {
            const id = file.name.slice(0, -".json".length);
            if (RECOVERY_ID_PATTERN.test(id) && !import_node_fs11.default.existsSync(import_node_path10.default.join(directory, `${id}.md`))) {
              import_node_fs11.default.unlinkSync(absolute);
            }
          }
        } catch {
        }
      }
      try {
        const remaining = import_node_fs11.default.readdirSync(directory);
        if (!remaining.some(isRecoverySnapshotName)) {
          try {
            import_node_fs11.default.unlinkSync(import_node_path10.default.join(directory, RECOVERY_PATH_FILE));
          } catch {
          }
        }
        if (import_node_fs11.default.readdirSync(directory).length === 0) import_node_fs11.default.rmdirSync(directory);
      } catch {
      }
    }
  }
  async purgeExpiredAsync(now = Date.now()) {
    const { vaultRoot, root } = this.options;
    if (!safeExistingDirectory(vaultRoot, root, "recovery")) return;
    const cutoff = now - RECOVERY_RETENTION_MS;
    for (const entry of await import_node_fs11.default.promises.readdir(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const directory = import_node_path10.default.join(root, entry.name);
      let files;
      try {
        files = await import_node_fs11.default.promises.readdir(directory, { withFileTypes: true });
      } catch {
        continue;
      }
      for (const file of files) {
        if (!file.isFile()) continue;
        const absolute = import_node_path10.default.join(directory, file.name);
        try {
          const stat = await import_node_fs11.default.promises.lstat(absolute);
          if (!stat.isFile()) continue;
          if (file.name.endsWith(".md") && stat.mtimeMs < cutoff) {
            await import_node_fs11.default.promises.unlink(absolute);
          } else if (file.name.endsWith(".json")) {
            const id = file.name.slice(0, -".json".length);
            if (RECOVERY_ID_PATTERN.test(id) && !import_node_fs11.default.existsSync(import_node_path10.default.join(directory, `${id}.md`))) {
              await import_node_fs11.default.promises.unlink(absolute);
            }
          }
        } catch {
        }
      }
      try {
        const remaining = await import_node_fs11.default.promises.readdir(directory);
        if (!remaining.some(isRecoverySnapshotName)) {
          try {
            await import_node_fs11.default.promises.unlink(import_node_path10.default.join(directory, RECOVERY_PATH_FILE));
          } catch {
          }
        }
        if ((await import_node_fs11.default.promises.readdir(directory)).length === 0) await import_node_fs11.default.promises.rmdir(directory);
      } catch {
      }
    }
  }
};

// src/recoveryStore.ts
var RecoveryStore = class {
  root;
  vaultRoot;
  metadata;
  storage;
  constructor(vaultRoot) {
    this.vaultRoot = import_node_path11.default.resolve(vaultRoot);
    this.root = import_node_path11.default.join(this.vaultRoot, ".flareins", "recovery");
    ensureSafeDirectory(this.vaultRoot, this.root, "recovery");
    this.metadata = new RecoveryMetadataStore(this.vaultRoot);
    this.storage = new RecoveryStorage({
      vaultRoot: this.vaultRoot,
      root: this.root,
      metadata: this.metadata,
      normalizePath: (relative) => this.normalize(relative)
    });
  }
  paths() {
    if (!safeExistingDirectory(this.vaultRoot, this.root, "recovery")) return [];
    const result = /* @__PURE__ */ new Set();
    for (const entry of import_node_fs12.default.readdirSync(this.root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      try {
        const directory = import_node_path11.default.join(this.root, entry.name);
        if (!import_node_fs12.default.readdirSync(directory).some(isRecoverySnapshotName)) continue;
        const value = this.metadata.readPath(directory);
        if (value) result.add(this.normalize(value));
      } catch {
      }
    }
    return [...result].sort();
  }
  async pathsAsync() {
    if (!safeExistingDirectory(this.vaultRoot, this.root, "recovery")) return [];
    const result = /* @__PURE__ */ new Set();
    for (const entry of await import_node_fs12.default.promises.readdir(this.root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      try {
        const directory = import_node_path11.default.join(this.root, entry.name);
        if (!(await import_node_fs12.default.promises.readdir(directory)).some(isRecoverySnapshotName)) continue;
        const value = await this.metadata.readPathAsync(directory);
        if (value) result.add(this.normalize(value));
      } catch {
      }
    }
    return [...result].sort();
  }
  /** Reports total recovery storage and known paths for quota enforcement. */
  async usageAsync() {
    return await this.storage.usageAsync();
  }
  normalizePath(relative) {
    return this.normalize(relative);
  }
  list(relative, limit = MAX_RECOVERY_PAGE) {
    this.storage.purgeExpired();
    const directory = this.directory(relative);
    if (!safeExistingDirectory(this.vaultRoot, directory, "recovery")) return [];
    const entries = [];
    const pageSize = Math.min(Math.max(limit, 1), MAX_RECOVERY_PAGE);
    for (const id of this.storage.ids(directory).sort(compareSnapshotsNewestFirst).slice(0, pageSize)) {
      try {
        entries.push(readHistoryEntry(this.vaultRoot, directory, id, relative, this.metadata));
      } catch {
      }
    }
    return entries;
  }
  async listAsync(relative, limit = MAX_RECOVERY_PAGE) {
    await this.storage.purgeExpiredAsync();
    const directory = this.directory(relative);
    if (!safeExistingDirectory(this.vaultRoot, directory, "recovery")) return [];
    const entries = [];
    const pageSize = Math.min(Math.max(limit, 1), MAX_RECOVERY_PAGE);
    const ids = (await this.storage.idsAsync(directory)).sort(compareSnapshotsNewestFirst).slice(0, pageSize);
    for (const id of ids) {
      try {
        entries.push(await readHistoryEntryAsync(this.vaultRoot, directory, id, relative, this.metadata));
      } catch {
      }
    }
    return entries;
  }
  read(relative, id) {
    if (!RECOVERY_ID_PATTERN.test(id)) throw new Error("invalid recovery id");
    const file = import_node_path11.default.join(this.directory(relative), `${id}.md`);
    let stat;
    try {
      stat = assertRegularFile(this.vaultRoot, file, "recovery");
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT") {
        throw new Error(`missing recovery snapshot: ${id}`);
      }
      throw error;
    }
    if (stat.size > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    return import_node_fs12.default.readFileSync(file, "utf8");
  }
  async readAsync(relative, id) {
    if (!RECOVERY_ID_PATTERN.test(id)) throw new Error("invalid recovery id");
    const file = import_node_path11.default.join(this.directory(relative), `${id}.md`);
    let stat;
    try {
      stat = assertRegularFile(this.vaultRoot, file, "recovery");
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT") {
        throw new Error(`missing recovery snapshot: ${id}`);
      }
      throw error;
    }
    if (stat.size > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    return import_node_fs12.default.promises.readFile(file, "utf8");
  }
  import(relative, content, createdAt, device, sourceId) {
    if (!content.trim()) throw new Error("empty recovery snapshot");
    if (Buffer.byteLength(content, "utf8") > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    const timestamp = normalizeRecoveryTimestamp(createdAt);
    this.storage.purgeExpired();
    const normalized = this.normalize(relative);
    const directory = this.directory(normalized);
    ensureSafeDirectory(this.vaultRoot, directory, "recovery");
    const hash2 = this.hash(content);
    let duplicate;
    for (const id2 of this.storage.ids(directory)) {
      try {
        if (this.hash(this.read(normalized, id2)) !== hash2) continue;
        duplicate = id2;
        break;
      } catch {
      }
    }
    if (duplicate) {
      this.metadata.writePath(directory, normalized);
      try {
        this.metadata.ensure(directory, duplicate, hash2);
      } catch {
      }
      return readHistoryEntry(this.vaultRoot, directory, duplicate, normalized, this.metadata);
    }
    let id = `${timestamp}_${(0, import_node_crypto9.randomBytes)(4).toString("hex")}`;
    while (import_node_fs12.default.existsSync(import_node_path11.default.join(directory, `${id}.md`))) {
      id = `${timestamp}_${(0, import_node_crypto9.randomBytes)(4).toString("hex")}`;
    }
    const target = import_node_path11.default.join(directory, `${id}.md`);
    const temporary = import_node_path11.default.join(directory, `.${(0, import_node_crypto9.randomBytes)(8).toString("hex")}.tmp`);
    try {
      import_node_fs12.default.writeFileSync(temporary, content, "utf8");
      import_node_fs12.default.renameSync(temporary, target);
      this.metadata.write(directory, id, device, sourceId, hash2);
      this.metadata.writePath(directory, normalized);
    } catch (error) {
      try {
        import_node_fs12.default.unlinkSync(temporary);
      } catch {
      }
      try {
        import_node_fs12.default.unlinkSync(target);
      } catch {
      }
      try {
        import_node_fs12.default.unlinkSync(import_node_path11.default.join(directory, `${id}.json`));
      } catch {
      }
      throw error;
    }
    this.storage.trim(directory);
    return readHistoryEntry(this.vaultRoot, directory, id, normalized, this.metadata);
  }
  async importAsync(relative, content, createdAt, device, sourceId, purge = true) {
    if (!content.trim()) throw new Error("empty recovery snapshot");
    if (Buffer.byteLength(content, "utf8") > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    const timestamp = normalizeRecoveryTimestamp(createdAt);
    if (purge) await this.storage.purgeExpiredAsync();
    const normalized = this.normalize(relative);
    const directory = this.directory(normalized);
    ensureSafeDirectory(this.vaultRoot, directory, "recovery");
    const hash2 = this.hash(content);
    let duplicate;
    for (const id2 of await this.storage.idsAsync(directory)) {
      try {
        if (this.hash(await this.readAsync(normalized, id2)) !== hash2) continue;
        duplicate = id2;
        break;
      } catch {
      }
    }
    if (duplicate) {
      await this.metadata.writePathAsync(directory, normalized);
      try {
        await this.metadata.ensureAsync(directory, duplicate, hash2);
      } catch {
      }
      return await readHistoryEntryAsync(this.vaultRoot, directory, duplicate, normalized, this.metadata);
    }
    let id = `${timestamp}_${(0, import_node_crypto9.randomBytes)(4).toString("hex")}`;
    while (import_node_fs12.default.existsSync(import_node_path11.default.join(directory, `${id}.md`))) {
      id = `${timestamp}_${(0, import_node_crypto9.randomBytes)(4).toString("hex")}`;
    }
    const target = import_node_path11.default.join(directory, `${id}.md`);
    const temporary = import_node_path11.default.join(directory, `.${(0, import_node_crypto9.randomBytes)(8).toString("hex")}.tmp`);
    try {
      await import_node_fs12.default.promises.writeFile(temporary, content, "utf8");
      await import_node_fs12.default.promises.rename(temporary, target);
      await this.metadata.writeAsync(directory, id, device, sourceId, hash2);
      await this.metadata.writePathAsync(directory, normalized);
    } catch (error) {
      try {
        await import_node_fs12.default.promises.unlink(temporary);
      } catch {
      }
      try {
        await import_node_fs12.default.promises.unlink(target);
      } catch {
      }
      try {
        await import_node_fs12.default.promises.unlink(import_node_path11.default.join(directory, `${id}.json`));
      } catch {
      }
      throw error;
    }
    await this.storage.trimAsync(directory);
    return await readHistoryEntryAsync(this.vaultRoot, directory, id, normalized, this.metadata);
  }
  async purgeExpiredAsync(now = Date.now()) {
    await this.storage.purgeExpiredAsync(now);
  }
  purgeExpired(now = Date.now()) {
    this.storage.purgeExpired(now);
  }
  normalize(relative) {
    const clean = relative.replace(/\\/g, "/").trim();
    const parts = clean.split("/").filter(Boolean);
    if (!clean || clean.startsWith("/") || /^[A-Za-z]:/.test(clean) || !clean.endsWith(".md") || Buffer.byteLength(clean, "utf8") > MAX_RECOVERY_PATH_BYTES || parts.some((part) => part === ".." || part === "." || part.startsWith("."))) {
      throw new Error("invalid recovery path");
    }
    return parts.join("/");
  }
  directory(relative) {
    return import_node_path11.default.join(this.root, this.hash(this.normalize(relative)));
  }
  hash(value) {
    return (0, import_node_crypto9.createHash)("sha256").update(value).digest("hex");
  }
};

// src/vcStore.ts
var import_node_fs13 = require("node:fs");
var import_node_path12 = require("node:path");
var import_node_timers3 = require("node:timers");
var VcStore = class {
  state;
  file;
  saveTimer = null;
  dirty = false;
  constructor(configDir) {
    this.file = (0, import_node_path12.join)(configDir, "vc-state.json");
    this.state = this.load();
  }
  load() {
    try {
      if ((0, import_node_fs13.existsSync)(this.file)) {
        const parsed = JSON.parse((0, import_node_fs13.readFileSync)(this.file, "utf8"));
        if (parsed && typeof parsed === "object" && parsed.metas && typeof parsed.metas === "object" && !Array.isArray(parsed.metas) && parsed.knowledge) {
          const metas = /* @__PURE__ */ Object.create(null);
          for (const [path11, meta] of Object.entries(parsed.metas)) {
            if (UNSAFE_CLOCK_NODES.has(path11)) continue;
            const vc = sanitizeVectorClock(meta?.vc);
            if (!vc) continue;
            metas[path11] = {
              vc,
              state: meta.state === "deleted" ? "deleted" : "live",
              hash: typeof meta.hash === "string" ? meta.hash : ""
            };
          }
          return { metas, knowledge: sanitizeVectorClock(parsed.knowledge) ?? {} };
        }
      }
    } catch {
    }
    return { metas: /* @__PURE__ */ Object.create(null), knowledge: {} };
  }
  /** Coalesces burst updates (for example a first large sync) into one write. */
  saveSoon() {
    this.dirty = true;
    if (this.saveTimer) return;
    this.saveTimer = (0, import_node_timers3.setTimeout)(() => {
      this.saveTimer = null;
      if (!this.dirty) return;
      this.dirty = false;
      try {
        this.save();
      } catch (error) {
        this.dirty = true;
        console.warn("FlareIns: failed to persist vector-clock state", error);
      }
    }, 200);
  }
  /** Writes any pending causal metadata; called when the LAN server stops. */
  flush() {
    if (this.saveTimer) {
      (0, import_node_timers3.clearTimeout)(this.saveTimer);
      this.saveTimer = null;
    }
    if (!this.dirty) return;
    this.save();
    this.dirty = false;
  }
  save() {
    const temporary = `${this.file}.${process.pid}.tmp`;
    mkdirSyncSafe((0, import_node_path12.dirname)(this.file));
    try {
      (0, import_node_fs13.writeFileSync)(temporary, JSON.stringify(this.state), "utf8");
      replaceFileSync(temporary, this.file);
    } catch (error) {
      try {
        (0, import_node_fs13.unlinkSync)(temporary);
      } catch {
      }
      throw error;
    }
  }
  meta(path11) {
    if (UNSAFE_CLOCK_NODES.has(path11)) return void 0;
    return this.state.metas[path11];
  }
  set(path11, vc, state, hash2) {
    if (UNSAFE_CLOCK_NODES.has(path11)) return;
    this.state.metas[path11] = { vc, state, hash: hash2 };
    this.state.knowledge = merge(this.state.knowledge, vc);
    this.saveSoon();
  }
  remove(path11) {
    if (UNSAFE_CLOCK_NODES.has(path11)) return;
    delete this.state.metas[path11];
    this.saveSoon();
  }
  /**
   * Brings causal metadata in line with the desktop vault before a file list
   * is sent. Unchanged files keep their clock; edits, new files and deletions
   * advance the desktop component exactly once.
   */
  reconcileLocal(files, node = "desktop") {
    let changed = false;
    for (const [path11, hash2] of files) {
      const existing = this.state.metas[path11];
      if (existing?.state === "live" && existing.hash === hash2) continue;
      const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
      this.state.metas[path11] = { vc, state: "live", hash: hash2 };
      this.state.knowledge = merge(this.state.knowledge, vc);
      changed = true;
    }
    for (const [path11, meta] of Object.entries(this.state.metas)) {
      if (meta.state !== "live" || files.has(path11)) continue;
      const vc = increment(merge(this.state.knowledge, meta.vc), node);
      this.state.metas[path11] = { vc, state: "deleted", hash: "" };
      this.state.knowledge = merge(this.state.knowledge, vc);
      changed = true;
    }
    if (changed) this.saveSoon();
  }
  /** Records a local desktop write immediately, returning the selected clock. */
  recordLocal(path11, hash2, node = "desktop") {
    const existing = this.state.metas[path11];
    if (existing?.state === "live" && existing.hash === hash2) return existing.vc;
    const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
    this.set(path11, vc, "live", hash2);
    return vc;
  }
  /** Records a local desktop deletion immediately. */
  recordLocalDelete(path11, node = "desktop") {
    const existing = this.state.metas[path11];
    if (existing?.state === "deleted") return existing.vc;
    const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
    this.set(path11, vc, "deleted", "");
    return vc;
  }
  /** Rename is one causal event shared by the old tombstone and new live path. */
  recordLocalRename(from, to, hash2, node = "desktop") {
    const existing = this.state.metas[from] ?? this.state.metas[to];
    const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
    this.state.metas[from] = { vc, state: "deleted", hash: "" };
    this.state.metas[to] = { vc, state: "live", hash: hash2 };
    this.state.knowledge = merge(this.state.knowledge, vc);
    this.saveSoon();
    return vc;
  }
  list() {
    return Object.entries(this.state.metas).map(([path11, value]) => ({ path: path11, ...value }));
  }
  knowledge() {
    return { ...this.state.knowledge };
  }
};
function mkdirSyncSafe(dir) {
  try {
    (0, import_node_fs13.mkdirSync)(dir, { recursive: true });
  } catch {
  }
}
function merge(a, b) {
  const result = { ...a };
  for (const [node, value] of Object.entries(b)) {
    if (value > (result[node] ?? 0)) result[node] = value;
  }
  return result;
}
function compare(a, b) {
  const nodes = /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)]);
  let aGreater = false;
  let bGreater = false;
  for (const node of nodes) {
    const av = a[node] ?? 0;
    const bv = b[node] ?? 0;
    if (av > bv) aGreater = true;
    if (bv > av) bGreater = true;
  }
  if (aGreater && bGreater) return "concurrent";
  if (aGreater) return "a-dominates";
  if (bGreater) return "b-dominates";
  return "equal";
}
function increment(vc, node) {
  return { ...vc, [node]: (vc[node] ?? 0) + 1 };
}
var MAX_CLOCK_NODES = 64;
var MAX_CLOCK_NODE_LENGTH = 64;
var UNSAFE_CLOCK_NODES = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]);
function sanitizeVectorClock(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const entries = Object.entries(value);
  if (entries.length > MAX_CLOCK_NODES) return void 0;
  const clock = /* @__PURE__ */ Object.create(null);
  for (const [node, count] of entries) {
    if (typeof node !== "string" || node.length === 0 || node.length > MAX_CLOCK_NODE_LENGTH || UNSAFE_CLOCK_NODES.has(node) || typeof count !== "number" || !Number.isSafeInteger(count) || count < 0) {
      return void 0;
    }
    clock[node] = count;
  }
  return clock;
}

// src/lanServer.ts
var import_node_path13 = require("node:path");

// src/lanHistoryRoutes.ts
var import_node_crypto10 = require("node:crypto");
async function handleHistoryRoute(message, send, context) {
  const requireHistory = () => {
    if (!context.enabled || !context.supportsHistory) {
      throw new Error("history sync is disabled");
    }
  };
  switch (message.type) {
    case "requestHistoryPaths": {
      requireHistory();
      send({ type: "historyPaths", paths: (await context.recovery.pathsAsync()).slice(0, 20) });
      return true;
    }
    case "historyRequest": {
      requireHistory();
      const limit = Math.min(Math.max(message.limit ?? 20, 1), 20);
      send({
        type: "historyList",
        path: message.path,
        entries: await context.recovery.listAsync(message.path, limit)
      });
      return true;
    }
    case "historyFetch": {
      requireHistory();
      const entry = (await context.recovery.listAsync(message.path)).find((item) => item.id === message.id);
      if (!entry) {
        send({ type: "error", detail: `missing recovery snapshot: ${message.id}` });
        return true;
      }
      const content = await context.recovery.readAsync(message.path, message.id);
      const hash2 = (0, import_node_crypto10.createHash)("sha256").update(Buffer.from(content, "utf8")).digest("hex");
      if (hash2 !== entry.hash) {
        send({ type: "error", detail: `recovery hash mismatch: ${message.id}` });
        return true;
      }
      send({
        type: "historyContent",
        path: message.path,
        id: message.id,
        createdAt: entry.createdAt,
        content,
        hash: hash2,
        device: entry.device,
        sourceId: entry.sourceId
      });
      return true;
    }
    case "historyPush": {
      requireHistory();
      let accepted = 0;
      await context.recovery.purgeExpiredAsync();
      const usage = await context.recovery.usageAsync();
      let pathCount = usage.pathCount;
      let totalBytes = usage.bytes;
      for (const snapshot of message.snapshots.slice(0, 20)) {
        const contentBytes = Buffer.byteLength(snapshot.content, "utf8");
        if (contentBytes > MAX_RECOVERY_SNAPSHOT_BYTES) {
          continue;
        }
        let normalized;
        try {
          normalized = context.recovery.normalizePath(snapshot.path);
        } catch {
          continue;
        }
        const knownPath = usage.paths.has(normalized);
        if (!knownPath && pathCount >= MAX_RECOVERY_PATHS || totalBytes + contentBytes > MAX_RECOVERY_TOTAL_BYTES) {
          continue;
        }
        const hash2 = (0, import_node_crypto10.createHash)("sha256").update(Buffer.from(snapshot.content, "utf8")).digest("hex");
        if (hash2 !== snapshot.hash) continue;
        try {
          await context.recovery.importAsync(
            snapshot.path,
            snapshot.content,
            snapshot.createdAt,
            snapshot.device,
            snapshot.id,
            false
          );
          accepted++;
          totalBytes += contentBytes;
          if (!knownPath) {
            pathCount++;
            usage.paths.add(normalized);
          }
        } catch {
        }
      }
      send({ type: "historyPushResult", accepted });
      return true;
    }
    default:
      return false;
  }
}

// src/lanFileRoutes.ts
var import_node_crypto12 = require("node:crypto");

// src/canonicalContent.ts
var import_node_crypto11 = require("node:crypto");
function normalizeContent(text) {
  const lines = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
  const trimmed = lines.map((line) => line.replace(/[ \t]+$/g, ""));
  let end = trimmed.length - 1;
  while (end >= 0 && trimmed[end].length === 0) end--;
  if (end < 0) return "";
  return `${trimmed.slice(0, end + 1).join("\n")}
`;
}
function canonicalHash(text) {
  return (0, import_node_crypto11.createHash)("sha256").update(normalizeContent(text), "utf8").digest("hex");
}
function canonicalSortedFirst(a, b) {
  const left = normalizeContent(a);
  const right = normalizeContent(b);
  if (left === right) return left;
  return canonicalHash(left) <= canonicalHash(right) ? left : right;
}

// src/accountData.ts
function parseAccount(text) {
  const lines = text.split("\n");
  const records = [];
  let current = null;
  for (const raw of lines) {
    const line = raw.trim();
    const heading = /^\*+\s+\[([a-z0-9]{8})]\s+(\d{4}-\d{2}-\d{2})(?:\s+(.*))?$/.exec(line);
    if (heading) {
      if (current) records.push(current);
      const tag = /(?:^|\s):([^:\s]+(?::[^:\s]+)*):\s*$/.exec(heading[3] ?? "")?.[1]?.split(":")[0] ?? "";
      current = {
        id: heading[1],
        date: heading[2],
        amountCents: 0,
        category: normalizeCategory(tag),
        note: ""
      };
      continue;
    }
    if (!current) continue;
    const amount = /^\s*:AMOUNT:\s*(.+?)\s*$/.exec(line);
    if (amount) current.amountCents = Math.round(Number(amount[1]) * 100) || 0;
    const note = /^\s*:NOTE:\s*(.*?)\s*$/.exec(line);
    if (note) current.note = note[1];
  }
  if (current) records.push(current);
  return records.filter((record2) => record2.amountCents > 0);
}
function renderAccount(records) {
  const lines = ["#+TITLE: Account", "#+TYPE: flareins-account", "#+VERSION: 1"];
  const months = [...new Set(records.map((record2) => record2.date.slice(0, 7)))].sort((a, b) => b.localeCompare(a));
  for (const month of months) {
    lines.push("", `* ${month}`);
    records.filter((record2) => record2.date.startsWith(`${month}-`)).sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id)).forEach((record2) => {
      lines.push(`** [${record2.id}] ${record2.date} :${record2.category}:`);
      lines.push(":PROPERTIES:");
      lines.push(`:AMOUNT: ${formatAmount(record2.amountCents)}`);
      if (record2.note.length > 0) lines.push(`:NOTE: ${record2.note}`);
      lines.push(":END:");
    });
  }
  return `${lines.join("\n")}
`;
}
function formatAmount(cents) {
  return (cents / 100).toFixed(2);
}
function normalizeCategory(raw) {
  const trimmed = raw.replace(/^[\s:：\u00a0\u2007\u202f\u3000]+|[\s:：\u00a0\u2007\u202f\u3000]+$/g, "");
  const normalized = trimmed.replace(/[\s:：\u00a0\u2007\u202f\u3000]+/g, "-").replace(/-+/g, "-").slice(0, 24);
  return normalized.length > 0 ? normalized : "uncategorized";
}
function newAccountId(records) {
  const existing = new Set(records.map((record2) => record2.id));
  for (let attempt = 0; attempt < 20; attempt++) {
    const id = Math.random().toString(16).slice(2, 10).padEnd(8, "0");
    if (!existing.has(id)) return id;
  }
  return Date.now().toString(16).slice(-8);
}

// src/recordMerge.ts
var TASK_HEADING = /^(\*)[ \t]+(.*)$/;
var TASK_TAGS = /[ \t]+(:[^\s:]+(?::[^\s:]+)*:)[ \t]*$/;
var TASK_PRIORITY = /^\[#[A-Za-z]\][ \t]*/;
var TASK_KEYWORDS = /* @__PURE__ */ new Set([
  "TODO",
  "DONE",
  "NEXT",
  "WAIT",
  "WAITING",
  "HOLD",
  "CANCELLED",
  "CANCELED",
  "IN-PROGRESS",
  "STARTED",
  "DELEGATED",
  "SOMEDAY"
]);
var TIMESTAMP = /[<[](\d{4})-(\d{2})-(\d{2})(?:[^>\]]*?(\d{2}):(\d{2}))?[>\]]/g;
function mergeRecordFile(path11, flareDirName, baseText, aText, bText, deletedIds = /* @__PURE__ */ new Set()) {
  const tasksPrefix = `${flareDirName}/tasks/`;
  const checkinsPrefix = `${flareDirName}/checkins/`;
  const accountFile = `${flareDirName}/account/account.org`;
  if (path11 === `${flareDirName}/tasks/sync-tombstones.json` || path11 === `${flareDirName}/account/sync-tombstones.json`) {
    return mergeTombstoneJournal(aText, bText);
  }
  if (path11.startsWith(tasksPrefix) && path11.toLowerCase().endsWith(".org")) {
    return mergeTasks(baseText, aText, bText, deletedIds);
  }
  if (path11.startsWith(checkinsPrefix) && path11.toLowerCase().endsWith(".org")) {
    return mergeCheckins(aText, bText);
  }
  if (path11 === accountFile) {
    return renderAccount2(mergeAccount(baseText, aText, bText, deletedIds));
  }
  return null;
}
function mergeTasks(baseText, aText, bText, deletedIds) {
  const a = taskRecords(aText);
  const b = taskRecords(bText);
  const base = baseText?.trim() ? taskRecords(baseText) : /* @__PURE__ */ new Map();
  const keys = [.../* @__PURE__ */ new Set([...a.keys(), ...b.keys(), ...base.keys()])].sort();
  const merged = [];
  for (const key of keys) {
    const left = a.get(key) ?? [];
    const right = b.get(key) ?? [];
    const baseline = base.get(key) ?? [];
    const count = Math.max(left.length, right.length, baseline.length);
    for (let index = 0; index < count; index++) {
      const chosen = resolveTask(baseline[index], left[index], right[index]);
      if (chosen) merged.push(chosen);
    }
  }
  const visible = merged.filter((record2) => !(record2.key.startsWith("id:") && deletedIds.has(record2.key.slice(3))));
  visible.sort((left, right) => left.key.localeCompare(right.key) || canonicalHash(left.text).localeCompare(canonicalHash(right.text)));
  const aHeader = taskHeader(aText);
  const bHeader = taskHeader(bText);
  const header = aHeader.trim().length === 0 ? normalizeContent(bHeader) : bHeader.trim().length === 0 ? normalizeContent(aHeader) : canonicalSortedFirst(`${aHeader}
`, `${bHeader}
`);
  const body = visible.map((record2) => record2.text).join("\n\n");
  const out = [header.trimEnd(), body].filter((part) => part.length > 0).join("\n\n");
  return out.length === 0 ? out : `${out}
`;
}
function taskRecords(text) {
  const lines = text.split("\n");
  const headings = [];
  lines.forEach((line, index) => {
    const match = TASK_HEADING.exec(line);
    if (match) headings.push({ line: index, rest: match[2] });
  });
  const result = /* @__PURE__ */ new Map();
  headings.forEach((heading, index) => {
    const end = headings[index + 1]?.line ?? lines.length;
    const recordText = normalizeContent(lines.slice(heading.line, end).join("\n")).trimEnd();
    const ids = taskIds(recordText);
    const key = ids.length > 0 ? `id:${ids[0]}` : `title:1\0${taskTitle(heading.rest)}`;
    const record2 = {
      key,
      text: recordText,
      latest: latestTimestamp(recordText)
    };
    const records = result.get(key) ?? [];
    records.push(record2);
    result.set(key, records);
  });
  result.forEach((records) => records.sort((a, b) => canonicalHash(a.text).localeCompare(canonicalHash(b.text))));
  return result;
}
function taskHeader(text) {
  const lines = text.split("\n");
  for (let index = 0; index < lines.length; index++) {
    if (TASK_HEADING.test(lines[index])) return lines.slice(0, index).join("\n");
  }
  return lines.join("\n");
}
function taskIds(text) {
  const ids = [];
  const pattern = /^[ \t]*:(ID|CUSTOM_ID):[ \t]*(.*?)[ \t]*$/gim;
  let match;
  while ((match = pattern.exec(text)) !== null) {
    const value = match[2].trim();
    if (value.length > 0 && !ids.includes(value)) ids.push(value);
  }
  return ids;
}
function taskTitle(rest) {
  let value = rest;
  value = value.replace(TASK_TAGS, "");
  value = value.replace(TASK_PRIORITY, "");
  const first = value.split(/\s+/).filter(Boolean)[0];
  if (first && TASK_KEYWORDS.has(first.toUpperCase())) {
    value = value.slice(value.indexOf(first) + first.length).trimStart();
  }
  return value.trim();
}
function latestTimestamp(text) {
  let latest = null;
  let match;
  TIMESTAMP.lastIndex = 0;
  while ((match = TIMESTAMP.exec(text)) !== null) {
    const at = Date.UTC(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3]),
      match[4] ? Number(match[4]) : 0,
      match[5] ? Number(match[5]) : 0
    );
    if (Number.isFinite(at) && (latest === null || at > latest)) latest = at;
  }
  return latest;
}
function resolveTask(base, left, right) {
  if (left && right) {
    if (left.text === right.text) return left;
    if (base && left.text === base.text) return right;
    if (base && right.text === base.text) return left;
    return pickNewer(left, right);
  }
  if (left) return base && left.text === base.text ? null : left;
  if (right) return base && right.text === base.text ? null : right;
  return null;
}
function pickNewer(a, b) {
  if (a.latest !== null && b.latest === null) return a;
  if (b.latest !== null && a.latest === null) return b;
  if (a.latest !== null && b.latest !== null && a.latest !== b.latest) {
    return a.latest > b.latest ? a : b;
  }
  return canonicalHash(a.text) <= canonicalHash(b.text) ? a : b;
}
function mergeCheckins(aText, bText) {
  const a = checkinCount(aText);
  const b = checkinCount(bText);
  if (a !== b) return a > b ? aText : bText;
  return canonicalSortedFirst(aText, bText);
}
function checkinCount(text) {
  return text.split("\n").filter((line) => /^[ \t]*-[ \t]*\[\d{4}-\d{2}-\d{2}][ \t]*$/.test(line)).length;
}
var ACCOUNT_HEADING = /^\*+[ \t]+\[([a-z0-9]{8})][ \t]+(\d{4}-\d{2}-\d{2})(?:[ \t]+(.*))?$/;
var ACCOUNT_TAGS = /(?:^|\s):([^:\s]+(?::[^:\s]+)*):\s*$/;
var ACCOUNT_AMOUNT = /^\s*:AMOUNT:\s*(.+?)\s*$/;
var ACCOUNT_NOTE = /^\s*:NOTE:\s*(.*?)\s*$/;
function mergeAccount(baseText, aText, bText, deletedIds) {
  const base = mapAccount(baseText ?? "");
  const local = mapAccount(aText);
  const remote = mapAccount(bText);
  const byId = /* @__PURE__ */ new Map();
  for (const id of [.../* @__PURE__ */ new Set([...base.keys(), ...local.keys(), ...remote.keys()])]) {
    const baseline = base.get(id);
    const left = local.get(id);
    const right = remote.get(id);
    let chosen;
    if (left && right) {
      if (accountContent(left) === accountContent(right)) chosen = left;
      else if (baseline && accountContent(left) === accountContent(baseline)) chosen = right;
      else if (baseline && accountContent(right) === accountContent(baseline)) chosen = left;
      else chosen = pickAccount(left, right);
    } else if (left) {
      chosen = baseline && accountContent(left) === accountContent(baseline) ? void 0 : left;
    } else if (right) {
      chosen = baseline && accountContent(right) === accountContent(baseline) ? void 0 : right;
    }
    if (chosen) byId.set(id, chosen);
  }
  const byContent = /* @__PURE__ */ new Map();
  for (const record2 of [...byId.values()].sort((a, b) => a.id.localeCompare(b.id))) {
    const key = accountContent(record2);
    const existing = byContent.get(key);
    if (!existing || record2.id < existing.id) byContent.set(key, record2);
  }
  return [...byContent.values()].filter((record2) => !deletedIds.has(record2.id)).sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}
function mapAccount(text) {
  const lines = text.split("\n");
  const headings = [];
  lines.forEach((line, index) => {
    const match = ACCOUNT_HEADING.exec(line.trim());
    if (match) headings.push({ line: index, id: match[1], date: match[2], rest: match[3] ?? "" });
  });
  const result = /* @__PURE__ */ new Map();
  headings.forEach((heading) => {
    const end = lines.findIndex((line, index) => index > heading.line && /^\*+\s+/.test(line));
    const bodyEnd = end < 0 ? lines.length : end;
    let amount = null;
    let note = "";
    for (const raw of lines.slice(heading.line + 1, bodyEnd)) {
      const amountMatch = ACCOUNT_AMOUNT.exec(raw);
      if (amountMatch) amount = parseAmountCents(amountMatch[1]);
      const noteMatch = ACCOUNT_NOTE.exec(raw);
      if (noteMatch) note = normalizeNote(noteMatch[1]);
    }
    if (amount === null) return;
    const tag = ACCOUNT_TAGS.exec(heading.rest)?.[1]?.split(":")[0] ?? "";
    result.set(heading.id, {
      id: heading.id,
      date: heading.date,
      amountCents: amount,
      category: normalizeCategory(tag),
      note
    });
  });
  return result;
}
function accountContent(record2) {
  return `${record2.date}|${record2.amountCents}|${record2.category}|${record2.note}`;
}
function pickAccount(a, b) {
  return canonicalHash(accountContent(a)) <= canonicalHash(accountContent(b)) ? a : b;
}
function renderAccount2(records) {
  const lines = ["#+TITLE: Account", "#+TYPE: flareins-account", "#+VERSION: 1"];
  const months = [...new Set(records.map((record2) => record2.date.slice(0, 7)))].sort((a, b) => b.localeCompare(a));
  for (const month of months) {
    lines.push("", `* ${month}`);
    const monthRecords = records.filter((record2) => record2.date.startsWith(`${month}-`)).sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
    for (const record2 of monthRecords) {
      lines.push(`** [${record2.id}] ${record2.date} :${record2.category}:`);
      lines.push(":PROPERTIES:");
      lines.push(`:AMOUNT: ${formatAmount(record2.amountCents)}`);
      if (record2.note.length > 0) lines.push(`:NOTE: ${record2.note}`);
      lines.push(":END:");
    }
  }
  return `${lines.join("\n")}
`;
}
function parseAmountCents(raw) {
  const value = Number(raw.trim());
  if (!Number.isFinite(value) || value <= 0) return null;
  const cents = Math.round(value * 100);
  return cents > 0 ? cents : null;
}
function normalizeNote(raw) {
  return raw.replace(/[\r\n]+/g, " ").trim().slice(0, 200);
}
function mergeTombstoneJournal(aText, bText) {
  const ids = /* @__PURE__ */ new Map();
  for (const text of [aText, bText]) {
    for (const [id, at] of parseTombstones(text)) {
      ids.set(id, Math.max(ids.get(id) ?? at, at));
    }
  }
  const deleted = {};
  for (const id of [...ids.keys()].sort()) deleted[id] = ids.get(id);
  return `${JSON.stringify({ format: 2, deleted }, null, 2)}
`;
}
function parseTombstones(text) {
  const result = /* @__PURE__ */ new Map();
  if (text.trim().length === 0) return result;
  try {
    const parsed = JSON.parse(text);
    const deleted = parsed.deleted;
    if (Array.isArray(deleted)) {
      for (const id of deleted) if (typeof id === "string" && id.length > 0) result.set(id, 0);
    } else if (deleted && typeof deleted === "object") {
      for (const [id, value] of Object.entries(deleted)) {
        const at = typeof value === "number" ? value : 0;
        result.set(id, at);
      }
    }
  } catch {
  }
  return result;
}

// src/lanCausality.ts
function localCausalState(vcStore, path11, currentHash) {
  const existing = vcStore.meta(path11);
  if (currentHash === null) {
    if (existing?.state === "live") {
      return { vc: vcStore.recordLocalDelete(path11), state: "deleted" };
    }
    return { vc: existing?.vc, state: existing?.state };
  }
  if (existing?.state !== "live" || existing.hash !== currentHash) {
    return { vc: vcStore.recordLocal(path11, currentHash), state: "live" };
  }
  return { vc: existing.vc, state: "live" };
}
function incomingWins(incoming, current, equalIsWin = false) {
  if (!current) return true;
  const order = compare(incoming, current);
  return order === "a-dominates" || equalIsWin && order === "equal";
}

// src/lanFileRoutes.ts
var LanFileRoutes = class {
  constructor(sync, vc) {
    this.sync = sync;
    this.vc = vc;
  }
  async handle(message, context) {
    const { send, transfers, supportsAttachments, supportsBidirectional } = context;
    switch (message.type) {
      case "fileRename": {
        if (!context.supportsRename || !supportsBidirectional) {
          send({ type: "error", detail: "rename sync not supported by client" });
          return true;
        }
        if ((isBinaryPath(message.from) || isBinaryPath(message.to)) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          return true;
        }
        if (!message.vc && typeof message.baseHash !== "string") {
          send({ type: "error", detail: "invalid rename base hash" });
          return true;
        }
        const fromHash = await this.sync.hashAsync(message.from);
        const local = localCausalState(this.vc, message.from, fromHash);
        const accepted = message.vc ? fromHash !== null && incomingWins(message.vc, local.vc) : fromHash === message.baseHash;
        if (!accepted) {
          send({
            type: "fileRenameResult",
            from: message.from,
            to: message.to,
            applied: false,
            currentHash: fromHash ?? void 0,
            vc: local.vc
          });
          return true;
        }
        await this.sync.renameWithBackupAsync(message.from, message.to);
        if (message.vc) {
          const storedVc = merge(message.vc, local.vc ?? {});
          this.vc.set(message.from, storedVc, "deleted", "");
          this.vc.set(message.to, storedVc, "live", await this.sync.hashAsync(message.to) ?? "");
        }
        send({
          type: "fileRenameResult",
          from: message.from,
          to: message.to,
          applied: true,
          vc: message.vc
        });
        return true;
      }
      case "fileChunkStart": {
        if (!context.supportsChunks || !supportsBidirectional) {
          send({ type: "error", detail: "chunked transfer not supported by client" });
          return true;
        }
        if (isBinaryPath(message.path) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          return true;
        }
        if (typeof message.transferId !== "string" || message.transferId.length === 0 || message.transferId.length > 128 || transfers.has(message.transferId)) {
          send({ type: "error", detail: "invalid chunked transfer id" });
          return true;
        }
        if (!Number.isSafeInteger(message.total) || message.total < 1 || message.total > 4096 || !Number.isSafeInteger(message.size) || message.size < 0 || message.size > MAX_TRANSFER_FILE_BYTES || !encodingMatchesPath(message.path, message.encoding)) {
          send({ type: "error", detail: "invalid chunked transfer" });
          return true;
        }
        transfers.start(message.transferId, {
          path: message.path,
          total: message.total,
          hash: message.hash,
          size: message.size,
          mtime: message.mtime,
          encoding: message.encoding,
          baseHash: message.baseHash,
          vc: message.vc,
          parts: /* @__PURE__ */ new Map(),
          receivedBytes: 0
        });
        context.sendChunkAck({
          type: "fileChunkAck",
          transferId: message.transferId,
          index: -1,
          accepted: true
        });
        return true;
      }
      case "fileChunk": {
        const accepted = transfers.accept(message.transferId, message.index, message.data);
        context.sendChunkAck({
          type: "fileChunkAck",
          transferId: message.transferId,
          index: message.index,
          accepted
        });
        return true;
      }
      case "fileChunkEnd": {
        const completed = transfers.complete(message.transferId);
        if (!completed.ok) {
          const detail = completed.reason === "unknown" ? "unknown chunked transfer" : completed.reason === "incomplete" ? "incomplete chunked transfer" : "chunked transfer hash mismatch";
          send({ type: "error", detail });
          return true;
        }
        const { transfer, bytes } = completed;
        const currentHash = await this.sync.hashAsync(transfer.path);
        const local = localCausalState(this.vc, transfer.path, currentHash);
        const accepted = transfer.vc ? transfer.hash === currentHash || incomingWins(transfer.vc, local.vc) : (transfer.baseHash ?? null) === currentHash;
        if (!accepted) {
          const conflictPath = !transfer.vc || compare(transfer.vc, local.vc ?? {}) !== "b-dominates" ? await this.sync.writeConflictAsync(
            transfer.path,
            bytes,
            context.clientDeviceName ?? "mobile",
            transfer.mtime
          ) : void 0;
          send({
            type: "fileUploadResult",
            path: transfer.path,
            accepted: false,
            hash: currentHash ?? void 0,
            conflictPath,
            vc: local.vc
          });
          return true;
        }
        await this.sync.writeAtomicAsync(transfer.path, bytes, transfer.mtime);
        const storedVc = transfer.vc ? merge(transfer.vc, local.vc ?? {}) : this.vc.recordLocal(transfer.path, transfer.hash);
        this.vc.set(transfer.path, storedVc, "live", transfer.hash);
        send({
          type: "fileUploadResult",
          path: transfer.path,
          accepted: true,
          hash: transfer.hash,
          vc: storedVc
        });
        return true;
      }
      case "fileUpload": {
        if (!supportsBidirectional) {
          send({ type: "error", detail: "bidirectional sync not supported by client" });
          return true;
        }
        if (isBinaryPath(message.path) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          return true;
        }
        if (!encodingMatchesPath(message.path, message.encoding)) {
          send({ type: "error", detail: `invalid encoding for: ${message.path}` });
          return true;
        }
        const binary = message.encoding === "base64";
        const encodedTooLarge = binary ? message.content.length > Math.ceil(MAX_TRANSFER_FILE_BYTES * 4 / 3) + 4 : Buffer.byteLength(message.content, "utf8") > MAX_TRANSFER_FILE_BYTES;
        if (encodedTooLarge) {
          send({ type: "error", detail: `file exceeds transfer limit: ${message.path}` });
          return true;
        }
        const content = binary ? Buffer.from(message.content, "base64") : Buffer.from(message.content, "utf8");
        if (content.length > MAX_TRANSFER_FILE_BYTES) {
          send({ type: "error", detail: `file exceeds transfer limit: ${message.path}` });
          return true;
        }
        const hash2 = (0, import_node_crypto12.createHash)("sha256").update(content).digest("hex");
        if (hash2 !== message.hash) {
          send({ type: "error", detail: `hash mismatch: ${message.path}` });
          return true;
        }
        const currentHash = await this.sync.hashAsync(message.path);
        const local = localCausalState(this.vc, message.path, currentHash);
        const accepted = message.vc ? hash2 === currentHash || incomingWins(message.vc, local.vc) : (message.baseHash ?? null) === currentHash;
        if (!accepted) {
          const merged = await this.mergeRecordUpload(
            message.path,
            message.encoding === "base64" ? null : message.content
          );
          if (merged !== null) {
            const mergedHash = (0, import_node_crypto12.createHash)("sha256").update(merged, "utf8").digest("hex");
            await this.sync.writeAtomicAsync(message.path, merged, message.mtime);
            const mergedVc = this.vc.recordLocal(message.path, mergedHash);
            send({
              type: "fileUploadResult",
              path: message.path,
              accepted: true,
              hash: mergedHash,
              vc: mergedVc
            });
            return true;
          }
          const conflictPath = !message.vc || compare(message.vc, local.vc ?? {}) !== "b-dominates" ? await this.sync.writeConflictAsync(
            message.path,
            content,
            context.clientDeviceName ?? "mobile",
            message.mtime
          ) : void 0;
          send({
            type: "fileUploadResult",
            path: message.path,
            accepted: false,
            hash: currentHash ?? void 0,
            conflictPath,
            vc: local.vc
          });
          return true;
        }
        await this.sync.writeAtomicAsync(message.path, content, message.mtime);
        const storedVc = message.vc ? merge(message.vc, local.vc ?? {}) : this.vc.recordLocal(message.path, hash2);
        this.vc.set(message.path, storedVc, "live", hash2);
        send({
          type: "fileUploadResult",
          path: message.path,
          accepted: true,
          hash: hash2,
          vc: storedVc
        });
        return true;
      }
      case "fileDelete": {
        if (!supportsBidirectional) {
          send({ type: "error", detail: "bidirectional sync not supported by client" });
          return true;
        }
        if (isBinaryPath(message.path) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          return true;
        }
        const currentHash = await this.sync.hashAsync(message.path);
        const local = localCausalState(this.vc, message.path, currentHash);
        if (currentHash === null) {
          if (message.vc && local.state !== "deleted" && !incomingWins(message.vc, local.vc, true)) {
            send({
              type: "fileDeleteResult",
              path: message.path,
              deleted: false,
              currentHash: void 0,
              vc: local.vc
            });
            return true;
          }
          const storedVc2 = message.vc ? merge(message.vc, local.vc ?? {}) : local.vc;
          if (storedVc2) this.vc.set(message.path, storedVc2, "deleted", "");
          send({
            type: "fileDeleteResult",
            path: message.path,
            deleted: true,
            vc: storedVc2
          });
          return true;
        }
        const causalAccepted = message.vc ? incomingWins(message.vc, local.vc) : currentHash === message.baseHash;
        if (!causalAccepted) {
          send({
            type: "fileDeleteResult",
            path: message.path,
            deleted: false,
            currentHash: currentHash ?? void 0,
            vc: local.vc
          });
          return true;
        }
        await this.sync.deleteWithBackupAsync(message.path);
        const storedVc = message.vc ? merge(message.vc, local.vc ?? {}) : this.vc.recordLocalDelete(message.path);
        this.vc.set(message.path, storedVc, "deleted", "");
        send({ type: "fileDeleteResult", path: message.path, deleted: true, vc: storedVc });
        return true;
      }
      default:
        return false;
    }
  }
  /** Merges a stale record upload instead of creating a file-level conflict. */
  async mergeRecordUpload(path11, incoming) {
    if (incoming === null) return null;
    const current = await this.sync.readForTransferAsync(path11, true);
    if (!current || current.encoding !== "utf8") return null;
    return mergeRecordFile(path11, "FlareIns", null, current.content, incoming);
  }
};
function isBinaryPath(value) {
  return !isTextVaultPath(value.replace(/\\/g, "/"));
}
function encodingMatchesPath(pathValue, encoding) {
  const binary = isBinaryPath(pathValue);
  return binary ? encoding === "base64" : encoding === void 0 || encoding === "utf8";
}

// src/lanListSnapshots.ts
var import_node_crypto13 = require("node:crypto");
var LIST_PAGE_DEFAULT = 500;
var LIST_PAGE_MAX = 2e3;
var LIST_SNAPSHOT_TTL_MS = 6e4;
var LIST_SNAPSHOT_MAX = 4;
var FileListSnapshotStore = class {
  snapshots = /* @__PURE__ */ new Map();
  prune(now = Date.now()) {
    for (const [id, snapshot] of this.snapshots) {
      if (now - snapshot.createdAt > LIST_SNAPSHOT_TTL_MS) this.snapshots.delete(id);
    }
    while (this.snapshots.size > LIST_SNAPSHOT_MAX) {
      const oldest = [...this.snapshots.entries()].sort((left, right) => left[1].createdAt - right[1].createdAt)[0];
      if (!oldest) break;
      this.snapshots.delete(oldest[0]);
    }
  }
  get(id) {
    return this.snapshots.get(id);
  }
  create(items, knowledge) {
    const id = (0, import_node_crypto13.randomBytes)(12).toString("base64url");
    const snapshot = { createdAt: Date.now(), items, knowledge };
    this.snapshots.set(id, snapshot);
    return { id, snapshot };
  }
  page(snapshotId, snapshot, offset, pageSize) {
    const page = snapshot.items.slice(offset, offset + pageSize);
    const entries = [];
    const tombstones = [];
    for (const item of page) {
      if (item.kind === "entry") entries.push(item.value);
      else tombstones.push(item.value);
    }
    const nextOffset = offset + page.length;
    const nextCursor = nextOffset < snapshot.items.length ? String(nextOffset) : void 0;
    return {
      type: "fileList",
      entries,
      tombstones,
      ...offset === 0 ? { knowledge: snapshot.knowledge } : {},
      ...nextCursor ? { snapshotId, nextCursor, done: false } : { done: true }
    };
  }
};

// src/lanListRoutes.ts
var LanListRoutes = class {
  constructor(sync, vc, configDir) {
    this.sync = sync;
    this.vc = vc;
    this.configDir = configDir;
  }
  snapshots = new FileListSnapshotStore();
  async handle(message, send, supportsAttachments, supportsPagedList) {
    switch (message.type) {
      case "requestFileList": {
        const { entries, tombstones, knowledge } = await this.collectFileList(supportsAttachments);
        send({ type: "fileList", entries, tombstones, knowledge, done: true });
        return true;
      }
      case "requestFileListPaged": {
        if (!supportsPagedList) {
          send({ type: "error", detail: "paged file list not supported by client" });
          return true;
        }
        this.snapshots.prune();
        const requestedLimit = Number.isSafeInteger(message.limit) ? message.limit : LIST_PAGE_DEFAULT;
        const pageSize = Math.max(1, Math.min(LIST_PAGE_MAX, requestedLimit));
        if (message.snapshotId) {
          const snapshot2 = this.snapshots.get(message.snapshotId);
          if (!snapshot2) {
            send({ type: "error", detail: "file list snapshot expired" });
            return true;
          }
          const offset = message.cursor === void 0 ? 0 : Number(message.cursor);
          if (!Number.isSafeInteger(offset) || offset < 0 || offset > snapshot2.items.length) {
            send({ type: "error", detail: "invalid file list cursor" });
            return true;
          }
          send(this.snapshots.page(message.snapshotId, snapshot2, offset, pageSize));
          return true;
        }
        const collected = await this.collectFileList(supportsAttachments);
        const items = [
          ...collected.entries.map((value) => ({ kind: "entry", value })),
          ...collected.tombstones.map((value) => ({ kind: "tombstone", value }))
        ];
        if (items.length <= pageSize) {
          send({
            type: "fileList",
            entries: collected.entries,
            tombstones: collected.tombstones,
            knowledge: collected.knowledge,
            done: true
          });
          return true;
        }
        const { id, snapshot } = this.snapshots.create(items, collected.knowledge);
        this.snapshots.prune();
        send(this.snapshots.page(id, snapshot, 0, pageSize));
        return true;
      }
      case "fileRequest": {
        const file = await this.sync.readForTransferAsync(message.path, supportsAttachments);
        if (!file) {
          send({ type: "error", detail: `missing: ${message.path}` });
          return true;
        }
        send({
          type: "fileContent",
          path: message.path,
          content: file.content,
          hash: file.hash,
          mtime: file.mtime,
          encoding: file.encoding
        });
        return true;
      }
      default:
        return false;
    }
  }
  async collectFileList(supportsAttachments) {
    const allFiles = await this.sync.listAsync(true);
    this.vc.reconcileLocal(new Map(allFiles.map((file) => [file.path, file.hash])));
    const entries = allFiles.filter((file) => supportsAttachments || !file.binary).map((file) => ({
      path: file.path,
      hash: file.hash,
      mtime: file.mtime,
      binary: file.binary,
      size: file.size,
      vc: this.vc.meta(file.path)?.vc
    }));
    const tombstones = this.vc.list().filter((meta) => meta.state === "deleted" && isSyncableVaultPath(meta.path, this.configDir)).map((meta) => ({
      path: meta.path,
      hash: "",
      mtime: 0,
      binary: false,
      vc: meta.vc,
      state: "deleted"
    }));
    return { entries, tombstones, knowledge: this.vc.knowledge() };
  }
};

// src/lanMessageRouter.ts
var LanMessageRouter = class {
  constructor(dependencies) {
    this.dependencies = dependencies;
    this.lists = new LanListRoutes(dependencies.sync, dependencies.vc, dependencies.configDir);
    this.files = new LanFileRoutes(dependencies.sync, dependencies.vc);
  }
  lists;
  files;
  async route(message, send, supportsAttachments, supportsBidirectional, supportsHistory, clientDeviceName = "mobile", supportsRename = false, supportsChunks = false, supportsPagedList = false, transfers = new ChunkTransferStore(), sendChunkAck = () => void 0) {
    if (message.type === "query") {
      send({ type: "error", detail: "search disabled; sync only" });
      return;
    }
    const clock = message.vc;
    if (clock !== void 0) {
      const sanitized = sanitizeVectorClock(clock);
      if (!sanitized) {
        send({ type: "error", detail: "invalid vector clock" });
        return;
      }
      message.vc = sanitized;
    }
    if (await this.lists.handle(message, send, supportsAttachments, supportsPagedList)) return;
    if (await this.files.handle(message, {
      supportsAttachments,
      supportsBidirectional,
      supportsRename,
      supportsChunks,
      clientDeviceName,
      transfers,
      send,
      sendChunkAck
    })) return;
    if (await handleHistoryRoute(message, send, {
      recovery: this.dependencies.recovery,
      enabled: this.dependencies.syncRecoveryHistory,
      supportsHistory
    })) return;
    send({ type: "error", detail: "unsupported message" });
  }
};

// src/lanServer.ts
var MAX_CONNECTIONS = 16;
var LanServer = class {
  constructor(options) {
    this.options = options;
    this.sync = new VaultSync(options.vaultRoot, options.configDir);
    this.recovery = new RecoveryStore(options.vaultRoot);
    this.vc = new VcStore((0, import_node_path13.join)(options.vaultRoot, ".flareins"));
    this.router = new LanMessageRouter({
      sync: this.sync,
      vc: this.vc,
      recovery: this.recovery,
      configDir: options.configDir,
      syncRecoveryHistory: options.syncRecoveryHistory ?? false
    });
  }
  server = null;
  advertiser = null;
  discovery = null;
  sync;
  recovery;
  vc;
  rateLimiter = new AuthRateLimiter();
  connections = new LanConnectionRegistry();
  mutationQueue = Promise.resolve();
  router;
  actualPort = 0;
  /** Records a desktop-side deletion immediately so the next file list carries a tombstone. */
  recordLocalDelete(path11) {
    this.vc.recordLocalDelete(path11);
  }
  /** Pushes a vault rename to all connected clients that support rename-v1. */
  broadcastRename(from, to) {
    let hash2;
    try {
      hash2 = this.sync.hash(to) ?? "";
    } catch {
      return;
    }
    const existingFrom = this.vc.meta(from);
    const existingTarget = this.vc.meta(to);
    if (existingFrom?.state === "deleted" && existingTarget?.state === "live" && existingTarget.hash === hash2) {
      return;
    }
    const vc = this.vc.recordLocalRename(from, to, hash2);
    const message = {
      type: "fileRename",
      from,
      to,
      baseHash: "",
      mtime: Date.now(),
      vc
    };
    this.connections.broadcast(message);
  }
  async start() {
    if (this.server) return;
    const server = import_node_net.default.createServer((socket) => this.handle(socket));
    this.server = server;
    server.on("error", (error) => {
      this.options.onChange?.(t("status.serverError", { error: error.message }));
    });
    try {
      await new Promise((resolve, reject) => {
        const onStartupError = (error) => reject(error);
        server.once("error", onStartupError);
        server.listen(this.options.port, "0.0.0.0", () => {
          server.off("error", onStartupError);
          resolve();
        });
      });
      const address = server.address();
      const actualPort = typeof address === "object" && address ? address.port : this.options.port;
      this.actualPort = actualPort;
      const tags = this.options.discoveryTags ?? (() => []);
      this.advertiser = new MdnsAdvertiser(actualPort, this.options.deviceName, tags);
      const mdnsReady = await this.advertiser.start();
      this.discovery = new DiscoveryResponder(
        actualPort,
        this.options.deviceName,
        this.options.discoveryPort,
        tags
      );
      const discoveryReady = await this.discovery.start();
      const suffix = mdnsReady || discoveryReady ? "" : " (discovery unavailable)";
      this.options.onChange?.(t("status.listening", { port: `${actualPort}${suffix}` }));
    } catch (error) {
      this.advertiser?.stop();
      this.advertiser = null;
      this.discovery?.stop();
      this.discovery = null;
      if (server.listening) await closeServer(server, this.options.onDebug);
      this.server = null;
      throw error;
    }
  }
  async stop() {
    this.advertiser?.stop();
    this.advertiser = null;
    this.discovery?.stop();
    this.discovery = null;
    const server = this.server;
    this.server = null;
    this.actualPort = 0;
    this.connections.destroyAll();
    try {
      this.vc.flush();
    } catch (error) {
      this.options.onDebug?.(`vector-clock flush failed: ${String(error.message ?? error)}`);
    }
    if (server?.listening) await closeServer(server, this.options.onDebug);
    this.options.onChange?.(t("status.stopped"));
  }
  get fileCount() {
    return this.sync.list().length;
  }
  get port() {
    return this.actualPort;
  }
  /**
   * A pairing code is short lived, so a phone that failed a few times with an
   * expired code must not stay blocked when the user generates a fresh QR.
   */
  resetAuthRateLimit() {
    this.rateLimiter.reset();
    this.options.onDebug?.("pairing rate limit cleared");
  }
  handle(socket) {
    acceptLanConnection({
      socket,
      rateLimiter: this.rateLimiter,
      maxConnections: MAX_CONNECTIONS,
      connectionCount: this.connections.size,
      onOpen: () => this.connections.add(socket),
      onClose: () => this.connections.remove(socket),
      onAuthenticated: (authenticated, send) => this.connections.setSender(authenticated, send),
      onDebug: this.options.onDebug,
      handshake: {
        syncCode: this.options.syncCode,
        currentSyncCode: this.options.currentSyncCode,
        codeExpired: this.options.codeExpired,
        permanentSecrets: this.options.permanentSecrets,
        pairing: this.options.pairing,
        syncRecoveryHistory: this.options.syncRecoveryHistory ?? false,
        blockedDeviceIds: this.options.blockedDeviceIds,
        onPermanentKey: this.options.onPermanentKey,
        route: (message, send, context) => this.route(message, send, context),
        withMutationLock: (operation) => this.withMutationLock(operation)
      }
    });
  }
  /** Serializes disk mutations so two paired devices cannot lost-update a path. */
  async withMutationLock(operation) {
    const previous = this.mutationQueue;
    let release;
    this.mutationQueue = new Promise((resolve) => {
      release = resolve;
    });
    await previous.catch(() => void 0);
    try {
      return await operation();
    } finally {
      release();
    }
  }
  async route(message, send, context) {
    await this.router.route(
      message,
      send,
      context.supportsAttachments,
      context.supportsBidirectional,
      context.supportsHistory,
      context.clientDeviceName ?? "mobile",
      context.supportsRename,
      context.supportsChunks,
      context.supportsPagedList,
      context.transfers,
      send
    );
  }
};
async function closeServer(server, onDebug) {
  await new Promise((resolve) => {
    const timeout = (0, import_node_timers4.setTimeout)(() => {
      onDebug?.("timed out waiting for LAN sockets to close; forcing them closed");
      server.closeAllConnections?.();
    }, 2e3);
    try {
      server.close((error) => {
        (0, import_node_timers4.clearTimeout)(timeout);
        if (error) onDebug?.(`LAN server close failed: ${error.message}`);
        resolve();
      });
    } catch (error) {
      (0, import_node_timers4.clearTimeout)(timeout);
      onDebug?.(`LAN server close failed: ${String(error.message ?? error)}`);
      resolve();
    }
  });
}

// src/syncCode.ts
var WEAK_CODES = /* @__PURE__ */ new Set([
  "12345678",
  "123456789",
  "password",
  "password1",
  "flareins",
  "localsend",
  "qwertyui",
  "00000000",
  "11111111",
  "88888888"
]);
function validateSyncCode(value) {
  const code = value.trim();
  if (code.length < 8) return "Use at least 8 characters";
  if (code.length > 64) return "Use at most 64 characters";
  if (WEAK_CODES.has(code.toLowerCase())) return "This connection code is too common";
  if (new Set(code).size < 4) return "Use at least 4 different characters";
  return null;
}

// src/lanController.ts
var AUTO_PORT = 0;
var LanController = class {
  constructor(host) {
    this.host = host;
  }
  server = null;
  lifecycle = Promise.resolve();
  stopping = false;
  get isRunning() {
    return this.server !== null;
  }
  get isStopping() {
    return this.stopping;
  }
  port() {
    return this.server?.port;
  }
  /** Settings/command entry point: start and surface failures as notices. */
  async startServer() {
    try {
      await this.start();
    } catch (error) {
      this.host.reportError("start LAN server", error);
    }
  }
  start() {
    return this.enqueueLifecycle(async () => {
      if (this.server) return;
      const settings = this.host.getSettings();
      const codeError = validateSyncCode(settings.syncCode);
      const hasPairedKeys = settings.pairedDevices.some((device) => !!device.permanentKey);
      if (isSyncCodeExpired(settings) && !hasPairedKeys) {
        new import_obsidian5.Notice(t("pair.expired"));
        return;
      }
      if (codeError && !hasPairedKeys) {
        new import_obsidian5.Notice(t("pair.useQr"));
        return;
      }
      const vaultRoot = this.host.vaultRoot();
      if (!vaultRoot) {
        new import_obsidian5.Notice(t("pair.noVault"));
        return;
      }
      const preferredPort = settings.lanPort > 0 ? settings.lanPort : AUTO_PORT;
      const ports = preferredPort === AUTO_PORT ? [AUTO_PORT] : [preferredPort, AUTO_PORT];
      let lastError;
      for (const port of ports) {
        const lan = new LanServer({
          port,
          syncCode: settings.syncCode,
          currentSyncCode: () => this.host.getSettings().syncCode,
          codeExpired: () => isSyncCodeExpired(this.host.getSettings()),
          permanentSecrets: () => this.host.getSettings().pairedDevices.filter((device) => !!device.permanentKey && !this.host.getSettings().blockedDevices.includes(device.clientId)).map((device) => ({ clientId: device.clientId, secret: device.permanentKey })),
          onPermanentKey: (clientId, secret) => {
            const current = this.host.getSettings();
            const device = current.pairedDevices.find((item) => item.clientId === clientId);
            if (device) {
              device.permanentKey = secret;
            } else {
              current.pairedDevices.push({
                clientId,
                deviceName: "",
                host: "",
                approvedAt: Date.now(),
                permanentKey: secret
              });
            }
            this.host.onPermanentPaired();
          },
          discoveryTags: () => {
            const current = this.host.getSettings();
            return [
              ...current.syncCode && !isSyncCodeExpired(current) ? [codeTag(current.syncCode)] : []
            ];
          },
          blockedDeviceIds: new Set(settings.blockedDevices),
          deviceName: settings.deviceName,
          vaultRoot,
          configDir: this.host.configDir(),
          syncRecoveryHistory: settings.syncRecoveryHistory,
          pairing: this.host.pairing,
          onChange: (status) => {
            this.host.onDebug(`server: ${status}`);
            this.host.onStatus(status);
          },
          onDebug: (message) => this.host.onDebug(`server: ${message}`)
        });
        this.server = lan;
        try {
          await lan.start();
          const settingsAfterStart = this.host.getSettings();
          if (settingsAfterStart.lanPort !== lan.port) {
            settingsAfterStart.lanPort = lan.port;
            void this.host.saveSettings().catch((error) => this.host.reportSettingsError(error));
          }
          new import_obsidian5.Notice(t("pair.listening", { port: lan.port }));
          return;
        } catch (error) {
          lastError = error;
          this.server = null;
          try {
            await lan.stop();
          } catch {
          }
        }
      }
      if (lastError instanceof Error) throw lastError;
      throw new Error(t("pair.serverFailed"));
    });
  }
  stop() {
    this.stopping = true;
    return this.enqueueLifecycle(async () => {
      try {
        const lan = this.server;
        this.server = null;
        if (lan) await lan.stop();
        this.host.onStatus(t("status.stopped"));
      } finally {
        this.stopping = false;
      }
    });
  }
  async restartForSettings() {
    if (!this.server) return;
    const settings = this.host.getSettings();
    const hasPairedKeys = settings.pairedDevices.some((device) => !!device.permanentKey);
    if (!hasPairedKeys && validateSyncCode(settings.syncCode)) {
      this.host.onStatus(t("pair.idle"));
      return;
    }
    await this.stop();
    try {
      await this.start();
    } catch (error) {
      this.host.onStatus(t("status.stoppedReason", { reason: String(error.message ?? error) }));
      new import_obsidian5.Notice(`FlareIns: ${String(error.message ?? error)}`);
    }
  }
  resetAuthRateLimit() {
    this.server?.resetAuthRateLimit();
  }
  broadcastRename(from, to) {
    this.server?.broadcastRename(from, to);
  }
  recordLocalDelete(path11) {
    this.server?.recordLocalDelete(path11);
  }
  enqueueLifecycle(operation) {
    const next = this.lifecycle.then(operation, operation);
    this.lifecycle = next.catch(() => void 0);
    return next;
  }
};

// src/flareViewBase.ts
var import_obsidian6 = require("obsidian");

// src/flareModel.ts
var FLARE_ROOT = "FlareIns";
var TASKS_DIR = `${FLARE_ROOT}/tasks`;
var CHECKINS_DIR = `${FLARE_ROOT}/checkins`;
var ACCOUNT_DIR = `${FLARE_ROOT}/account`;
var ACCOUNT_FILE = `${ACCOUNT_DIR}/account.org`;
function localDate(now = /* @__PURE__ */ new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// src/flareIO.ts
async function listOrgFiles(app, directory) {
  try {
    const listing = await app.vault.adapter.list(directory);
    return listing.files.filter((path11) => path11.toLowerCase().endsWith(".org")).sort((a, b) => a.localeCompare(b));
  } catch {
    return [];
  }
}
async function readText(app, path11) {
  try {
    return await app.vault.adapter.read(path11);
  } catch {
    return null;
  }
}
async function writeText(app, path11, text) {
  const existing = app.vault.getAbstractFileByPath(path11);
  if (existing) {
    await app.vault.adapter.write(path11, text);
  } else {
    const slash = path11.lastIndexOf("/");
    if (slash > 0) {
      const directory = path11.slice(0, slash);
      try {
        await app.vault.adapter.mkdir(directory);
      } catch {
      }
    }
    await app.vault.adapter.write(path11, text);
  }
}
function sanitizeFileName(title) {
  return title.replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim().slice(0, 80) || "untitled";
}

// src/tasksData.ts
var TODO_KEYWORDS = /* @__PURE__ */ new Set([
  "TODO",
  "NEXT",
  "WAIT",
  "WAITING",
  "HOLD",
  "STARTED",
  "IN-PROGRESS",
  "DELEGATED",
  "SOMEDAY"
]);
var DONE_KEYWORDS = /* @__PURE__ */ new Set(["DONE", "CANCELLED", "CANCELED"]);
var TASK_HEADING2 = /^(\*)[ \t]+(.*)$/;
var TASK_TAGS2 = /[ \t]+(:[^\s:]+(?::[^\s:]+)*:)[ \t]*$/;
var TASK_PRIORITY2 = /^\[#[A-Za-z]\][ \t]*/;
function parseTasks(file, text) {
  const lines = text.split("\n");
  const tasks = [];
  lines.forEach((line, index) => {
    const heading = TASK_HEADING2.exec(line);
    if (!heading) return;
    let rest = heading[2];
    let tags = [];
    const tagMatch = TASK_TAGS2.exec(rest);
    if (tagMatch) {
      tags = tagMatch[1].split(":").filter(Boolean);
      rest = rest.slice(0, tagMatch.index).trimEnd();
    }
    const priorityMatch = TASK_PRIORITY2.exec(rest);
    const priority = priorityMatch?.[0]?.match(/\[#([A-Za-z])\]/)?.[1];
    rest = rest.replace(TASK_PRIORITY2, "");
    const first = rest.split(/\s+/).filter(Boolean)[0] ?? "";
    const keyword = first.toUpperCase();
    if (!TODO_KEYWORDS.has(keyword) && !DONE_KEYWORDS.has(keyword)) return;
    const title = rest.slice(first.length).trim();
    const planning = lines[index + 1] ?? "";
    tasks.push({
      file,
      line: index,
      keyword,
      title: title.length > 0 ? title : "(untitled)",
      done: DONE_KEYWORDS.has(keyword),
      priority,
      scheduled: planningValue(planning, "SCHEDULED"),
      deadline: planningValue(planning, "DEADLINE"),
      closed: planningValue(planning, "CLOSED"),
      tags
    });
  });
  return tasks;
}
function planningValue(line, key) {
  const match = new RegExp(`${key}:\\s*[<\\[]([^>\\]]+)[>\\]]`).exec(line);
  return match?.[1]?.replace(/\s+\w{3}$/, "").trim() || void 0;
}
function newTaskId(existing = /* @__PURE__ */ new Set()) {
  for (let attempt = 0; attempt < 20; attempt++) {
    const id = Math.random().toString(16).slice(2, 10).padEnd(8, "0");
    if (!existing.has(id)) return id;
  }
  return Date.now().toString(16).slice(-8);
}
function renderTask(draft, id, keyword = "TODO") {
  const priority = draft.priority ? ` [#${draft.priority}]` : "";
  const tags = draft.tags.length > 0 ? ` :${draft.tags.join(":")}:` : "";
  const lines = [`* ${keyword}${priority} ${draft.title.trim()}${tags}`];
  const planning = [
    draft.scheduled ? `SCHEDULED: <${draft.scheduled}>` : null,
    draft.deadline ? `DEADLINE: <${draft.deadline}>` : null
  ].filter(Boolean).join(" ");
  if (planning.length > 0) lines.push(planning);
  lines.push(":PROPERTIES:", `:ID: ${id}`, ":END:", "");
  return lines.join("\n");
}
function updateTask(text, lineIndex, draft) {
  const lines = text.split("\n");
  const line = lines[lineIndex];
  if (line === void 0) return text;
  const heading = /^(\*+)[ \t]+(\S+)(.*)$/.exec(line);
  if (!heading) return text;
  const priority = draft.priority ? ` [#${draft.priority}]` : "";
  const tags = draft.tags.length > 0 ? ` :${draft.tags.join(":")}:` : "";
  lines[lineIndex] = `${heading[1]} ${heading[2]}${priority} ${draft.title.trim()}${tags}`;
  let planningIndex = lineIndex + 1;
  const planning = lines[planningIndex] ?? "";
  const hasPlanning = /^(SCHEDULED|DEADLINE|CLOSED):/.test(planning);
  const existingClosed = /CLOSED:\s*[<[][^>\]]+[>\]]/.exec(planning)?.[0];
  const parts = [
    draft.scheduled ? `SCHEDULED: <${draft.scheduled}>` : null,
    draft.deadline ? `DEADLINE: <${draft.deadline}>` : null,
    existingClosed ?? null
  ].filter(Boolean);
  if (hasPlanning) {
    if (parts.length > 0) lines[planningIndex] = parts.join(" ");
    else lines.splice(planningIndex, 1);
  } else if (parts.length > 0) {
    lines.splice(planningIndex, 0, parts.join(" "));
  }
  return lines.join("\n");
}
function toggleTaskStatus(text, lineIndex, today = localDate()) {
  const lines = text.split("\n");
  const line = lines[lineIndex];
  if (line === void 0) return text;
  const heading = /^(\*+)[ \t]+(\S+)(.*)$/.exec(line);
  if (!heading) return text;
  const keyword = heading[2].toUpperCase();
  const isDone = DONE_KEYWORDS.has(keyword);
  const nextKeyword = isDone ? "TODO" : "DONE";
  lines[lineIndex] = `${heading[1]} ${nextKeyword}${heading[3]}`;
  const planningIndex = lineIndex + 1;
  const planning = lines[planningIndex] ?? "";
  const hasPlanning = /^(SCHEDULED|DEADLINE|CLOSED):/.test(planning);
  if (!isDone) {
    const closed = `CLOSED: [${today}]`;
    if (hasPlanning) {
      const withoutClosed = planning.replace(/\s*CLOSED:\s*[<[][^>\]]+[>\]]/g, "").trim();
      lines[planningIndex] = withoutClosed.length > 0 ? `${withoutClosed} ${closed}` : closed;
    } else {
      lines.splice(planningIndex, 0, closed);
    }
  } else if (hasPlanning) {
    const withoutClosed = planning.replace(/\s*CLOSED:\s*[<[][^>\]]+[>\]]/g, "").trim();
    if (withoutClosed.length === 0) lines.splice(planningIndex, 1);
    else lines[planningIndex] = withoutClosed;
  }
  return lines.join("\n");
}
function deleteTask(text, lineIndex) {
  const lines = text.split("\n");
  if (lineIndex < 0 || lineIndex >= lines.length) return text;
  let end = lines.length;
  for (let index = lineIndex + 1; index < lines.length; index++) {
    if (TASK_HEADING2.test(lines[index])) {
      end = index;
      break;
    }
  }
  lines.splice(lineIndex, end - lineIndex);
  while (lineIndex > 0 && lineIndex < lines.length && lines[lineIndex] === "" && lines[lineIndex - 1] === "") {
    lines.splice(lineIndex, 1);
  }
  return lines.join("\n");
}

// src/checkinsData.ts
function checkinStreak(dates, today = localDate()) {
  const set = new Set(dates);
  let cursor = set.has(today) ? today : shiftDate(today, -1);
  if (!set.has(cursor)) return 0;
  let count = 0;
  while (set.has(cursor)) {
    count++;
    cursor = shiftDate(cursor, -1);
  }
  return count;
}
function checkinBestStreak(dates) {
  const days = [...new Set(dates)].sort();
  let best = 0;
  let run = 0;
  let previous = null;
  for (const day of days) {
    if (previous !== null && shiftDate(previous, 1) === day) run++;
    else run = 1;
    if (run > best) best = run;
    previous = day;
  }
  return best;
}
function shiftDate(date, delta) {
  const [year, month, day] = date.split("-").map(Number);
  const value = new Date(year, month - 1, day);
  value.setDate(value.getDate() + delta);
  return localDate(value);
}
function shiftMonth(month, delta) {
  const [year, m] = month.split("-").map(Number);
  const value = new Date(year, m - 1 + delta, 1);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}`;
}
function parseCheckin(file, text) {
  let title = file.split("/").pop()?.replace(/\.org$/i, "") ?? file;
  let description = "";
  let order = 0;
  let archived = false;
  const dates = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (/^#\+TITLE:/i.test(line)) title = line.slice(line.indexOf(":") + 1).trim() || title;
    else if (/^#\+DESCRIPTION:/i.test(line)) description = line.slice(line.indexOf(":") + 1).trim();
    else if (/^#\+ORDER:/i.test(line)) order = Number(line.slice(line.indexOf(":") + 1).trim()) || 0;
    else if (/^#\+ARCHIVED:/i.test(line)) archived = line.slice(line.indexOf(":") + 1).trim().toLowerCase() === "true";
    else {
      const date = /^-\s*\[(\d{4}-\d{2}-\d{2})]\s*$/.exec(line);
      if (date) dates.push(date[1]);
    }
  }
  const today = localDate();
  return {
    file,
    title,
    description,
    order,
    archived,
    dates,
    total: dates.length,
    today: dates.filter((date) => date === today).length
  };
}
function renderCheckin(project) {
  const lines = [`#+TITLE: ${project.title.trim().replace(/\n/g, " ")}`];
  if (project.description.trim().length > 0) {
    lines.push(`#+DESCRIPTION: ${project.description.trim().replace(/\n/g, " ")}`);
  }
  lines.push("#+TYPE: flareins-checkin", "#+VERSION: 1");
  lines.push(`#+ORDER: ${project.order}`);
  lines.push(`#+ARCHIVED: ${project.archived ? "true" : "false"}`);
  const months = [...new Set(project.dates.map((date) => date.slice(0, 7)))].sort((a, b) => b.localeCompare(a));
  for (const month of months) {
    lines.push("", `* ${month}`);
    project.dates.filter((date) => date.startsWith(`${month}-`)).sort((a, b) => b.localeCompare(a)).forEach((date) => lines.push(`- [${date}]`));
  }
  return `${lines.join("\n")}
`;
}
function withCheckinToday(text, today = localDate()) {
  const project = parseCheckin("project.org", text);
  if (project.dates.includes(today)) return text;
  return renderCheckin({
    title: project.title,
    description: project.description,
    order: project.order,
    archived: project.archived,
    dates: [...project.dates, today]
  });
}

// src/flareViewBase.ts
var TASKS_VIEW_TYPE = "flareins-tasks-view";
var CHECKINS_VIEW_TYPE = "flareins-checkins-view";
var ACCOUNT_VIEW_TYPE = "flareins-account-view";
var FLARE_VIEW_TYPES = [TASKS_VIEW_TYPE, CHECKINS_VIEW_TYPE, ACCOUNT_VIEW_TYPE];
var VIEW_LABELS = [
  { type: TASKS_VIEW_TYPE, label: "view.tasks" },
  { type: CHECKINS_VIEW_TYPE, label: "view.checkins" },
  { type: ACCOUNT_VIEW_TYPE, label: "view.accounting" }
];
async function openFlareView(app, type) {
  const workspace = app.workspace;
  let leaf = workspace.getLeavesOfType(type)[0];
  if (!leaf) {
    leaf = workspace.getRightLeaf(false) ?? workspace.getLeaf(true);
    await leaf.setViewState({ type, active: true });
  }
  await workspace.revealLeaf(leaf);
}
var FlareView = class extends import_obsidian6.ItemView {
  refreshTimer;
  renderSeq = 0;
  opened = false;
  constructor(leaf) {
    super(leaf);
  }
  async onOpen() {
    this.opened = true;
    this.contentEl.addClass("flareins-view");
    this.addAction("refresh-cw", t("view.refresh"), () => void this.refresh());
    const refreshIfFlare = (file) => {
      if (file.path.startsWith(`${FLARE_ROOT}/`)) this.scheduleRefresh();
    };
    this.registerEvent(this.app.vault.on("modify", refreshIfFlare));
    this.registerEvent(this.app.vault.on("create", refreshIfFlare));
    this.registerEvent(this.app.vault.on("delete", refreshIfFlare));
    await this.refresh();
  }
  async onClose() {
    this.opened = false;
    this.renderSeq++;
    if (this.refreshTimer !== void 0) window.clearTimeout(this.refreshTimer);
    this.refreshTimer = void 0;
    this.contentEl.empty();
  }
  scheduleRefresh() {
    if (this.refreshTimer !== void 0) window.clearTimeout(this.refreshTimer);
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = void 0;
      void this.refresh();
    }, 250);
  }
  async refresh() {
    if (!this.opened) return;
    const seq = ++this.renderSeq;
    try {
      await this.render(seq);
    } catch (error) {
      if (seq !== this.renderSeq) return;
      this.contentEl.empty();
      this.renderTabs(this.getViewType());
      this.empty(t("view.loadFailed"), String(error.message ?? error));
    }
  }
  stillCurrent(seq) {
    return this.opened && seq === this.renderSeq;
  }
  renderTabs(active) {
    const tabs = this.contentEl.createDiv({ cls: "flareins-tabs" });
    for (const item of VIEW_LABELS) {
      const tab = tabs.createEl("button", {
        text: t(item.label),
        cls: `flareins-tab${item.type === active ? " is-active" : ""}`
      });
      tab.onclick = () => {
        if (item.type !== active) void openFlareView(this.app, item.type);
      };
    }
  }
  header(title, subtitle, actions) {
    this.renderTabs(this.getViewType());
    const header = this.contentEl.createDiv({ cls: "flareins-header" });
    const text = header.createDiv({ cls: "flareins-header-text" });
    text.createDiv({ text: title, cls: "flareins-title" });
    text.createDiv({ text: subtitle, cls: "flareins-subtitle" });
    if (actions) {
      actions.addClass("flareins-header-actions");
      header.appendChild(actions);
    }
    return header;
  }
  empty(title, detail) {
    const box = this.contentEl.createDiv({ cls: "flareins-empty" });
    box.createDiv({ text: title, cls: "flareins-empty-title" });
    if (detail) box.createDiv({ text: detail, cls: "flareins-empty-detail" });
    return box;
  }
  card(parent) {
    return parent.createDiv({ cls: "flareins-card" });
  }
  row(parent) {
    return parent.createDiv({ cls: "flareins-row" });
  }
  action(parent, label, onClick, danger = false) {
    const button = parent.createEl("button", {
      text: label,
      cls: `flareins-action${danger ? " is-danger" : ""}`
    });
    button.onclick = onClick;
    return button;
  }
  chip(parent, label, active, onClick) {
    const button = parent.createEl("button", {
      text: label,
      cls: `flareins-chip${active ? " is-active" : ""}`
    });
    button.onclick = onClick;
    return button;
  }
  searchBar(parent, placeholder, initial, onInput) {
    const input = parent.createEl("input", { type: "text", cls: "flareins-search" });
    input.placeholder = placeholder;
    input.value = initial;
    input.oninput = () => onInput(input.value);
    return input;
  }
  stat(parent, label, value) {
    const box = parent.createDiv({ cls: "flareins-stat" });
    box.createDiv({ text: label, cls: "flareins-stat-label" });
    box.createDiv({ text: value, cls: "flareins-stat-value" });
  }
};

// src/flareServices.ts
function amountCents(input) {
  return Math.round(input.amount * 100);
}
var TaskService = class {
  constructor(app) {
    this.app = app;
  }
  async list() {
    const tasks = [];
    for (const file of await listOrgFiles(this.app, TASKS_DIR)) {
      const text = await readText(this.app, file);
      if (text !== null) tasks.push(...parseTasks(file, text));
    }
    return tasks;
  }
  async add(draft) {
    const path11 = `${TASKS_DIR}/inbox.org`;
    const current = await readText(this.app, path11) ?? "";
    const prefix = current.trimEnd().length > 0 ? `${current.trimEnd()}

` : "";
    await writeText(this.app, path11, `${prefix}${renderTask(draft, newTaskId())}`);
  }
  async toggle(task) {
    const text = await readText(this.app, task.file);
    if (text !== null) await writeText(this.app, task.file, toggleTaskStatus(text, task.line));
  }
  async update(task, draft) {
    const text = await readText(this.app, task.file);
    if (text !== null) await writeText(this.app, task.file, updateTask(text, task.line, draft));
  }
  async remove(task) {
    const text = await readText(this.app, task.file);
    if (text !== null) await writeText(this.app, task.file, deleteTask(text, task.line));
  }
};
var CheckinService = class {
  constructor(app) {
    this.app = app;
  }
  async list() {
    const projects = [];
    for (const file of await listOrgFiles(this.app, CHECKINS_DIR)) {
      const text = await readText(this.app, file);
      if (text !== null) projects.push(parseCheckin(file, text));
    }
    return projects;
  }
  async add(title, description) {
    const path11 = await this.uniqueFileName(title);
    await writeText(this.app, path11, renderCheckin({ title, description, order: 0, archived: false, dates: [] }));
  }
  async checkIn(project) {
    const text = await readText(this.app, project.file);
    if (text !== null) await writeText(this.app, project.file, withCheckinToday(text));
  }
  async update(project, title, description) {
    const text = await readText(this.app, project.file);
    if (text === null) return;
    const current = parseCheckin(project.file, text);
    await writeText(this.app, project.file, renderCheckin({
      title,
      description,
      order: current.order,
      archived: current.archived,
      dates: current.dates
    }));
  }
  async remove(project) {
    try {
      await this.app.vault.adapter.remove(project.file);
    } catch {
    }
  }
  async uniqueFileName(title) {
    const base = sanitizeFileName(title);
    const existing = new Set((await listOrgFiles(this.app, CHECKINS_DIR)).map((path11) => path11.toLowerCase()));
    let candidate = `${CHECKINS_DIR}/${base}.org`;
    let suffix = 2;
    while (existing.has(candidate.toLowerCase())) candidate = `${CHECKINS_DIR}/${base}-${suffix++}.org`;
    return candidate;
  }
};
var AccountService = class {
  constructor(app) {
    this.app = app;
  }
  async list() {
    return parseAccount(await readText(this.app, ACCOUNT_FILE) ?? "");
  }
  async add(input) {
    const current = await this.list();
    await writeText(this.app, ACCOUNT_FILE, renderAccount([
      ...current,
      {
        id: newAccountId(current),
        date: input.date,
        amountCents: amountCents(input),
        category: normalizeCategory(input.category),
        note: input.note
      }
    ]));
  }
  async update(record2, input) {
    const current = await this.list();
    await writeText(this.app, ACCOUNT_FILE, renderAccount(current.map((item) => item.id === record2.id ? {
      ...item,
      date: input.date,
      amountCents: amountCents(input),
      category: normalizeCategory(input.category),
      note: input.note
    } : item)));
  }
  async remove(record2) {
    const current = await this.list();
    await writeText(this.app, ACCOUNT_FILE, renderAccount(current.filter((item) => item.id !== record2.id)));
  }
};

// src/flareViewModals.ts
var import_obsidian7 = require("obsidian");
var TaskModal = class extends import_obsidian7.Modal {
  constructor(app, existing, submit) {
    super(app);
    this.existing = existing;
    this.submit = submit;
  }
  onOpen() {
    this.titleEl.setText(this.existing ? t("task.editTitle") : t("task.newTitle"));
    let title = this.existing?.title ?? "";
    let priority = this.existing?.priority ?? "";
    let scheduled = this.existing?.scheduled ?? "";
    let deadline = this.existing?.deadline ?? "";
    let tags = (this.existing?.tags ?? []).join(", ");
    new import_obsidian7.Setting(this.contentEl).setName(t("task.title")).addText((text) => text.setValue(title).onChange((value) => {
      title = value;
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("task.priority")).addText((text) => text.setPlaceholder(t("task.priorityPlaceholder")).setValue(priority).onChange((value) => {
      priority = value;
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("task.scheduled")).addText((text) => text.setPlaceholder(t("task.datePlaceholder")).setValue(scheduled).onChange((value) => {
      scheduled = value.trim();
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("task.deadline")).addText((text) => text.setPlaceholder(t("task.datePlaceholder")).setValue(deadline).onChange((value) => {
      deadline = value.trim();
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("task.tags")).addText((text) => text.setPlaceholder(t("task.tagsPlaceholder")).setValue(tags).onChange((value) => {
      tags = value;
    }));
    new import_obsidian7.Setting(this.contentEl).addButton((button) => button.setButtonText(t("common.save")).setCta().onClick(async () => {
      if (!title.trim()) {
        new import_obsidian7.Notice(t("task.titleRequired"));
        return;
      }
      await this.submit({
        title: title.trim(),
        priority: priority.trim().slice(0, 1).toUpperCase() || void 0,
        scheduled: validDate(scheduled),
        deadline: validDate(deadline),
        tags: tags.split(",").map((tag) => tag.trim().replace(/^#/, "")).filter(Boolean)
      });
      this.close();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var CheckinModal = class extends import_obsidian7.Modal {
  constructor(app, existing, submit) {
    super(app);
    this.existing = existing;
    this.submit = submit;
  }
  onOpen() {
    this.titleEl.setText(this.existing ? t("checkin.editTitle") : t("checkin.newTitle"));
    let title = this.existing?.title ?? "";
    let description = this.existing?.description ?? "";
    new import_obsidian7.Setting(this.contentEl).setName(t("checkin.title")).addText((text) => text.setValue(title).onChange((value) => {
      title = value;
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("checkin.description")).addText((text) => text.setValue(description).onChange((value) => {
      description = value;
    }));
    new import_obsidian7.Setting(this.contentEl).addButton((button) => button.setButtonText(t("common.save")).setCta().onClick(async () => {
      if (!title.trim()) {
        new import_obsidian7.Notice(t("checkin.titleRequired"));
        return;
      }
      await this.submit(title.trim(), description.trim());
      this.close();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
var AccountModal = class extends import_obsidian7.Modal {
  constructor(app, existing, submit) {
    super(app);
    this.existing = existing;
    this.submit = submit;
  }
  onOpen() {
    this.titleEl.setText(this.existing ? t("account.editTitle") : t("account.newTitle"));
    let date = this.existing?.date ?? localDate();
    let amount = this.existing ? formatAmount(this.existing.amountCents) : "";
    let category = this.existing?.category ?? "";
    let note = this.existing?.note ?? "";
    new import_obsidian7.Setting(this.contentEl).setName(t("account.date")).addText((text) => text.setPlaceholder(t("task.datePlaceholder")).setValue(date).onChange((value) => {
      date = value.trim();
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("account.amountLabel")).addText((text) => text.setPlaceholder("12.50").setValue(amount).onChange((value) => {
      amount = value;
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("account.category")).addText((text) => text.setPlaceholder("food").setValue(category).onChange((value) => {
      category = value;
    }));
    new import_obsidian7.Setting(this.contentEl).setName(t("account.note")).addText((text) => text.setValue(note).onChange((value) => {
      note = value;
    }));
    new import_obsidian7.Setting(this.contentEl).addButton((button) => button.setButtonText(t("common.save")).setCta().onClick(async () => {
      const value = Number(amount);
      if (!Number.isFinite(value) || value <= 0) {
        new import_obsidian7.Notice(t("account.amountRequired"));
        return;
      }
      if (!validDate(date)) {
        new import_obsidian7.Notice(t("account.dateRequired"));
        return;
      }
      await this.submit({ date: date.trim(), amount: value, category: category.trim(), note: note.trim().slice(0, 200) });
      this.close();
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};
function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value.trim()) ? value.trim() : void 0;
}
var ConfirmModal = class extends import_obsidian7.Modal {
  constructor(app, message, resolve) {
    super(app);
    this.message = message;
    this.resolve = resolve;
  }
  settled = false;
  onOpen() {
    this.titleEl.setText(t("common.delete"));
    this.contentEl.createEl("p", { text: this.message });
    new import_obsidian7.Setting(this.contentEl).addButton(
      (button) => button.setButtonText(t("common.close")).onClick(() => this.finish(false))
    ).addButton(
      (button) => markDestructive(button.setButtonText(t("common.delete"))).setCta().onClick(() => this.finish(true))
    );
  }
  onClose() {
    this.contentEl.empty();
    if (!this.settled) {
      this.settled = true;
      this.resolve(false);
    }
  }
  finish(confirmed) {
    if (this.settled) return;
    this.settled = true;
    this.resolve(confirmed);
    this.close();
  }
};
function confirmDestructive(app, message) {
  return new Promise((resolve) => {
    new ConfirmModal(app, message, resolve).open();
  });
}

// src/tasksView.ts
var FlareTasksView = class extends FlareView {
  query = "";
  filter = "open";
  getViewType() {
    return TASKS_VIEW_TYPE;
  }
  getDisplayText() {
    return `FlareIns ${t("view.tasks")}`;
  }
  getIcon() {
    return "check-square";
  }
  async render(seq) {
    this.contentEl.empty();
    const service = new TaskService(this.app);
    const tasks = await service.list();
    if (!this.stillCurrent(seq)) return;
    const open = tasks.filter((task) => !task.done);
    const actions = this.contentEl.createDiv();
    const add = actions.createEl("button", { text: t("tasks.add"), cls: "flareins-primary" });
    add.onclick = () => new TaskModal(this.app, null, async (draft) => {
      await service.add(draft);
      await this.refresh();
    }).open();
    this.header(t("tasks.title"), t("tasks.subtitle", { open: open.length, done: tasks.length - open.length }), actions);
    const toolbar = this.contentEl.createDiv({ cls: "flareins-toolbar" });
    this.searchBar(toolbar, t("tasks.search"), this.query, (value) => {
      this.query = value;
      apply();
    });
    const chips = toolbar.createDiv({ cls: "flareins-chips" });
    for (const item of [
      { id: "open", label: t("tasks.open") },
      { id: "all", label: t("tasks.all") },
      { id: "done", label: t("tasks.done") }
    ]) {
      this.chip(chips, item.label, this.filter === item.id, () => {
        this.filter = item.id;
        void this.refresh();
      });
    }
    if (tasks.length === 0) {
      this.empty(t("tasks.emptyTitle"), t("tasks.emptyDetail"));
      return;
    }
    const body = this.contentEl.createDiv({ cls: "flareins-list" });
    const rows = [];
    const groups = /* @__PURE__ */ new Map([
      ["overdue", []],
      ["today", []],
      ["upcoming", []],
      ["unscheduled", []],
      ["done", []]
    ]);
    const today = localDate();
    for (const task of tasks) {
      const due = task.deadline ?? task.scheduled;
      const key = task.done ? "done" : !due ? "unscheduled" : due < today ? "overdue" : due === today ? "today" : "upcoming";
      const group = groups.get(key);
      if (group) group.push(task);
    }
    for (const [key, label] of [
      ["overdue", t("tasks.overdue")],
      ["today", t("tasks.today")],
      ["upcoming", t("tasks.upcoming")],
      ["unscheduled", t("tasks.noDate")],
      ["done", t("tasks.done")]
    ]) {
      const items = groups.get(key) ?? [];
      if (items.length === 0) continue;
      const section = body.createDiv({ cls: "flareins-section" });
      section.createDiv({ text: `${label} \xB7 ${items.length}`, cls: "flareins-section-label" });
      for (const task of items.sort(taskSort)) {
        rows.push({ row: this.taskRow(section, task), task });
      }
    }
    const noMatch = this.empty(t("tasks.noMatch"), t("tasks.noMatchDetail"));
    noMatch.toggleClass("flareins-hidden", true);
    const apply = () => {
      const needle = this.query.trim().toLowerCase();
      let visible = 0;
      for (const { row, task } of rows) {
        const matchesQuery = needle.length === 0 || `${task.title} ${task.tags.join(" ")} ${task.file}`.toLowerCase().includes(needle);
        const matchesFilter = this.filter === "all" || (this.filter === "open" ? !task.done : task.done);
        const show = matchesQuery && matchesFilter;
        row.toggleClass("flareins-hidden", !show);
        if (show) visible++;
      }
      noMatch.toggleClass("flareins-hidden", visible !== 0);
    };
    apply();
  }
  taskRow(parent, task) {
    const row = this.row(parent);
    const toggle = row.createEl("button", {
      text: task.done ? "\u2713" : "",
      cls: `flareins-checkbox${task.done ? " is-checked" : ""}`
    });
    toggle.onclick = async () => {
      await new TaskService(this.app).toggle(task);
      await this.refresh();
    };
    const main = row.createDiv({ cls: "flareins-row-main" });
    const titleLine = main.createDiv({ cls: "flareins-task-title-line" });
    if (task.priority) titleLine.createSpan({ text: task.priority, cls: "flareins-priority" });
    titleLine.createSpan({ text: task.title, cls: `flareins-task-title${task.done ? " is-done" : ""}` });
    const meta = [
      task.deadline ? t("tasks.due", { date: task.deadline }) : null,
      task.scheduled ? t("tasks.start", { date: task.scheduled }) : null,
      task.closed ? t("tasks.closed", { date: task.closed }) : null,
      ...task.tags.map((tag) => `#${tag}`)
    ].filter(Boolean).join(" \xB7 ");
    if (meta.length > 0) main.createDiv({ text: meta, cls: "flareins-meta" });
    const actions = row.createDiv({ cls: "flareins-row-actions" });
    this.action(actions, t("common.edit"), () => new TaskModal(this.app, task, async (draft) => {
      await new TaskService(this.app).update(task, draft);
      await this.refresh();
    }).open());
    this.action(actions, t("common.delete"), () => {
      void confirmDestructive(this.app, t("tasks.deleteConfirm", { title: task.title })).then(async (confirmed) => {
        if (!confirmed) return;
        await new TaskService(this.app).remove(task);
        await this.refresh();
      });
    }, true);
    return row;
  }
};
function taskSort(a, b) {
  const left = a.deadline ?? a.scheduled ?? "9999-99-99";
  const right = b.deadline ?? b.scheduled ?? "9999-99-99";
  return left.localeCompare(right) || a.title.localeCompare(b.title);
}

// src/checkinsView.ts
var FlareCheckinsView = class extends FlareView {
  getViewType() {
    return CHECKINS_VIEW_TYPE;
  }
  getDisplayText() {
    return `FlareIns ${t("view.checkins")}`;
  }
  getIcon() {
    return "calendar-check";
  }
  async render(seq) {
    this.contentEl.empty();
    const actions = this.contentEl.createDiv();
    const add = actions.createEl("button", { text: t("checkins.add"), cls: "flareins-primary" });
    const service = new CheckinService(this.app);
    add.onclick = () => new CheckinModal(this.app, null, async (title, description) => {
      await service.add(title, description);
      await this.refresh();
    }).open();
    this.header(t("checkins.title"), t("checkins.subtitle"), actions);
    const projects = await service.list();
    if (!this.stillCurrent(seq)) return;
    if (projects.length === 0) {
      this.empty(t("checkins.emptyTitle"), t("checkins.emptyDetail"));
      return;
    }
    const grid = this.contentEl.createDiv({ cls: "flareins-card-grid" });
    projects.sort((a, b) => Number(a.archived) - Number(b.archived) || a.order - b.order || a.title.localeCompare(b.title));
    for (const project of projects) {
      const card = this.card(grid);
      const top = card.createDiv({ cls: "flareins-card-head" });
      const head = top.createDiv({ cls: "flareins-row-main" });
      head.createDiv({ text: project.title, cls: `flareins-card-title${project.archived ? " is-muted" : ""}` });
      if (project.description) head.createDiv({ text: project.description, cls: "flareins-meta" });
      const streak = checkinStreak(project.dates);
      const best = checkinBestStreak(project.dates);
      const stats = card.createDiv({ cls: "flareins-stats" });
      this.stat(stats, t("checkins.total"), String(project.total));
      this.stat(stats, t("checkins.currentStreak"), `${streak}d`);
      this.stat(stats, t("checkins.best"), `${best}d`);
      this.stat(stats, t("checkins.today"), String(project.today));
      this.heatmap(card, project.dates);
      const footer = card.createDiv({ cls: "flareins-card-foot" });
      const checkin = footer.createEl("button", { text: t("checkins.checkinToday"), cls: "flareins-primary" });
      checkin.onclick = async () => {
        await service.checkIn(project);
        await this.refresh();
      };
      const menu = footer.createDiv({ cls: "flareins-row-actions" });
      this.action(menu, t("common.edit"), () => new CheckinModal(this.app, project, async (title, description) => {
        await service.update(project, title, description);
        await this.refresh();
      }).open());
      this.action(menu, t("common.delete"), () => {
        void confirmDestructive(this.app, t("checkins.deleteConfirm", { title: project.title })).then(async (confirmed) => {
          if (!confirmed) return;
          await service.remove(project);
          await this.refresh();
        });
      }, true);
    }
  }
  heatmap(parent, dates) {
    const set = new Set(dates);
    const today = localDate();
    const cells = 84;
    const grid = parent.createDiv({ cls: "flareins-heatmap" });
    for (let offset = cells - 1; offset >= 0; offset--) {
      const day = shiftDate(today, -offset);
      const count = set.has(day) ? 1 : 0;
      const cell = grid.createDiv({ cls: `flareins-heat${count > 0 ? " is-on" : ""}` });
      cell.setAttribute("aria-label", `${day}: ${count}`);
      cell.title = day;
    }
  }
};

// src/accountView.ts
var FlareAccountView = class extends FlareView {
  query = "";
  month = localDate().slice(0, 7);
  getViewType() {
    return ACCOUNT_VIEW_TYPE;
  }
  getDisplayText() {
    return `FlareIns ${t("view.accounting")}`;
  }
  getIcon() {
    return "wallet";
  }
  async render(seq) {
    this.contentEl.empty();
    const service = new AccountService(this.app);
    const records = await service.list();
    if (!this.stillCurrent(seq)) return;
    const monthRecords = records.filter((record2) => record2.date.startsWith(`${this.month}-`));
    const monthTotal = monthRecords.reduce((sum, record2) => sum + record2.amountCents, 0);
    const allTotal = records.reduce((sum, record2) => sum + record2.amountCents, 0);
    const actions = this.contentEl.createDiv();
    const add = actions.createEl("button", { text: t("account.add"), cls: "flareins-primary" });
    add.onclick = () => new AccountModal(this.app, null, async (input) => {
      await service.add(input);
      await this.refresh();
    }).open();
    this.header(t("account.title"), t("account.subtitle", { month: this.month }), actions);
    const monthBar = this.contentEl.createDiv({ cls: "flareins-monthbar" });
    const previous = monthBar.createEl("button", { text: "\u2039", cls: "flareins-icon-button" });
    previous.onclick = () => {
      this.month = shiftMonth(this.month, -1);
      void this.refresh();
    };
    monthBar.createDiv({ text: this.month, cls: "flareins-month" });
    const next = monthBar.createEl("button", { text: "\u203A", cls: "flareins-icon-button" });
    next.onclick = () => {
      this.month = shiftMonth(this.month, 1);
      void this.refresh();
    };
    const stats = this.contentEl.createDiv({ cls: "flareins-stats" });
    this.stat(stats, t("account.thisMonth"), formatAmount(monthTotal));
    this.stat(stats, t("account.allTime"), formatAmount(allTotal));
    this.stat(stats, t("account.records"), String(monthRecords.length));
    if (records.length === 0) {
      this.empty(t("account.emptyTitle"), t("account.emptyDetail"));
      return;
    }
    const chartGrid = this.contentEl.createDiv({ cls: "flareins-card-grid" });
    this.categoryChart(chartGrid, monthRecords);
    this.trendChart(chartGrid, records);
    this.recordList(monthRecords);
  }
  categoryChart(parent, records) {
    const card = this.card(parent);
    card.createDiv({ text: t("account.categories"), cls: "flareins-card-title" });
    const totals = /* @__PURE__ */ new Map();
    for (const record2 of records) totals.set(record2.category, (totals.get(record2.category) ?? 0) + record2.amountCents);
    const rows = [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
    const max = Math.max(1, ...rows.map(([, value]) => value));
    if (rows.length === 0) {
      card.createDiv({ text: t("account.noRecordsMonth"), cls: "flareins-meta" });
      return;
    }
    for (const [category, value] of rows) {
      const line = card.createDiv({ cls: "flareins-bar-row" });
      line.createSpan({ text: category, cls: "flareins-bar-label" });
      const track = line.createDiv({ cls: "flareins-bar-track" });
      const fill = track.createDiv({ cls: "flareins-bar-fill" });
      fill.setCssProps({ width: `${Math.max(4, value / max * 100)}%` });
      line.createSpan({ text: formatAmount(value), cls: "flareins-bar-value" });
    }
  }
  trendChart(parent, records) {
    const card = this.card(parent);
    card.createDiv({ text: t("account.lastSixMonths"), cls: "flareins-card-title" });
    const months = Array.from({ length: 6 }, (_, index) => shiftMonth(this.month, index - 5));
    const totals = months.map((month) => records.filter((record2) => record2.date.startsWith(`${month}-`)).reduce((sum, record2) => sum + record2.amountCents, 0));
    const max = Math.max(1, ...totals);
    const chart = card.createDiv({ cls: "flareins-trend" });
    months.forEach((month, index) => {
      const col = chart.createDiv({ cls: "flareins-trend-col" });
      const barWrap = col.createDiv({ cls: "flareins-trend-bar-wrap" });
      const bar = barWrap.createDiv({ cls: `flareins-trend-bar${month === this.month ? " is-active" : ""}` });
      bar.setCssProps({ height: `${Math.max(3, totals[index] / max * 100)}%` });
      bar.title = `${month}: ${formatAmount(totals[index])}`;
      col.createSpan({ text: month.slice(5), cls: "flareins-trend-label" });
    });
  }
  recordList(records) {
    const toolbar = this.contentEl.createDiv({ cls: "flareins-toolbar" });
    this.searchBar(toolbar, t("account.search"), this.query, (value) => {
      this.query = value;
      apply();
    });
    this.contentEl.createDiv({ text: t("account.records"), cls: "flareins-section-label flareins-section-label-padded" });
    const list = this.contentEl.createDiv({ cls: "flareins-list" });
    const rows = [];
    const sorted = [...records].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
    for (const record2 of sorted) rows.push({ row: this.accountRow(list, record2), record: record2 });
    const noMatch = this.empty(t("account.noMatch"), t("account.noMatchDetail"));
    noMatch.toggleClass("flareins-hidden", true);
    const apply = () => {
      const needle = this.query.trim().toLowerCase();
      let visible = 0;
      for (const { row, record: record2 } of rows) {
        const text = `${record2.category} ${record2.note} ${record2.date} ${formatAmount(record2.amountCents)}`.toLowerCase();
        const show = needle.length === 0 || text.includes(needle);
        row.toggleClass("flareins-hidden", !show);
        if (show) visible++;
      }
      noMatch.toggleClass("flareins-hidden", visible !== 0);
    };
    apply();
  }
  accountRow(parent, record2) {
    const row = this.row(parent);
    const main = row.createDiv({ cls: "flareins-row-main" });
    main.createDiv({ text: record2.category, cls: "flareins-task-title" });
    const detail = [record2.date, record2.note].filter(Boolean).join(" \xB7 ");
    if (detail) main.createDiv({ text: detail, cls: "flareins-meta" });
    const amount = row.createDiv({ text: formatAmount(record2.amountCents), cls: "flareins-amount" });
    amount.title = t("account.amount");
    const actions = row.createDiv({ cls: "flareins-row-actions" });
    this.action(actions, t("common.edit"), () => new AccountModal(this.app, record2, async (input) => {
      await new AccountService(this.app).update(record2, input);
      await this.refresh();
    }).open());
    this.action(actions, t("common.delete"), () => {
      void confirmDestructive(
        this.app,
        t("account.deleteConfirm", { amount: formatAmount(record2.amountCents), category: record2.category })
      ).then(async (confirmed) => {
        if (!confirmed) return;
        await new AccountService(this.app).remove(record2);
        await this.refresh();
      });
    }, true);
    return row;
  }
};

// main.ts
var FlareInsPlugin = class extends import_obsidian8.Plugin {
  statusListeners = /* @__PURE__ */ new Set();
  log = new PluginLog(
    () => this.vaultRoot(),
    () => this.configDir(),
    this.manifest.id
  );
  status = t("status.idle");
  disposed = false;
  previews = null;
  settingsStore = new SettingsStore({
    loadData: () => this.loadData(),
    saveData: (data) => this.saveData(data),
    restartLan: () => this.lan.restartForSettings(),
    onError: (error) => this.reportSettingsError(error)
  });
  pairing = new PairingController({
    app: this.app,
    getSettings: () => this.getSettings(),
    acceptsPairings: () => !this.disposed && !this.lan.isStopping,
    ensureLanStarted: () => this.lan.start(),
    lanPort: () => this.lan.port(),
    resetLanAuthRateLimit: () => this.lan.resetAuthRateLimit(),
    saveSettings: () => this.saveSettings(),
    flushSettings: () => this.settingsStore.flush(),
    debugLog: (message) => this.debugLog(message),
    reportError: (action, error) => this.reportError(action, error),
    reportSettingsError: (error) => this.reportSettingsError(error)
  });
  lan = new LanController({
    getSettings: () => this.getSettings(),
    vaultRoot: () => this.vaultRoot(),
    configDir: () => this.configDir(),
    pairing: this.pairing.manager,
    onStatus: (status) => this.updateStatus(status),
    onDebug: (message) => this.debugLog(message),
    onPermanentPaired: () => this.pairing.clearCode(true),
    saveSettings: () => this.saveSettings(),
    reportSettingsError: (error) => this.reportSettingsError(error),
    reportError: (action, error) => this.reportError(action, error)
  });
  /** Current settings object; mutations are persisted through the store. */
  getSettings() {
    return this.settingsStore.settings;
  }
  async onload() {
    this.disposed = false;
    if ((0, import_obsidian8.requireApiVersion)("1.8.7")) {
      setLanguage((0, import_obsidian8.getLanguage)());
    }
    this.status = t("status.idle");
    await this.settingsStore.load();
    this.addSettingTab(new FlareInsSettingTab(this, this));
    this.registerView(TASKS_VIEW_TYPE, (leaf) => new FlareTasksView(leaf));
    this.registerView(CHECKINS_VIEW_TYPE, (leaf) => new FlareCheckinsView(leaf));
    this.registerView(ACCOUNT_VIEW_TYPE, (leaf) => new FlareAccountView(leaf));
    (0, import_obsidian8.addIcon)(
      "flareins-letter-f",
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M28 12h48v14H44v17h27v14H44v31H28z"/></svg>'
    );
    this.addRibbonIcon("flareins-letter-f", "Open FlareIns tasks", () => {
      void this.activateView(TASKS_VIEW_TYPE);
    });
    this.addCommand({
      id: "open-tasks-view",
      name: t("command.openTasks"),
      callback: () => void this.activateView(TASKS_VIEW_TYPE)
    });
    this.addCommand({
      id: "open-checkins-view",
      name: t("command.openCheckins"),
      callback: () => void this.activateView(CHECKINS_VIEW_TYPE)
    });
    this.addCommand({
      id: "open-account-view",
      name: t("command.openAccounting"),
      callback: () => void this.activateView(ACCOUNT_VIEW_TYPE)
    });
    this.addCommand({
      id: "start-lan",
      name: t("command.startLan"),
      callback: () => void this.lan.startServer()
    });
    this.addCommand({
      id: "show-pairing-qr",
      name: t("command.showQr"),
      callback: () => void this.openPairingQr()
    });
    this.addCommand({
      id: "stop-lan",
      name: t("command.stopLan"),
      callback: () => void this.lan.stop()
    });
    this.addCommand({
      id: "generate-excalidraw-previews",
      name: t("command.generatePreviews"),
      callback: () => void this.refreshExcalidrawPreviews()
    });
    const vaultRoot = this.vaultRoot();
    if (vaultRoot) {
      this.previews = new PreviewController({
        app: this.app,
        vaultRoot,
        enabled: () => this.getSettings().generateExcalidrawPreviews
      });
      this.app.workspace.onLayoutReady(() => {
        if (this.disposed) return;
        try {
          new VaultSync(vaultRoot, this.configDir()).migrateConflictCopies();
        } catch (error) {
          console.warn("FlareIns: failed to migrate legacy conflict copies", error);
        }
      });
      this.registerEvent(this.app.vault.on("create", (file) => this.previews?.schedule(file.path, true)));
      this.registerEvent(this.app.vault.on("modify", (file) => this.previews?.schedule(file.path)));
      this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
        this.lan.broadcastRename(oldPath, file.path);
        this.previews?.delete(oldPath);
        this.previews?.schedule(file.path, true);
      }));
      this.registerEvent(this.app.vault.on("delete", (file) => {
        this.previews?.delete(file.path);
        void this.app.vault.adapter.exists(file.path).then((exists) => {
          if (!exists && !this.disposed) this.lan.recordLocalDelete(file.path);
        }).catch(() => {
          if (!this.disposed) this.lan.recordLocalDelete(file.path);
        });
      }));
      if (this.getSettings().generateExcalidrawPreviews) void this.refreshExcalidrawPreviews();
    }
    const settings = this.getSettings();
    if (settings.autoStart && (settings.syncCode || settings.pairedDevices.some((d) => !!d.permanentKey))) {
      this.updateStatus(t("status.waitingWorkspace"));
      this.app.workspace.onLayoutReady(() => {
        if (this.disposed) return;
        void this.lan.start().catch((error) => this.reportError("auto-start LAN server", error));
      });
    }
  }
  onunload() {
    this.disposed = true;
    this.settingsStore.dispose();
    this.pairing.dispose();
    void this.settingsStore.flush().catch((error) => {
      console.warn("FlareIns: failed to flush settings during unload", error);
    });
    this.previews?.dispose();
    this.statusListeners.clear();
    for (const type of FLARE_VIEW_TYPES) this.app.workspace.detachLeavesOfType(type);
    void this.lan.stop();
  }
  lanStatus() {
    return this.status;
  }
  openPairingQr() {
    return this.pairing.openQr();
  }
  async refreshExcalidrawPreviews() {
    await this.previews?.refreshAll();
  }
  onStatusChange(listener) {
    this.statusListeners.add(listener);
    listener(this.status);
    return () => this.statusListeners.delete(listener);
  }
  scheduleSettingsSave(restartLan = false) {
    this.settingsStore.scheduleSave(restartLan);
  }
  async saveSettings(restartLan = false) {
    await this.settingsStore.save(restartLan);
  }
  async activateView(type) {
    const workspace = this.app.workspace;
    let leaf = workspace.getLeavesOfType(type)[0];
    if (!leaf) {
      leaf = workspace.getRightLeaf(false) ?? workspace.getLeaf(true);
      await leaf.setViewState({ type, active: true });
    }
    await workspace.revealLeaf(leaf);
  }
  updateStatus(status) {
    this.status = status;
    for (const listener of this.statusListeners) {
      try {
        listener(status);
      } catch (error) {
        console.warn("FlareIns: status listener failed", error);
      }
    }
  }
  reportError(action, error) {
    const message = String(error.message ?? error);
    this.updateStatus(t("status.stoppedReason", { reason: message }));
    new import_obsidian8.Notice(t("error.failedTo", { action, message }));
    console.warn(`FlareIns: failed to ${action}`, error);
  }
  reportSettingsError(error) {
    console.warn("FlareIns: failed to save settings", error);
    new import_obsidian8.Notice(t("error.saveSettings", { message: String(error.message ?? error) }));
  }
  vaultRoot() {
    return this.app.vault.adapter.getBasePath?.();
  }
  configDir() {
    return this.app.vault.configDir;
  }
  debugLog(message) {
    this.log.write(message);
  }
};
