/* SL109 Suite Common Runtime (MERGE · CLIP · META) */
(function (global) {
  "use strict";

  var MAX_CANVAS_SIDE = 32767;
  var MAX_CANVAS_AREA = 268435456; // 16384 * 16384 (~268.4MP)

  var COMMON_ICONS = {
    sun: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    maximize: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
    minimize: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>',
  };

  // ==================== 공통 유틸리티 ====================
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function hasFilePayload(e) {
    var types = e && e.dataTransfer && e.dataTransfer.types;
    if (!types) return false;
    for (var i = 0; i < types.length; i += 1) {
      if (types[i] === "Files") return true;
    }
    return false;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    if (bytes < 1024) return bytes + " B";
    var kb = bytes / 1024;
    if (kb < 1024) return kb.toFixed(1) + " KB";
    var mb = kb / 1024;
    return mb.toFixed(2) + " MB";
  }

  function formatShortDateYYMMDD(date) {
    var d = date || new Date();
    var yy = String(d.getFullYear()).slice(-2);
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return yy + mm + dd;
  }

  function formatTimestampFileName(date) {
    var d = date || new Date();
    var yy = String(d.getFullYear()).slice(-2);
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    var hh = String(d.getHours()).padStart(2, "0");
    var min = String(d.getMinutes()).padStart(2, "0");
    var ss = String(d.getSeconds()).padStart(2, "0");
    return yy + mm + dd + hh + min + ss;
  }

  function sanitizeFileNameSegment(raw) {
    return String(raw || "")
      .replace(/[\\/:*?"<>|\x00-\x1f]+/g, "_")
      .trim();
  }

  function isTextEditableElement(node) {
    if (!node) return false;
    if (node instanceof HTMLTextAreaElement || Boolean(node.isContentEditable)) return true;
    if (node instanceof HTMLInputElement) {
      var type = (node.type || "text").toLowerCase();
      return type === "text" || type === "number" || type === "search" || type === "url" || type === "tel" || type === "email" || type === "password";
    }
    return false;
  }

  function canvasToBlobAsync(canvas, mimeType, quality) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(
        function (blob) {
          if (!blob) {
            reject(new Error("이미지 변환에 실패했습니다. 이미지 크기가 기기 메모리 한계를 초과했을 수 있습니다."));
            return;
          }
          resolve(blob);
        },
        mimeType,
        quality
      );
    });
  }

  function loadHtmlImageFromBlob(blob, fileName) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.decoding = "async";
      img.onload = function () {
        if (!img.naturalWidth || !img.naturalHeight) {
          URL.revokeObjectURL(url);
          reject(new Error("올바르지 않은 이미지 크기입니다: " + fileName));
          return;
        }
        resolve({ img: img, objectUrl: url });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error("이미지를 불러올 수 없습니다: " + fileName));
      };
      img.src = url;
    });
  }

  // ==================== 테마 · 와이드 · 토스트 ====================
  function applyThemeUI(darkMode, themeBtnEl) {
    var root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      if (themeBtnEl) {
        themeBtnEl.innerHTML = COMMON_ICONS.sun;
        themeBtnEl.setAttribute("data-tooltip", "라이트 모드로 전환");
        themeBtnEl.removeAttribute("title");
      }
    } else {
      root.classList.remove("dark");
      if (themeBtnEl) {
        themeBtnEl.innerHTML = COMMON_ICONS.moon;
        themeBtnEl.setAttribute("data-tooltip", "다크 모드로 전환");
        themeBtnEl.removeAttribute("title");
      }
    }
    try {
      localStorage.setItem("imgmaker_dark", darkMode ? "1" : "0");
    } catch (_) {}
  }

  function applyWideUI(wideMode, wideBtnEl) {
    var root = document.documentElement;
    root.classList.toggle("wide", Boolean(wideMode));
    if (wideBtnEl) {
      wideBtnEl.classList.toggle("is-active", Boolean(wideMode));
      wideBtnEl.innerHTML = wideMode ? COMMON_ICONS.minimize : COMMON_ICONS.maximize;
      wideBtnEl.setAttribute("data-tooltip", wideMode ? "기본 폭(1440px)으로 복귀" : "와이드 모드 (최대 폭 제한 해제)");
      wideBtnEl.removeAttribute("title");
    }
    try {
      localStorage.setItem("imgmaker_wide", wideMode ? "1" : "0");
    } catch (_) {}
  }

  function createToast(toastStackEl, durationMs) {
    var ttl = durationMs || 3000;
    return function pushToast(text, tone) {
      if (!toastStackEl) return;
      var item = document.createElement("div");
      item.className = "toast-item animate-toast " + (tone || "info");
      item.textContent = text;

      while (toastStackEl.children.length >= 4) {
        toastStackEl.removeChild(toastStackEl.firstChild);
      }
      toastStackEl.appendChild(item);

      window.setTimeout(function () {
        if (item.parentNode === toastStackEl) {
          toastStackEl.removeChild(item);
        }
      }, ttl);
    };
  }

  // ==================== 커스텀 플로팅 툴팁 ====================
  function initTooltips(options) {
    var opts = options || {};
    var tipEl = opts.tooltipEl;
    var textEl = opts.textEl;
    var shouldSuppress = opts.shouldSuppress;
    var shouldSkipTarget = opts.shouldSkipTarget;
    var activeTooltipTarget = null;
    var tooltipDelayTimer = null;

    function sweep(root) {
      var scope = root || document;
      var nodes = scope.querySelectorAll("[title]");
      for (var i = 0; i < nodes.length; i += 1) {
        var raw = nodes[i].getAttribute("title") || "";
        if (raw) {
          nodes[i].setAttribute("data-tooltip", raw);
        }
        nodes[i].removeAttribute("title");
      }
    }

    function extractText(target) {
      if (!target) return "";
      if (target.hasAttribute("title")) {
        var rawTitle = target.getAttribute("title") || "";
        if (rawTitle) {
          target.setAttribute("data-tooltip", rawTitle);
        }
        target.removeAttribute("title");
      }
      return target.getAttribute("data-tooltip") || "";
    }

    function positionForTarget(target) {
      if (!tipEl || !target || !target.isConnected) return;
      var rect = target.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      var tipW = tipEl.offsetWidth;
      var tipH = tipEl.offsetHeight;
      var gap = 8;
      var margin = 8;
      var vw = window.innerWidth || document.documentElement.clientWidth;
      var vh = window.innerHeight || document.documentElement.clientHeight;

      var placement = "top";
      var top = rect.top - tipH - gap;
      if (top < margin && rect.bottom + tipH + gap <= vh - margin) {
        placement = "bottom";
        top = rect.bottom + gap;
      } else if (top < margin) {
        placement = "bottom";
        top = Math.max(margin, rect.bottom + gap);
      }

      var targetCenterX = rect.left + rect.width / 2;
      var left = Math.max(margin, Math.min(vw - tipW - margin, targetCenterX - tipW / 2));
      var arrowX = Math.max(12, Math.min(tipW - 12, targetCenterX - left));

      tipEl.setAttribute("data-placement", placement);
      tipEl.style.left = Math.round(left) + "px";
      tipEl.style.top = Math.round(top) + "px";
      tipEl.style.setProperty("--arrow-left", Math.round(arrowX) + "px");
    }

    function show(target) {
      if (!tipEl || !textEl || !target || !target.isConnected || target.disabled) return;
      var text = extractText(target);
      if (!text) return;
      if (typeof shouldSkipTarget === "function" && shouldSkipTarget(target)) return;

      textEl.textContent = text;
      positionForTarget(target);
      tipEl.classList.add("visible");
      tipEl.setAttribute("aria-hidden", "false");
    }

    function hide() {
      if (tooltipDelayTimer !== null) {
        window.clearTimeout(tooltipDelayTimer);
        tooltipDelayTimer = null;
      }
      activeTooltipTarget = null;
      if (!tipEl) return;
      tipEl.classList.remove("visible");
      tipEl.setAttribute("aria-hidden", "true");
    }

    if (tipEl && textEl) {
      document.addEventListener("pointerover", function (e) {
        if (e.pointerType === "touch") return;
        if (typeof shouldSuppress === "function" && shouldSuppress()) return;

        var candidate = e.target && e.target.closest ? e.target.closest("[title], [data-tooltip]") : null;
        if (candidate) extractText(candidate);
        if (candidate === activeTooltipTarget) return;

        if (tooltipDelayTimer !== null) {
          window.clearTimeout(tooltipDelayTimer);
          tooltipDelayTimer = null;
        }
        if (!candidate || candidate.disabled) {
          hide();
          return;
        }

        activeTooltipTarget = candidate;
        if (tipEl.classList.contains("visible")) {
          show(candidate);
        } else {
          tooltipDelayTimer = window.setTimeout(function () {
            tooltipDelayTimer = null;
            if (activeTooltipTarget === candidate) {
              show(candidate);
            }
          }, 120);
        }
      });

      document.addEventListener("pointerout", function (e) {
        if (!activeTooltipTarget) return;
        if (e.relatedTarget && activeTooltipTarget.contains(e.relatedTarget)) return;
        hide();
      });

      document.addEventListener("pointerdown", hide, true);
      document.addEventListener("focusin", function (e) {
        var candidate = e.target && e.target.closest ? e.target.closest("[title], [data-tooltip]") : null;
        if (!candidate || candidate.disabled) return;
        extractText(candidate);
        if (candidate.matches && candidate.matches(":focus-visible")) {
          activeTooltipTarget = candidate;
          show(candidate);
        }
      });
      document.addEventListener("focusout", hide);
      window.addEventListener("scroll", hide, true);
      window.addEventListener("resize", hide);
      window.addEventListener("blur", hide);
    }

    return {
      sweep: sweep,
      hide: hide,
      checkDisconnected: function () {
        if (activeTooltipTarget && !activeTooltipTarget.isConnected) {
          hide();
        }
      },
    };
  }

  // ==================== 좌측 메뉴 아코디언 토글 ====================
  function bindAccordion(asideEl, onToggleSection) {
    if (!asideEl) return;

    function toggleSec(sec) {
      if (!sec) return;
      var willCollapse = !sec.classList.contains("is-collapsed");
      sec.classList.toggle("is-collapsed", willCollapse);
      var hdr = sec.querySelector(".acc-header");
      if (hdr) {
        hdr.setAttribute("aria-expanded", willCollapse ? "false" : "true");
      }
      if (typeof onToggleSection === "function") {
        onToggleSection(sec.getAttribute("data-acc") || "", !willCollapse);
      }
    }

    asideEl.addEventListener("click", function (e) {
      var hdr = e.target && e.target.closest ? e.target.closest(".acc-header") : null;
      if (!hdr) return;
      if (e.target.closest(".mini-actions")) return;
      toggleSec(hdr.closest(".acc-section"));
    });

    asideEl.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var hdr = e.target;
      if (!hdr || !hdr.classList || !hdr.classList.contains("acc-header")) return;
      e.preventDefault();
      toggleSec(hdr.closest(".acc-section"));
    });
  }

  // ==================== 스위트 네비게이션 및 로컬 file:// 보정 ====================
  function initSuiteNavigation(options) {
    var opts = options || {};
    var modalEl = opts.modalEl;
    var cancelBtn = opts.cancelBtn;
    var proceedBtn = opts.proceedBtn;
    var hasUnsavedWork = opts.hasUnsavedWork || function () { return false; };
    var pendingNavHref = null;
    var allowUnloadNavigation = false;

    function resolveSuiteHref(rawHref) {
      if (!rawHref) return rawHref;
      if (window.location.protocol === "file:" && !/\.html?($|[?#])/i.test(rawHref)) {
        return rawHref + ".html";
      }
      return rawHref;
    }

    if (window.location.protocol === "file:") {
      var navLinks = document.querySelectorAll("a.suite-nav-link[href]");
      for (var n = 0; n < navLinks.length; n += 1) {
        var curHref = navLinks[n].getAttribute("href");
        var fixedHref = resolveSuiteHref(curHref);
        if (fixedHref !== curHref) {
          navLinks[n].setAttribute("href", fixedHref);
        }
      }
    }

    function openModal(targetHref) {
      if (!modalEl) {
        allowUnloadNavigation = true;
        window.location.href = targetHref;
        return;
      }
      pendingNavHref = targetHref;
      modalEl.classList.remove("hidden");
      if (proceedBtn) proceedBtn.focus();
    }

    function closeModal() {
      pendingNavHref = null;
      if (modalEl) modalEl.classList.add("hidden");
    }

    document.addEventListener("click", function (e) {
      var navLink = e.target && e.target.closest ? e.target.closest("a.suite-nav-link") : null;
      if (!navLink) return;
      if (navLink.classList.contains("active") || navLink.getAttribute("aria-current") === "page") {
        e.preventDefault();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      var rawHref = navLink.getAttribute("href");
      var targetHref = resolveSuiteHref(rawHref);

      if (!hasUnsavedWork()) {
        if (targetHref !== rawHref) {
          e.preventDefault();
          window.location.href = targetHref;
        }
        return;
      }

      e.preventDefault();
      openModal(targetHref);
    });

    if (cancelBtn) cancelBtn.addEventListener("click", closeModal);
    if (proceedBtn) {
      proceedBtn.addEventListener("click", function () {
        var target = pendingNavHref;
        closeModal();
        if (target) {
          allowUnloadNavigation = true;
          window.location.href = target;
        }
      });
    }
    if (modalEl) {
      modalEl.addEventListener("click", function (e) {
        if (e.target === modalEl) closeModal();
      });
    }

    window.addEventListener(
      "keydown",
      function (e) {
        if (!modalEl || modalEl.classList.contains("hidden")) return;
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopImmediatePropagation();
          closeModal();
        } else if (e.key === "Enter" && proceedBtn) {
          e.preventDefault();
          e.stopImmediatePropagation();
          proceedBtn.click();
        }
      },
      true
    );

    window.addEventListener("beforeunload", function (e) {
      if (!allowUnloadNavigation && hasUnsavedWork()) {
        e.preventDefault();
        e.returnValue = "";
      }
    });
  }

  // ==================== CRC32 ====================
  var CRC32_TABLE = null;

  function ensureCrc32Table() {
    if (!CRC32_TABLE) {
      CRC32_TABLE = new Uint32Array(256);
      for (var n = 0; n < 256; n += 1) {
        var c = n;
        for (var k = 0; k < 8; k += 1) {
          c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        }
        CRC32_TABLE[n] = c >>> 0;
      }
    }
    return CRC32_TABLE;
  }

  function computeCrc32Bytes(dataBytes) {
    var table = ensureCrc32Table();
    var crc = 0xffffffff;
    for (var i = 0; i < dataBytes.length; i += 1) {
      crc = table[(crc ^ dataBytes[i]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  function computePngChunkCrc(typeBytes, dataBytes) {
    var table = ensureCrc32Table();
    var crc = 0xffffffff;
    for (var i = 0; i < 4; i += 1) {
      crc = table[(crc ^ typeBytes[i]) & 0xff] ^ (crc >>> 8);
    }
    for (var j = 0; j < dataBytes.length; j += 1) {
      crc = table[(crc ^ dataBytes[j]) & 0xff] ^ (crc >>> 8);
    }
    return (crc ^ 0xffffffff) >>> 0;
  }

  // ==================== 이미지 메타데이터 감지 및 무손실 제거 ====================
  var PNG_SAFE_ANCILLARY = {
    tRNS: true,
    gAMA: true,
    cHRM: true,
    sRGB: true,
    iCCP: true,
    cICP: true,
    mDCV: true,
    cLLI: true,
    sBIT: true,
    bKGD: true,
    pHYs: true,
    acTL: true,
    fcTL: true,
    fdAT: true,
  };

  var WEBP_SAFE_CHUNKS = {
    "VP8 ": true,
    VP8L: true,
    VP8X: true,
    ALPH: true,
    ANIM: true,
    ANMF: true,
    ICCP: true,
  };

  function asciiEquals(bytes, offset, str) {
    if (offset < 0 || offset + str.length > bytes.length) return false;
    for (var i = 0; i < str.length; i += 1) {
      if (bytes[offset + i] !== str.charCodeAt(i)) return false;
    }
    return true;
  }

  function readAscii(bytes, offset, length) {
    var out = "";
    var end = Math.min(bytes.length, offset + length);
    for (var i = offset; i < end; i += 1) {
      out += String.fromCharCode(bytes[i]);
    }
    return out;
  }

  function pushUniqueTag(list, tag) {
    if (tag && list.indexOf(tag) === -1) {
      list.push(tag);
    }
  }

  function hasNonPaddingTrailingBytes(bytes, startOffset) {
    if (startOffset >= bytes.length) return false;
    for (var i = startOffset; i < bytes.length; i += 1) {
      if (bytes[i] !== 0x00) return true;
    }
    return bytes.length - startOffset > 16;
  }

  function hasAsciiSubsequence(bytes, needle) {
    var nLen = needle.length;
    if (nLen === 0 || bytes.length < nLen) return false;
    var first = needle.charCodeAt(0);
    var maxPos = bytes.length - nLen;
    for (var i = 0; i <= maxPos; i += 1) {
      if (bytes[i] === first && asciiEquals(bytes, i, needle)) {
        return true;
      }
    }
    return false;
  }

  function concatByteSlices(slices, totalLength) {
    var out = new Uint8Array(totalLength);
    var offset = 0;
    for (var i = 0; i < slices.length; i += 1) {
      out.set(slices[i], offset);
      offset += slices[i].length;
    }
    return out;
  }

  function parseExifOrientation(bytes, offset, byteLength) {
    if (byteLength < 8 || offset < 0 || offset + byteLength > bytes.length) return 1;
    if (byteLength >= 14 && asciiEquals(bytes, offset, "Exif\x00\x00")) {
      offset += 6;
      byteLength -= 6;
    }
    var littleEndian;
    if (bytes[offset] === 0x49 && bytes[offset + 1] === 0x49) {
      littleEndian = true;
    } else if (bytes[offset] === 0x4d && bytes[offset + 1] === 0x4d) {
      littleEndian = false;
    } else {
      return 1;
    }

    var view = new DataView(bytes.buffer, bytes.byteOffset + offset, byteLength);
    if (view.getUint16(2, littleEndian) !== 0x002a) return 1;
    var ifd0Offset = view.getUint32(4, littleEndian);
    if (ifd0Offset < 8 || ifd0Offset + 2 > byteLength) return 1;

    var numEntries = view.getUint16(ifd0Offset, littleEndian);
    for (var i = 0; i < numEntries; i += 1) {
      var entryOffset = ifd0Offset + 2 + i * 12;
      if (entryOffset + 12 > byteLength) break;
      if (view.getUint16(entryOffset, littleEndian) === 0x0112) {
        var fieldType = view.getUint16(entryOffset + 2, littleEndian);
        var val = fieldType === 4 ? view.getUint32(entryOffset + 8, littleEndian) : view.getUint16(entryOffset + 8, littleEndian);
        return val >= 1 && val <= 8 ? val : 1;
      }
    }
    return 1;
  }

  function inspectPngTextPayload(bytes, dataOffset, dataLen, chunkType) {
    var maxKey = Math.min(dataOffset + dataLen, dataOffset + 80);
    var nulPos = -1;
    for (var i = dataOffset; i < maxKey; i += 1) {
      if (bytes[i] === 0x00) {
        nulPos = i;
        break;
      }
    }
    var keyword = nulPos > dataOffset ? readAscii(bytes, dataOffset, nulPos - dataOffset) : "";
    var previewVal = "";
    if (chunkType === "tEXt" && nulPos >= dataOffset) {
      var valStart = nulPos + 1;
      var valLen = Math.min(140, dataOffset + dataLen - valStart);
      if (valLen > 0 && typeof TextDecoder !== "undefined") {
        try {
          previewVal = new TextDecoder("utf-8").decode(bytes.subarray(valStart, valStart + valLen)).replace(/\s+/g, " ").trim();
        } catch (_) {}
      }
    }
    return {
      keyword: keyword,
      previewVal: previewVal,
      isXmp: keyword === "XML:com.adobe.xmp",
    };
  }

  function stripPngMetadata(bytes) {
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var kept = [bytes.subarray(0, 8)];
    var totalLen = 8;
    var pos = 8;
    var sawIend = false;
    var malformed = false;
    var strippedCount = 0;
    var orientation = 1;
    var tags = [];
    var details = [];

    while (pos < bytes.length) {
      if (pos + 12 > bytes.length) {
        malformed = true;
        break;
      }
      var chunkLen = view.getUint32(pos, false);
      var chunkTotal = 12 + chunkLen;
      if (chunkLen > 0x7fffffff || pos + chunkTotal > bytes.length) {
        malformed = true;
        break;
      }

      var type = readAscii(bytes, pos + 4, 4);
      var isCritical = (bytes[pos + 4] & 0x20) === 0;

      if (isCritical || PNG_SAFE_ANCILLARY[type]) {
        kept.push(bytes.subarray(pos, pos + chunkTotal));
        totalLen += chunkTotal;
      } else {
        strippedCount += 1;
        if (type === "eXIf") {
          pushUniqueTag(tags, "EXIF");
          details.push("PNG eXIf 청크 제거 (" + chunkLen.toLocaleString() + " B)");
          var ori = parseExifOrientation(bytes, pos + 8, chunkLen);
          if (ori > 1) orientation = ori;
        } else if (type === "tEXt" || type === "zTXt" || type === "iTXt") {
          var info = inspectPngTextPayload(bytes, pos + 8, chunkLen, type);
          pushUniqueTag(tags, info.isXmp ? "XMP" : "텍스트 메타");
          var keyLabel = info.keyword ? "[" + info.keyword + "]" : "(키워드 없음)";
          var snippet = info.previewVal ? " → " + (info.previewVal.length >= 140 ? info.previewVal.slice(0, 140) + "…" : info.previewVal) : "";
          details.push("PNG " + type + " " + keyLabel + " 제거 (" + chunkLen.toLocaleString() + " B)" + snippet);
        } else if (type === "caBX" || type === "jumb" || type === "c2pa") {
          pushUniqueTag(tags, "C2PA");
          details.push("PNG C2PA(" + type + ") 서명 청크 제거 (" + chunkLen.toLocaleString() + " B)");
        } else if (type === "tIME") {
          pushUniqueTag(tags, "수정시각");
          details.push("PNG tIME 타임스탬프 청크 제거");
        } else {
          pushUniqueTag(tags, "메타 청크");
          details.push("PNG " + type + " 보조 청크 제거 (" + chunkLen.toLocaleString() + " B)");
        }
      }

      pos += chunkTotal;
      if (type === "IEND") {
        sawIend = true;
        if (hasNonPaddingTrailingBytes(bytes, pos)) {
          strippedCount += 1;
          pushUniqueTag(tags, "첨부 데이터");
          details.push("IEND 이후 후행 데이터 제거 (" + (bytes.length - pos).toLocaleString() + " B)");
        }
        break;
      }
    }

    if (malformed || !sawIend) {
      return {
        changed: false,
        needsCanvasStrip: strippedCount > 0,
        bytes: bytes,
        mimeType: "image/png",
        orientation: orientation,
        tags: tags,
        details: details,
        removedBytes: 0,
      };
    }

    if (strippedCount === 0) {
      return {
        changed: false,
        needsCanvasStrip: false,
        bytes: bytes,
        mimeType: "image/png",
        orientation: 1,
        tags: [],
        details: [],
        removedBytes: 0,
      };
    }

    var cleanBytes = concatByteSlices(kept, totalLen);
    return {
      changed: true,
      needsCanvasStrip: false,
      bytes: cleanBytes,
      mimeType: "image/png",
      orientation: orientation,
      tags: tags,
      details: details,
      removedBytes: Math.max(0, bytes.length - cleanBytes.length),
    };
  }

  function stripJpegMetadata(bytes) {
    var kept = [bytes.subarray(0, 2)];
    var totalLen = 2;
    var pos = 2;
    var sawSos = false;
    var sawEoi = false;
    var malformed = false;
    var strippedCount = 0;
    var orientation = 1;
    var tags = [];
    var details = [];

    while (pos < bytes.length) {
      if (bytes[pos] !== 0xff) {
        malformed = true;
        break;
      }
      while (pos < bytes.length && bytes[pos] === 0xff) {
        pos += 1;
      }
      if (pos >= bytes.length) {
        malformed = true;
        break;
      }

      var marker = bytes[pos];
      var markerStart = pos - 1;
      pos += 1;

      if (marker === 0xd9) {
        kept.push(bytes.subarray(markerStart, pos));
        totalLen += 2;
        sawEoi = true;
        if (hasNonPaddingTrailingBytes(bytes, pos)) {
          strippedCount += 1;
          pushUniqueTag(tags, "첨부 데이터");
          details.push("JPEG EOI 이후 후행 데이터 제거 (" + (bytes.length - pos).toLocaleString() + " B)");
        }
        break;
      }

      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
        kept.push(bytes.subarray(markerStart, pos));
        totalLen += 2;
        continue;
      }

      if (pos + 2 > bytes.length) {
        malformed = true;
        break;
      }
      var segLen = (bytes[pos] << 8) | bytes[pos + 1];
      if (segLen < 2 || pos + segLen > bytes.length) {
        malformed = true;
        break;
      }

      var payloadStart = pos + 2;
      var payloadLen = segLen - 2;
      var segEnd = pos + segLen;

      if (marker === 0xda) {
        sawSos = true;
        var scanPos = segEnd;
        var foundNextMarker = false;
        while (scanPos < bytes.length) {
          if (bytes[scanPos] !== 0xff) {
            scanPos += 1;
            continue;
          }
          var ffStart = scanPos;
          while (scanPos < bytes.length && bytes[scanPos] === 0xff) {
            scanPos += 1;
          }
          if (scanPos >= bytes.length) break;
          var nextByte = bytes[scanPos];
          if (nextByte === 0x00 || (nextByte >= 0xd0 && nextByte <= 0xd7)) {
            scanPos += 1;
            continue;
          }
          scanPos = ffStart;
          foundNextMarker = true;
          break;
        }
        if (!foundNextMarker) {
          malformed = true;
          break;
        }
        kept.push(bytes.subarray(markerStart, scanPos));
        totalLen += scanPos - markerStart;
        pos = scanPos;
        continue;
      }

      var shouldStrip = false;
      if (marker === 0xfe) {
        shouldStrip = true;
        pushUniqueTag(tags, "주석(COM)");
        details.push("JPEG COM 주석 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
      } else if (marker === 0xe0) {
        if (payloadLen >= 5 && asciiEquals(bytes, payloadStart, "JFXX\x00")) {
          shouldStrip = true;
          pushUniqueTag(tags, "썸네일");
          details.push("JPEG JFXX 썸네일 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
        }
      } else if (marker === 0xe1) {
        shouldStrip = true;
        if (payloadLen >= 6 && asciiEquals(bytes, payloadStart, "Exif\x00\x00")) {
          pushUniqueTag(tags, "EXIF");
          details.push("JPEG APP1 EXIF 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
          var ori = parseExifOrientation(bytes, payloadStart, payloadLen);
          if (ori > 1) orientation = ori;
        } else if (asciiEquals(bytes, payloadStart, "http://ns.adobe.com/xap/") || asciiEquals(bytes, payloadStart, "http://ns.adobe.com/xmp/")) {
          pushUniqueTag(tags, "XMP");
          details.push("JPEG APP1 XMP 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
        } else {
          pushUniqueTag(tags, "APP1 메타");
          details.push("JPEG APP1 메타 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
        }
      } else if (marker === 0xe2) {
        if (!(payloadLen >= 12 && asciiEquals(bytes, payloadStart, "ICC_PROFILE\x00"))) {
          shouldStrip = true;
          pushUniqueTag(tags, "메타");
          details.push("JPEG APP2 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
        }
      } else if (marker === 0xeb) {
        shouldStrip = true;
        pushUniqueTag(tags, "C2PA");
        details.push("JPEG APP11 C2PA 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
      } else if (marker === 0xed) {
        shouldStrip = true;
        pushUniqueTag(tags, "IPTC");
        details.push("JPEG APP13 Photoshop/IPTC 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
      } else if (marker === 0xee) {
        if (!(payloadLen >= 5 && asciiEquals(bytes, payloadStart, "Adobe"))) {
          shouldStrip = true;
          pushUniqueTag(tags, "메타");
          details.push("JPEG APP14 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
        }
      } else if (marker >= 0xe3 && marker <= 0xef) {
        shouldStrip = true;
        pushUniqueTag(tags, "메타");
        details.push("JPEG APP" + (marker - 0xe0) + " 세그먼트 제거 (" + payloadLen.toLocaleString() + " B)");
      }

      if (shouldStrip) {
        strippedCount += 1;
      } else {
        kept.push(bytes.subarray(markerStart, segEnd));
        totalLen += segEnd - markerStart;
      }
      pos = segEnd;
    }

    if (malformed || !sawSos || !sawEoi) {
      return {
        changed: false,
        needsCanvasStrip: strippedCount > 0,
        bytes: bytes,
        mimeType: "image/jpeg",
        orientation: orientation,
        tags: tags,
        details: details,
        removedBytes: 0,
      };
    }

    if (strippedCount === 0) {
      return {
        changed: false,
        needsCanvasStrip: false,
        bytes: bytes,
        mimeType: "image/jpeg",
        orientation: 1,
        tags: [],
        details: [],
        removedBytes: 0,
      };
    }

    var cleanBytes = concatByteSlices(kept, totalLen);
    return {
      changed: true,
      needsCanvasStrip: false,
      bytes: cleanBytes,
      mimeType: "image/jpeg",
      orientation: orientation,
      tags: tags,
      details: details,
      removedBytes: Math.max(0, bytes.length - cleanBytes.length),
    };
  }

  function stripWebpMetadata(bytes) {
    var view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var riffSize = view.getUint32(4, true);
    var limit = Math.min(bytes.length, 8 + riffSize);
    var chunks = [];
    var pos = 12;
    var malformed = false;
    var hasImageChunk = false;
    var strippedCount = 0;
    var orientation = 1;
    var tags = [];
    var details = [];

    if (hasNonPaddingTrailingBytes(bytes, limit)) {
      strippedCount += 1;
      pushUniqueTag(tags, "첨부 데이터");
      details.push("WebP RIFF 이후 후행 데이터 제거 (" + (bytes.length - limit).toLocaleString() + " B)");
    }

    while (pos < limit) {
      if (pos + 8 > limit) {
        malformed = true;
        break;
      }
      var fourCC = readAscii(bytes, pos, 4);
      var chunkSize = view.getUint32(pos + 4, true);
      var paddedSize = chunkSize + (chunkSize & 1);
      var chunkEnd = pos + 8 + paddedSize;

      if (chunkEnd > limit) {
        if (pos + 8 + chunkSize === limit) {
          chunkEnd = limit;
        } else {
          malformed = true;
          break;
        }
      }

      if (WEBP_SAFE_CHUNKS[fourCC]) {
        if (fourCC === "VP8 " || fourCC === "VP8L" || fourCC === "ANMF") {
          hasImageChunk = true;
        }
        chunks.push({
          fourCC: fourCC,
          start: pos,
          chunkSize: chunkSize,
          paddedSize: paddedSize,
        });
      } else {
        strippedCount += 1;
        if (fourCC === "EXIF") {
          pushUniqueTag(tags, "EXIF");
          details.push("WebP EXIF 청크 제거 (" + chunkSize.toLocaleString() + " B)");
          var ori = parseExifOrientation(bytes, pos + 8, chunkSize);
          if (ori > 1) orientation = ori;
        } else if (fourCC === "XMP ") {
          pushUniqueTag(tags, "XMP");
          details.push("WebP XMP 청크 제거 (" + chunkSize.toLocaleString() + " B)");
        } else if (fourCC === "C2PA" || fourCC === "JUMB") {
          pushUniqueTag(tags, "C2PA");
          details.push("WebP C2PA(" + fourCC.trim() + ") 청크 제거 (" + chunkSize.toLocaleString() + " B)");
        } else {
          pushUniqueTag(tags, "메타 청크");
          details.push("WebP " + fourCC.trim() + " 청크 제거 (" + chunkSize.toLocaleString() + " B)");
        }
      }
      pos = chunkEnd;
    }

    if (malformed || !hasImageChunk) {
      return {
        changed: false,
        needsCanvasStrip: strippedCount > 0,
        bytes: bytes,
        mimeType: "image/webp",
        orientation: orientation,
        tags: tags,
        details: details,
        removedBytes: 0,
      };
    }

    if (strippedCount === 0) {
      return {
        changed: false,
        needsCanvasStrip: false,
        bytes: bytes,
        mimeType: "image/webp",
        orientation: 1,
        tags: [],
        details: [],
        removedBytes: 0,
      };
    }

    var newRiffPayload = 4;
    for (var i = 0; i < chunks.length; i += 1) {
      newRiffPayload += 8 + chunks[i].paddedSize;
    }

    var cleanBytes = new Uint8Array(8 + newRiffPayload);
    cleanBytes.set(bytes.subarray(0, 12), 0);
    var outView = new DataView(cleanBytes.buffer);
    outView.setUint32(4, newRiffPayload, true);

    var writePos = 12;
    for (var c = 0; c < chunks.length; c += 1) {
      var ck = chunks[c];
      var copyLen = Math.min(8 + ck.chunkSize, bytes.length - ck.start);
      cleanBytes.set(bytes.subarray(ck.start, ck.start + copyLen), writePos);
      if (ck.fourCC === "VP8X" && ck.chunkSize >= 10) {
        cleanBytes[writePos + 8] &= ~(0x08 | 0x04);
      }
      writePos += 8 + ck.paddedSize;
    }

    return {
      changed: true,
      needsCanvasStrip: false,
      bytes: cleanBytes,
      mimeType: "image/webp",
      orientation: orientation,
      tags: tags,
      details: details,
      removedBytes: Math.max(0, bytes.length - cleanBytes.length),
    };
  }

  function skipGifSubBlocks(bytes, startPos) {
    var p = startPos;
    while (p < bytes.length) {
      var blockSize = bytes[p];
      p += 1;
      if (blockSize === 0) return p;
      p += blockSize;
    }
    return -1;
  }

  function findGifXmpEnd(bytes, startPos) {
    var maxStart = bytes.length - 258;
    for (var t = startPos; t <= maxStart; t += 1) {
      if (bytes[t] === 0x01 && bytes[t + 1] === 0xff && bytes[t + 256] === 0x00 && bytes[t + 257] === 0x00) {
        var validTrailer = true;
        for (var k = 2; k <= 255; k += 1) {
          if (bytes[t + k] !== 256 - k) {
            validTrailer = false;
            break;
          }
        }
        if (validTrailer) return t + 258;
      }
    }
    return skipGifSubBlocks(bytes, startPos);
  }

  function stripGifMetadata(bytes) {
    if (bytes.length < 14) {
      return { changed: false, needsCanvasStrip: false, bytes: bytes, mimeType: "image/gif", orientation: 1, tags: [], details: [], removedBytes: 0 };
    }

    var gctFlag = (bytes[10] & 0x80) !== 0;
    var gctSize = gctFlag ? 3 * (1 << ((bytes[10] & 0x07) + 1)) : 0;
    var headerEnd = 13 + gctSize;
    if (headerEnd > bytes.length) {
      return { changed: false, needsCanvasStrip: false, bytes: bytes, mimeType: "image/gif", orientation: 1, tags: [], details: [], removedBytes: 0 };
    }

    var kept = [bytes.subarray(0, headerEnd)];
    var totalLen = headerEnd;
    var pos = headerEnd;
    var sawTrailer = false;
    var malformed = false;
    var strippedCount = 0;
    var tags = [];
    var details = [];

    while (pos < bytes.length) {
      var intro = bytes[pos];
      if (intro === 0x3b) {
        kept.push(bytes.subarray(pos, pos + 1));
        totalLen += 1;
        sawTrailer = true;
        if (hasNonPaddingTrailingBytes(bytes, pos + 1)) {
          strippedCount += 1;
          pushUniqueTag(tags, "첨부 데이터");
          details.push("GIF 트레일러 이후 후행 데이터 제거");
        }
        break;
      }

      if (intro === 0x2c) {
        if (pos + 10 > bytes.length) {
          malformed = true;
          break;
        }
        var lctFlag = (bytes[pos + 9] & 0x80) !== 0;
        var lctSize = lctFlag ? 3 * (1 << ((bytes[pos + 9] & 0x07) + 1)) : 0;
        var lzwStart = pos + 10 + lctSize + 1;
        if (lzwStart > bytes.length) {
          malformed = true;
          break;
        }
        var imgEnd = skipGifSubBlocks(bytes, lzwStart);
        if (imgEnd < 0 || imgEnd > bytes.length) {
          malformed = true;
          break;
        }
        kept.push(bytes.subarray(pos, imgEnd));
        totalLen += imgEnd - pos;
        pos = imgEnd;
        continue;
      }

      if (intro === 0x21) {
        if (pos + 2 > bytes.length) {
          malformed = true;
          break;
        }
        var label = bytes[pos + 1];
        if (label === 0xfe) {
          var commentEnd = skipGifSubBlocks(bytes, pos + 2);
          if (commentEnd < 0 || commentEnd > bytes.length) {
            malformed = true;
            break;
          }
          strippedCount += 1;
          pushUniqueTag(tags, "주석");
          details.push("GIF 주석 확장 블록 제거");
          pos = commentEnd;
          continue;
        }

        if (label === 0xff && pos + 14 <= bytes.length && bytes[pos + 2] === 0x0b && asciiEquals(bytes, pos + 3, "XMP DataXMP")) {
          var xmpEnd = findGifXmpEnd(bytes, pos + 14);
          if (xmpEnd < 0 || xmpEnd > bytes.length) {
            malformed = true;
            break;
          }
          strippedCount += 1;
          pushUniqueTag(tags, "XMP");
          details.push("GIF XMP 확장 블록 제거");
          pos = xmpEnd;
          continue;
        }

        var extEnd = skipGifSubBlocks(bytes, pos + 2);
        if (extEnd < 0 || extEnd > bytes.length) {
          malformed = true;
          break;
        }
        kept.push(bytes.subarray(pos, extEnd));
        totalLen += extEnd - pos;
        pos = extEnd;
        continue;
      }

      malformed = true;
      break;
    }

    if (malformed || !sawTrailer || strippedCount === 0) {
      return {
        changed: false,
        needsCanvasStrip: malformed && strippedCount > 0,
        bytes: bytes,
        mimeType: "image/gif",
        orientation: 1,
        tags: strippedCount > 0 ? tags : [],
        details: strippedCount > 0 ? details : [],
        removedBytes: 0,
      };
    }

    var cleanBytes = concatByteSlices(kept, totalLen);
    return {
      changed: true,
      needsCanvasStrip: false,
      bytes: cleanBytes,
      mimeType: "image/gif",
      orientation: 1,
      tags: tags,
      details: details,
      removedBytes: Math.max(0, bytes.length - cleanBytes.length),
    };
  }

  function stripSvgMetadata(bytes) {
    if (typeof TextDecoder === "undefined" || typeof TextEncoder === "undefined") {
      return null;
    }
    var text = new TextDecoder("utf-8").decode(bytes);
    if (text.indexOf("<svg") === -1) return null;

    var tags = [];
    var details = [];
    var cleaned = text;
    var xpacketRe = /<\?xpacket\b[\s\S]*?<\?xpacket\s+end=["'][^"']*["']\s*\?>/gi;
    if (xpacketRe.test(cleaned)) {
      cleaned = cleaned.replace(xpacketRe, "");
      pushUniqueTag(tags, "XMP");
      details.push("SVG xpacket XMP 블록 제거");
    }
    var xmpRe = /<(?:x:xmpmeta|rdf:RDF)\b[\s\S]*?<\/(?:x:xmpmeta|rdf:RDF)>/gi;
    if (xmpRe.test(cleaned)) {
      cleaned = cleaned.replace(xmpRe, "");
      pushUniqueTag(tags, "XMP");
      details.push("SVG RDF/XMP 블록 제거");
    }
    var metaRe = /<metadata\b[\s\S]*?<\/metadata>/gi;
    if (metaRe.test(cleaned)) {
      cleaned = cleaned.replace(metaRe, "");
      if (tags.length === 0) pushUniqueTag(tags, "메타");
      details.push("SVG <metadata> 노드 제거");
    }

    if (cleaned === text) {
      return { changed: false, needsCanvasStrip: false, bytes: bytes, mimeType: "image/svg+xml", orientation: 1, tags: [], details: [], removedBytes: 0 };
    }

    var cleanBytes = new TextEncoder().encode(cleaned);
    return {
      changed: true,
      needsCanvasStrip: false,
      bytes: cleanBytes,
      mimeType: "image/svg+xml",
      orientation: 1,
      tags: tags,
      details: details,
      removedBytes: Math.max(0, bytes.length - cleanBytes.length),
    };
  }

  function stripImageMetadataBuffer(arrayBuffer, mimeType, fileName) {
    var bytes = new Uint8Array(arrayBuffer);

    if (bytes.length >= 33 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) {
      return stripPngMetadata(bytes);
    }
    if (bytes.length >= 4 && bytes[0] === 0xff && bytes[1] === 0xd8) {
      return stripJpegMetadata(bytes);
    }
    if (bytes.length >= 20 && asciiEquals(bytes, 0, "RIFF") && asciiEquals(bytes, 8, "WEBP")) {
      return stripWebpMetadata(bytes);
    }
    if (bytes.length >= 14 && (asciiEquals(bytes, 0, "GIF87a") || asciiEquals(bytes, 0, "GIF89a"))) {
      return stripGifMetadata(bytes);
    }
    if ((mimeType && mimeType.indexOf("svg") !== -1) || (fileName && /\.svg$/i.test(fileName))) {
      var svgRes = stripSvgMetadata(bytes);
      if (svgRes) return svgRes;
    }

    var fallbackTags = [];
    var fallbackDetails = [];
    if (hasAsciiSubsequence(bytes, "Exif\x00")) {
      pushUniqueTag(fallbackTags, "EXIF");
      fallbackDetails.push("컨테이너 내 EXIF 블록 감지");
    }
    if (hasAsciiSubsequence(bytes, "http://ns.adobe.com/xap/1.0/") || hasAsciiSubsequence(bytes, "<x:xmpmeta")) {
      pushUniqueTag(fallbackTags, "XMP");
      fallbackDetails.push("컨테이너 내 XMP 블록 감지");
    }
    if (hasAsciiSubsequence(bytes, "urn:c2pa")) {
      pushUniqueTag(fallbackTags, "C2PA");
      fallbackDetails.push("컨테이너 내 C2PA 블록 감지");
    }

    return {
      changed: false,
      needsCanvasStrip: fallbackTags.length > 0,
      bytes: bytes,
      mimeType: mimeType || "image/png",
      orientation: 1,
      tags: fallbackTags,
      details: fallbackDetails,
      removedBytes: 0,
    };
  }

  async function ensureCleanExportBlob(blob) {
    if (!blob || typeof blob.arrayBuffer !== "function") return blob;
    try {
      var buf = await blob.arrayBuffer();
      var stripped = stripImageMetadataBuffer(buf, blob.type, "");
      if (stripped.changed) {
        return new Blob([stripped.bytes], { type: stripped.mimeType || blob.type });
      }
    } catch (_) {}
    return blob;
  }

  // ==================== 스텔스 픽셀(Alpha/RGB LSB) 감지 및 무손실 제거 ====================
  function getStealthProbeSize(fullW, fullH) {
    var needCols = Math.ceil(152 / Math.max(1, fullH));
    var needRows = Math.ceil(152 / Math.max(1, fullW));
    return {
      probeW: Math.min(fullW, Math.max(needCols, Math.min(fullW, 152))),
      probeH: Math.min(fullH, Math.max(needRows, Math.min(fullH, 152))),
    };
  }

  function getStealthPixelOffset(k, order, fullW, fullH, strideW) {
    var x;
    var y;
    if (order === "col") {
      x = Math.floor(k / fullH);
      y = k % fullH;
    } else {
      y = Math.floor(k / fullW);
      x = k % fullW;
    }
    if (x >= strideW) return -1;
    return (y * strideW + x) * 4;
  }

  function detectStealthInRgba(data, fullW, fullH, strideW) {
    var totalPixels = fullW * fullH;
    var detections = [];
    var orders = ["col", "row"];

    for (var o = 0; o < orders.length; o += 1) {
      var order = orders[o];

      if (totalPixels >= 152) {
        var sigA = "";
        var validA = true;
        for (var byteIdx = 0; byteIdx < 15; byteIdx += 1) {
          var codeA = 0;
          for (var bit = 0; bit < 8; bit += 1) {
            var offA = getStealthPixelOffset(byteIdx * 8 + bit, order, fullW, fullH, strideW);
            if (offA < 0 || offA + 3 >= data.length) {
              validA = false;
              break;
            }
            codeA = (codeA << 1) | (data[offA + 3] & 1);
          }
          if (!validA) break;
          sigA += String.fromCharCode(codeA);
        }

        if (validA && (sigA === "stealth_pngcomp" || sigA === "stealth_pnginfo")) {
          var lenA = 0;
          for (var lb = 0; lb < 32; lb += 1) {
            var lOffA = getStealthPixelOffset(120 + lb, order, fullW, fullH, strideW);
            if (lOffA < 0 || lOffA + 3 >= data.length) {
              validA = false;
              break;
            }
            lenA = lenA * 2 + (data[lOffA + 3] & 1);
          }
          if (validA) {
            detections.push({
              mode: "alpha",
              order: order,
              signature: sigA,
              paramBitLen: lenA,
            });
          }
        }
      }

      if (totalPixels * 3 >= 152) {
        var sigRgb = "";
        var validRgb = true;
        for (var rByte = 0; rByte < 15; rByte += 1) {
          var codeRgb = 0;
          for (var rBit = 0; rBit < 8; rBit += 1) {
            var bitPos = rByte * 8 + rBit;
            var pxIdx = Math.floor(bitPos / 3);
            var ch = bitPos % 3;
            var offRgb = getStealthPixelOffset(pxIdx, order, fullW, fullH, strideW);
            if (offRgb < 0 || offRgb + ch >= data.length) {
              validRgb = false;
              break;
            }
            codeRgb = (codeRgb << 1) | (data[offRgb + ch] & 1);
          }
          if (!validRgb) break;
          sigRgb += String.fromCharCode(codeRgb);
        }

        if (validRgb && (sigRgb === "stealth_rgbcomp" || sigRgb === "stealth_rgbinfo")) {
          var lenRgb = 0;
          for (var rlb = 0; rlb < 32; rlb += 1) {
            var lBitPos = 120 + rlb;
            var lPxIdx = Math.floor(lBitPos / 3);
            var lCh = lBitPos % 3;
            var lOffRgb = getStealthPixelOffset(lPxIdx, order, fullW, fullH, strideW);
            if (lOffRgb < 0 || lOffRgb + lCh >= data.length) {
              validRgb = false;
              break;
            }
            lenRgb = lenRgb * 2 + (data[lOffRgb + lCh] & 1);
          }
          if (validRgb) {
            detections.push({
              mode: "rgb",
              order: order,
              signature: sigRgb,
              paramBitLen: lenRgb,
            });
          }
        }
      }
    }

    return detections;
  }

  function wipeStealthInRgba(data, fullW, fullH, detections) {
    var totalPixels = fullW * fullH;
    var wipedAlphaAll = false;

    for (var d = 0; d < detections.length; d += 1) {
      var det = detections[d];
      if (det.mode === "alpha") {
        if (!wipedAlphaAll) {
          for (var p = 3; p < data.length; p += 4) {
            if (data[p] === 254) {
              data[p] = 255;
            }
          }
          wipedAlphaAll = true;
        }
        var alphaSpan = det.paramBitLen > 0 && det.paramBitLen <= totalPixels ? 152 + det.paramBitLen : Math.min(totalPixels, 8192);
        var alphaLimit = Math.min(totalPixels, alphaSpan);
        for (var k = 0; k < alphaLimit; k += 1) {
          var aOff = getStealthPixelOffset(k, det.order, fullW, fullH, fullW);
          if (aOff >= 0 && aOff + 3 < data.length && data[aOff + 3] > 0) {
            data[aOff + 3] |= 1;
          }
        }
      } else if (det.mode === "rgb") {
        var maxRgbBits = totalPixels * 3;
        var rgbSpan = det.paramBitLen > 0 && det.paramBitLen <= maxRgbBits ? 152 + det.paramBitLen : Math.min(maxRgbBits, 8192);
        var rgbLimit = Math.min(maxRgbBits, rgbSpan);
        for (var b = 0; b < rgbLimit; b += 1) {
          var px = Math.floor(b / 3);
          var ch = b % 3;
          var rOff = getStealthPixelOffset(px, det.order, fullW, fullH, fullW);
          if (rOff >= 0 && rOff + ch < data.length) {
            data[rOff + ch] &= 0xfe;
          }
        }
      }
    }
  }

  function cleanStealthOnCanvas(canvas) {
    var w = canvas.width;
    var h = canvas.height;
    if (w <= 0 || h <= 0) return [];
    var ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [];

    try {
      var probe = getStealthProbeSize(w, h);
      var probeData = ctx.getImageData(0, 0, probe.probeW, probe.probeH);
      var detections = detectStealthInRgba(probeData.data, w, h, probe.probeW);
      if (detections.length === 0) return [];

      var fullData = ctx.getImageData(0, 0, w, h);
      wipeStealthInRgba(fullData.data, w, h, detections);
      ctx.putImageData(fullData, 0, 0);
      return detections;
    } catch (_) {
      return [];
    }
  }

  function probeHtmlImageStealthDetections(img) {
    var w = img.naturalWidth;
    var h = img.naturalHeight;
    if (!w || !h) return [];
    if (w > MAX_CANVAS_SIDE || h > MAX_CANVAS_SIDE || w * h > MAX_CANVAS_AREA) return [];

    var probe = getStealthProbeSize(w, h);
    var probeCanvas = document.createElement("canvas");
    probeCanvas.width = probe.probeW;
    probeCanvas.height = probe.probeH;
    var pCtx = probeCanvas.getContext("2d", { willReadFrequently: true });
    if (!pCtx) return [];

    try {
      pCtx.imageSmoothingEnabled = false;
      pCtx.globalCompositeOperation = "copy";
      pCtx.drawImage(img, 0, 0, probe.probeW, probe.probeH, 0, 0, probe.probeW, probe.probeH);
      var imgData = pCtx.getImageData(0, 0, probe.probeW, probe.probeH);
      return detectStealthInRgba(imgData.data, w, h, probe.probeW);
    } catch (_) {
      return [];
    } finally {
      probeCanvas.width = 0;
      probeCanvas.height = 0;
    }
  }

  function paethPredictor(a, b, c) {
    var p = a + b - c;
    var pa = p >= a ? p - a : a - p;
    var pb = p >= b ? p - b : b - p;
    var pc = p >= c ? p - c : c - p;
    if (pa <= pb && pa <= pc) return a;
    return pb <= pc ? b : c;
  }

  async function runZlibStream(inputBytes, mode) {
    var stream = mode === "decompress" ? new DecompressionStream("deflate") : new CompressionStream("deflate");
    var writer = stream.writable.getWriter();
    var writePromise = writer.write(inputBytes).then(function () {
      return writer.close();
    });
    var bufPromise = new Response(stream.readable).arrayBuffer();
    var results = await Promise.all([bufPromise, writePromise]);
    return new Uint8Array(results[0]);
  }

  function unfilterPngRowRegion(scanRow, fType, prevRow, currRow, byteCount, bpp) {
    for (var x = 0; x < byteCount; x += 1) {
      var raw = scanRow[1 + x];
      var left = x >= bpp ? currRow[x - bpp] : 0;
      var up = prevRow ? prevRow[x] : 0;
      var upLeft = prevRow && x >= bpp ? prevRow[x - bpp] : 0;
      var val;
      if (fType === 0) val = raw;
      else if (fType === 1) val = (raw + left) & 0xff;
      else if (fType === 2) val = (raw + up) & 0xff;
      else if (fType === 3) val = (raw + ((left + up) >> 1)) & 0xff;
      else val = (raw + paethPredictor(left, up, upLeft)) & 0xff;
      currRow[x] = val;
    }
  }

  function writeAdaptiveFilteredPngRow(currRow, prevRow, outScan, outRowStart, rowBytes, bpp, scratchSub, scratchUp, scratchPaeth) {
    var scoreSub = 0;
    var scoreUp = 0;
    var scorePaeth = 0;

    for (var x = 0; x < rowBytes; x += 1) {
      var raw = currRow[x];
      var left = x >= bpp ? currRow[x - bpp] : 0;
      var up = prevRow ? prevRow[x] : 0;
      var upLeft = prevRow && x >= bpp ? prevRow[x - bpp] : 0;

      var vSub = (raw - left) & 0xff;
      scratchSub[x] = vSub;
      scoreSub += vSub < 128 ? vSub : 256 - vSub;

      var vUp = (raw - up) & 0xff;
      scratchUp[x] = vUp;
      scoreUp += vUp < 128 ? vUp : 256 - vUp;

      var vPaeth = (raw - paethPredictor(left, up, upLeft)) & 0xff;
      scratchPaeth[x] = vPaeth;
      scorePaeth += vPaeth < 128 ? vPaeth : 256 - vPaeth;
    }

    if (scorePaeth <= scoreSub && scorePaeth <= scoreUp) {
      outScan[outRowStart] = 4;
      outScan.set(scratchPaeth, outRowStart + 1);
    } else if (scoreSub <= scoreUp) {
      outScan[outRowStart] = 1;
      outScan.set(scratchSub, outRowStart + 1);
    } else {
      outScan[outRowStart] = 2;
      outScan.set(scratchUp, outRowStart + 1);
    }
  }

  async function stripPngPixelStealthBinary(pngBytes, options) {
    var fastFilter = Boolean(options && options.fastFilter);
    if (typeof DecompressionStream === "undefined" || typeof CompressionStream === "undefined" || typeof Response === "undefined" || pngBytes.length < 33) {
      return { checked: false, changed: false, bytes: pngBytes, detections: [] };
    }

    var view = new DataView(pngBytes.buffer, pngBytes.byteOffset, pngBytes.byteLength);
    if (readAscii(pngBytes, 12, 4) !== "IHDR" || view.getUint32(8, false) !== 13) {
      return { checked: false, changed: false, bytes: pngBytes, detections: [] };
    }

    var width = view.getUint32(16, false);
    var height = view.getUint32(20, false);
    var bitDepth = pngBytes[24];
    var colorType = pngBytes[25];
    var compression = pngBytes[26];
    var filterMethod = pngBytes[27];
    var interlace = pngBytes[28];

    if (!width || !height || bitDepth !== 8 || (colorType !== 6 && colorType !== 2) || compression !== 0 || filterMethod !== 0 || interlace !== 0 || width * height > MAX_CANVAS_AREA) {
      return { checked: false, changed: false, bytes: pngBytes, detections: [] };
    }

    var preChunks = [pngBytes.subarray(0, 8)];
    var preLen = 8;
    var idatParts = [];
    var idatTotal = 0;
    var postChunks = [];
    var postLen = 0;
    var seenIdat = false;
    var pos = 8;

    while (pos + 12 <= pngBytes.length) {
      var cLen = view.getUint32(pos, false);
      var cTotal = 12 + cLen;
      if (pos + cTotal > pngBytes.length) {
        return { checked: false, changed: false, bytes: pngBytes, detections: [] };
      }
      var cType = readAscii(pngBytes, pos + 4, 4);
      if (cType === "acTL" || cType === "fcTL" || cType === "fdAT") {
        return { checked: false, changed: false, bytes: pngBytes, detections: [] };
      }
      if (cType === "IDAT") {
        seenIdat = true;
        idatParts.push(pngBytes.subarray(pos + 8, pos + 8 + cLen));
        idatTotal += cLen;
      } else if (!seenIdat) {
        preChunks.push(pngBytes.subarray(pos, pos + cTotal));
        preLen += cTotal;
      } else {
        postChunks.push(pngBytes.subarray(pos, pos + cTotal));
        postLen += cTotal;
      }
      pos += cTotal;
      if (cType === "IEND") break;
    }

    if (idatTotal === 0) {
      return { checked: false, changed: false, bytes: pngBytes, detections: [] };
    }

    var bpp = colorType === 6 ? 4 : 3;
    var rowBytes = width * bpp;
    var strideScan = 1 + rowBytes;
    var expectedScanLen = height * strideScan;
    var probe = getStealthProbeSize(width, height);
    var probeRowBytes = probe.probeW * bpp;
    var probeScanNeed = probe.probeH * strideScan;
    var compressedIdat = idatParts.length === 1 ? idatParts[0] : concatByteSlices(idatParts, idatTotal);

    var scanChunks = [];
    var receivedLen = 0;
    var probeChecked = false;
    var detections = null;

    try {
      var ds = new DecompressionStream("deflate");
      var writer = ds.writable.getWriter();
      writer
        .write(compressedIdat)
        .then(function () {
          return writer.close();
        })
        .catch(function () {});

      var reader = ds.readable.getReader();
      while (true) {
        var step = await reader.read();
        if (step.value && step.value.byteLength > 0) {
          var chunkU8 = step.value instanceof Uint8Array ? step.value : new Uint8Array(step.value);
          scanChunks.push(chunkU8);
          receivedLen += chunkU8.byteLength;
        }

        if (!probeChecked && (receivedLen >= probeScanNeed || step.done)) {
          probeChecked = true;
          if (receivedLen < probeScanNeed) {
            reader.cancel().catch(function () {});
            return { checked: false, changed: false, bytes: pngBytes, detections: [] };
          }

          var probeScan = scanChunks.length === 1 ? scanChunks[0] : concatByteSlices(scanChunks, receivedLen);
          var probeRgba = new Uint8Array(probe.probeW * probe.probeH * 4);
          var pPrev = new Uint8Array(probeRowBytes);
          var pCurr = new Uint8Array(probeRowBytes);

          for (var py = 0; py < probe.probeH; py += 1) {
            var pRowOff = py * strideScan;
            var pfType = probeScan[pRowOff];
            if (pfType > 4) {
              reader.cancel().catch(function () {});
              return { checked: false, changed: false, bytes: pngBytes, detections: [] };
            }
            unfilterPngRowRegion(probeScan.subarray(pRowOff, pRowOff + 1 + probeRowBytes), pfType, py > 0 ? pPrev : null, pCurr, probeRowBytes, bpp);

            var pDstOff = py * probe.probeW * 4;
            if (bpp === 4) {
              probeRgba.set(pCurr, pDstOff);
            } else {
              for (var ppx = 0; ppx < probe.probeW; ppx += 1) {
                var ps = ppx * 3;
                var pd = pDstOff + ppx * 4;
                probeRgba[pd] = pCurr[ps];
                probeRgba[pd + 1] = pCurr[ps + 1];
                probeRgba[pd + 2] = pCurr[ps + 2];
                probeRgba[pd + 3] = 255;
              }
            }

            var pTmp = pPrev;
            pPrev = pCurr;
            pCurr = pTmp;
          }

          detections = detectStealthInRgba(probeRgba, width, height, probe.probeW);
          if (detections.length === 0) {
            reader.cancel().catch(function () {});
            return { checked: true, changed: false, bytes: pngBytes, detections: [] };
          }
        }

        if (step.done) break;
      }
    } catch (_) {
      return { checked: false, changed: false, bytes: pngBytes, detections: [] };
    }

    if (!detections || detections.length === 0) {
      return { checked: true, changed: false, bytes: pngBytes, detections: [] };
    }
    if (receivedLen !== expectedScanLen) {
      return { checked: false, changed: false, bytes: pngBytes, detections: [] };
    }

    var scanBytes = scanChunks.length === 1 ? scanChunks[0] : concatByteSlices(scanChunks, receivedLen);
    var rgba = new Uint8Array(width * height * 4);
    var rawRowPrev = new Uint8Array(rowBytes);
    var rawRowCurr = new Uint8Array(rowBytes);

    for (var y = 0; y < height; y += 1) {
      var rowStart = y * strideScan;
      var fType = scanBytes[rowStart];
      if (fType > 4) {
        return { checked: false, changed: false, bytes: pngBytes, detections: [] };
      }

      unfilterPngRowRegion(scanBytes.subarray(rowStart, rowStart + strideScan), fType, y > 0 ? rawRowPrev : null, rawRowCurr, rowBytes, bpp);

      var rgbaRowOffset = y * width * 4;
      if (bpp === 4) {
        rgba.set(rawRowCurr, rgbaRowOffset);
      } else {
        for (var px = 0; px < width; px += 1) {
          var sIdx = px * 3;
          var dIdx = rgbaRowOffset + px * 4;
          rgba[dIdx] = rawRowCurr[sIdx];
          rgba[dIdx + 1] = rawRowCurr[sIdx + 1];
          rgba[dIdx + 2] = rawRowCurr[sIdx + 2];
          rgba[dIdx + 3] = 255;
        }
      }

      var tmp = rawRowPrev;
      rawRowPrev = rawRowCurr;
      rawRowCurr = tmp;
    }

    wipeStealthInRgba(rgba, width, height, detections);

    var outScan = new Uint8Array(expectedScanLen);
    if (fastFilter) {
      for (var fy = 0; fy < height; fy += 1) {
        var fRowStart = fy * strideScan;
        outScan[fRowStart] = 0;
        var fSrcOff = fy * width * 4;
        if (bpp === 4) {
          outScan.set(rgba.subarray(fSrcOff, fSrcOff + rowBytes), fRowStart + 1);
        } else {
          var outDataStart = fRowStart + 1;
          for (var fpx = 0; fpx < width; fpx += 1) {
            var fsIdx = fSrcOff + fpx * 4;
            var fdIdx = outDataStart + fpx * 3;
            outScan[fdIdx] = rgba[fsIdx];
            outScan[fdIdx + 1] = rgba[fsIdx + 1];
            outScan[fdIdx + 2] = rgba[fsIdx + 2];
          }
        }
      }
    } else {
      var encPrev = new Uint8Array(rowBytes);
      var encCurr = new Uint8Array(rowBytes);
      var scratchSub = new Uint8Array(rowBytes);
      var scratchUp = new Uint8Array(rowBytes);
      var scratchPaeth = new Uint8Array(rowBytes);

      for (var oy = 0; oy < height; oy += 1) {
        var outRowStart = oy * strideScan;
        var srcRgbaOff = oy * width * 4;
        if (bpp === 4) {
          encCurr.set(rgba.subarray(srcRgbaOff, srcRgbaOff + rowBytes));
        } else {
          for (var opx = 0; opx < width; opx += 1) {
            var osIdx = srcRgbaOff + opx * 4;
            var odIdx = opx * 3;
            encCurr[odIdx] = rgba[osIdx];
            encCurr[odIdx + 1] = rgba[osIdx + 1];
            encCurr[odIdx + 2] = rgba[osIdx + 2];
          }
        }

        writeAdaptiveFilteredPngRow(encCurr, oy > 0 ? encPrev : null, outScan, outRowStart, rowBytes, bpp, scratchSub, scratchUp, scratchPaeth);

        var eTmp = encPrev;
        encPrev = encCurr;
        encCurr = eTmp;
      }
    }

    var recompressed;
    try {
      recompressed = await runZlibStream(outScan, "compress");
    } catch (_) {
      return { checked: false, changed: false, bytes: pngBytes, detections: [] };
    }

    var idatType = new Uint8Array([0x49, 0x44, 0x41, 0x54]);
    var newIdatChunk = new Uint8Array(12 + recompressed.length);
    var idatView = new DataView(newIdatChunk.buffer);
    idatView.setUint32(0, recompressed.length, false);
    newIdatChunk.set(idatType, 4);
    newIdatChunk.set(recompressed, 8);
    idatView.setUint32(8 + recompressed.length, computePngChunkCrc(idatType, recompressed), false);

    var allSlices = preChunks.concat([newIdatChunk], postChunks);
    var finalPng = concatByteSlices(allSlices, preLen + newIdatChunk.length + postLen);
    return { checked: true, changed: true, bytes: finalPng, detections: detections };
  }

  global.SL109 = {
    MAX_CANVAS_SIDE: MAX_CANVAS_SIDE,
    MAX_CANVAS_AREA: MAX_CANVAS_AREA,
    COMMON_ICONS: COMMON_ICONS,
    escapeHtml: escapeHtml,
    hasFilePayload: hasFilePayload,
    formatBytes: formatBytes,
    formatShortDateYYMMDD: formatShortDateYYMMDD,
    formatTimestampFileName: formatTimestampFileName,
    sanitizeFileNameSegment: sanitizeFileNameSegment,
    isTextEditableElement: isTextEditableElement,
    canvasToBlobAsync: canvasToBlobAsync,
    loadHtmlImageFromBlob: loadHtmlImageFromBlob,
    applyThemeUI: applyThemeUI,
    applyWideUI: applyWideUI,
    createToast: createToast,
    initTooltips: initTooltips,
    bindAccordion: bindAccordion,
    initSuiteNavigation: initSuiteNavigation,
    computeCrc32Bytes: computeCrc32Bytes,
    computePngChunkCrc: computePngChunkCrc,
    stripImageMetadataBuffer: stripImageMetadataBuffer,
    ensureCleanExportBlob: ensureCleanExportBlob,
    detectStealthInRgba: detectStealthInRgba,
    wipeStealthInRgba: wipeStealthInRgba,
    cleanStealthOnCanvas: cleanStealthOnCanvas,
    probeHtmlImageStealthDetections: probeHtmlImageStealthDetections,
    stripPngPixelStealthBinary: stripPngPixelStealthBinary,
  };
})(window);
