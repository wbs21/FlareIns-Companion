/*!
FlareIns Companion
Version 0.8.10

MIT License

Copyright (c) 2026 FlareIns

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

# Third-party notices

The built `main.js` bundles the following third-party packages. Their license
notices are reproduced below and are also included in the generated bundle.

## qrcode 1.5.4

The MIT License (MIT)

Copyright (c) 2012 Ryan Day

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## dijkstrajs 1.0.3

Dijkstra path-finding functions. Adapted from the Dijkstar Python project.

Copyright (C) 2008 Wyatt Baldwin <self@wyattbaldwin.com>
All rights reserved

Licensed under the MIT license.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## lz-string 1.5.0

MIT License

Copyright (c) 2013 pieroxy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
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
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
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
      const path5 = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path5.length - 1; i++) {
        optimizedSegs.push(graph.table[path5[i]].node);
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
      let path5 = "";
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
            path5 += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path5 += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path5;
    }
    exports2.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path5 = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path5 + "</svg>\n";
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
var import_obsidian2 = require("obsidian");
var import_browser = __toESM(require_browser());
var import_node_crypto5 = require("node:crypto");
var import_node_fs6 = require("node:fs");
var import_node_path7 = require("node:path");

// src/lanServer.ts
var import_node_net = __toESM(require("node:net"));
var import_node_crypto4 = require("node:crypto");

// src/protocol.ts
var import_node_crypto = require("node:crypto");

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
  return ["flareins", "frame", String(PROTOCOL_VERSION), "v1"].join("");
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
      const frameLength = this.frameLength;
      const target = Math.abs(frameLength);
      const needed = target - this.frameBytes;
      const taken = Math.min(needed, chunk.length - offset);
      if (taken <= 0) break;
      this.chunks.push(chunk.subarray(offset, offset + taken));
      this.frameBytes += taken;
      offset += taken;
      if (this.frameBytes < target) break;
      let combined = this.chunks.length === 1 ? this.chunks[0] : Buffer.concat(this.chunks, target);
      let kid;
      if (frameLength < 0) {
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

// src/mdnsAdvertiser.ts
var import_node_dgram = __toESM(require("node:dgram"));
var import_node_os3 = __toESM(require("node:os"));

// src/lanAddress.ts
var import_node_os = __toESM(require("node:os"));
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
function lanAddressCandidates(interfaces = import_node_os.default.networkInterfaces()) {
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
function selectLanAddress(interfaces = import_node_os.default.networkInterfaces()) {
  return lanAddressCandidates(interfaces)[0]?.address ?? null;
}

// src/deviceName.ts
var import_node_os2 = __toESM(require("node:os"));
var DEVICE_PREFIX = "FlareIns on ";
var MAX_DNS_LABEL_BYTES = 63;
function resolvedDeviceName(input) {
  const supplied = sanitizeDeviceName(input ?? "");
  const withoutPrefix = supplied.startsWith(DEVICE_PREFIX) ? supplied.slice(DEVICE_PREFIX.length) : supplied;
  const base = truncateUtf8(withoutPrefix.trim(), MAX_DNS_LABEL_BYTES - Buffer.byteLength(DEVICE_PREFIX)) || truncateUtf8(sanitizeDeviceName(import_node_os2.default.hostname().split(".")[0]), MAX_DNS_LABEL_BYTES - Buffer.byteLength(DEVICE_PREFIX)) || "Computer";
  return `${DEVICE_PREFIX}${base}`;
}
function isUnsafeNameChar(char) {
  if (char === ".") return true;
  const code = char.codePointAt(0) ?? 0;
  return code < 32 || code === 127;
}
function sanitizeDeviceName(value) {
  let cleaned = "";
  for (const char of value) cleaned += isUnsafeNameChar(char) ? "-" : char;
  return cleaned.replace(/\s+/g, " ").trim();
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
    sock.on("message", (msg) => this.handle(msg, sock));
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
  handle(msg, sock) {
    try {
      if (msg.length < 12) return;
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
  recentRequests = /* @__PURE__ */ new Map();
  resolveStartup = null;
  async start() {
    if (this.socket) return true;
    const socket = import_node_dgram2.default.createSocket({ type: "udp4", reuseAddr: true });
    this.socket = socket;
    socket.on("message", (message, remote) => {
      try {
        if (!this.allowRequest(remote.address)) return;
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
    this.recentRequests.clear();
    this.resolveStartup?.(false);
    this.resolveStartup = null;
  }
  /** Small per-source budget so discovery cannot be used as a UDP reflector. */
  allowRequest(address, now = Date.now()) {
    let hits = this.recentRequests.get(address);
    if (!hits) {
      hits = [];
      this.recentRequests.set(address, hits);
    }
    const cutoff = now - 1e4;
    while (hits.length > 0 && hits[0] <= cutoff) hits.shift();
    if (hits.length >= 20) return false;
    hits.push(now);
    if (this.recentRequests.size > 512) {
      for (const [key, values] of this.recentRequests) {
        if (values.length === 0 || values[values.length - 1] <= cutoff) this.recentRequests.delete(key);
      }
      if (this.recentRequests.size > 512) this.recentRequests.clear();
    }
    return true;
  }
};

// src/vaultSync.ts
var import_node_fs2 = __toESM(require("node:fs"));
var import_node_path2 = __toESM(require("node:path"));
var import_node_crypto2 = require("node:crypto");

// src/pathSafety.ts
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
function assertPathInside(root, target, label) {
  const relative = import_node_path.default.relative(import_node_path.default.resolve(root), import_node_path.default.resolve(target));
  if (relative === ".." || relative.startsWith(`..${import_node_path.default.sep}`) || import_node_path.default.isAbsolute(relative)) {
    throw new Error(`${label} path outside vault`);
  }
}
function assertNoSymbolicLinks(root, target, label) {
  assertPathInside(root, target, label);
  const base = import_node_path.default.resolve(root);
  const relative = import_node_path.default.relative(base, import_node_path.default.resolve(target));
  let cursor = base;
  for (const part of relative.split(import_node_path.default.sep).filter(Boolean)) {
    cursor = import_node_path.default.join(cursor, part);
    let stat;
    try {
      stat = import_node_fs.default.lstatSync(cursor);
    } catch (error) {
      if (isMissing(error)) break;
      throw error;
    }
    if (stat.isSymbolicLink()) throw new Error(`${label} path contains a symbolic link`);
  }
}
function ensureSafeDirectory(root, directory, label = "storage") {
  assertNoSymbolicLinks(root, directory, label);
  import_node_fs.default.mkdirSync(directory, { recursive: true });
  assertNoSymbolicLinks(root, directory, label);
}
function safeExistingDirectory(root, directory, label = "storage") {
  let stat;
  try {
    stat = import_node_fs.default.lstatSync(directory);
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
  const stat = import_node_fs.default.lstatSync(file);
  if (!stat.isFile()) throw new Error(`${label} path is not a regular file`);
  return stat;
}
function replaceFileSync(source, target) {
  try {
    import_node_fs.default.renameSync(source, target);
    return;
  } catch (originalError) {
    let targetStat;
    try {
      targetStat = import_node_fs.default.lstatSync(target);
    } catch (error) {
      if (isMissing(error)) throw originalError;
      throw error;
    }
    if (!targetStat.isFile()) throw originalError;
    const backup = import_node_path.default.join(
      import_node_path.default.dirname(target),
      `.flareins-replace-${Date.now()}-${Math.random().toString(16).slice(2)}.bak`
    );
    import_node_fs.default.renameSync(target, backup);
    try {
      import_node_fs.default.renameSync(source, target);
    } catch (error) {
      try {
        import_node_fs.default.renameSync(backup, target);
      } catch {
      }
      throw error;
    }
    try {
      import_node_fs.default.unlinkSync(backup);
    } catch {
    }
  }
}
function isMissing(error) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}

// src/vaultSync.ts
var MAX_TRANSFER_FILE_BYTES = 64 * 1024 * 1024;
var CONFLICT_TYPE = "flareins-conflict";
var CONFLICT_NAME = /-conflict-\d{8}-\d{6}/;
function isConflictRecord(value) {
  if (typeof value !== "object" || value === null) return false;
  return value.type === CONFLICT_TYPE;
}
function isConflictCopy(absolute) {
  try {
    const parsed = JSON.parse(import_node_fs2.default.readFileSync(absolute, "utf8"));
    return isConflictRecord(parsed);
  } catch {
    return false;
  }
}
async function isConflictCopyAsync(absolute) {
  try {
    const parsed = JSON.parse(await import_node_fs2.default.promises.readFile(absolute, "utf8"));
    return isConflictRecord(parsed);
  } catch {
    return false;
  }
}
var VaultSync = class {
  constructor(root) {
    this.root = root;
  }
  hashCache = /* @__PURE__ */ new Map();
  list(includeAttachments = false) {
    const out = [];
    const seen = /* @__PURE__ */ new Set();
    const pendingDirectories = [this.root];
    while (pendingDirectories.length > 0) {
      const dir = pendingDirectories.pop();
      let entries;
      try {
        entries = import_node_fs2.default.readdirSync(dir, { withFileTypes: true });
      } catch (error) {
        if (isMissing2(error)) continue;
        throw error;
      }
      for (const entry of entries) {
        if (entry.name.startsWith(".")) continue;
        const abs = import_node_path2.default.join(dir, entry.name);
        if (entry.isSymbolicLink()) continue;
        if (entry.isDirectory()) {
          pendingDirectories.push(abs);
        } else {
          const relative = import_node_path2.default.relative(this.root, abs).split(import_node_path2.default.sep).join("/");
          const binary = !relative.endsWith(".md");
          if (!relative.endsWith(".md") && (!includeAttachments || !relative.startsWith("attachments/"))) {
            continue;
          }
          if (relative.endsWith(".json") && CONFLICT_NAME.test(relative) && isConflictCopy(abs)) continue;
          try {
            const stat = import_node_fs2.default.statSync(abs);
            const cached = this.hashCache.get(abs);
            const hash = cached && cached.mtimeMs === stat.mtimeMs && cached.ctimeMs === stat.ctimeMs && cached.size === stat.size ? cached.hash : hashFile(abs);
            this.hashCache.set(abs, {
              mtimeMs: stat.mtimeMs,
              ctimeMs: stat.ctimeMs,
              size: stat.size,
              hash
            });
            seen.add(abs);
            out.push({
              path: relative,
              hash,
              mtime: Math.round(stat.mtimeMs),
              size: stat.size,
              absolute: abs,
              binary
            });
          } catch (error) {
            if (!isMissing2(error)) throw error;
          }
        }
      }
    }
    for (const cachedPath of this.hashCache.keys()) {
      if (!seen.has(cachedPath)) this.hashCache.delete(cachedPath);
    }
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
        entries = await import_node_fs2.default.promises.readdir(dir, { withFileTypes: true });
      } catch (error) {
        if (isMissing2(error)) continue;
        throw error;
      }
      for (const entry of entries) {
        if (entry.name.startsWith(".")) continue;
        const abs = import_node_path2.default.join(dir, entry.name);
        if (entry.isSymbolicLink()) continue;
        if (entry.isDirectory()) {
          pendingDirectories.push(abs);
          continue;
        }
        const relative = import_node_path2.default.relative(this.root, abs).split(import_node_path2.default.sep).join("/");
        const binary = !relative.endsWith(".md");
        if (!relative.endsWith(".md") && (!includeAttachments || !relative.startsWith("attachments/"))) {
          continue;
        }
        if (relative.endsWith(".json") && CONFLICT_NAME.test(relative) && await isConflictCopyAsync(abs)) continue;
        try {
          const stat = await import_node_fs2.default.promises.stat(abs);
          const cached = this.hashCache.get(abs);
          const hash = cached && cached.mtimeMs === stat.mtimeMs && cached.ctimeMs === stat.ctimeMs && cached.size === stat.size ? cached.hash : await hashFileAsync(abs);
          this.hashCache.set(abs, {
            mtimeMs: stat.mtimeMs,
            ctimeMs: stat.ctimeMs,
            size: stat.size,
            hash
          });
          seen.add(abs);
          out.push({
            path: relative,
            hash,
            mtime: Math.round(stat.mtimeMs),
            size: stat.size,
            absolute: abs,
            binary
          });
        } catch (error) {
          if (!isMissing2(error)) throw error;
        }
      }
    }
    for (const cachedPath of this.hashCache.keys()) {
      if (!seen.has(cachedPath)) this.hashCache.delete(cachedPath);
    }
    return out.sort((a, b) => a.path.localeCompare(b.path));
  }
  readForTransfer(relative, includeAttachments = false) {
    this.assertWritable(relative);
    const normalized = relative.replace(/\\/g, "/");
    if (!includeAttachments && normalized.startsWith("attachments/")) return null;
    const absolute = this.resolve(relative);
    for (let attempt = 0; attempt < 2; attempt++) {
      let before;
      let bytes;
      let after;
      try {
        before = import_node_fs2.default.statSync(absolute);
        if (!before.isFile()) return null;
        if (before.size > MAX_TRANSFER_FILE_BYTES) {
          throw new Error(`file exceeds transfer limit: ${relative}`);
        }
        bytes = import_node_fs2.default.readFileSync(absolute);
        after = import_node_fs2.default.statSync(absolute);
      } catch (error) {
        if (isMissing2(error)) return null;
        throw error;
      }
      if (after.isFile() && before.mtimeMs === after.mtimeMs && before.ctimeMs === after.ctimeMs && before.size === after.size && bytes.length === after.size) {
        const hash = (0, import_node_crypto2.createHash)("sha256").update(bytes).digest("hex");
        this.hashCache.set(absolute, {
          mtimeMs: after.mtimeMs,
          ctimeMs: after.ctimeMs,
          size: after.size,
          hash
        });
        const binary = !normalized.endsWith(".md");
        return {
          content: binary ? bytes.toString("base64") : bytes.toString("utf8"),
          encoding: binary ? "base64" : "utf8",
          hash,
          mtime: Math.round(after.mtimeMs)
        };
      }
    }
    throw new Error(`file changed while reading: ${relative}`);
  }
  async readForTransferAsync(relative, includeAttachments = false) {
    this.assertWritable(relative);
    const normalized = relative.replace(/\\/g, "/");
    if (!includeAttachments && normalized.startsWith("attachments/")) return null;
    const absolute = this.resolve(relative);
    for (let attempt = 0; attempt < 2; attempt++) {
      let before;
      let bytes;
      let after;
      try {
        before = await import_node_fs2.default.promises.stat(absolute);
        if (!before.isFile()) return null;
        if (before.size > MAX_TRANSFER_FILE_BYTES) {
          throw new Error(`file exceeds transfer limit: ${relative}`);
        }
        bytes = await import_node_fs2.default.promises.readFile(absolute);
        after = await import_node_fs2.default.promises.stat(absolute);
      } catch (error) {
        if (isMissing2(error)) return null;
        throw error;
      }
      if (after.isFile() && before.mtimeMs === after.mtimeMs && before.ctimeMs === after.ctimeMs && before.size === after.size && bytes.length === after.size) {
        const hash = (0, import_node_crypto2.createHash)("sha256").update(bytes).digest("hex");
        this.hashCache.set(absolute, {
          mtimeMs: after.mtimeMs,
          ctimeMs: after.ctimeMs,
          size: after.size,
          hash
        });
        const binary = !normalized.endsWith(".md");
        return {
          content: binary ? bytes.toString("base64") : bytes.toString("utf8"),
          encoding: binary ? "base64" : "utf8",
          hash,
          mtime: Math.round(after.mtimeMs)
        };
      }
    }
    throw new Error(`file changed while reading: ${relative}`);
  }
  hash(relative) {
    this.assertWritable(relative);
    const absolute = this.resolve(relative);
    if (!import_node_fs2.default.existsSync(absolute) || !import_node_fs2.default.statSync(absolute).isFile()) return null;
    const stat = import_node_fs2.default.statSync(absolute);
    const hash = hashFile(absolute);
    this.hashCache.set(absolute, {
      mtimeMs: stat.mtimeMs,
      ctimeMs: stat.ctimeMs,
      size: stat.size,
      hash
    });
    return hash;
  }
  async hashAsync(relative) {
    this.assertWritable(relative);
    const absolute = this.resolve(relative);
    try {
      const stat = await import_node_fs2.default.promises.stat(absolute);
      if (!stat.isFile()) return null;
      if (stat.size > MAX_TRANSFER_FILE_BYTES) {
        throw new Error(`file exceeds transfer limit: ${relative}`);
      }
      const hash = await hashFileAsync(absolute);
      this.hashCache.set(absolute, {
        mtimeMs: stat.mtimeMs,
        ctimeMs: stat.ctimeMs,
        size: stat.size,
        hash
      });
      return hash;
    } catch (error) {
      if (isMissing2(error)) return null;
      throw error;
    }
  }
  writeAtomic(relative, content, mtime) {
    this.assertWritable(relative);
    const abs = this.resolve(relative);
    ensureSafeDirectory(this.root, import_node_path2.default.dirname(abs), "sync");
    const temporary = import_node_path2.default.join(import_node_path2.default.dirname(abs), `.flareins-${Date.now()}-${Math.random().toString(16).slice(2)}.tmp`);
    try {
      import_node_fs2.default.writeFileSync(temporary, content);
      replaceFileSync(temporary, abs);
      if (mtime !== void 0 && Number.isFinite(mtime) && mtime >= 0) {
        const seconds = mtime / 1e3;
        try {
          import_node_fs2.default.utimesSync(abs, seconds, seconds);
        } catch {
        }
      }
      this.hashCache.delete(abs);
    } catch (error) {
      try {
        import_node_fs2.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
  }
  async writeAtomicAsync(relative, content, mtime) {
    this.assertWritable(relative);
    const abs = this.resolve(relative);
    ensureSafeDirectory(this.root, import_node_path2.default.dirname(abs), "sync");
    const temporary = import_node_path2.default.join(import_node_path2.default.dirname(abs), `.flareins-${Date.now()}-${Math.random().toString(16).slice(2)}.tmp`);
    try {
      await import_node_fs2.default.promises.writeFile(temporary, content);
      replaceFileSync(temporary, abs);
      if (mtime !== void 0 && Number.isFinite(mtime) && mtime >= 0) {
        const seconds = mtime / 1e3;
        try {
          await import_node_fs2.default.promises.utimes(abs, seconds, seconds);
        } catch {
        }
      }
      this.hashCache.delete(abs);
    } catch (error) {
      try {
        await import_node_fs2.default.promises.unlink(temporary);
      } catch {
      }
      throw error;
    }
  }
  conflictCopy(relative, content, device, mtime) {
    const slash = relative.lastIndexOf("/");
    const directory = slash >= 0 ? relative.slice(0, slash + 1) : "";
    const name = relative.slice(slash + 1);
    const dot = name.lastIndexOf(".");
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const stamp = new Date(mtime ?? Date.now()).toISOString().replace(/[-:]/g, "").slice(0, 15).replace("T", "-");
    let conflictPath = `${directory}${stem}-conflict-${stamp}.json`;
    let suffix = 2;
    while (import_node_fs2.default.existsSync(this.resolve(conflictPath))) {
      conflictPath = `${directory}${stem}-conflict-${stamp}-${suffix++}.json`;
    }
    const encoding = relative.toLowerCase().endsWith(".md") ? "utf8" : "base64";
    const payload = JSON.stringify({
      type: "flareins-conflict",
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
  writeConflict(relative, content, device, mtime) {
    const { conflictPath, payload } = this.conflictCopy(relative, content, device, mtime);
    this.writeAtomic(conflictPath, payload, mtime);
    this.pruneConflictCopies(relative);
    return conflictPath;
  }
  async writeConflictAsync(relative, content, device, mtime) {
    const { conflictPath, payload } = this.conflictCopy(relative, content, device, mtime);
    await this.writeAtomicAsync(conflictPath, payload, mtime);
    this.pruneConflictCopies(relative);
    return conflictPath;
  }
  /** Keeps the newest conflict copies per source so a replaying client cannot fill the disk. */
  pruneConflictCopies(relative) {
    try {
      const slash = relative.lastIndexOf("/");
      const directory = slash >= 0 ? relative.slice(0, slash) : ".";
      const name = relative.slice(slash + 1);
      const dot = name.lastIndexOf(".");
      const stem = dot > 0 ? name.slice(0, dot) : name;
      const absoluteDirectory = this.resolve(directory);
      const prefix = `${stem}-conflict-`;
      const candidates = import_node_fs2.default.readdirSync(absoluteDirectory).filter((name2) => name2.startsWith(prefix) && name2.endsWith(".json")).sort().reverse();
      for (const stale of candidates.slice(20)) {
        try {
          import_node_fs2.default.unlinkSync(import_node_path2.default.join(absoluteDirectory, stale));
        } catch {
        }
      }
    } catch {
    }
  }
  /** Converts legacy conflict Markdown copies into JSON and removes the originals. */
  migrateConflictCopies() {
    let converted = 0;
    let failed = 0;
    const legacy = /-conflict-(?:mobile-[0-9]{8}-[0-9]{6}|[A-Za-z0-9_-]+-[0-9]{8}T[0-9]{6}(?:\d+)?Z?)(?:-\d+)?(?=\.[^./]+$)/;
    const walk = (directory) => {
      let entries;
      try {
        entries = import_node_fs2.default.readdirSync(directory, { withFileTypes: true });
      } catch {
        return;
      }
      for (const entry of entries) {
        if (entry.name.startsWith(".")) continue;
        const absolute = import_node_path2.default.join(directory, entry.name);
        if (entry.isDirectory()) {
          walk(absolute);
          continue;
        }
        if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".md")) continue;
        const relative = import_node_path2.default.relative(this.root, absolute).split(import_node_path2.default.sep).join("/");
        const match = legacy.exec(relative);
        if (!match) continue;
        try {
          const sourcePath = relative.replace(match[0], "");
          const content = import_node_fs2.default.readFileSync(absolute);
          const target = this.conflictCopy(sourcePath, content, "migration", import_node_fs2.default.statSync(absolute).mtimeMs);
          import_node_fs2.default.writeFileSync(this.resolve(target.conflictPath), target.payload, "utf8");
          import_node_fs2.default.unlinkSync(absolute);
          converted++;
        } catch {
          failed++;
        }
      }
    };
    walk(this.root);
    return { converted, failed };
  }
  deleteWithBackup(relative) {
    this.assertWritable(relative);
    const absolute = this.resolve(relative);
    if (!import_node_fs2.default.existsSync(absolute)) return;
    this.hashCache.delete(absolute);
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
    let backup = import_node_path2.default.join(this.root, ".flareins", "sync-trash", stamp, relative);
    let suffix = 2;
    while (import_node_fs2.default.existsSync(backup)) {
      backup = import_node_path2.default.join(this.root, ".flareins", "sync-trash", `${stamp}-${suffix++}`, relative);
    }
    ensureSafeDirectory(this.root, import_node_path2.default.dirname(backup), "sync backup");
    try {
      import_node_fs2.default.renameSync(absolute, backup);
    } catch {
      import_node_fs2.default.copyFileSync(absolute, backup);
      import_node_fs2.default.unlinkSync(absolute);
    }
    this.pruneSyncTrash();
  }
  async deleteWithBackupAsync(relative) {
    this.assertWritable(relative);
    const absolute = this.resolve(relative);
    try {
      await import_node_fs2.default.promises.access(absolute);
    } catch (error) {
      if (isMissing2(error)) return;
      throw error;
    }
    this.hashCache.delete(absolute);
    const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
    let backup = import_node_path2.default.join(this.root, ".flareins", "sync-trash", stamp, relative);
    let suffix = 2;
    while (import_node_fs2.default.existsSync(backup)) {
      backup = import_node_path2.default.join(this.root, ".flareins", "sync-trash", `${stamp}-${suffix++}`, relative);
    }
    ensureSafeDirectory(this.root, import_node_path2.default.dirname(backup), "sync backup");
    try {
      await import_node_fs2.default.promises.rename(absolute, backup);
    } catch {
      await import_node_fs2.default.promises.copyFile(absolute, backup);
      await import_node_fs2.default.promises.unlink(absolute);
    }
    this.pruneSyncTrash();
  }
  async renameWithBackupAsync(from, to) {
    this.assertWritable(from);
    this.assertWritable(to);
    const source = this.resolve(from);
    const target = this.resolve(to);
    let sourceStat;
    try {
      sourceStat = await import_node_fs2.default.promises.lstat(source);
    } catch (error) {
      if (isMissing2(error)) return;
      throw error;
    }
    if (!sourceStat.isFile()) throw new Error("rename source is not a regular file");
    if (import_node_fs2.default.existsSync(target)) {
      const targetStat = await import_node_fs2.default.promises.lstat(target);
      if (!targetStat.isFile()) throw new Error("rename target is not a regular file");
      const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").replace(/\..+/, "");
      const backup = import_node_path2.default.join(this.root, ".flareins", "sync-trash", `${stamp}-rename`, to);
      ensureSafeDirectory(this.root, import_node_path2.default.dirname(backup), "rename backup");
      await import_node_fs2.default.promises.rename(target, backup);
    }
    await import_node_fs2.default.promises.mkdir(import_node_path2.default.dirname(target), { recursive: true });
    await import_node_fs2.default.promises.rename(source, target);
    this.hashCache.delete(source);
    this.hashCache.delete(target);
    this.pruneSyncTrash();
  }
  resolve(relative) {
    const abs = import_node_path2.default.resolve(this.root, relative);
    assertNoSymbolicLinks(this.root, abs, "sync");
    return abs;
  }
  assertWritable(relative) {
    const normalized = relative.replace(/\\/g, "/");
    const parts = normalized.split("/").filter(Boolean);
    const isConflictCopy2 = normalized.endsWith(".json") && /-conflict-\d{8}-\d{6}/.test(normalized);
    if (parts.length === 0 || parts.some((part) => part === ".." || part.startsWith(".")) || !isConflictCopy2 && !normalized.endsWith(".md") && !normalized.startsWith("attachments/")) {
      throw new Error("path outside writable sync scope");
    }
  }
  pruneSyncTrash() {
    try {
      const root = import_node_path2.default.join(this.root, ".flareins", "sync-trash");
      if (!safeExistingDirectory(this.root, root, "sync trash")) return;
      const directories = import_node_fs2.default.readdirSync(root, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => import_node_path2.default.join(root, entry.name)).sort((a, b) => import_node_path2.default.basename(b).localeCompare(import_node_path2.default.basename(a)));
      for (const directory of directories.slice(10)) {
        try {
          assertNoSymbolicLinks(this.root, directory, "sync trash");
          import_node_fs2.default.rmSync(directory, { recursive: true, force: true });
        } catch {
        }
      }
    } catch {
    }
  }
};
function isMissing2(error) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}
function hashFile(absolute) {
  const hash = (0, import_node_crypto2.createHash)("sha256");
  const fd = import_node_fs2.default.openSync(absolute, "r");
  const buffer = Buffer.allocUnsafe(64 * 1024);
  try {
    while (true) {
      const read = import_node_fs2.default.readSync(fd, buffer, 0, buffer.length, null);
      if (read <= 0) break;
      hash.update(buffer.subarray(0, read));
    }
  } finally {
    import_node_fs2.default.closeSync(fd);
  }
  return hash.digest("hex");
}
async function hashFileAsync(absolute) {
  const hash = (0, import_node_crypto2.createHash)("sha256");
  const handle = await import_node_fs2.default.promises.open(absolute, "r");
  const buffer = Buffer.allocUnsafe(64 * 1024);
  let position = 0;
  try {
    while (true) {
      const { bytesRead } = await handle.read(buffer, 0, buffer.length, position);
      if (bytesRead <= 0) break;
      hash.update(buffer.subarray(0, bytesRead));
      position += bytesRead;
    }
  } finally {
    await handle.close();
  }
  return hash.digest("hex");
}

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
var import_node_fs3 = __toESM(require("node:fs"));
var import_node_path3 = __toESM(require("node:path"));
var import_node_crypto3 = require("node:crypto");
var ID_PATTERN = /^\d+_[a-f0-9]{8}$/;
var RETENTION_MS = 7 * 24 * 60 * 60 * 1e3;
var MAX_PER_PAGE = 20;
var PATH_FILE = "path.txt";
var MAX_PATH_BYTES = 4 * 1024;
var MAX_METADATA_BYTES = 64 * 1024;
var MAX_RECOVERY_SNAPSHOT_BYTES = 2 * 1024 * 1024;
var MAX_RECOVERY_PATHS = 256;
var MAX_RECOVERY_TOTAL_BYTES = 256 * 1024 * 1024;
var RecoveryStore = class {
  root;
  vaultRoot;
  constructor(vaultRoot) {
    this.vaultRoot = import_node_path3.default.resolve(vaultRoot);
    this.root = import_node_path3.default.join(this.vaultRoot, ".flareins", "recovery");
    ensureSafeDirectory(this.vaultRoot, this.root, "recovery");
  }
  paths() {
    if (!safeExistingDirectory(this.vaultRoot, this.root, "recovery")) return [];
    const result = /* @__PURE__ */ new Set();
    for (const entry of import_node_fs3.default.readdirSync(this.root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      try {
        const directory = import_node_path3.default.join(this.root, entry.name);
        if (!import_node_fs3.default.readdirSync(directory).some(
          (name) => name.endsWith(".md") && ID_PATTERN.test(name.slice(0, -".md".length))
        )) {
          continue;
        }
        const pathFile = import_node_path3.default.join(directory, PATH_FILE);
        const stat = assertRegularFile(this.vaultRoot, pathFile, "recovery");
        if (stat.size > MAX_PATH_BYTES) continue;
        const value = import_node_fs3.default.readFileSync(pathFile, "utf8").trim();
        if (value) result.add(this.normalize(value));
      } catch {
      }
    }
    return [...result].sort();
  }
  async pathsAsync() {
    if (!safeExistingDirectory(this.vaultRoot, this.root, "recovery")) return [];
    const result = /* @__PURE__ */ new Set();
    for (const entry of await import_node_fs3.default.promises.readdir(this.root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      try {
        const directory = import_node_path3.default.join(this.root, entry.name);
        const names = await import_node_fs3.default.promises.readdir(directory);
        if (!names.some(
          (name) => name.endsWith(".md") && ID_PATTERN.test(name.slice(0, -".md".length))
        )) {
          continue;
        }
        const pathFile = import_node_path3.default.join(directory, PATH_FILE);
        const stat = assertRegularFile(this.vaultRoot, pathFile, "recovery");
        if (stat.size > MAX_PATH_BYTES) continue;
        const value = (await import_node_fs3.default.promises.readFile(pathFile, "utf8")).trim();
        if (value) result.add(this.normalize(value));
      } catch {
      }
    }
    return [...result].sort();
  }
  /** Reports total recovery storage and known paths for quota enforcement. */
  async usageAsync() {
    const usage = { pathCount: 0, bytes: 0, paths: /* @__PURE__ */ new Set() };
    if (!safeExistingDirectory(this.vaultRoot, this.root, "recovery")) return usage;
    for (const entry of await import_node_fs3.default.promises.readdir(this.root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const directory = import_node_path3.default.join(this.root, entry.name);
      let files;
      try {
        files = await import_node_fs3.default.promises.readdir(directory, { withFileTypes: true });
      } catch {
        continue;
      }
      let hasSnapshot = false;
      for (const file of files) {
        if (!file.isFile()) continue;
        try {
          const stat = await import_node_fs3.default.promises.stat(import_node_path3.default.join(directory, file.name));
          usage.bytes += stat.size;
          if (file.name.endsWith(".md") && ID_PATTERN.test(file.name.slice(0, -".md".length))) {
            hasSnapshot = true;
          }
        } catch {
        }
      }
      if (!hasSnapshot) continue;
      usage.pathCount++;
      try {
        const value = (await import_node_fs3.default.promises.readFile(import_node_path3.default.join(directory, PATH_FILE), "utf8")).trim();
        if (value) usage.paths.add(this.normalize(value));
      } catch {
      }
    }
    return usage;
  }
  normalizePath(relative) {
    return this.normalize(relative);
  }
  list(relative, limit = MAX_PER_PAGE) {
    this.purgeExpired();
    const directory = this.directory(relative);
    if (!safeExistingDirectory(this.vaultRoot, directory, "recovery")) return [];
    const entries = [];
    for (const id of this.files(directory).sort((a, b) => this.compareNewestFirst(a, b)).slice(0, Math.min(Math.max(limit, 1), MAX_PER_PAGE))) {
      try {
        entries.push(this.toEntry(directory, id, relative));
      } catch {
      }
    }
    return entries;
  }
  async listAsync(relative, limit = MAX_PER_PAGE) {
    await this.purgeExpiredAsync();
    const directory = this.directory(relative);
    if (!safeExistingDirectory(this.vaultRoot, directory, "recovery")) return [];
    const entries = [];
    const ids = (await this.filesAsync(directory)).sort((a, b) => this.compareNewestFirst(a, b)).slice(0, Math.min(Math.max(limit, 1), MAX_PER_PAGE));
    for (const id of ids) {
      try {
        entries.push(await this.toEntryAsync(directory, id, relative));
      } catch {
      }
    }
    return entries;
  }
  read(relative, id) {
    if (!ID_PATTERN.test(id)) throw new Error("invalid recovery id");
    const file = import_node_path3.default.join(this.directory(relative), `${id}.md`);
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
    return import_node_fs3.default.readFileSync(file, "utf8");
  }
  async readAsync(relative, id) {
    if (!ID_PATTERN.test(id)) throw new Error("invalid recovery id");
    const file = import_node_path3.default.join(this.directory(relative), `${id}.md`);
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
    return import_node_fs3.default.promises.readFile(file, "utf8");
  }
  import(relative, content, createdAt, device, sourceId) {
    if (!content.trim()) throw new Error("empty recovery snapshot");
    if (Buffer.byteLength(content, "utf8") > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    const timestamp = normalizeTimestamp(createdAt);
    this.purgeExpired();
    const normalized = this.normalize(relative);
    const directory = this.directory(normalized);
    ensureSafeDirectory(this.vaultRoot, directory, "recovery");
    const hash = this.hash(content);
    let duplicate;
    for (const id2 of this.files(directory)) {
      try {
        if (this.hash(this.read(normalized, id2)) !== hash) continue;
        duplicate = id2;
        break;
      } catch {
      }
    }
    if (duplicate) {
      this.writePathFile(directory, normalized);
      try {
        this.ensureMetadata(directory, duplicate, hash);
      } catch {
      }
      return this.toEntry(directory, duplicate, normalized);
    }
    let id = `${timestamp}_${(0, import_node_crypto3.randomBytes)(4).toString("hex")}`;
    while (import_node_fs3.default.existsSync(import_node_path3.default.join(directory, `${id}.md`))) {
      id = `${timestamp}_${(0, import_node_crypto3.randomBytes)(4).toString("hex")}`;
    }
    const target = import_node_path3.default.join(directory, `${id}.md`);
    const temporary = import_node_path3.default.join(directory, `.${(0, import_node_crypto3.randomBytes)(8).toString("hex")}.tmp`);
    try {
      import_node_fs3.default.writeFileSync(temporary, content, "utf8");
      import_node_fs3.default.renameSync(temporary, target);
      this.writeMetadata(directory, id, device, sourceId, hash);
      this.writePathFile(directory, normalized);
    } catch (error) {
      try {
        import_node_fs3.default.unlinkSync(temporary);
      } catch {
      }
      try {
        import_node_fs3.default.unlinkSync(target);
      } catch {
      }
      try {
        import_node_fs3.default.unlinkSync(import_node_path3.default.join(directory, `${id}.json`));
      } catch {
      }
      throw error;
    }
    this.trim(directory);
    return this.toEntry(directory, id, normalized);
  }
  async importAsync(relative, content, createdAt, device, sourceId, purge = true) {
    if (!content.trim()) throw new Error("empty recovery snapshot");
    if (Buffer.byteLength(content, "utf8") > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    const timestamp = normalizeTimestamp(createdAt);
    if (purge) await this.purgeExpiredAsync();
    const normalized = this.normalize(relative);
    const directory = this.directory(normalized);
    ensureSafeDirectory(this.vaultRoot, directory, "recovery");
    const hash = this.hash(content);
    let duplicate;
    for (const id2 of await this.filesAsync(directory)) {
      try {
        if (this.hash(await this.readAsync(normalized, id2)) !== hash) continue;
        duplicate = id2;
        break;
      } catch {
      }
    }
    if (duplicate) {
      await this.writePathFileAsync(directory, normalized);
      try {
        await this.ensureMetadataAsync(directory, duplicate, hash);
      } catch {
      }
      return await this.toEntryAsync(directory, duplicate, normalized);
    }
    let id = `${timestamp}_${(0, import_node_crypto3.randomBytes)(4).toString("hex")}`;
    while (import_node_fs3.default.existsSync(import_node_path3.default.join(directory, `${id}.md`))) {
      id = `${timestamp}_${(0, import_node_crypto3.randomBytes)(4).toString("hex")}`;
    }
    const target = import_node_path3.default.join(directory, `${id}.md`);
    const temporary = import_node_path3.default.join(directory, `.${(0, import_node_crypto3.randomBytes)(8).toString("hex")}.tmp`);
    try {
      await import_node_fs3.default.promises.writeFile(temporary, content, "utf8");
      await import_node_fs3.default.promises.rename(temporary, target);
      await this.writeMetadataAsync(directory, id, device, sourceId, hash);
      await this.writePathFileAsync(directory, normalized);
    } catch (error) {
      try {
        await import_node_fs3.default.promises.unlink(temporary);
      } catch {
      }
      try {
        await import_node_fs3.default.promises.unlink(target);
      } catch {
      }
      try {
        await import_node_fs3.default.promises.unlink(import_node_path3.default.join(directory, `${id}.json`));
      } catch {
      }
      throw error;
    }
    await this.trimAsync(directory);
    return await this.toEntryAsync(directory, id, normalized);
  }
  async purgeExpiredAsync(now = Date.now()) {
    if (!safeExistingDirectory(this.vaultRoot, this.root, "recovery")) return;
    const cutoff = now - RETENTION_MS;
    for (const entry of await import_node_fs3.default.promises.readdir(this.root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const directory = import_node_path3.default.join(this.root, entry.name);
      let files;
      try {
        files = await import_node_fs3.default.promises.readdir(directory, { withFileTypes: true });
      } catch {
        continue;
      }
      for (const file of files) {
        if (!file.isFile()) continue;
        const absolute = import_node_path3.default.join(directory, file.name);
        try {
          const stat = await import_node_fs3.default.promises.lstat(absolute);
          if (!stat.isFile()) continue;
          if (file.name.endsWith(".md") && stat.mtimeMs < cutoff) {
            await import_node_fs3.default.promises.unlink(absolute);
          } else if (file.name.endsWith(".json")) {
            const id = file.name.slice(0, -".json".length);
            if (ID_PATTERN.test(id) && !import_node_fs3.default.existsSync(import_node_path3.default.join(directory, `${id}.md`))) {
              await import_node_fs3.default.promises.unlink(absolute);
            }
          }
        } catch {
        }
      }
      try {
        const remaining = await import_node_fs3.default.promises.readdir(directory);
        if (!remaining.some(
          (name) => name.endsWith(".md") && ID_PATTERN.test(name.slice(0, -".md".length))
        )) {
          try {
            await import_node_fs3.default.promises.unlink(import_node_path3.default.join(directory, PATH_FILE));
          } catch {
          }
        }
        if ((await import_node_fs3.default.promises.readdir(directory)).length === 0) await import_node_fs3.default.promises.rmdir(directory);
      } catch {
      }
    }
  }
  purgeExpired(now = Date.now()) {
    if (!safeExistingDirectory(this.vaultRoot, this.root, "recovery")) return;
    const cutoff = now - RETENTION_MS;
    for (const entry of import_node_fs3.default.readdirSync(this.root, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const directory = import_node_path3.default.join(this.root, entry.name);
      let files;
      try {
        files = import_node_fs3.default.readdirSync(directory, { withFileTypes: true });
      } catch {
        continue;
      }
      for (const file of files) {
        if (!file.isFile()) continue;
        const absolute = import_node_path3.default.join(directory, file.name);
        try {
          const stat = import_node_fs3.default.lstatSync(absolute);
          if (!stat.isFile()) continue;
          if (file.name.endsWith(".md") && stat.mtimeMs < cutoff) {
            import_node_fs3.default.unlinkSync(absolute);
          } else if (file.name.endsWith(".json")) {
            const id = file.name.slice(0, -".json".length);
            if (ID_PATTERN.test(id) && !import_node_fs3.default.existsSync(import_node_path3.default.join(directory, `${id}.md`))) {
              import_node_fs3.default.unlinkSync(absolute);
            }
          }
        } catch {
        }
      }
      try {
        const remaining = import_node_fs3.default.readdirSync(directory);
        if (!remaining.some(
          (name) => name.endsWith(".md") && ID_PATTERN.test(name.slice(0, -".md".length))
        )) {
          try {
            import_node_fs3.default.unlinkSync(import_node_path3.default.join(directory, PATH_FILE));
          } catch {
          }
        }
        if (import_node_fs3.default.readdirSync(directory).length === 0) import_node_fs3.default.rmdirSync(directory);
      } catch {
      }
    }
  }
  normalize(relative) {
    const clean = relative.replace(/\\/g, "/").trim();
    const parts = clean.split("/").filter(Boolean);
    if (!clean || clean.startsWith("/") || /^[A-Za-z]:/.test(clean) || !clean.endsWith(".md") || Buffer.byteLength(clean, "utf8") > MAX_PATH_BYTES || parts.some((part) => part === ".." || part === "." || part.startsWith("."))) {
      throw new Error("invalid recovery path");
    }
    return parts.join("/");
  }
  async filesAsync(directory) {
    if (!safeExistingDirectory(this.vaultRoot, directory, "recovery")) return [];
    return (await import_node_fs3.default.promises.readdir(directory)).filter((name) => name.endsWith(".md") && ID_PATTERN.test(name.slice(0, -".md".length))).map((name) => name.slice(0, -".md".length));
  }
  async trimAsync(directory) {
    const excess = (await this.filesAsync(directory)).sort((a, b) => this.compareNewestFirst(a, b)).slice(MAX_PER_PAGE);
    for (const id of excess) {
      try {
        await import_node_fs3.default.promises.unlink(import_node_path3.default.join(directory, `${id}.md`));
      } catch {
      }
      try {
        await import_node_fs3.default.promises.unlink(import_node_path3.default.join(directory, `${id}.json`));
      } catch {
      }
    }
  }
  async toEntryAsync(directory, id, relative) {
    const absolute = import_node_path3.default.join(directory, `${id}.md`);
    const stat = assertRegularFile(this.vaultRoot, absolute, "recovery");
    if (stat.size > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    let metadata = {};
    try {
      const metadataFile = import_node_path3.default.join(directory, `${id}.json`);
      const metadataStat = assertRegularFile(this.vaultRoot, metadataFile, "recovery metadata");
      if (metadataStat.size <= MAX_METADATA_BYTES) {
        metadata = JSON.parse(await import_node_fs3.default.promises.readFile(metadataFile, "utf8"));
      }
    } catch {
    }
    const declaredHash = typeof metadata.hash === "string" && /^[a-f0-9]{64}$/.test(metadata.hash) ? metadata.hash : void 0;
    const declaredSize = Number.isSafeInteger(metadata.size) && metadata.size === stat.size ? metadata.size : void 0;
    const declaredMtime = typeof metadata.mtimeMs === "number" && metadata.mtimeMs === stat.mtimeMs ? metadata.mtimeMs : void 0;
    const declaredCtime = typeof metadata.ctimeMs === "number" && metadata.ctimeMs === stat.ctimeMs ? metadata.ctimeMs : void 0;
    let size;
    let hash;
    if (declaredHash && declaredSize !== void 0 && declaredMtime !== void 0 && declaredCtime !== void 0) {
      size = declaredSize;
      hash = declaredHash;
    } else {
      const content = await import_node_fs3.default.promises.readFile(absolute, "utf8");
      size = Buffer.byteLength(content, "utf8");
      hash = this.hash(content);
    }
    return {
      path: relative,
      id,
      createdAt: this.idTimestamp(id) || stat.mtimeMs,
      size,
      hash,
      device: typeof metadata.device === "string" ? metadata.device : void 0,
      sourceId: typeof metadata.sourceId === "string" ? metadata.sourceId : void 0
    };
  }
  async writePathFileAsync(directory, normalized) {
    const target = import_node_path3.default.join(directory, PATH_FILE);
    const temporary = import_node_path3.default.join(directory, `.${(0, import_node_crypto3.randomBytes)(8).toString("hex")}.path.tmp`);
    try {
      await import_node_fs3.default.promises.writeFile(temporary, normalized, "utf8");
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        await import_node_fs3.default.promises.unlink(temporary);
      } catch {
      }
      throw error;
    }
  }
  async writeMetadataAsync(directory, id, device, sourceId, hash) {
    const snapshot = import_node_path3.default.join(directory, `${id}.md`);
    const stat = assertRegularFile(this.vaultRoot, snapshot, "recovery");
    const target = import_node_path3.default.join(directory, `${id}.json`);
    const temporary = import_node_path3.default.join(directory, `.${id}.${(0, import_node_crypto3.randomBytes)(4).toString("hex")}.json.tmp`);
    try {
      await import_node_fs3.default.promises.writeFile(
        temporary,
        JSON.stringify({
          device: optionalMetadata(device, 256),
          sourceId: optionalMetadata(sourceId, 256),
          hash,
          size: stat.size,
          mtimeMs: stat.mtimeMs,
          ctimeMs: stat.ctimeMs
        }),
        "utf8"
      );
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        await import_node_fs3.default.promises.unlink(temporary);
      } catch {
      }
      throw error;
    }
  }
  async ensureMetadataAsync(directory, id, hash) {
    const metadataFile = import_node_path3.default.join(directory, `${id}.json`);
    let metadata = {};
    try {
      const stat = assertRegularFile(this.vaultRoot, metadataFile, "recovery metadata");
      if (stat.size <= MAX_METADATA_BYTES) {
        metadata = JSON.parse(await import_node_fs3.default.promises.readFile(metadataFile, "utf8"));
      }
    } catch {
    }
    if (typeof metadata.hash === "string" && /^[a-f0-9]{64}$/.test(metadata.hash)) return;
    await this.writeMetadataAsync(
      directory,
      id,
      typeof metadata.device === "string" ? metadata.device : void 0,
      typeof metadata.sourceId === "string" ? metadata.sourceId : void 0,
      hash
    );
  }
  directory(relative) {
    return import_node_path3.default.join(this.root, this.hash(this.normalize(relative)));
  }
  files(directory) {
    if (!safeExistingDirectory(this.vaultRoot, directory, "recovery")) return [];
    return import_node_fs3.default.readdirSync(directory).filter((name) => name.endsWith(".md") && ID_PATTERN.test(name.slice(0, -".md".length))).map((name) => name.slice(0, -".md".length));
  }
  trim(directory) {
    const excess = this.files(directory).sort((a, b) => this.compareNewestFirst(a, b)).slice(MAX_PER_PAGE);
    for (const id of excess) {
      try {
        import_node_fs3.default.unlinkSync(import_node_path3.default.join(directory, `${id}.md`));
      } catch {
      }
      try {
        import_node_fs3.default.unlinkSync(import_node_path3.default.join(directory, `${id}.json`));
      } catch {
      }
    }
  }
  toEntry(directory, id, relative) {
    const absolute = import_node_path3.default.join(directory, `${id}.md`);
    const stat = assertRegularFile(this.vaultRoot, absolute, "recovery");
    if (stat.size > MAX_RECOVERY_SNAPSHOT_BYTES) {
      throw new Error("recovery snapshot exceeds size limit");
    }
    let metadata = {};
    try {
      const metadataFile = import_node_path3.default.join(directory, `${id}.json`);
      const metadataStat = assertRegularFile(this.vaultRoot, metadataFile, "recovery metadata");
      if (metadataStat.size <= MAX_METADATA_BYTES) {
        metadata = JSON.parse(import_node_fs3.default.readFileSync(metadataFile, "utf8"));
      }
    } catch {
    }
    const declaredHash = typeof metadata.hash === "string" && /^[a-f0-9]{64}$/.test(metadata.hash) ? metadata.hash : void 0;
    const declaredSize = Number.isSafeInteger(metadata.size) && metadata.size === stat.size ? metadata.size : void 0;
    const declaredMtime = typeof metadata.mtimeMs === "number" && metadata.mtimeMs === stat.mtimeMs ? metadata.mtimeMs : void 0;
    const declaredCtime = typeof metadata.ctimeMs === "number" && metadata.ctimeMs === stat.ctimeMs ? metadata.ctimeMs : void 0;
    let size;
    let hash;
    if (declaredHash && declaredSize !== void 0 && declaredMtime !== void 0 && declaredCtime !== void 0) {
      size = declaredSize;
      hash = declaredHash;
    } else {
      const content = import_node_fs3.default.readFileSync(absolute, "utf8");
      size = Buffer.byteLength(content, "utf8");
      hash = this.hash(content);
    }
    return {
      path: relative,
      id,
      createdAt: this.idTimestamp(id) || stat.mtimeMs,
      size,
      hash,
      device: typeof metadata.device === "string" ? metadata.device : void 0,
      sourceId: typeof metadata.sourceId === "string" ? metadata.sourceId : void 0
    };
  }
  hash(value) {
    return (0, import_node_crypto3.createHash)("sha256").update(value).digest("hex");
  }
  idTimestamp(id) {
    const timestamp = Number(id.split("_")[0]);
    return Number.isSafeInteger(timestamp) && timestamp >= 0 ? timestamp : 0;
  }
  compareNewestFirst(a, b) {
    return this.idTimestamp(b) - this.idTimestamp(a) || b.localeCompare(a);
  }
  writePathFile(directory, normalized) {
    const target = import_node_path3.default.join(directory, PATH_FILE);
    const temporary = import_node_path3.default.join(directory, `.${(0, import_node_crypto3.randomBytes)(8).toString("hex")}.path.tmp`);
    try {
      import_node_fs3.default.writeFileSync(temporary, normalized, "utf8");
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        import_node_fs3.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
  }
  writeMetadata(directory, id, device, sourceId, hash) {
    const snapshot = import_node_path3.default.join(directory, `${id}.md`);
    const stat = assertRegularFile(this.vaultRoot, snapshot, "recovery");
    const target = import_node_path3.default.join(directory, `${id}.json`);
    const temporary = import_node_path3.default.join(directory, `.${id}.${(0, import_node_crypto3.randomBytes)(4).toString("hex")}.json.tmp`);
    try {
      import_node_fs3.default.writeFileSync(
        temporary,
        JSON.stringify({
          device: optionalMetadata(device, 256),
          sourceId: optionalMetadata(sourceId, 256),
          hash,
          size: stat.size,
          mtimeMs: stat.mtimeMs,
          ctimeMs: stat.ctimeMs
        }),
        "utf8"
      );
      replaceFileSync(temporary, target);
    } catch (error) {
      try {
        import_node_fs3.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
  }
  ensureMetadata(directory, id, hash) {
    const metadataFile = import_node_path3.default.join(directory, `${id}.json`);
    let metadata = {};
    try {
      const stat = assertRegularFile(this.vaultRoot, metadataFile, "recovery metadata");
      if (stat.size <= MAX_METADATA_BYTES) {
        metadata = JSON.parse(import_node_fs3.default.readFileSync(metadataFile, "utf8"));
      }
    } catch {
    }
    if (typeof metadata.hash === "string" && /^[a-f0-9]{64}$/.test(metadata.hash)) return;
    this.writeMetadata(
      directory,
      id,
      typeof metadata.device === "string" ? metadata.device : void 0,
      typeof metadata.sourceId === "string" ? metadata.sourceId : void 0,
      hash
    );
  }
};
function normalizeTimestamp(value) {
  if (!Number.isFinite(value) || value < 0 || value > Number.MAX_SAFE_INTEGER) {
    throw new Error("invalid recovery timestamp");
  }
  return Math.floor(value);
}
function optionalMetadata(value, maxLength) {
  return typeof value === "string" ? value.slice(0, maxLength) : null;
}

// src/timers.ts
var import_node_timers = require("node:timers");
function setTimer(handler, timeout) {
  if (typeof window === "undefined") {
    const id2 = (0, import_node_timers.setTimeout)(handler, timeout);
    return {
      clear: () => (0, import_node_timers.clearTimeout)(id2),
      unref: () => id2.unref()
    };
  }
  const id = window.setTimeout(handler, timeout);
  return {
    clear: () => window.clearTimeout(id)
  };
}
function clearTimer(timer) {
  timer?.clear();
}

// src/vcStore.ts
var import_node_fs4 = require("node:fs");
var import_node_path4 = require("node:path");
var VcStore = class {
  state;
  file;
  saveTimer = null;
  dirty = false;
  constructor(configDir) {
    this.file = (0, import_node_path4.join)(configDir, "vc-state.json");
    this.state = this.load();
  }
  load() {
    try {
      if ((0, import_node_fs4.existsSync)(this.file)) {
        const parsed = JSON.parse((0, import_node_fs4.readFileSync)(this.file, "utf8"));
        if (parsed && typeof parsed === "object" && parsed.metas && typeof parsed.metas === "object" && !Array.isArray(parsed.metas) && parsed.knowledge) {
          const metas = /* @__PURE__ */ Object.create(null);
          for (const [path5, meta] of Object.entries(parsed.metas)) {
            if (UNSAFE_CLOCK_NODES.has(path5)) continue;
            const vc = sanitizeVectorClock(meta?.vc);
            if (!vc) continue;
            metas[path5] = {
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
    this.saveTimer = setTimer(() => {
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
      clearTimer(this.saveTimer);
      this.saveTimer = null;
    }
    if (!this.dirty) return;
    this.dirty = false;
    this.save();
  }
  save() {
    const temp = `${this.file}.tmp`;
    mkdirSyncSafe((0, import_node_path4.dirname)(this.file));
    (0, import_node_fs4.writeFileSync)(temp, JSON.stringify(this.state), "utf8");
    try {
      (0, import_node_fs4.renameSync)(temp, this.file);
    } catch {
      (0, import_node_fs4.writeFileSync)(this.file, JSON.stringify(this.state), "utf8");
    }
  }
  meta(path5) {
    if (UNSAFE_CLOCK_NODES.has(path5)) return void 0;
    return this.state.metas[path5];
  }
  set(path5, vc, state, hash) {
    if (UNSAFE_CLOCK_NODES.has(path5)) return;
    this.state.metas[path5] = { vc, state, hash };
    this.state.knowledge = merge(this.state.knowledge, vc);
    this.saveSoon();
  }
  remove(path5) {
    if (UNSAFE_CLOCK_NODES.has(path5)) return;
    delete this.state.metas[path5];
    this.saveSoon();
  }
  /**
   * Brings causal metadata in line with the desktop vault before a file list
   * is sent. Unchanged files keep their clock; edits, new files and deletions
   * advance the desktop component exactly once.
   */
  reconcileLocal(files, node = "desktop") {
    let changed = false;
    for (const [path5, hash] of files) {
      const existing = this.state.metas[path5];
      if (existing?.state === "live" && existing.hash === hash) continue;
      const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
      this.state.metas[path5] = { vc, state: "live", hash };
      this.state.knowledge = merge(this.state.knowledge, vc);
      changed = true;
    }
    for (const [path5, meta] of Object.entries(this.state.metas)) {
      if (meta.state !== "live" || files.has(path5)) continue;
      const vc = increment(merge(this.state.knowledge, meta.vc), node);
      this.state.metas[path5] = { vc, state: "deleted", hash: "" };
      this.state.knowledge = merge(this.state.knowledge, vc);
      changed = true;
    }
    if (changed) this.saveSoon();
  }
  /** Records a local desktop write immediately, returning the selected clock. */
  recordLocal(path5, hash, node = "desktop") {
    const existing = this.state.metas[path5];
    if (existing?.state === "live" && existing.hash === hash) return existing.vc;
    const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
    this.set(path5, vc, "live", hash);
    return vc;
  }
  /** Records a local desktop deletion immediately. */
  recordLocalDelete(path5, node = "desktop") {
    const existing = this.state.metas[path5];
    if (existing?.state === "deleted") return existing.vc;
    const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
    this.set(path5, vc, "deleted", "");
    return vc;
  }
  /** Rename is one causal event shared by the old tombstone and new live path. */
  recordLocalRename(from, to, hash, node = "desktop") {
    const existing = this.state.metas[from] ?? this.state.metas[to];
    const vc = increment(merge(this.state.knowledge, existing?.vc ?? {}), node);
    this.state.metas[from] = { vc, state: "deleted", hash: "" };
    this.state.metas[to] = { vc, state: "live", hash };
    this.state.knowledge = merge(this.state.knowledge, vc);
    this.saveSoon();
    return vc;
  }
  list() {
    return Object.entries(this.state.metas).map(([path5, value]) => ({ path: path5, ...value }));
  }
  knowledge() {
    return { ...this.state.knowledge };
  }
};
function mkdirSyncSafe(dir) {
  try {
    (0, import_node_fs4.mkdirSync)(dir, { recursive: true });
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
var import_node_path5 = require("node:path");
var MAX_PENDING_MESSAGES = 16;
var MAX_PENDING_BYTES = 16 * 1024 * 1024;
var MAX_CONNECTIONS = 16;
var MAX_HANDSHAKE_FRAME_BYTES = 64 * 1024;
var HANDSHAKE_TIMEOUT_MS = 15e3;
var MAX_BUFFERED_TRANSFER_BYTES = 2 * MAX_TRANSFER_FILE_BYTES;
var LIST_PAGE_DEFAULT = 500;
var LIST_PAGE_MAX = 2e3;
var LIST_SNAPSHOT_TTL_MS = 6e4;
var LIST_SNAPSHOT_MAX = 4;
var MUTATING_MESSAGE_TYPES = /* @__PURE__ */ new Set([
  "requestFileList",
  "requestFileListPaged",
  "fileUpload",
  "fileDelete",
  "fileRename",
  "fileChunkEnd",
  "historyPush"
]);
var LanServer = class {
  constructor(options) {
    this.options = options;
    this.sync = new VaultSync(options.vaultRoot);
    this.recovery = new RecoveryStore(options.vaultRoot);
    this.vc = new VcStore((0, import_node_path5.join)(options.vaultRoot, ".flareins"));
  }
  server = null;
  advertiser = null;
  discovery = null;
  sync;
  recovery;
  vc;
  rateLimiter = new AuthRateLimiter();
  sockets = /* @__PURE__ */ new Set();
  mutationQueue = Promise.resolve();
  socketSenders = /* @__PURE__ */ new Map();
  listSnapshots = /* @__PURE__ */ new Map();
  actualPort = 0;
  /** Records a desktop-side deletion immediately so the next file list carries a tombstone. */
  recordLocalDelete(path5) {
    this.vc.recordLocalDelete(path5);
  }
  /** Pushes a vault rename to all connected clients that support rename-v1. */
  broadcastRename(from, to) {
    let hash;
    try {
      hash = this.sync.hash(to) ?? "";
    } catch {
      return;
    }
    const existingFrom = this.vc.meta(from);
    const existingTarget = this.vc.meta(to);
    if (existingFrom?.state === "deleted" && existingTarget?.state === "live" && existingTarget.hash === hash) {
      return;
    }
    const vc = this.vc.recordLocalRename(from, to, hash);
    const message = {
      type: "fileRename",
      from,
      to,
      baseHash: "",
      mtime: Date.now(),
      vc
    };
    for (const socket of this.sockets) {
      if (socket.destroyed) continue;
      const send = this.socketSenders.get(socket);
      if (!send) continue;
      try {
        send(message);
      } catch {
      }
    }
  }
  async start() {
    if (this.server) return;
    const server = import_node_net.default.createServer((socket) => this.handle(socket));
    this.server = server;
    server.on("error", (error) => {
      this.options.onChange?.(`Server error: ${error.message}`);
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
      this.options.onChange?.(`Listening on ${actualPort}${suffix}`);
    } catch (error) {
      this.advertiser?.stop();
      this.advertiser = null;
      this.discovery?.stop();
      this.discovery = null;
      if (server.listening) await new Promise((resolve) => server.close(() => resolve()));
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
    for (const socket of this.sockets) socket.destroy();
    this.sockets.clear();
    try {
      this.vc.flush();
    } catch (error) {
      this.options.onDebug?.(`vector-clock flush failed: ${String(error.message ?? error)}`);
    }
    if (server?.listening) {
      await new Promise((resolve) => {
        const timeout = setTimer(() => {
          resolve();
        }, 2e3);
        server.close(() => {
          clearTimer(timeout);
          resolve();
        });
      });
    }
    this.options.onChange?.("Stopped");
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
    if (this.sockets.size >= MAX_CONNECTIONS) {
      socket.destroy();
      return;
    }
    this.sockets.add(socket);
    socket.once("close", () => {
      this.sockets.delete(socket);
      this.socketSenders.delete(socket);
    });
    socket.on("error", () => socket.destroy());
    const remoteKey = (socket.remoteAddress ?? "unknown").replace(/^::ffff:/, "");
    if (this.rateLimiter.isBlocked(remoteKey)) {
      this.options.onDebug?.(`blocked connection from ${remoteKey} (auth rate limit)`);
      socket.destroy();
      return;
    }
    const initialCode = this.options.currentSyncCode?.() ?? this.options.syncCode;
    const codeUsable = !!initialCode && !this.options.codeExpired?.();
    const connectionKey = codeUsable ? sessionKey(initialCode) : (0, import_node_crypto4.randomBytes)(32);
    const keysByKid = /* @__PURE__ */ new Map();
    for (const { secret } of this.options.permanentSecrets?.() ?? []) {
      const id = keyId(secret);
      keysByKid.set(id, { key: sessionKey(secret), secret, kid: id });
    }
    const decoder = new FrameDecoder(
      connectionKey,
      MAX_HANDSHAKE_FRAME_BYTES,
      void 0,
      (kid) => {
        if (kid) return keysByKid.get(kid);
        return codeUsable ? { key: connectionKey, secret: initialCode, kid: "" } : void 0;
      }
    );
    let authenticated = false;
    let paired = false;
    let pairingInFlight = false;
    let supportsAttachments = false;
    let supportsBidirectional = false;
    let supportsDeviceConfirmation = false;
    let supportsHistory = false;
    let supportsRename = false;
    let supportsChunks = false;
    let supportsPagedList = false;
    let replayEnabled = false;
    let replayBaseAad = "";
    let replaySendSequence = 0;
    const transfers = /* @__PURE__ */ new Map();
    const transferStats = { bytes: 0 };
    let activeAad;
    let clientDeviceName;
    let clientDeviceId = "";
    const pending = [];
    let pendingBytes = 0;
    let pairingAbort = null;
    const handshakeDeadline = setTimer(() => {
      if (!authenticated) socket.destroy();
    }, HANDSHAKE_TIMEOUT_MS);
    handshakeDeadline.unref?.();
    const send = (message) => {
      if (socket.destroyed) return;
      const kid = decoder.kid;
      const key = kid ? keysByKid.get(kid)?.key ?? connectionKey : connectionKey;
      const aad = replayEnabled ? `${replayBaseAad}s2c${replaySendSequence++}` : activeAad;
      socket.write(sealFrame(message, key, aad, kid));
    };
    const processMessage = async (message) => {
      if (message.type === "ping") {
        send({ type: "pong" });
        return;
      }
      if (message.type === "pairRequest") {
        if (!paired && this.options.codeExpired?.() && !this.options.pairing.isTrusted(message.clientId)) {
          send({ type: "pairResult", approved: false, message: "connection code expired" });
          return;
        }
        send({ type: "pairResult", approved: paired, message: paired ? "" : "device is not paired" });
        return;
      }
      if (message.type === "pairKeyOffer") {
        if (!paired || !clientDeviceId || !isValidPermanentKey(message.secret)) {
          send({ type: "pairKeyAck", ok: false });
          return;
        }
        this.options.onPermanentKey?.(clientDeviceId, message.secret);
        send({ type: "pairKeyAck", ok: true });
        return;
      }
      const routeMessage = () => this.route(
        message,
        send,
        supportsAttachments,
        supportsBidirectional,
        supportsHistory,
        clientDeviceName,
        supportsRename,
        supportsChunks,
        supportsPagedList,
        transfers,
        transferStats,
        send
      );
      if (MUTATING_MESSAGE_TYPES.has(message.type)) {
        await this.withMutationLock(routeMessage);
      } else {
        await routeMessage();
      }
    };
    const sendError = (error) => {
      try {
        send({ type: "error", detail: String(error.message ?? error) });
      } catch {
        socket.destroy();
      }
    };
    const processPending = async () => {
      while (paired && pending.length > 0) {
        const message = pending.shift();
        pendingBytes = Math.max(0, pendingBytes - estimateMessageBytes(message));
        try {
          await processMessage(message);
        } catch (error) {
          sendError(error);
        }
      }
    };
    const beginPairing = (request, legacy) => {
      if (pairingInFlight || paired) return;
      pairingInFlight = true;
      clientDeviceName = request.deviceName;
      clientDeviceId = request.clientId;
      const abort = new AbortController();
      pairingAbort = abort;
      const approval = this.options.pairing.isTrusted(request.clientId) ? Promise.resolve(true) : this.options.pairing.requestApproval(request, abort.signal);
      void approval.catch(() => false).then(async (approved) => {
        paired = approved && !socket.destroyed;
        if (!legacy) {
          send({
            type: "pairResult",
            approved: paired,
            message: paired ? "" : "device confirmation denied"
          });
        }
        if (paired) {
          await processPending();
        } else {
          if (legacy && !socket.destroyed) {
            send({ type: "error", detail: "device confirmation denied" });
          }
          socket.end();
        }
      }).catch(sendError).finally(() => {
        if (pairingAbort === abort) pairingAbort = null;
        pairingInFlight = false;
      });
    };
    const handleData = async (chunk) => {
      if (socket.destroyed) return;
      let frames;
      try {
        frames = decoder.push(chunk);
      } catch {
        this.rateLimiter.recordFailure(remoteKey);
        this.options.onDebug?.(`handshake decode failed from ${remoteKey}`);
        decoder.reset();
        socket.destroy();
        return;
      }
      for (const raw of frames) {
        const message = raw;
        try {
          if (!authenticated) {
            if (message.type !== "hello") {
              send({ type: "error", detail: "handshake required" });
              return;
            }
            const handshakeEntry = decoder.kid ? keysByKid.get(decoder.kid) : void 0;
            const currentCode = this.options.currentSyncCode?.() ?? this.options.syncCode;
            if (decoder.kid ? !handshakeEntry : !initialCode || this.options.codeExpired?.() || currentCode !== initialCode) {
              socket.end();
              return;
            }
            const handshakeSecret = handshakeEntry?.secret ?? initialCode;
            const expected = challengeResponse(message.challenge, handshakeSecret);
            if (message.version !== PROTOCOL_VERSION) {
              send({ type: "error", detail: "unsupported protocol version" });
              socket.end();
              return;
            }
            const wantsReplay = (message.capabilities?.includes(CAPABILITY_REPLAY) ?? false) && (message.capabilities?.includes(CAPABILITY_AAD) ?? false);
            let clientNonce;
            let serverNonce;
            if (wantsReplay) {
              if (typeof message.nonce !== "string" || message.nonce.length < 16 || message.nonce.length > 128) {
                send({ type: "error", detail: "invalid replay nonce" });
                socket.end();
                return;
              }
              clientNonce = message.nonce;
              serverNonce = (0, import_node_crypto4.randomBytes)(18).toString("base64url");
            }
            send({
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
            authenticated = true;
            clearTimer(handshakeDeadline);
            decoder.setMaxFrameBytes(MAX_FRAME_BYTES);
            this.rateLimiter.recordSuccess(remoteKey);
            supportsAttachments = message.capabilities?.includes(CAPABILITY_ATTACHMENTS) ?? false;
            supportsBidirectional = message.capabilities?.includes(CAPABILITY_BIDIRECTIONAL) ?? false;
            supportsDeviceConfirmation = message.capabilities?.includes(CAPABILITY_DEVICE_CONFIRMATION) ?? false;
            supportsHistory = message.capabilities?.includes(CAPABILITY_HISTORY) ?? false;
            supportsRename = message.capabilities?.includes(CAPABILITY_RENAME) ?? false;
            supportsChunks = message.capabilities?.includes(CAPABILITY_CHUNKS) ?? false;
            supportsPagedList = message.capabilities?.includes(CAPABILITY_PAGED_LIST) ?? false;
            if (message.capabilities?.includes(CAPABILITY_AAD)) {
              activeAad = frameContext();
              decoder.setAad(activeAad);
            }
            if (wantsReplay && clientNonce && serverNonce) {
              replayEnabled = true;
              replayBaseAad = `${frameContext()}${clientNonce}${serverNonce}`;
              replaySendSequence = 0;
              activeAad = replayBaseAad;
              decoder.setSequencedAad(replayBaseAad, "c2s");
            }
            this.socketSenders.set(socket, send);
            if (!supportsDeviceConfirmation) {
              beginPairing({
                clientId: `legacy:${remoteKey}`,
                deviceName: `Device at ${remoteKey}`,
                host: remoteKey
              }, true);
            }
            return;
          }
          if (!paired) {
            if (supportsDeviceConfirmation && message.type === "pairRequest") {
              if (this.options.blockedDeviceIds?.has(message.clientId)) {
                send({ type: "pairResult", approved: false, message: "device is blocked" });
                socket.end();
                return;
              }
              if (!isPairingField(message.clientId, 256) || !isPairingField(message.deviceName, 256)) {
                send({ type: "error", detail: "invalid pairing request" });
                return;
              }
              beginPairing({
                clientId: message.clientId,
                deviceName: message.deviceName,
                host: remoteKey
              }, false);
            } else {
              const messageBytes = estimateMessageBytes(message);
              if (pending.length >= MAX_PENDING_MESSAGES || pendingBytes + messageBytes > MAX_PENDING_BYTES) {
                send({ type: "error", detail: "too many queued messages" });
                socket.end();
                return;
              }
              pending.push(message);
              pendingBytes += messageBytes;
            }
            return;
          }
          await processMessage(message);
        } catch (error) {
          sendError(error);
        }
      }
    };
    let inboundQueue = Promise.resolve();
    socket.on("data", (chunk) => {
      inboundQueue = inboundQueue.then(() => handleData(chunk)).catch((error) => {
        sendError(error);
        socket.destroy();
      });
    });
    socket.on("close", () => {
      clearTimer(handshakeDeadline);
      pairingAbort?.abort();
      pairingAbort = null;
      decoder.reset();
    });
    socket.setTimeout(6e4, () => socket.destroy());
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
    const tombstones = this.vc.list().filter((meta) => meta.state === "deleted").map((meta) => ({
      path: meta.path,
      hash: "",
      mtime: 0,
      binary: false,
      vc: meta.vc,
      state: "deleted"
    }));
    return { entries, tombstones, knowledge: this.vc.knowledge() };
  }
  pruneListSnapshots(now = Date.now()) {
    for (const [id, snapshot] of this.listSnapshots) {
      if (now - snapshot.createdAt > LIST_SNAPSHOT_TTL_MS) this.listSnapshots.delete(id);
    }
    while (this.listSnapshots.size > LIST_SNAPSHOT_MAX) {
      const oldest = [...this.listSnapshots.entries()].sort((left, right) => left[1].createdAt - right[1].createdAt)[0];
      if (!oldest) break;
      this.listSnapshots.delete(oldest[0]);
    }
  }
  listPage(snapshotId, snapshot, offset, pageSize) {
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
  async route(message, send, supportsAttachments, supportsBidirectional, supportsHistory, clientDeviceName = "mobile", supportsRename = false, supportsChunks = false, supportsPagedList = false, transfers = /* @__PURE__ */ new Map(), transferStats = { bytes: 0 }, sendChunkAck = () => void 0) {
    if (message.type === "query") {
      send({ type: "error", detail: "search disabled; sync only" });
      return;
    }
    const requireHistory = () => {
      if (!this.options.syncRecoveryHistory || !supportsHistory) {
        throw new Error("history sync is disabled");
      }
    };
    const clock = message.vc;
    if (clock !== void 0) {
      const sanitized = sanitizeVectorClock(clock);
      if (!sanitized) {
        send({ type: "error", detail: "invalid vector clock" });
        return;
      }
      message.vc = sanitized;
    }
    switch (message.type) {
      case "requestFileList": {
        const { entries, tombstones, knowledge } = await this.collectFileList(supportsAttachments);
        send({ type: "fileList", entries, tombstones, knowledge, done: true });
        break;
      }
      case "requestFileListPaged": {
        if (!supportsPagedList) {
          send({ type: "error", detail: "paged file list not supported by client" });
          break;
        }
        this.pruneListSnapshots();
        const requestedLimit = Number.isSafeInteger(message.limit) ? message.limit : LIST_PAGE_DEFAULT;
        const pageSize = Math.max(1, Math.min(LIST_PAGE_MAX, requestedLimit));
        if (message.snapshotId) {
          const snapshot2 = this.listSnapshots.get(message.snapshotId);
          if (!snapshot2) {
            send({ type: "error", detail: "file list snapshot expired" });
            break;
          }
          const offset = message.cursor === void 0 ? 0 : Number(message.cursor);
          if (!Number.isSafeInteger(offset) || offset < 0 || offset > snapshot2.items.length) {
            send({ type: "error", detail: "invalid file list cursor" });
            break;
          }
          send(this.listPage(message.snapshotId, snapshot2, offset, pageSize));
          break;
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
          break;
        }
        const snapshotId = (0, import_node_crypto4.randomBytes)(12).toString("base64url");
        const snapshot = {
          createdAt: Date.now(),
          items,
          knowledge: collected.knowledge
        };
        this.listSnapshots.set(snapshotId, snapshot);
        this.pruneListSnapshots();
        send(this.listPage(snapshotId, snapshot, 0, pageSize));
        break;
      }
      case "fileRequest": {
        const file = await this.sync.readForTransferAsync(message.path, supportsAttachments);
        if (!file) {
          send({ type: "error", detail: `missing: ${message.path}` });
          break;
        }
        send({
          type: "fileContent",
          path: message.path,
          content: file.content,
          hash: file.hash,
          mtime: file.mtime,
          encoding: file.encoding
        });
        break;
      }
      case "fileRename": {
        if (!supportsRename || !supportsBidirectional) {
          send({ type: "error", detail: "rename sync not supported by client" });
          break;
        }
        if ((isAttachmentPath(message.from) || isAttachmentPath(message.to)) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          break;
        }
        if (!message.vc && typeof message.baseHash !== "string") {
          send({ type: "error", detail: "invalid rename base hash" });
          break;
        }
        const fromHash = await this.sync.hashAsync(message.from);
        const local = this.localCausalState(message.from, fromHash);
        const accepted = message.vc ? fromHash !== null && this.incomingWins(message.vc, local.vc) : fromHash === message.baseHash;
        if (!accepted) {
          send({
            type: "fileRenameResult",
            from: message.from,
            to: message.to,
            applied: false,
            currentHash: fromHash ?? void 0,
            vc: local.vc
          });
          break;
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
        break;
      }
      case "fileChunkStart": {
        if (!supportsChunks || !supportsBidirectional) {
          send({ type: "error", detail: "chunked transfer not supported by client" });
          break;
        }
        if (isAttachmentPath(message.path) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          break;
        }
        if (typeof message.transferId !== "string" || message.transferId.length === 0 || message.transferId.length > 128 || transfers.has(message.transferId)) {
          send({ type: "error", detail: "invalid chunked transfer id" });
          break;
        }
        if (!Number.isSafeInteger(message.total) || message.total < 1 || message.total > 4096 || !Number.isSafeInteger(message.size) || message.size < 0 || message.size > MAX_TRANSFER_FILE_BYTES || !encodingMatchesPath(message.path, message.encoding)) {
          send({ type: "error", detail: "invalid chunked transfer" });
          break;
        }
        transfers.set(message.transferId, {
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
        if (transfers.size > 16) {
          const oldest = transfers.keys().next().value;
          if (oldest !== void 0) {
            const stale = transfers.get(oldest);
            if (stale) transferStats.bytes = Math.max(0, transferStats.bytes - stale.receivedBytes);
            transfers.delete(oldest);
          }
        }
        sendChunkAck({
          type: "fileChunkAck",
          transferId: message.transferId,
          index: -1,
          accepted: true
        });
        break;
      }
      case "fileChunk": {
        const transfer = transfers.get(message.transferId);
        if (!transfer) {
          sendChunkAck({ type: "fileChunkAck", transferId: message.transferId, index: message.index, accepted: false });
          break;
        }
        if (!Number.isSafeInteger(message.index) || message.index < 0 || message.index >= transfer.total || transfer.parts.has(message.index) || typeof message.data !== "string") {
          sendChunkAck({ type: "fileChunkAck", transferId: message.transferId, index: message.index, accepted: false });
          break;
        }
        const chunk = Buffer.from(message.data, "base64");
        if (transfer.receivedBytes + chunk.length > transfer.size || transferStats.bytes + chunk.length > MAX_BUFFERED_TRANSFER_BYTES) {
          sendChunkAck({ type: "fileChunkAck", transferId: message.transferId, index: message.index, accepted: false });
          break;
        }
        transfer.parts.set(message.index, chunk);
        transfer.receivedBytes += chunk.length;
        transferStats.bytes += chunk.length;
        sendChunkAck({ type: "fileChunkAck", transferId: message.transferId, index: message.index, accepted: true });
        break;
      }
      case "fileChunkEnd": {
        const transfer = transfers.get(message.transferId);
        if (!transfer) {
          send({ type: "error", detail: "unknown chunked transfer" });
          break;
        }
        transfers.delete(message.transferId);
        transferStats.bytes = Math.max(0, transferStats.bytes - transfer.receivedBytes);
        if (transfer.parts.size !== transfer.total) {
          send({ type: "error", detail: "incomplete chunked transfer" });
          break;
        }
        const bytes = Buffer.concat(
          Array.from({ length: transfer.total }, (_, index) => transfer.parts.get(index) ?? Buffer.alloc(0))
        );
        if (bytes.length !== transfer.size || (0, import_node_crypto4.createHash)("sha256").update(bytes).digest("hex") !== transfer.hash) {
          send({ type: "error", detail: "chunked transfer hash mismatch" });
          break;
        }
        const currentHash = await this.sync.hashAsync(transfer.path);
        const local = this.localCausalState(transfer.path, currentHash);
        const accepted = transfer.vc ? transfer.hash === currentHash || this.incomingWins(transfer.vc, local.vc) : (transfer.baseHash ?? null) === currentHash;
        if (!accepted) {
          const conflictPath = !transfer.vc || compare(transfer.vc, local.vc ?? {}) !== "b-dominates" ? await this.sync.writeConflictAsync(
            transfer.path,
            bytes,
            clientDeviceName ?? "mobile",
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
          break;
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
        break;
      }
      case "fileUpload": {
        if (!supportsBidirectional) {
          send({ type: "error", detail: "bidirectional sync not supported by client" });
          break;
        }
        if (isAttachmentPath(message.path) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          break;
        }
        if (!encodingMatchesPath(message.path, message.encoding)) {
          send({ type: "error", detail: `invalid encoding for: ${message.path}` });
          break;
        }
        const binary = message.encoding === "base64";
        const encodedTooLarge = binary ? message.content.length > Math.ceil(MAX_TRANSFER_FILE_BYTES * 4 / 3) + 4 : Buffer.byteLength(message.content, "utf8") > MAX_TRANSFER_FILE_BYTES;
        if (encodedTooLarge) {
          send({ type: "error", detail: `file exceeds transfer limit: ${message.path}` });
          break;
        }
        const content = binary ? Buffer.from(message.content, "base64") : Buffer.from(message.content, "utf8");
        if (content.length > MAX_TRANSFER_FILE_BYTES) {
          send({ type: "error", detail: `file exceeds transfer limit: ${message.path}` });
          break;
        }
        const hash = (0, import_node_crypto4.createHash)("sha256").update(content).digest("hex");
        if (hash !== message.hash) {
          send({ type: "error", detail: `hash mismatch: ${message.path}` });
          break;
        }
        const currentHash = await this.sync.hashAsync(message.path);
        const local = this.localCausalState(message.path, currentHash);
        const accepted = message.vc ? hash === currentHash || this.incomingWins(message.vc, local.vc) : (message.baseHash ?? null) === currentHash;
        if (!accepted) {
          const conflictPath = !message.vc || compare(message.vc, local.vc ?? {}) !== "b-dominates" ? await this.sync.writeConflictAsync(
            message.path,
            content,
            clientDeviceName ?? "mobile",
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
          break;
        }
        await this.sync.writeAtomicAsync(message.path, content, message.mtime);
        const storedVc = message.vc ? merge(message.vc, local.vc ?? {}) : this.vc.recordLocal(message.path, hash);
        this.vc.set(message.path, storedVc, "live", hash);
        send({
          type: "fileUploadResult",
          path: message.path,
          accepted: true,
          hash,
          vc: storedVc
        });
        break;
      }
      case "fileDelete": {
        if (!supportsBidirectional) {
          send({ type: "error", detail: "bidirectional sync not supported by client" });
          break;
        }
        if (isAttachmentPath(message.path) && !supportsAttachments) {
          send({ type: "error", detail: "attachment sync not supported by client" });
          break;
        }
        const currentHash = await this.sync.hashAsync(message.path);
        const local = this.localCausalState(message.path, currentHash);
        if (currentHash === null) {
          if (message.vc && local.state !== "deleted" && !this.incomingWins(message.vc, local.vc, true)) {
            send({
              type: "fileDeleteResult",
              path: message.path,
              deleted: false,
              currentHash: void 0,
              vc: local.vc
            });
            break;
          }
          const storedVc2 = message.vc ? merge(message.vc, local.vc ?? {}) : local.vc;
          if (storedVc2) this.vc.set(message.path, storedVc2, "deleted", "");
          send({
            type: "fileDeleteResult",
            path: message.path,
            deleted: true,
            vc: storedVc2
          });
          break;
        }
        const causalAccepted = message.vc ? this.incomingWins(message.vc, local.vc) : currentHash === message.baseHash;
        if (!causalAccepted) {
          send({
            type: "fileDeleteResult",
            path: message.path,
            deleted: false,
            currentHash: currentHash ?? void 0,
            vc: local.vc
          });
          break;
        }
        await this.sync.deleteWithBackupAsync(message.path);
        const storedVc = message.vc ? merge(message.vc, local.vc ?? {}) : this.vc.recordLocalDelete(message.path);
        this.vc.set(message.path, storedVc, "deleted", "");
        send({ type: "fileDeleteResult", path: message.path, deleted: true, vc: storedVc });
        break;
      }
      case "requestHistoryPaths": {
        requireHistory();
        send({ type: "historyPaths", paths: (await this.recovery.pathsAsync()).slice(0, 20) });
        break;
      }
      case "historyRequest": {
        requireHistory();
        const limit = Math.min(Math.max(message.limit ?? 20, 1), 20);
        send({
          type: "historyList",
          path: message.path,
          entries: await this.recovery.listAsync(message.path, limit)
        });
        break;
      }
      case "historyFetch": {
        requireHistory();
        const entry = (await this.recovery.listAsync(message.path)).find((item) => item.id === message.id);
        if (!entry) {
          send({ type: "error", detail: `missing recovery snapshot: ${message.id}` });
          break;
        }
        const content = await this.recovery.readAsync(message.path, message.id);
        const hash = (0, import_node_crypto4.createHash)("sha256").update(Buffer.from(content, "utf8")).digest("hex");
        if (hash !== entry.hash) {
          send({ type: "error", detail: `recovery hash mismatch: ${message.id}` });
          break;
        }
        send({
          type: "historyContent",
          path: message.path,
          id: message.id,
          createdAt: entry.createdAt,
          content,
          hash,
          device: entry.device,
          sourceId: entry.sourceId
        });
        break;
      }
      case "historyPush": {
        requireHistory();
        let accepted = 0;
        await this.recovery.purgeExpiredAsync();
        const usage = await this.recovery.usageAsync();
        let pathCount = usage.pathCount;
        let totalBytes = usage.bytes;
        for (const snapshot of message.snapshots.slice(0, 20)) {
          const contentBytes = Buffer.byteLength(snapshot.content, "utf8");
          if (contentBytes > MAX_RECOVERY_SNAPSHOT_BYTES) {
            continue;
          }
          let normalized;
          try {
            normalized = this.recovery.normalizePath(snapshot.path);
          } catch {
            continue;
          }
          const knownPath = usage.paths.has(normalized);
          if (!knownPath && pathCount >= MAX_RECOVERY_PATHS || totalBytes + contentBytes > MAX_RECOVERY_TOTAL_BYTES) {
            continue;
          }
          const hash = (0, import_node_crypto4.createHash)("sha256").update(Buffer.from(snapshot.content, "utf8")).digest("hex");
          if (hash !== snapshot.hash) continue;
          try {
            await this.recovery.importAsync(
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
        break;
      }
      default:
        send({ type: "error", detail: "unsupported message" });
    }
  }
  localCausalState(path5, currentHash) {
    const existing = this.vc.meta(path5);
    if (currentHash === null) {
      if (existing?.state === "live") {
        return { vc: this.vc.recordLocalDelete(path5), state: "deleted" };
      }
      return { vc: existing?.vc, state: existing?.state };
    }
    if (existing?.state !== "live" || existing.hash !== currentHash) {
      return { vc: this.vc.recordLocal(path5, currentHash), state: "live" };
    }
    return { vc: existing.vc, state: "live" };
  }
  incomingWins(incoming, current, equalIsWin = false) {
    if (!current) return true;
    const order = compare(incoming, current);
    return order === "a-dominates" || equalIsWin && order === "equal";
  }
};
function isPairingField(value, maxLength) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}
function isAttachmentPath(value) {
  return value.replace(/\\/g, "/").startsWith("attachments/");
}
function encodingMatchesPath(pathValue, encoding) {
  const binary = isAttachmentPath(pathValue) && !pathValue.toLowerCase().endsWith(".md");
  return binary ? encoding === "base64" : encoding === void 0 || encoding === "utf8";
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

// src/settings.ts
var import_obsidian = require("obsidian");
var DEFAULT_SETTINGS = {
  deviceName: "",
  syncCode: "",
  autoStart: true,
  syncRecoveryHistory: false,
  generateExcalidrawPreviews: true,
  debugLogging: false,
  pairedDevices: [],
  syncCodeIssuedAt: 0,
  syncCodeExpiresAt: 0,
  lanPort: 0,
  blockedDevices: []
};
function isSyncCodeExpired(settings, now = Date.now()) {
  return settings.syncCodeExpiresAt > 0 && now >= settings.syncCodeExpiresAt;
}
function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}
var FlareInsSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(plugin) {
    super(plugin.app, plugin);
    this.plugin = plugin;
  }
  removeStatusListener;
  /**
   * Declarative settings support for Obsidian 1.13+. The same rendering helpers
   * are used by display() on older versions, so the plugin keeps its 1.5.0
   * minimum while remaining fully searchable on current releases.
   */
  getSettingDefinitions() {
    const items = [
      {
        name: "Pair a phone",
        desc: "Show a QR code. Scan it in FlareIns \u2192 Notes sync. The code expires in 5 minutes.",
        render: (setting) => this.renderPairing(setting)
      },
      {
        name: "Device name",
        desc: "Name shown on the phone during nearby device discovery.",
        render: (setting) => this.renderDeviceName(setting)
      },
      {
        name: "Auto-start on load",
        desc: "Start the LAN server when Obsidian opens, including after QR pairing.",
        render: (setting) => this.renderAutoStart(setting)
      },
      {
        name: "Sync recovery history",
        desc: "Share bounded page snapshots with the paired phone. Takes effect on the next connection.",
        render: (setting) => this.renderRecoveryHistory(setting)
      },
      {
        name: "Generate Excalidraw SVG previews",
        desc: "Store lightweight SVG previews under attachments/excalidraw-previews.",
        render: (setting) => this.renderExcalidrawPreviews(setting)
      },
      {
        name: "Debug logging",
        desc: "Write troubleshooting details to flareins.log in the plugin folder. Disabled by default.",
        render: (setting) => this.renderDebugLogging(setting)
      }
    ];
    if (this.plugin.settings.pairedDevices.length > 0) {
      items.push({
        name: "Paired devices",
        desc: `${this.plugin.settings.pairedDevices.length} confirmed device(s)`,
        searchable: false
      });
      for (const device of this.plugin.settings.pairedDevices) {
        items.push({
          name: device.deviceName,
          desc: device.host,
          render: (setting) => this.renderPairedDevice(setting, device)
        });
      }
    }
    if (this.plugin.settings.blockedDevices.length > 0) {
      items.push({
        name: "Blocked devices",
        desc: "Removed devices must pair again with a new QR code.",
        searchable: false
      });
      for (const id of [...this.plugin.settings.blockedDevices]) {
        items.push({
          name: id,
          render: (setting) => this.renderBlockedDevice(setting, id)
        });
      }
    }
    items.push({
      name: "Status",
      desc: this.plugin.lanStatus(),
      render: (setting) => this.renderStatus(setting)
    });
    return items;
  }
  /** Fallback used by Obsidian versions before declarative settings (1.13). */
  display() {
    this.renderLegacy();
  }
  renderLegacy() {
    const { containerEl } = this;
    this.removeStatusListener?.();
    this.removeStatusListener = void 0;
    containerEl.empty();
    this.renderPairing(
      new import_obsidian.Setting(containerEl).setName("Pair a phone").setDesc("Show a QR code. Scan it in FlareIns \u2192 Notes sync. The code expires in 5 minutes.")
    );
    this.renderDeviceName(
      new import_obsidian.Setting(containerEl).setName("Device name").setDesc("Name shown on the phone during nearby device discovery.")
    );
    this.renderAutoStart(
      new import_obsidian.Setting(containerEl).setName("Auto-start on load").setDesc("Start the LAN server when Obsidian opens, including after QR pairing.")
    );
    this.renderRecoveryHistory(
      new import_obsidian.Setting(containerEl).setName("Sync recovery history").setDesc("Share bounded page snapshots with the paired phone. Takes effect on the next connection.")
    );
    this.renderExcalidrawPreviews(
      new import_obsidian.Setting(containerEl).setName("Generate Excalidraw SVG previews").setDesc("Store lightweight SVG previews under attachments/excalidraw-previews.")
    );
    this.renderDebugLogging(
      new import_obsidian.Setting(containerEl).setName("Debug logging").setDesc("Write troubleshooting details to flareins.log in the plugin folder. Disabled by default.")
    );
    if (this.plugin.settings.pairedDevices.length > 0) {
      new import_obsidian.Setting(containerEl).setName("Paired devices").setDesc(`${this.plugin.settings.pairedDevices.length} confirmed device(s)`);
      for (const device of this.plugin.settings.pairedDevices) {
        this.renderPairedDevice(
          new import_obsidian.Setting(containerEl).setName(device.deviceName).setDesc(device.host),
          device
        );
      }
    }
    if (this.plugin.settings.blockedDevices.length > 0) {
      new import_obsidian.Setting(containerEl).setName("Blocked devices").setDesc("Removed devices must pair again with a new QR code.");
      for (const id of [...this.plugin.settings.blockedDevices]) {
        this.renderBlockedDevice(new import_obsidian.Setting(containerEl).setName(id), id);
      }
    }
    this.renderStatus(new import_obsidian.Setting(containerEl).setName("Status").setDesc(this.plugin.lanStatus()));
  }
  refreshSettings() {
    if ((0, import_obsidian.requireApiVersion)("1.13.0")) this.update();
    else this.renderLegacy();
  }
  renderPairing(setting) {
    setting.addButton(
      (button) => button.setButtonText("Show pairing QR").setCta().onClick(() => void this.plugin.openPairingQr())
    );
  }
  renderDeviceName(setting) {
    setting.addText(
      (text) => text.setPlaceholder("computer hostname").setValue(this.plugin.settings.deviceName).onChange((value) => {
        this.plugin.settings.deviceName = value;
        this.plugin.scheduleSettingsSave(true);
      })
    );
  }
  renderAutoStart(setting) {
    setting.addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.autoStart).onChange(async (value) => {
        this.plugin.settings.autoStart = value;
        await this.plugin.saveSettings();
      })
    );
  }
  renderRecoveryHistory(setting) {
    setting.addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.syncRecoveryHistory).onChange(async (value) => {
        this.plugin.settings.syncRecoveryHistory = value;
        await this.plugin.saveSettings(true);
      })
    );
  }
  renderExcalidrawPreviews(setting) {
    setting.addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.generateExcalidrawPreviews).onChange(async (value) => {
        this.plugin.settings.generateExcalidrawPreviews = value;
        await this.plugin.saveSettings();
        if (value) void this.plugin.refreshExcalidrawPreviews();
      })
    );
  }
  renderDebugLogging(setting) {
    setting.addToggle(
      (toggle) => toggle.setValue(this.plugin.settings.debugLogging).onChange(async (value) => {
        this.plugin.settings.debugLogging = value;
        await this.plugin.saveSettings();
      })
    );
  }
  renderPairedDevice(setting, device) {
    setting.addButton((button) => {
      this.styleDestructive(button);
      return button.setButtonText("Remove").onClick(async () => {
        const previousDevices = this.plugin.settings.pairedDevices;
        const previousBlocked = this.plugin.settings.blockedDevices;
        this.plugin.settings.pairedDevices = this.plugin.settings.pairedDevices.filter((item) => item.clientId !== device.clientId);
        this.plugin.settings.blockedDevices = [...previousBlocked, device.clientId];
        try {
          await this.plugin.saveSettings();
          this.plugin.scheduleSettingsSave(true);
          this.refreshSettings();
        } catch (error) {
          this.plugin.settings.pairedDevices = previousDevices;
          this.plugin.settings.blockedDevices = previousBlocked;
          new import_obsidian.Notice(`FlareIns: failed to save paired devices: ${errorMessage(error)}`);
        }
      });
    });
  }
  renderBlockedDevice(setting, id) {
    setting.addButton(
      (button) => button.setButtonText("Unblock").onClick(async () => {
        this.plugin.settings.blockedDevices = this.plugin.settings.blockedDevices.filter((item) => item !== id);
        await this.plugin.saveSettings();
        this.plugin.scheduleSettingsSave(true);
        this.refreshSettings();
      })
    );
  }
  styleDestructive(button) {
    if (typeof button.setDestructive === "function") button.setDestructive();
    else button.setClass("mod-warning");
  }
  renderStatus(setting) {
    this.removeStatusListener?.();
    setting.setDesc(this.plugin.lanStatus());
    const remove = this.plugin.onStatusChange((value) => {
      setting.setDesc(value);
    });
    this.removeStatusListener = remove;
    return () => {
      remove();
      if (this.removeStatusListener === remove) this.removeStatusListener = void 0;
    };
  }
  hide() {
    this.removeStatusListener?.();
    this.removeStatusListener = void 0;
    super.hide();
  }
};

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

// src/excalidrawPreview.ts
var import_node_fs5 = __toESM(require("node:fs"));
var import_node_path6 = __toESM(require("node:path"));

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
  const dictionary = [];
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
  for (let index = 0; index < 3; index++) dictionary[index] = String(index);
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
  dictionary[3] = w;
  push(w);
  while (true) {
    if (data.index > length) return null;
    code = readBits(numBits);
    switch (code) {
      case 0:
        dictionary[dictSize++] = String.fromCharCode(readBits(8));
        code = dictSize - 1;
        enlargeIn--;
        break;
      case 1:
        dictionary[dictSize++] = String.fromCharCode(readBits(16));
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
    if (dictionary[code] !== void 0) {
      entry = dictionary[code];
    } else if (code === dictSize) {
      entry = w + w.charAt(0);
    } else {
      return null;
    }
    push(entry);
    dictionary[dictSize++] = w + entry.charAt(0);
    enlargeIn--;
    w = entry;
    if (enlargeIn === 0) {
      enlargeIn = Math.pow(2, numBits);
      numBits++;
    }
  }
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
    ensureSafeDirectory(this.vaultRoot, import_node_path6.default.dirname(absolute), "preview");
    if (import_node_fs5.default.existsSync(absolute) && import_node_fs5.default.readFileSync(absolute, "utf8") === svg) return previewPath;
    const temporary = `${absolute}.${Date.now()}.tmp`;
    try {
      import_node_fs5.default.writeFileSync(temporary, svg, "utf8");
      replaceFileSync(temporary, absolute);
    } catch (error) {
      try {
        import_node_fs5.default.unlinkSync(temporary);
      } catch {
      }
      throw error;
    }
    return previewPath;
  }
  delete(relativePath) {
    if (!isExcalidrawPath(relativePath)) return;
    try {
      const preview = this.resolve(previewPathFor(relativePath));
      if (import_node_fs5.default.existsSync(preview)) import_node_fs5.default.unlinkSync(preview);
    } catch {
    }
  }
  resolve(relative) {
    const root = import_node_path6.default.resolve(this.vaultRoot);
    const absolute = import_node_path6.default.resolve(root, relative);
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
function stripInvalidXmlChars(value) {
  let cleaned = "";
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0;
    const isAllowedControl = code === 9 || code === 10 || code === 13;
    if (code >= 32 || isAllowedControl) cleaned += char;
  }
  return cleaned;
}
function escapeXml(value) {
  return stripInvalidXmlChars(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

// main.ts
var AUTO_PORT = 0;
var PAIRING_TTL_MS = 5 * 60 * 1e3;
var MAX_LOG_BYTES = 512 * 1024;
function generatePairingCode() {
  return `qr-${(0, import_node_crypto5.randomBytes)(18).toString("base64url")}`;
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
var PairingApprovalModal = class extends import_obsidian2.Modal {
  constructor(app, request, onDecision) {
    super(app);
    this.request = request;
    this.onDecision = onDecision;
  }
  settled = false;
  onOpen() {
    this.titleEl.setText("Confirm FlareIns device");
    this.contentEl.createEl("p", {
      text: `${this.request.deviceName} (${this.request.host}) wants to sync this vault.`
    });
    this.contentEl.createEl("p", {
      text: "Only approve if you started this connection from your own device."
    });
    new import_obsidian2.Setting(this.contentEl).addButton(
      (button) => button.setButtonText("Deny").onClick(() => this.finish(false))
    ).addButton(
      (button) => button.setButtonText("Approve device").setCta().onClick(() => this.finish(true))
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
var PairingQrModal = class extends import_obsidian2.Modal {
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
    contentEl.createEl("h2", { text: "Pair a phone" });
    contentEl.createEl("p", {
      text: "Open FlareIns \u2192 Notes sync \u2192 Scan QR. This code expires in 5 minutes."
    });
    let svg = "";
    try {
      svg = await import_browser.default.toString(this.url, {
        type: "svg",
        width: 320,
        margin: 2,
        errorCorrectionLevel: "M"
      });
    } catch (error) {
      contentEl.createEl("p", { text: `Could not render the QR code: ${String(error)}` });
      return;
    }
    if (this.closed) return;
    const parsed = new DOMParser().parseFromString(svg, "image/svg+xml");
    const svgElement = parsed.documentElement;
    if (svgElement.tagName.toLowerCase() !== "svg" || parsed.querySelector("parsererror")) {
      contentEl.createEl("p", { text: "Could not render the QR code." });
      return;
    }
    const image = contentEl.createDiv();
    image.appendChild(contentEl.ownerDocument.importNode(svgElement, true));
    contentEl.createEl("p", { text: `${this.host}:${this.port} \xB7 ${this.device}` });
    new import_obsidian2.Setting(contentEl).addButton(
      (button) => button.setButtonText("Copy pairing link").onClick(async () => {
        await navigator.clipboard.writeText(this.url);
        new import_obsidian2.Notice("Pairing link copied");
      })
    );
  }
  onClose() {
    if (!this.closed) {
      this.closed = true;
      this.onClosed();
    }
    this.contentEl.empty();
  }
};
var FlareInsPlugin = class extends import_obsidian2.Plugin {
  lan = null;
  previewGenerator = null;
  previewQueue = Promise.resolve();
  previewTimers = /* @__PURE__ */ new Map();
  lifecycle = Promise.resolve();
  settingsSaveTimer;
  pendingLanRestart = false;
  settingsPersistQueue = Promise.resolve();
  pairingQueue = Promise.resolve(false);
  activePairingModal = null;
  activePairingSignal = null;
  pairingGeneration = 0;
  stopping = false;
  disposed = false;
  status = "Idle";
  pairingQrModal = null;
  pairingCodeTimer;
  pairingQrBusy = false;
  statusListeners = /* @__PURE__ */ new Set();
  debugLog(message) {
    if (!this.settings.debugLogging) return;
    const line = `${(/* @__PURE__ */ new Date()).toISOString()} ${message}`;
    try {
      const base = this.vaultRoot();
      if (base) {
        const logPath = (0, import_node_path7.join)(
          base,
          this.app.vault.configDir,
          "plugins",
          "flareins-companion",
          "flareins.log"
        );
        try {
          if ((0, import_node_fs6.statSync)(logPath).size > MAX_LOG_BYTES) {
            const previous = `${logPath}.1`;
            try {
              (0, import_node_fs6.rmSync)(previous, { force: true });
            } catch {
            }
            (0, import_node_fs6.renameSync)(logPath, previous);
          }
        } catch {
        }
        (0, import_node_fs6.appendFileSync)(logPath, `${line}
`);
      }
    } catch {
    }
  }
  pairing = {
    isTrusted: (clientId) => !this.settings.blockedDevices.includes(clientId) && this.settings.pairedDevices.some(
      (device) => device.clientId === clientId && (!!device.permanentKey || !device.approvedAt || !isSyncCodeExpired({ ...this.settings, syncCodeExpiresAt: device.approvedAt + 2 * 60 * 60 * 1e3 }))
    ),
    requestApproval: (request, signal) => this.requestDeviceApproval(request, signal)
  };
  async onload() {
    this.disposed = false;
    await this.loadSettings();
    this.addSettingTab(new FlareInsSettingTab(this));
    this.addCommand({
      id: "start-lan",
      name: "Start FlareIns LAN companion",
      callback: () => void this.start().catch((error) => this.reportError("start LAN server", error))
    });
    this.addCommand({
      id: "show-pairing-qr",
      name: "Show pairing QR code",
      callback: () => void this.openPairingQr()
    });
    this.addCommand({
      id: "stop-lan",
      name: "Stop FlareIns LAN companion",
      callback: () => this.stop()
    });
    this.addCommand({
      id: "generate-excalidraw-previews",
      name: "Generate Excalidraw SVG previews",
      callback: () => void this.refreshExcalidrawPreviews()
    });
    const vaultRoot = this.vaultRoot();
    if (vaultRoot) {
      this.previewGenerator = new ExcalidrawPreviewGenerator(vaultRoot);
      this.app.workspace.onLayoutReady(() => {
        if (this.disposed) return;
        try {
          new VaultSync(vaultRoot).migrateConflictCopies();
        } catch (error) {
          console.warn("FlareIns: failed to migrate legacy conflict copies", error);
        }
      });
      this.registerEvent(this.app.vault.on("create", (file) => this.schedulePreview(file.path, true)));
      this.registerEvent(this.app.vault.on("modify", (file) => this.schedulePreview(file.path)));
      this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
        this.lan?.broadcastRename(oldPath, file.path);
        this.previewGenerator?.delete(oldPath);
        this.schedulePreview(file.path, true);
      }));
      this.registerEvent(this.app.vault.on("delete", (file) => {
        this.previewGenerator?.delete(file.path);
        void this.app.vault.adapter.exists(file.path).then((exists) => {
          if (!exists && !this.disposed) this.lan?.recordLocalDelete(file.path);
        }).catch(() => {
          if (!this.disposed) this.lan?.recordLocalDelete(file.path);
        });
      }));
      if (this.settings.generateExcalidrawPreviews) void this.refreshExcalidrawPreviews();
    }
    if (this.settings.autoStart && (this.settings.syncCode || this.settings.pairedDevices.some((d) => !!d.permanentKey))) {
      this.updateStatus("Waiting for workspace");
      this.app.workspace.onLayoutReady(() => {
        if (this.disposed) return;
        void this.start().catch((error) => this.reportError("auto-start LAN server", error));
      });
    }
  }
  onunload() {
    this.disposed = true;
    if (this.settingsSaveTimer !== void 0) window.clearTimeout(this.settingsSaveTimer);
    this.settingsSaveTimer = void 0;
    if (this.pairingCodeTimer !== void 0) {
      window.clearTimeout(this.pairingCodeTimer);
      this.pairingCodeTimer = void 0;
    }
    this.pendingLanRestart = false;
    void this.persistSettings().catch((error) => {
      console.warn("FlareIns: failed to flush settings during unload", error);
    });
    for (const timer of this.previewTimers.values()) window.clearTimeout(timer);
    this.previewTimers.clear();
    this.statusListeners.clear();
    void this.stop();
  }
  lanStatus() {
    return this.status;
  }
  onStatusChange(listener) {
    this.statusListeners.add(listener);
    listener(this.status);
    return () => this.statusListeners.delete(listener);
  }
  /** Desktop side of QR-only pairing: show a 2-minute address + temporary code. */
  async openPairingQr() {
    if (this.pairingQrBusy) return;
    this.pairingQrBusy = true;
    try {
      await this.openPairingQrInternal();
    } catch (error) {
      this.reportError("show pairing QR", error);
    } finally {
      this.pairingQrBusy = false;
    }
  }
  async openPairingQrInternal() {
    const host = selectLanAddress();
    this.debugLog(`openPairingQr host=${host ?? "none"}`);
    if (!host) {
      new import_obsidian2.Notice("FlareIns: no private LAN address found. Check Wi-Fi or Ethernet.");
      return;
    }
    this.clearPairingCode(true);
    const code = generatePairingCode();
    this.settings.syncCode = code;
    this.settings.syncCodeIssuedAt = Date.now();
    this.settings.syncCodeExpiresAt = Date.now() + PAIRING_TTL_MS;
    await this.saveSettings();
    try {
      if (!this.lan) await this.start();
    } catch (error) {
      this.clearPairingCode(true);
      this.reportError("start LAN server for QR pairing", error);
      return;
    }
    this.lan?.resetAuthRateLimit();
    const port = this.lan?.port ?? 0;
    if (!port) {
      this.clearPairingCode(true);
      new import_obsidian2.Notice("FlareIns: LAN server is not listening");
      return;
    }
    const device = resolvedDeviceName(this.settings.deviceName);
    const url = createPairingUrl(host, port, device, code);
    this.debugLog(`pairing QR ready host=${host} port=${port} device=${device} codeLength=${code.length}`);
    let modal;
    modal = new PairingQrModal(this.app, url, host, port, device, () => {
      if (this.pairingQrModal === modal) {
        this.pairingQrModal = null;
      }
    });
    this.pairingQrModal = modal;
    modal.open();
    this.pairingCodeTimer = window.setTimeout(() => {
      this.clearPairingCode(true);
      new import_obsidian2.Notice("FlareIns: pairing code expired");
    }, PAIRING_TTL_MS);
  }
  clearPairingCode(closeModal) {
    if (this.pairingCodeTimer !== void 0) {
      window.clearTimeout(this.pairingCodeTimer);
      this.pairingCodeTimer = void 0;
    }
    this.settings.syncCode = "";
    this.settings.syncCodeIssuedAt = 0;
    this.settings.syncCodeExpiresAt = Date.now();
    void this.saveSettings().catch((error) => this.reportSettingsError(error));
    if (closeModal && this.pairingQrModal) {
      const modal = this.pairingQrModal;
      this.pairingQrModal = null;
      modal.close();
    }
  }
  start() {
    return this.enqueueLifecycle(async () => {
      if (this.lan) return;
      const codeError = validateSyncCode(this.settings.syncCode);
      const hasPairedKeys = this.settings.pairedDevices.some((device) => !!device.permanentKey);
      if (isSyncCodeExpired(this.settings) && !hasPairedKeys) {
        new import_obsidian2.Notice("FlareIns: pairing code expired \u2014 show a new QR");
        return;
      }
      if (codeError && !hasPairedKeys) {
        new import_obsidian2.Notice("FlareIns: use Show pairing QR to pair a phone");
        return;
      }
      const vaultRoot = this.vaultRoot();
      if (!vaultRoot) {
        new import_obsidian2.Notice("FlareIns: cannot resolve vault path");
        return;
      }
      const preferredPort = this.settings.lanPort > 0 ? this.settings.lanPort : AUTO_PORT;
      const ports = preferredPort === AUTO_PORT ? [AUTO_PORT] : [preferredPort, AUTO_PORT];
      let lastError;
      for (const port of ports) {
        const lan = new LanServer({
          port,
          syncCode: this.settings.syncCode,
          currentSyncCode: () => this.settings.syncCode,
          codeExpired: () => isSyncCodeExpired(this.settings),
          permanentSecrets: () => this.settings.pairedDevices.filter((device) => !!device.permanentKey && !this.settings.blockedDevices.includes(device.clientId)).map((device) => ({ clientId: device.clientId, secret: device.permanentKey })),
          onPermanentKey: (clientId, secret) => {
            const device = this.settings.pairedDevices.find((item) => item.clientId === clientId);
            if (device) {
              device.permanentKey = secret;
            } else {
              this.settings.pairedDevices.push({
                clientId,
                deviceName: "",
                host: "",
                approvedAt: Date.now(),
                permanentKey: secret
              });
            }
            this.clearPairingCode(true);
          },
          discoveryTags: () => [
            ...this.settings.syncCode && !isSyncCodeExpired(this.settings) ? [codeTag(this.settings.syncCode)] : []
          ],
          blockedDeviceIds: new Set(this.settings.blockedDevices),
          deviceName: this.settings.deviceName,
          vaultRoot,
          syncRecoveryHistory: this.settings.syncRecoveryHistory,
          pairing: this.pairing,
          onChange: (s) => {
            this.debugLog(`server: ${s}`);
            this.updateStatus(s);
          },
          onDebug: (message) => this.debugLog(`server: ${message}`)
        });
        this.lan = lan;
        try {
          await lan.start();
          if (this.settings.lanPort !== lan.port) {
            this.settings.lanPort = lan.port;
            void this.saveSettings().catch((error) => this.reportSettingsError(error));
          }
          new import_obsidian2.Notice(`FlareIns LAN listening on ${lan.port}`);
          return;
        } catch (error) {
          lastError = error;
          this.lan = null;
          try {
            await lan.stop();
          } catch {
          }
        }
      }
      throw lastError instanceof Error ? lastError : new Error(String(lastError ?? "LAN server failed to start"));
    });
  }
  stop() {
    this.stopping = true;
    this.cancelPairingApprovals();
    return this.enqueueLifecycle(async () => {
      try {
        const lan = this.lan;
        this.lan = null;
        if (lan) await lan.stop();
        this.updateStatus("Stopped");
      } finally {
        this.stopping = false;
      }
    });
  }
  updateStatus(s) {
    this.status = s;
    for (const listener of this.statusListeners) {
      try {
        listener(s);
      } catch (error) {
        console.warn("FlareIns: status listener failed", error);
      }
    }
  }
  reportError(action, error) {
    const message = String(error.message ?? error);
    this.updateStatus(`Stopped: ${message}`);
    new import_obsidian2.Notice(`FlareIns: failed to ${action}: ${message}`);
    console.warn(`FlareIns: failed to ${action}`, error);
  }
  vaultRoot() {
    return this.app.vault.adapter.getBasePath?.();
  }
  async refreshExcalidrawPreviews() {
    if (!this.settings.generateExcalidrawPreviews || !this.previewGenerator) return;
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (isExcalidrawPath(file.path)) this.queuePreview(file.path);
    }
  }
  schedulePreview(filePath, immediate = false) {
    if (!this.settings.generateExcalidrawPreviews || !isExcalidrawPath(filePath)) return;
    const existing = this.previewTimers.get(filePath);
    if (existing !== void 0) window.clearTimeout(existing);
    if (immediate) {
      this.previewTimers.delete(filePath);
      this.queuePreview(filePath);
      return;
    }
    this.previewTimers.set(filePath, window.setTimeout(() => {
      this.previewTimers.delete(filePath);
      this.queuePreview(filePath);
    }, 500));
  }
  queuePreview(filePath) {
    const generator = this.previewGenerator;
    if (!generator || !this.settings.generateExcalidrawPreviews) return;
    this.previewQueue = this.previewQueue.then(async () => {
      if (this.disposed || !this.settings.generateExcalidrawPreviews) return;
      const content = await this.app.vault.adapter.read(filePath);
      if (this.disposed || !this.settings.generateExcalidrawPreviews) return;
      await generator.generate(filePath, content);
    }).catch((error) => {
      console.warn(`FlareIns: failed to generate Excalidraw preview for ${filePath}`, error);
    });
  }
  requestDeviceApproval(request, signal) {
    this.debugLog(
      `approval request client=${request.clientId} device=${request.deviceName} host=${request.host} trusted=${this.pairing.isTrusted(request.clientId)}`
    );
    if (this.disposed || this.stopping || signal?.aborted) return Promise.resolve(false);
    if (this.pairing.isTrusted(request.clientId)) return Promise.resolve(true);
    const qrModal = this.pairingQrModal;
    this.pairingQrModal = null;
    qrModal?.close();
    const generation = this.pairingGeneration;
    const next = this.pairingQueue.then(
      () => this.showPairingApproval(request, generation, signal),
      () => this.showPairingApproval(request, generation, signal)
    );
    this.pairingQueue = next.catch(() => false);
    return next;
  }
  showPairingApproval(request, generation, signal) {
    if (this.disposed || this.stopping || signal?.aborted || generation !== this.pairingGeneration) {
      return Promise.resolve(false);
    }
    return new Promise((resolve) => {
      let modal;
      const abort = () => {
        if (this.activePairingModal === modal) {
          this.activePairingModal = null;
          this.activePairingSignal = null;
        }
        try {
          modal.close();
        } catch {
        }
        resolve(false);
      };
      const decide = async (approved) => {
        signal?.removeEventListener("abort", abort);
        if (this.activePairingModal === modal) this.activePairingModal = null;
        if (this.activePairingSignal === signal) this.activePairingSignal = null;
        const accepted = approved && !this.disposed && !this.stopping && !signal?.aborted && generation === this.pairingGeneration;
        this.debugLog(`approval result approved=${approved} accepted=${accepted}`);
        if (accepted) {
          const previousDevices = this.settings.pairedDevices;
          this.settings.pairedDevices = [
            ...this.settings.pairedDevices.filter((device) => device.clientId !== request.clientId),
            {
              clientId: request.clientId,
              deviceName: request.deviceName,
              host: request.host,
              approvedAt: Date.now()
            }
          ];
          try {
            await this.persistSettings();
            new import_obsidian2.Notice("FlareIns device approved");
          } catch (error) {
            this.settings.pairedDevices = previousDevices;
            this.reportError("save paired device", error);
            resolve(false);
            return;
          }
        }
        resolve(accepted);
      };
      modal = new PairingApprovalModal(this.app, request, (approved) => {
        void decide(approved);
      });
      this.activePairingModal = modal;
      this.activePairingSignal = signal ?? null;
      signal?.addEventListener("abort", abort, { once: true });
      modal.open();
    });
  }
  cancelPairingApprovals() {
    this.pairingGeneration++;
    const modal = this.activePairingModal;
    this.activePairingModal = null;
    this.activePairingSignal = null;
    if (!modal) return;
    try {
      modal.close();
    } catch {
    }
  }
  enqueueLifecycle(operation) {
    const next = this.lifecycle.then(operation, operation);
    this.lifecycle = next.catch(() => void 0);
    return next;
  }
  async loadSettings() {
    const { port: _legacyPort, ...loaded } = await this.loadData() ?? {};
    const settings = { ...DEFAULT_SETTINGS, ...loaded };
    settings.deviceName = typeof settings.deviceName === "string" ? settings.deviceName : "";
    settings.syncCode = typeof settings.syncCode === "string" ? settings.syncCode : "";
    settings.autoStart = settings.autoStart === true;
    settings.syncRecoveryHistory = settings.syncRecoveryHistory === true;
    settings.generateExcalidrawPreviews = settings.generateExcalidrawPreviews !== false;
    settings.debugLogging = settings.debugLogging === true;
    settings.pairedDevices = Array.isArray(settings.pairedDevices) ? settings.pairedDevices.filter(
      (device) => typeof device?.clientId === "string" && device.clientId.length > 0 && device.clientId.length <= 256 && typeof device.deviceName === "string" && device.deviceName.length <= 256 && typeof device.host === "string" && device.host.length <= 256 && Number.isFinite(device.approvedAt) && device.approvedAt >= 0 && (!device.permanentKey || typeof device.permanentKey === "string" && isValidPermanentKey(device.permanentKey))
    ) : [];
    settings.syncCodeIssuedAt = Number.isFinite(settings.syncCodeIssuedAt) ? settings.syncCodeIssuedAt : 0;
    settings.syncCodeExpiresAt = Number.isFinite(settings.syncCodeExpiresAt) ? settings.syncCodeExpiresAt : 0;
    settings.lanPort = Number.isInteger(settings.lanPort) && settings.lanPort > 0 && settings.lanPort <= 65535 ? settings.lanPort : 0;
    settings.blockedDevices = Array.isArray(settings.blockedDevices) ? settings.blockedDevices.filter((id) => typeof id === "string" && id.length > 0) : [];
    this.settings = settings;
  }
  scheduleSettingsSave(restartLan = false) {
    this.pendingLanRestart = this.pendingLanRestart || restartLan;
    if (this.settingsSaveTimer !== void 0) window.clearTimeout(this.settingsSaveTimer);
    this.settingsSaveTimer = window.setTimeout(() => {
      this.settingsSaveTimer = void 0;
      const shouldRestart = this.pendingLanRestart;
      this.pendingLanRestart = false;
      void this.saveSettings(shouldRestart).catch((error) => this.reportSettingsError(error));
    }, 500);
  }
  async saveSettings(restartLan = false) {
    if (restartLan && this.settingsSaveTimer !== void 0) {
      window.clearTimeout(this.settingsSaveTimer);
      this.settingsSaveTimer = void 0;
      this.pendingLanRestart = false;
    }
    await this.persistSettings();
    if (!restartLan) return;
    await this.restartLanForSettings();
  }
  persistSettings() {
    const snapshot = {
      ...this.settings,
      pairedDevices: this.settings.pairedDevices.map((device) => ({ ...device })),
      blockedDevices: [...this.settings.blockedDevices]
    };
    const save = this.settingsPersistQueue.then(
      () => this.saveData(snapshot),
      () => this.saveData(snapshot)
    );
    this.settingsPersistQueue = save.catch(() => void 0);
    return save;
  }
  async restartLanForSettings() {
    if (!this.lan) return;
    const hasPairedKeys = this.settings.pairedDevices.some((device) => !!device.permanentKey);
    if (!hasPairedKeys && validateSyncCode(this.settings.syncCode)) {
      this.updateStatus("Pairing is idle; show a pairing QR to connect a phone");
      return;
    }
    await this.stop();
    try {
      await this.start();
    } catch (error) {
      this.updateStatus(`Stopped: ${String(error.message ?? error)}`);
      new import_obsidian2.Notice(`FlareIns: ${String(error.message ?? error)}`);
    }
  }
  reportSettingsError(error) {
    console.warn("FlareIns: failed to save settings", error);
    new import_obsidian2.Notice(`FlareIns: failed to save settings: ${String(error.message ?? error)}`);
  }
};
