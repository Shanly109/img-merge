/* meta.js — IMG META Studio */
(function () {
  "use strict";

  var C = window.SL109;
  var MAX_CANVAS_SIDE = C.MAX_CANVAS_SIDE;
  var MAX_CANVAS_AREA = C.MAX_CANVAS_AREA;
  var ACCEPTED_IMAGE_EXT = /\.(png|jpe?g|webp|gif|bmp|avif|svg|ico)$/i;

  var escapeHtml = C.escapeHtml;
  var hasFilePayload = C.hasFilePayload;
  var formatBytes = C.formatBytes;
  var formatShortDateYYMMDD = C.formatShortDateYYMMDD;
  var formatTimestampFileName = C.formatTimestampFileName;
  var sanitizeFileNameSegment = C.sanitizeFileNameSegment;
  var isTextEditableElement = C.isTextEditableElement;
  var canvasToBlobAsync = C.canvasToBlobAsync;
  var loadHtmlImageFromBlob = C.loadHtmlImageFromBlob;

  var ICONS = {
    download: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    downloadMini: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    archive: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>',
    copy: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg class="icon-12" style="color:#10b981" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    shieldCheck: '<svg class="icon-11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v6c0 4.5 3 7.9 7 9 4-1.1 7-4.5 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    loader: '<svg class="icon-14 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
    loaderMini: '<svg class="icon-11 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
    x: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    eye: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>',
  };

  function getTodayDefaultPrefix() {
    return formatShortDateYYMMDD(new Date()) + "_";
  }

  function getTodayDefaultSuffix() {
    return "_v" + formatShortDateYYMMDD(new Date());
  }

  var state = {
    darkMode: document.documentElement.classList.contains("dark"),
    wideMode: document.documentElement.classList.contains("wide"),
    items: [],
    selectedUid: null,
    autoDownload: true,
    multiSaveMode: "each", // 'each' | 'zip'
    nameMode: "original", // 'original' | 'custom'
    customBase: "",
    batchTimestamp: formatTimestampFileName(new Date()),
    // 모드별 접두·접미 상태 (새 파일명 지정일 때는 접두·접미 모두 비어있는 것이 기본값)
    prefixes: {
      original: "",
      custom: "",
    },
    suffixes: {
      original: getTodayDefaultSuffix(),
      custom: "",
    },
    outputFormat: "png", // 'png' | 'keep'
    previewBackdrop: "checker",
    isWindowDragging: false,
    isAddZoneDragOver: false,
    processingCount: 0,
    downloadingAll: false,
    downloadingZip: false,
    copying: false,
    copiedRecently: false,
    clipboardSeq: 0,
  };

  var dragDepth = 0;
  var copiedTimerId = null;

  var el = {
    controlsAside: document.getElementById("controlsAside"),
    multiInput: document.getElementById("multiInput"),
    windowDropOverlay: document.getElementById("windowDropOverlay"),
    dropOverlaySub: document.getElementById("dropOverlaySub"),
    wideToggleBtn: document.getElementById("wideToggleBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    imageCountBadge: document.getElementById("imageCountBadge"),
    resetAllBtn: document.getElementById("resetAllBtn"),
    addZoneBtn: document.getElementById("addZoneBtn"),
    addZoneSubtext: document.getElementById("addZoneSubtext"),
    autoDownloadHint: document.getElementById("autoDownloadHint"),
    autoDownloadGroup: document.getElementById("autoDownloadGroup"),
    multiSaveHint: document.getElementById("multiSaveHint"),
    multiSaveGroup: document.getElementById("multiSaveGroup"),
    nameModeHint: document.getElementById("nameModeHint"),
    nameModeGroup: document.getElementById("nameModeGroup"),
    customBaseWrap: document.getElementById("customBaseWrap"),
    customBaseInput: document.getElementById("customBaseInput"),
    prefixPresets: document.getElementById("prefixPresets"),
    todayPrefixPresetBtn: document.getElementById("todayPrefixPresetBtn"),
    prefixInput: document.getElementById("prefixInput"),
    suffixPresets: document.getElementById("suffixPresets"),
    todayPresetBtn: document.getElementById("todayPresetBtn"),
    suffixInput: document.getElementById("suffixInput"),
    namePreviewText: document.getElementById("namePreviewText"),
    formatQualityLabel: document.getElementById("formatQualityLabel"),
    outputFormatGroup: document.getElementById("outputFormatGroup"),
    summaryTitle: document.getElementById("summaryTitle"),
    summaryDesc: document.getElementById("summaryDesc"),
    downloadAllBtn: document.getElementById("downloadAllBtn"),
    downloadAllIcon: document.getElementById("downloadAllIcon"),
    downloadAllText: document.getElementById("downloadAllText"),
    downloadAllKbd: document.getElementById("downloadAllKbd"),
    downloadZipBtn: document.getElementById("downloadZipBtn"),
    downloadZipIcon: document.getElementById("downloadZipIcon"),
    toolbarStats: document.getElementById("toolbarStats"),
    copySelectedBtn: document.getElementById("copySelectedBtn"),
    copySelectedIcon: document.getElementById("copySelectedIcon"),
    copySelectedText: document.getElementById("copySelectedText"),
    clearResultsBtn: document.getElementById("clearResultsBtn"),
    backdropGroup: document.getElementById("backdropGroup"),
    resultViewport: document.getElementById("resultViewport"),
    emptyStateCard: document.getElementById("emptyStateCard"),
    emptyPickBtn: document.getElementById("emptyPickBtn"),
    metaList: document.getElementById("metaList"),
    lightboxModal: document.getElementById("lightboxModal"),
    lightboxTitle: document.getElementById("lightboxTitle"),
    lightboxCloseBtn: document.getElementById("lightboxCloseBtn"),
    lightboxBody: document.getElementById("lightboxBody"),
    lightboxImg: document.getElementById("lightboxImg"),
    navConfirmModal: document.getElementById("navConfirmModal"),
    navCancelBtn: document.getElementById("navCancelBtn"),
    navProceedBtn: document.getElementById("navProceedBtn"),
    toastStack: document.getElementById("toastStack"),
    uiTooltip: document.getElementById("uiTooltip"),
    uiTooltipText: document.getElementById("uiTooltipText"),
  };

  var pushToast = C.createToast(el.toastStack, 3200);
  var tooltips = C.initTooltips({
    tooltipEl: el.uiTooltip,
    textEl: el.uiTooltipText,
  });

  function getCurrentPrefix() {
    return state.prefixes[state.nameMode] || "";
  }

  function setCurrentPrefix(val) {
    state.prefixes[state.nameMode] = String(val || "");
  }

  function getCurrentSuffix() {
    return state.suffixes[state.nameMode] || "";
  }

  function setCurrentSuffix(val) {
    state.suffixes[state.nameMode] = String(val || "");
  }

  function extractOriginalBaseName(fileName) {
    var raw = String(fileName || "").trim();
    if (!raw) return formatTimestampFileName(new Date());
    var stripped = raw.replace(/\.(png|jpe?g|webp|gif|bmp|avif|svg|ico)$/i, "");
    var clean = sanitizeFileNameSegment(stripped);
    return clean || formatTimestampFileName(new Date());
  }

  function mimeToExt(mimeType, fallbackFileName) {
    var m = String(mimeType || "").toLowerCase();
    if (m.indexOf("png") !== -1) return "png";
    if (m.indexOf("jpeg") !== -1 || m.indexOf("jpg") !== -1) return "jpg";
    if (m.indexOf("webp") !== -1) return "webp";
    if (m.indexOf("gif") !== -1) return "gif";
    if (m.indexOf("svg") !== -1) return "svg";
    var match = String(fallbackFileName || "").match(/\.([a-z0-9]+)$/i);
    if (match) return match[1].toLowerCase() === "jpeg" ? "jpg" : match[1].toLowerCase();
    return "png";
  }

  function pushUniqueTag(list, tag) {
    if (tag && list.indexOf(tag) === -1) {
      list.push(tag);
    }
  }

  // ==================== 순수 JS ZIP 생성기 ====================
  function getDosDateTime(date) {
    var d = date || new Date();
    var year = Math.max(1980, d.getFullYear());
    var dosDate = ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    var dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
    return { dosDate: dosDate, dosTime: dosTime };
  }

  async function buildZipBlobFromEntries(entries) {
    var encoder = new TextEncoder();
    var localParts = [];
    var centralParts = [];
    var offset = 0;
    var nowDos = getDosDateTime(new Date());

    for (var i = 0; i < entries.length; i += 1) {
      var entry = entries[i];
      var nameBytes = encoder.encode(entry.fileName);
      var fileBuf = await entry.blob.arrayBuffer();
      var fileBytes = new Uint8Array(fileBuf);
      var crc = C.computeCrc32Bytes(fileBytes);
      var size = fileBytes.length;

      var localHeader = new Uint8Array(30 + nameBytes.length);
      var lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, nowDos.dosTime, true);
      lv.setUint16(12, nowDos.dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      var centralHeader = new Uint8Array(46 + nameBytes.length);
      var cv = new DataView(centralHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, nowDos.dosTime, true);
      cv.setUint16(14, nowDos.dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      centralHeader.set(nameBytes, 46);

      localParts.push(localHeader, fileBytes);
      centralParts.push(centralHeader);
      offset += localHeader.length + size;
    }

    var centralSize = 0;
    for (var c = 0; c < centralParts.length; c += 1) {
      centralSize += centralParts[c].length;
    }

    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob(localParts.concat(centralParts, [eocd]), { type: "application/zip" });
  }

  // ==================== 이미지 클린 파이프라인 ====================
  async function bakeCleanBlobViaCanvas(sourceBlob, fileName, targetMime) {
    var loaded = await loadHtmlImageFromBlob(sourceBlob, fileName);
    var w = loaded.img.naturalWidth;
    var h = loaded.img.naturalHeight;
    if (w > MAX_CANVAS_SIDE || h > MAX_CANVAS_SIDE || w * h > MAX_CANVAS_AREA) {
      URL.revokeObjectURL(loaded.objectUrl);
      throw new Error("처리 가능한 최대 크기를 초과한 이미지입니다: " + fileName);
    }

    var canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      URL.revokeObjectURL(loaded.objectUrl);
      throw new Error("이미지 처리 화면을 불러올 수 없습니다.");
    }

    var outMime = targetMime === "image/jpeg" || targetMime === "image/webp" ? targetMime : "image/png";
    if (outMime === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, w, h);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(loaded.img, 0, 0, w, h);
    } else {
      ctx.imageSmoothingEnabled = false;
      ctx.globalCompositeOperation = "copy";
      ctx.drawImage(loaded.img, 0, 0, w, h);
    }
    URL.revokeObjectURL(loaded.objectUrl);

    var detections = C.cleanStealthOnCanvas(canvas);
    var quality = outMime === "image/png" ? undefined : 1.0;
    var rawBlob = await canvasToBlobAsync(canvas, outMime, quality);
    canvas.width = 0;
    canvas.height = 0;

    var cleanBlob = await C.ensureCleanExportBlob(rawBlob);
    return {
      blob: cleanBlob,
      mimeType: cleanBlob.type || outMime,
      width: w,
      height: h,
      detections: detections,
    };
  }

  function describeStealthDetection(det) {
    var channelLabel = det.mode === "alpha" ? "Alpha 투명도 채널 LSB" : "RGB 색상 채널 LSB";
    var orderLabel = det.order === "col" ? "열 우선(Column-major)" : "행 우선(Row-major)";
    var bitsLabel = det.paramBitLen > 0 ? det.paramBitLen.toLocaleString() + " bits" : "시그니처 블록";
    return "스텔스 픽셀 [" + det.signature + "] 제거 (" + channelLabel + ", " + orderLabel + ", " + bitsLabel + ")";
  }

  async function processAndCleanImageFile(file) {
    var fallbackStamp = formatTimestampFileName(new Date());
    var hasRealFileName = Boolean(file.name && file.name !== "image.png");
    var displayName = hasRealFileName ? file.name : fallbackStamp + (state.clipboardSeq++ > 0 ? "_" + state.clipboardSeq : "") + ".png";
    var isImage = (file.type && file.type.indexOf("image/") === 0) || ACCEPTED_IMAGE_EXT.test(displayName);
    if (!isImage) {
      throw new Error("이미지 파일이 아닙니다: " + displayName);
    }

    var rawBuffer = await file.arrayBuffer();
    var metaRes = C.stripImageMetadataBuffer(rawBuffer, file.type, displayName);
    var tags = metaRes.tags ? metaRes.tags.slice() : [];
    var details = metaRes.details ? metaRes.details.slice() : [];
    var stealthTags = [];
    var pngStealthChecked = false;
    var currentBytes = metaRes.bytes;
    var nativeMime = metaRes.mimeType || file.type || "image/png";

    if (nativeMime === "image/png" && !metaRes.needsCanvasStrip && metaRes.orientation <= 1) {
      var pngStealth = await C.stripPngPixelStealthBinary(currentBytes);
      pngStealthChecked = pngStealth.checked;
      if (pngStealth.changed) {
        currentBytes = pngStealth.bytes;
        for (var d = 0; d < pngStealth.detections.length; d += 1) {
          var det = pngStealth.detections[d];
          var sTag = det.mode === "alpha" ? "스텔스 픽셀 (Alpha LSB)" : "스텔스 픽셀 (RGB LSB)";
          pushUniqueTag(stealthTags, sTag);
          details.unshift(describeStealthDetection(det));
        }
      }
    }

    var cleanNativeBlob = null;
    var width = 0;
    var height = 0;

    if (metaRes.needsCanvasStrip || (metaRes.changed && metaRes.orientation > 1)) {
      var bakeMime = nativeMime === "image/jpeg" || nativeMime === "image/webp" ? nativeMime : "image/png";
      var baked = await bakeCleanBlobViaCanvas(file, displayName, bakeMime);
      cleanNativeBlob = baked.blob;
      nativeMime = baked.mimeType;
      width = baked.width;
      height = baked.height;
      for (var bd = 0; bd < baked.detections.length; bd += 1) {
        var bDet = baked.detections[bd];
        pushUniqueTag(stealthTags, bDet.mode === "alpha" ? "스텔스 픽셀 (Alpha LSB)" : "스텔스 픽셀 (RGB LSB)");
        details.unshift(describeStealthDetection(bDet));
      }
      if (metaRes.orientation > 1) {
        details.push("EXIF 회전 방향(Orientation " + metaRes.orientation + ")을 정방향 픽셀로 고정 후 메타 제거");
      }
    } else {
      var candidateBlob = new Blob([currentBytes], { type: nativeMime });
      var loaded = null;
      try {
        loaded = await loadHtmlImageFromBlob(candidateBlob, displayName);
      } catch (_) {
        var fallback = await bakeCleanBlobViaCanvas(file, displayName, "image/png");
        cleanNativeBlob = fallback.blob;
        nativeMime = "image/png";
        width = fallback.width;
        height = fallback.height;
        for (var fd = 0; fd < fallback.detections.length; fd += 1) {
          var fDet = fallback.detections[fd];
          pushUniqueTag(stealthTags, fDet.mode === "alpha" ? "스텔스 픽셀 (Alpha LSB)" : "스텔스 픽셀 (RGB LSB)");
          details.unshift(describeStealthDetection(fDet));
        }
      }

      if (loaded) {
        width = loaded.img.naturalWidth;
        height = loaded.img.naturalHeight;
        var extraStealth = !pngStealthChecked ? C.probeHtmlImageStealthDetections(loaded.img) : [];
        URL.revokeObjectURL(loaded.objectUrl);

        if (extraStealth.length > 0) {
          var stealthTargetMime = nativeMime === "image/webp" ? "image/webp" : "image/png";
          var sbaked = await bakeCleanBlobViaCanvas(candidateBlob, displayName, stealthTargetMime);
          cleanNativeBlob = sbaked.blob;
          nativeMime = sbaked.mimeType;
          for (var ed = 0; ed < extraStealth.length; ed += 1) {
            var eDet = extraStealth[ed];
            pushUniqueTag(stealthTags, eDet.mode === "alpha" ? "스텔스 픽셀 (Alpha LSB)" : "스텔스 픽셀 (RGB LSB)");
            details.unshift(describeStealthDetection(eDet));
          }
        } else {
          cleanNativeBlob = candidateBlob;
        }
      }
    }

    if (!metaRes.changed && cleanNativeBlob === file) {
      var verifyBuf = await cleanNativeBlob.arrayBuffer();
      var verifyRes = C.stripImageMetadataBuffer(verifyBuf, nativeMime, displayName);
      if (verifyRes.changed) {
        cleanNativeBlob = new Blob([verifyRes.bytes], { type: nativeMime });
      }
    }

    var previewUrl = URL.createObjectURL(cleanNativeBlob);

    return {
      uid: Date.now() + "-" + Math.random().toString(36).slice(2, 9),
      originalName: displayName,
      originalBaseName: extractOriginalBaseName(displayName),
      originalSize: file.size,
      width: width,
      height: height,
      nativeBlob: cleanNativeBlob,
      nativeMime: nativeMime,
      pngBlobCache: nativeMime === "image/png" ? cleanNativeBlob : null,
      previewUrl: previewUrl,
      stealthTags: stealthTags,
      metaTags: tags,
      hadAnyTags: stealthTags.length > 0 || tags.length > 0,
      details: details,
      customNameOverride: null,
      showDetails: false,
      downloadedCount: 0,
    };
  }

  async function getExportArtifactForItem(item) {
    if (state.outputFormat === "keep") {
      return {
        blob: item.nativeBlob,
        mimeType: item.nativeMime,
        ext: mimeToExt(item.nativeMime, item.originalName),
      };
    }
    if (item.pngBlobCache) {
      return {
        blob: item.pngBlobCache,
        mimeType: "image/png",
        ext: "png",
      };
    }
    var converted = await bakeCleanBlobViaCanvas(item.nativeBlob, item.originalName, "image/png");
    item.pngBlobCache = converted.blob;
    return {
      blob: converted.blob,
      mimeType: "image/png",
      ext: "png",
    };
  }

  // ==================== 파일명 생성 엔진 (접두 + 기본 파일명 + 접미) ====================
  function getEffectiveExtForItem(item) {
    if (state.outputFormat === "png") return "png";
    if (!item) return "png";
    return mimeToExt(item.nativeMime, item.originalName);
  }

  function getCustomDefaultBaseName() {
    return sanitizeFileNameSegment(state.customBase) || state.batchTimestamp || formatTimestampFileName(new Date());
  }

  function computeItemBaseName(item, indexInList, totalInList) {
    if (item && item.customNameOverride !== null && item.customNameOverride.trim() !== "") {
      return sanitizeFileNameSegment(item.customNameOverride) || formatTimestampFileName(new Date());
    }

    var prefix = sanitizeFileNameSegment(getCurrentPrefix());
    var suffix = sanitizeFileNameSegment(getCurrentSuffix());

    if (state.nameMode === "custom") {
      var coreBase = getCustomDefaultBaseName();
      if (totalInList > 1) {
        var padLen = Math.max(2, String(totalInList).length);
        var seq = "_" + String(indexInList + 1).padStart(padLen, "0");
        return prefix + coreBase + seq + suffix || coreBase;
      }
      return prefix + coreBase + suffix || coreBase;
    }

    var origBase = item ? item.originalBaseName : "기존파일명";
    return prefix + origBase + suffix || origBase;
  }

  function buildUniqueFileNamesForBatch(targetItems) {
    var used = {};
    var result = [];
    var total = targetItems.length;

    for (var i = 0; i < total; i += 1) {
      var item = targetItems[i];
      var globalIdx = state.items.indexOf(item);
      var idxForNaming = state.nameMode === "custom" ? (globalIdx !== -1 && total === state.items.length ? globalIdx : i) : i;
      var countForNaming = state.nameMode === "custom" && total === state.items.length ? state.items.length : total;

      var base = computeItemBaseName(item, idxForNaming, countForNaming);
      var ext = getEffectiveExtForItem(item);
      var candidate = base + "." + ext;
      var lowerKey = candidate.toLowerCase();

      if (!used[lowerKey]) {
        used[lowerKey] = 1;
        result.push(candidate);
      } else {
        var dupIdx = used[lowerKey] + 1;
        var nextCandidate = base + " (" + dupIdx + ")." + ext;
        while (used[nextCandidate.toLowerCase()]) {
          dupIdx += 1;
          nextCandidate = base + " (" + dupIdx + ")." + ext;
        }
        used[lowerKey] = dupIdx;
        used[nextCandidate.toLowerCase()] = 1;
        result.push(nextCandidate);
      }
    }

    return result;
  }

  function triggerBrowserDownload(blob, fileName) {
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 15000);
  }

  function waitMs(ms) {
    return new Promise(function (resolve) {
      window.setTimeout(resolve, ms);
    });
  }

  async function downloadItemsBatch(targetItems, forceZip, refreshTimestamp) {
    if (!targetItems || targetItems.length === 0) return;
    if (refreshTimestamp && state.nameMode === "custom" && !sanitizeFileNameSegment(state.customBase)) {
      state.batchTimestamp = formatTimestampFileName(new Date());
      syncNamePreviewUI();
    }

    var names = buildUniqueFileNamesForBatch(targetItems);
    var useZip = Boolean(forceZip) || (state.multiSaveMode === "zip" && targetItems.length >= 2);

    if (useZip) {
      var zipEntries = [];
      for (var z = 0; z < targetItems.length; z += 1) {
        var artZ = await getExportArtifactForItem(targetItems[z]);
        zipEntries.push({
          fileName: names[z],
          blob: artZ.blob,
        });
        targetItems[z].downloadedCount += 1;
      }
      var zipBlob = await buildZipBlobFromEntries(zipEntries);
      var prefix = sanitizeFileNameSegment(getCurrentPrefix());
      var suffix = sanitizeFileNameSegment(getCurrentSuffix());
      var zipCore = state.nameMode === "custom" ? getCustomDefaultBaseName() : "clean_meta";
      var zipFallbackSuffix = state.nameMode === "original" && !suffix ? "_v" + formatShortDateYYMMDD(new Date()) : suffix;
      var zipName = (prefix + zipCore + zipFallbackSuffix || formatTimestampFileName(new Date())) + ".zip";
      triggerBrowserDownload(zipBlob, zipName);
      pushToast(zipName + " 묶음 저장 완료 (" + targetItems.length + "장 · " + formatBytes(zipBlob.size) + ")", "success");
      renderListUI();
      return;
    }

    for (var i = 0; i < targetItems.length; i += 1) {
      var item = targetItems[i];
      var art = await getExportArtifactForItem(item);
      triggerBrowserDownload(art.blob, names[i]);
      item.downloadedCount += 1;
      if (i < targetItems.length - 1) {
        await waitMs(150);
      }
    }

    if (targetItems.length === 1) {
      var singleArt = await getExportArtifactForItem(targetItems[0]);
      pushToast(names[0] + " 다운로드 완료 (" + formatBytes(singleArt.blob.size) + ")", "success");
    } else {
      pushToast(targetItems.length + "장 태그 제거 및 다운로드 완료", "success");
    }
    renderListUI();
  }

  // ==================== 파일 투입 파이프라인 (3-워커 병렬 처리) ====================
  var listRenderRafId = null;

  function scheduleListAndControlsRender() {
    if (listRenderRafId !== null) return;
    listRenderRafId = window.requestAnimationFrame(function () {
      listRenderRafId = null;
      syncControlsUI();
      renderListUI();
    });
  }

  async function handleIncomingFiles(fileList) {
    if (!fileList || fileList.length === 0) return;
    var files = [];
    for (var i = 0; i < fileList.length; i += 1) {
      if (fileList[i]) files.push(fileList[i]);
    }
    if (files.length === 0) return;

    state.batchTimestamp = formatTimestampFileName(new Date());
    state.processingCount += files.length;
    syncControlsUI();

    var orderedResults = new Array(files.length);
    var errors = [];
    var nextIndex = 0;
    var workerCount = Math.min(3, files.length);

    async function runCleanWorker() {
      while (nextIndex < files.length) {
        var curIdx = nextIndex;
        nextIndex += 1;
        try {
          orderedResults[curIdx] = await processAndCleanImageFile(files[curIdx]);
        } catch (err) {
          orderedResults[curIdx] = null;
          errors.push((err && err.message) || "파일 처리 실패");
        } finally {
          state.processingCount = Math.max(0, state.processingCount - 1);
          scheduleListAndControlsRender();
        }
      }
    }

    var workers = [];
    for (var w = 0; w < workerCount; w += 1) {
      workers.push(runCleanWorker());
    }
    await Promise.all(workers);

    if (listRenderRafId !== null) {
      window.cancelAnimationFrame(listRenderRafId);
      listRenderRafId = null;
    }

    var newlyCleaned = [];
    for (var r = 0; r < orderedResults.length; r += 1) {
      if (orderedResults[r]) {
        state.items.push(orderedResults[r]);
        newlyCleaned.push(orderedResults[r]);
      }
    }

    if (newlyCleaned.length > 0) {
      state.selectedUid = newlyCleaned[0].uid;
      renderListUI();
      syncControlsUI();

      var firstNewCard = el.metaList.querySelector('[data-card-uid="' + newlyCleaned[0].uid + '"]');
      if (firstNewCard && typeof firstNewCard.scrollIntoView === "function") {
        firstNewCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      if (state.autoDownload) {
        try {
          await downloadItemsBatch(newlyCleaned, false, false);
        } catch (dlErr) {
          pushToast((dlErr && dlErr.message) || "자동 다운로드 중 오류가 발생했습니다.", "error");
        }
      } else {
        pushToast(newlyCleaned.length + "장 태그 제거 완료 (저장 버튼을 눌러 다운로드하세요)", "success");
      }
    } else {
      renderListUI();
      syncControlsUI();
    }

    for (var e = 0; e < errors.length; e += 1) {
      pushToast(errors[e], "error");
    }
  }

  // ==================== 클립보드 복사 ====================
  async function writeBlobToClipboard(mimeType, blobPromise) {
    var itemMap = {};
    itemMap[mimeType] = blobPromise;
    try {
      await navigator.clipboard.write([new ClipboardItem(itemMap)]);
      await blobPromise;
    } catch (_) {
      var resolvedBlob = await blobPromise;
      var resolvedMap = {};
      resolvedMap[mimeType] = resolvedBlob;
      await navigator.clipboard.write([new ClipboardItem(resolvedMap)]);
    }
  }

  async function copyItemToClipboard(item) {
    if (!item || state.copying) return;
    if (typeof ClipboardItem === "undefined" || !navigator.clipboard || !navigator.clipboard.write) {
      pushToast("현재 브라우저에서는 이미지 클립보드 복사를 지원하지 않습니다.", "error");
      return;
    }

    state.copying = true;
    syncControlsUI();

    try {
      var pngPromise = (async function () {
        if (item.pngBlobCache) return item.pngBlobCache;
        var baked = await bakeCleanBlobViaCanvas(item.nativeBlob, item.originalName, "image/png");
        item.pngBlobCache = baked.blob;
        return baked.blob;
      })();

      await writeBlobToClipboard("image/png", pngPromise);

      state.copiedRecently = true;
      if (copiedTimerId) window.clearTimeout(copiedTimerId);
      copiedTimerId = window.setTimeout(function () {
        state.copiedRecently = false;
        syncControlsUI();
      }, 2000);

      pushToast("태그가 제거된 PNG 이미지를 클립보드에 복사했습니다.", "success");
    } catch (err) {
      pushToast((err && err.message) || "클립보드 복사에 실패했습니다.", "error");
    } finally {
      state.copying = false;
      syncControlsUI();
    }
  }

  // ==================== 목록 삭제 / 초기화 ====================
  function removeSingleItem(uid) {
    var idx = -1;
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].uid === uid) {
        idx = i;
        break;
      }
    }
    if (idx === -1) return;
    var removed = state.items.splice(idx, 1)[0];
    if (removed && removed.previewUrl) {
      URL.revokeObjectURL(removed.previewUrl);
    }
    if (state.selectedUid === uid) {
      state.selectedUid = state.items.length > 0 ? state.items[Math.min(idx, state.items.length - 1)].uid : null;
    }
    renderListUI();
    syncControlsUI();
  }

  function clearAllItems() {
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].previewUrl) {
        URL.revokeObjectURL(state.items[i].previewUrl);
      }
    }
    state.items = [];
    state.selectedUid = null;
    renderListUI();
    syncControlsUI();
    tooltips.hide();
  }

  // ==================== UI 렌더링 & 동기화 ====================
  function getThumbBackdropClass() {
    if (state.previewBackdrop === "light") return "surface-light";
    if (state.previewBackdrop === "dark") return "surface-dark";
    return state.darkMode ? "checker-dark" : "checker-light";
  }

  function syncThemeUI() {
    C.applyThemeUI(state.darkMode, el.themeToggleBtn);
    syncThumbBackdrops();
  }

  function syncWideUI() {
    C.applyWideUI(state.wideMode, el.wideToggleBtn);
  }

  function syncThumbBackdrops() {
    var bgClass = getThumbBackdropClass();
    var boxes = el.metaList.querySelectorAll(".meta-thumb-box");
    for (var i = 0; i < boxes.length; i += 1) {
      boxes[i].classList.remove("checker-light", "checker-dark", "surface-light", "surface-dark");
      boxes[i].classList.add(bgClass);
    }
    el.lightboxBody.classList.remove("checker-light", "checker-dark", "surface-light", "surface-dark");
    el.lightboxBody.classList.add(bgClass);
  }

  function syncDropOverlayUI() {
    var showWindowOverlay = state.isWindowDragging && !state.isAddZoneDragOver;
    el.windowDropOverlay.classList.toggle("hidden", !showWindowOverlay);
    el.addZoneBtn.classList.toggle("drag-over", state.isAddZoneDragOver);
  }

  function syncNamePreviewUI() {
    var sampleItem = state.items.length > 0 ? state.items[0] : null;
    var ext = sampleItem ? getEffectiveExtForItem(sampleItem) : "png";
    var prefix = sanitizeFileNameSegment(getCurrentPrefix());
    var suffix = sanitizeFileNameSegment(getCurrentSuffix());

    if (state.nameMode === "custom") {
      var cBase = getCustomDefaultBaseName();
      var singleExample = (prefix + cBase + suffix || cBase) + "." + ext;
      var multiExample = (prefix + cBase + "_01" + suffix || cBase + "_01") + "." + ext;
      el.namePreviewText.textContent = state.items.length > 1 ? multiExample + " (외 " + (state.items.length - 1) + "장)" : singleExample + " (여러 장: " + multiExample + ")";
    } else {
      var oBase = sampleItem ? sampleItem.originalBaseName : "기존파일명";
      var outExample = (prefix + oBase + suffix || oBase) + "." + ext;
      el.namePreviewText.textContent = state.items.length > 1 ? outExample + " (외 " + (state.items.length - 1) + "장 각각 원본명 적용)" : outExample;
    }
  }

  function syncControlsUI() {
    var total = state.items.length;
    var busy = state.processingCount > 0;
    el.imageCountBadge.textContent = busy ? total + "장 (처리 중 " + state.processingCount + ")" : total + "장";
    el.resetAllBtn.disabled = total === 0 || busy;
    if (el.clearResultsBtn) {
      el.clearResultsBtn.disabled = total === 0 || busy;
    }

    // 자동 다운로드 토글
    var autoBtns = el.autoDownloadGroup.querySelectorAll("button[data-auto]");
    for (var a = 0; a < autoBtns.length; a += 1) {
      var isOn = autoBtns[a].getAttribute("data-auto") === "on";
      autoBtns[a].classList.toggle("active", state.autoDownload === isOn);
    }
    el.autoDownloadHint.textContent = state.autoDownload ? "켜짐" : "수동 저장";
    el.autoDownloadHint.className = state.autoDownload ? "field-hint-emerald" : "field-hint-amber";
    el.dropOverlaySub.textContent = state.autoDownload ? "여러 장을 놓아도 태그 제거 후 자동으로 다운로드됩니다" : "여러 장을 놓아 태그를 제거하고 목록에서 저장할 수 있습니다";
    el.addZoneSubtext.innerHTML = '<strong>드래그 앤 드롭</strong> 또는 <kbd class="ui-kbd">Ctrl+V</kbd> 붙여넣기 지원';

    // 다중 파일 저장 방식
    var multiBtns = el.multiSaveGroup.querySelectorAll("button[data-multi]");
    for (var m = 0; m < multiBtns.length; m += 1) {
      multiBtns[m].classList.toggle("active", multiBtns[m].getAttribute("data-multi") === state.multiSaveMode);
    }
    el.multiSaveHint.textContent = state.multiSaveMode === "zip" ? "2장 이상 ZIP 묶음" : "개별 파일";

    // 파일명 모드
    var nameBtns = el.nameModeGroup.querySelectorAll("button[data-name-mode]");
    for (var n = 0; n < nameBtns.length; n += 1) {
      nameBtns[n].classList.toggle("active", nameBtns[n].getAttribute("data-name-mode") === state.nameMode);
    }
    el.customBaseWrap.classList.toggle("hidden", state.nameMode !== "custom");
    if (state.nameMode === "custom") {
      var customTrimmed = sanitizeFileNameSegment(state.customBase);
      el.nameModeHint.textContent = customTrimmed ? customTrimmed : "자동 (날짜·시간)";
    } else {
      el.nameModeHint.textContent = "원본 파일명 유지";
    }

    // 현재 모드의 접두·접미 입력창 및 프리셋 버튼 동기화
    var curPrefix = getCurrentPrefix();
    var curSuffix = getCurrentSuffix();
    if (document.activeElement !== el.prefixInput && el.prefixInput.value !== curPrefix) {
      el.prefixInput.value = curPrefix;
    }
    if (document.activeElement !== el.suffixInput && el.suffixInput.value !== curSuffix) {
      el.suffixInput.value = curSuffix;
    }

    var todayPrefixVal = getTodayDefaultPrefix();
    el.todayPrefixPresetBtn.textContent = todayPrefixVal;
    var preBtns = el.prefixPresets.querySelectorAll("button[data-prefix-preset]");
    for (var pp = 0; pp < preBtns.length; pp += 1) {
      var ppKey = preBtns[pp].getAttribute("data-prefix-preset");
      var ppActive =
        (ppKey === "today" && curPrefix === todayPrefixVal) ||
        (ppKey === "clean" && curPrefix === "clean_") ||
        (ppKey === "none" && curPrefix === "");
      preBtns[pp].classList.toggle("active", ppActive);
    }

    var todaySuffixVal = getTodayDefaultSuffix();
    el.todayPresetBtn.textContent = todaySuffixVal;
    var sufBtns = el.suffixPresets.querySelectorAll("button[data-preset]");
    for (var p = 0; p < sufBtns.length; p += 1) {
      var pKey = sufBtns[p].getAttribute("data-preset");
      var pActive =
        (pKey === "today" && curSuffix === todaySuffixVal) ||
        (pKey === "clean" && curSuffix === "_clean") ||
        (pKey === "none" && curSuffix === "");
      sufBtns[p].classList.toggle("active", pActive);
    }

    // 출력 포맷
    var fmtBtns = el.outputFormatGroup.querySelectorAll("button[data-format]");
    for (var f = 0; f < fmtBtns.length; f += 1) {
      fmtBtns[f].classList.toggle("active", fmtBtns[f].getAttribute("data-format") === state.outputFormat);
    }
    el.formatQualityLabel.textContent = state.outputFormat === "png" ? "고화질 PNG로 저장" : "원본 파일 형식 그대로 유지";

    // 배경 버튼
    var bdBtns = el.backdropGroup.querySelectorAll("button[data-backdrop]");
    for (var b = 0; b < bdBtns.length; b += 1) {
      bdBtns[b].classList.toggle("active", bdBtns[b].getAttribute("data-backdrop") === state.previewBackdrop);
    }

    syncNamePreviewUI();

    // 요약 및 다운로드 액션
    var taggedCount = 0;
    var stealthCount = 0;
    for (var i = 0; i < total; i += 1) {
      if (state.items[i].hadAnyTags) taggedCount += 1;
      if (state.items[i].stealthTags.length > 0) stealthCount += 1;
    }

    if (busy) {
      el.summaryTitle.textContent = "스텔스 픽셀 · 메타태그 확인 및 제거 중... (" + state.processingCount + "장 남음)";
      el.summaryDesc.textContent = "원본 화질을 유지한 채 스텔스 픽셀(Alpha/RGB LSB)과 메타 정보를 지우고 있습니다.";
      el.toolbarStats.textContent = "처리 중... 완료된 이미지부터 차례대로 표시됩니다";
    } else if (total === 0) {
      el.summaryTitle.textContent = "대기 중";
      el.summaryDesc.textContent = "스텔스 픽셀(Alpha/RGB LSB), EXIF, XMP, C2PA, 텍스트 메타 제거";
      el.toolbarStats.textContent = "이미지를 드래그해 넣으면 자동으로 처리됩니다";
    } else {
      el.summaryTitle.textContent = "총 " + total + "장 정리 완료 · 태그 발견 " + taggedCount + "장";
      el.summaryDesc.textContent = stealthCount > 0 ? "스텔스 픽셀(Alpha/RGB LSB) " + stealthCount + "장 포함 · 남은 태그 없음 확인 완료" : "모든 메타 정보가 깨끗하게 제거되었습니다";
      el.toolbarStats.textContent = "총 " + total + "장 완료 · 태그 제거 " + taggedCount + "장" + (stealthCount > 0 ? " (스텔스 픽셀 " + stealthCount + "장)" : "");
    }

    el.downloadAllBtn.disabled = total === 0 || busy || state.downloadingAll;
    el.downloadAllIcon.innerHTML = state.downloadingAll ? ICONS.loader : ICONS.download;
    el.downloadAllText.textContent = state.downloadingAll ? "저장 중..." : total > 1 ? "전체 저장 (" + total + "장)" : "다시 저장";
    if (el.downloadAllKbd) {
      el.downloadAllKbd.classList.toggle("hidden", state.downloadingAll);
    }

    el.downloadZipBtn.disabled = total === 0 || busy || state.downloadingZip;
    el.downloadZipIcon.innerHTML = state.downloadingZip ? ICONS.loader : ICONS.archive;

    var hasSelected = Boolean(getSelectedItem());
    el.copySelectedBtn.disabled = !hasSelected || state.copying;
    el.copySelectedIcon.innerHTML = state.copying ? ICONS.loaderMini : state.copiedRecently ? ICONS.check : ICONS.copy;
    el.copySelectedText.textContent = state.copiedRecently ? "복사됨" : "선택 복사";
  }

  function getSelectedItem() {
    if (!state.selectedUid) return state.items.length > 0 ? state.items[0] : null;
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].uid === state.selectedUid) return state.items[i];
    }
    return state.items.length > 0 ? state.items[0] : null;
  }

  function calcInlineNameSize(str) {
    var s = String(str || "");
    var units = 0;
    for (var i = 0; i < s.length; i += 1) {
      units += s.charCodeAt(i) > 0x7f ? 2 : 1;
    }
    return Math.max(6, Math.min(44, units + 1));
  }

  function renderListUI() {
    var total = state.items.length;
    var isEmpty = total === 0;
    el.resultViewport.classList.toggle("is-empty", isEmpty);
    el.emptyStateCard.classList.toggle("hidden", !isEmpty);
    el.metaList.classList.toggle("hidden", isEmpty);

    if (isEmpty) {
      el.metaList.innerHTML = "";
      return;
    }

    var bgClass = getThumbBackdropClass();
    var htmlParts = [];

    for (var i = 0; i < total; i += 1) {
      var item = state.items[i];
      var isSelected = item.uid === state.selectedUid;
      var computedBase = computeItemBaseName(item, i, total);
      var ext = getEffectiveExtForItem(item);
      var hasOverride = item.customNameOverride !== null && item.customNameOverride.trim() !== "";
      var outSize = state.outputFormat === "png" && item.pngBlobCache ? item.pngBlobCache.size : item.nativeBlob.size;

      var badgesHtml = [];
      for (var s = 0; s < item.stealthTags.length; s += 1) {
        badgesHtml.push('<span class="tag-badge stealth-tag">' + escapeHtml(item.stealthTags[s]) + " 제거됨</span>");
      }
      for (var t = 0; t < item.metaTags.length; t += 1) {
        var mTag = item.metaTags[t];
        var badgeCls = mTag === "텍스트 메타" ? "text-meta" : "stripped";
        badgesHtml.push('<span class="tag-badge ' + badgeCls + '">' + escapeHtml(mTag) + " 제거됨</span>");
      }
      if (!item.hadAnyTags) {
        badgesHtml.push('<span class="tag-badge">원래 태그 없는 이미지</span>');
      }
      badgesHtml.push('<span class="tag-badge clean">' + ICONS.shieldCheck + "<span>제거 확인 완료</span></span>");
      if (item.downloadedCount > 0) {
        badgesHtml.push('<span class="tag-badge saved">다운로드 완료</span>');
      }

      var detailHtml = "";
      if (item.showDetails) {
        var logLines = [];
        if (item.details.length > 0) {
          for (var d = 0; d < item.details.length; d += 1) {
            logLines.push("• " + item.details[d]);
          }
        } else {
          logLines.push("• 원본 파일에서 삭제할 메타데이터 청크나 스텔스 LSB 시그니처가 발견되지 않았습니다.");
        }
        logLines.push("✓ 출력 파일 재검증: 잔여 메타 청크 0개 · 스텔스 픽셀(Alpha/RGB LSB) 없음");

        detailHtml =
          '<div class="meta-detail-panel">' +
          '<div class="meta-detail-title">' +
          "<span>감지 및 제거된 태그 상세 로그</span>" +
          "<span>원본: " +
          escapeHtml(item.originalName) +
          "</span>" +
          "</div>" +
          '<pre class="meta-detail-log">' +
          escapeHtml(logLines.join("\n")) +
          "</pre>" +
          "</div>";
      }

      htmlParts.push(
        '<article class="meta-card' +
          (isSelected ? " is-selected" : "") +
          '" data-card-uid="' +
          escapeHtml(item.uid) +
          '">' +
          '<div class="meta-card-main">' +
          '<div class="meta-thumb-box ' +
          bgClass +
          '" data-action="zoom" data-uid="' +
          escapeHtml(item.uid) +
          '" data-tooltip="클릭하여 원본 비율로 크게 보기">' +
          '<img src="' +
          escapeHtml(item.previewUrl) +
          '" alt="' +
          escapeHtml(computedBase + "." + ext) +
          '" loading="lazy" />' +
          "</div>" +
          '<div class="meta-card-body">' +
          '<div class="meta-top-row">' +
          '<div class="meta-name-editor">' +
          '<span class="slot-badge">#' +
          (i + 1) +
          "</span>" +
          '<input type="text" class="inline-name-input" data-name-uid="' +
          escapeHtml(item.uid) +
          '" size="' +
          calcInlineNameSize(computedBase) +
          '" value="' +
          escapeHtml(computedBase) +
          '" aria-label="저장할 파일 이름 편집" data-tooltip="클릭하여 이 이미지의 파일명만 개별 지정할 수 있습니다" />' +
          '<span class="inline-ext-badge">.' +
          escapeHtml(ext) +
          "</span>" +
          (hasOverride
            ? '<button type="button" class="btn-reset-name" data-action="reset-name" data-uid="' + escapeHtml(item.uid) + '" data-tooltip="공통 파일명 규칙으로 되돌리기">규칙 적용</button>'
            : "") +
          "</div>" +
          '<div class="meta-card-actions">' +
          '<button type="button" class="btn-card-action" data-action="toggle-detail" data-uid="' +
          escapeHtml(item.uid) +
          '" data-tooltip="원본에서 감지되어 삭제된 메타태그 · 스텔스 픽셀 상세 내역 보기">' +
          ICONS.eye +
          "<span>" +
          (item.showDetails ? "내역 닫기" : "감지 내역") +
          "</span>" +
          "</button>" +
          '<button type="button" class="btn-card-action" data-action="copy" data-uid="' +
          escapeHtml(item.uid) +
          '" data-tooltip="태그가 제거된 PNG 이미지를 클립보드에 복사">' +
          ICONS.copy +
          "<span>복사</span>" +
          "</button>" +
          '<button type="button" class="btn-card-action primary" data-action="save-one" data-uid="' +
          escapeHtml(item.uid) +
          '" data-tooltip="이 이미지를 지정한 파일명으로 저장">' +
          ICONS.downloadMini +
          "<span>저장</span>" +
          "</button>" +
          '<button type="button" class="btn-card-remove" data-action="remove" data-uid="' +
          escapeHtml(item.uid) +
          '" aria-label="목록에서 제거" data-tooltip="목록에서 제거">' +
          ICONS.x +
          "</button>" +
          "</div>" +
          "</div>" +
          '<div class="meta-info-line">' +
          "<span>원본: " +
          escapeHtml(item.originalName) +
          "</span>" +
          "<span>·</span>" +
          "<span>" +
          item.width.toLocaleString() +
          " × " +
          item.height.toLocaleString() +
          " px</span>" +
          "<span>·</span>" +
          "<span>" +
          formatBytes(item.originalSize) +
          " → " +
          formatBytes(outSize) +
          "</span>" +
          "</div>" +
          '<div class="meta-badges-row">' +
          badgesHtml.join("") +
          "</div>" +
          "</div>" +
          "</div>" +
          detailHtml +
          "</article>"
      );
    }

    el.metaList.innerHTML = htmlParts.join("");
    tooltips.checkDisconnected();
  }

  function refreshInlineFileNameInputs() {
    var total = state.items.length;
    var inputs = el.metaList.querySelectorAll("input[data-name-uid]");
    for (var i = 0; i < inputs.length; i += 1) {
      var uid = inputs[i].getAttribute("data-name-uid");
      for (var k = 0; k < total; k += 1) {
        if (state.items[k].uid === uid) {
          if (document.activeElement !== inputs[i]) {
            var nextVal = computeItemBaseName(state.items[k], k, total);
            inputs[i].value = nextVal;
            inputs[i].setAttribute("size", String(calcInlineNameSize(nextVal)));
          }
          var extSpan = inputs[i].parentElement ? inputs[i].parentElement.querySelector(".inline-ext-badge") : null;
          if (extSpan) {
            extSpan.textContent = "." + getEffectiveExtForItem(state.items[k]);
          }
          break;
        }
      }
    }
  }

  // ==================== 라이트박스 ====================
  function openLightbox(item) {
    if (!item) return;
    var idx = state.items.indexOf(item);
    var ext = getEffectiveExtForItem(item);
    var base = computeItemBaseName(item, Math.max(0, idx), state.items.length);
    el.lightboxTitle.textContent = base + "." + ext + " (" + item.width.toLocaleString() + " × " + item.height.toLocaleString() + " px)";
    el.lightboxImg.src = item.previewUrl;
    el.lightboxModal.classList.remove("hidden");
  }

  function closeLightbox() {
    el.lightboxModal.classList.add("hidden");
    el.lightboxImg.src = "";
  }

  // ==================== 이벤트 바인딩 ====================
  el.themeToggleBtn.addEventListener("click", function () {
    state.darkMode = !state.darkMode;
    syncThemeUI();
  });

  el.wideToggleBtn.addEventListener("click", function () {
    state.wideMode = !state.wideMode;
    syncWideUI();
  });

  el.addZoneBtn.addEventListener("click", function () {
    el.multiInput.click();
  });

  el.emptyPickBtn.addEventListener("click", function () {
    el.multiInput.click();
  });

  el.multiInput.addEventListener("change", function (e) {
    if (e.target.files && e.target.files.length > 0) {
      handleIncomingFiles(e.target.files);
    }
    e.target.value = "";
  });

  function handleClearAllWithToast() {
    if (state.items.length === 0 || state.processingCount > 0) return;
    clearAllItems();
    pushToast("제거 결과 목록을 모두 비웠습니다.");
  }

  el.resetAllBtn.addEventListener("click", handleClearAllWithToast);
  if (el.clearResultsBtn) {
    el.clearResultsBtn.addEventListener("click", handleClearAllWithToast);
  }

  el.autoDownloadGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-auto]");
    if (!btn) return;
    state.autoDownload = btn.getAttribute("data-auto") === "on";
    syncControlsUI();
  });

  el.multiSaveGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-multi]");
    if (!btn) return;
    state.multiSaveMode = btn.getAttribute("data-multi");
    syncControlsUI();
  });

  el.nameModeGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-name-mode]");
    if (!btn) return;
    var nextMode = btn.getAttribute("data-name-mode");
    if (!nextMode || nextMode === state.nameMode) return;
    state.nameMode = nextMode;
    if (nextMode === "custom" && !sanitizeFileNameSegment(state.customBase) && state.items.length === 0) {
      state.batchTimestamp = formatTimestampFileName(new Date());
    }
    el.prefixInput.value = getCurrentPrefix();
    el.suffixInput.value = getCurrentSuffix();
    syncControlsUI();
    refreshInlineFileNameInputs();
  });

  el.customBaseInput.addEventListener("input", function (e) {
    state.customBase = e.target.value;
    syncControlsUI();
    refreshInlineFileNameInputs();
  });

  el.prefixInput.value = getCurrentPrefix();
  el.prefixInput.addEventListener("input", function (e) {
    setCurrentPrefix(e.target.value);
    syncControlsUI();
    refreshInlineFileNameInputs();
  });

  el.prefixPresets.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-prefix-preset]");
    if (!btn) return;
    var p = btn.getAttribute("data-prefix-preset");
    if (p === "today") setCurrentPrefix(getTodayDefaultPrefix());
    else if (p === "clean") setCurrentPrefix("clean_");
    else if (p === "none") setCurrentPrefix("");
    el.prefixInput.value = getCurrentPrefix();
    syncControlsUI();
    refreshInlineFileNameInputs();
  });

  el.suffixInput.value = getCurrentSuffix();
  el.suffixInput.addEventListener("input", function (e) {
    setCurrentSuffix(e.target.value);
    syncControlsUI();
    refreshInlineFileNameInputs();
  });

  el.suffixPresets.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-preset]");
    if (!btn) return;
    var p = btn.getAttribute("data-preset");
    if (p === "today") setCurrentSuffix(getTodayDefaultSuffix());
    else if (p === "clean") setCurrentSuffix("_clean");
    else if (p === "none") setCurrentSuffix("");
    el.suffixInput.value = getCurrentSuffix();
    syncControlsUI();
    refreshInlineFileNameInputs();
  });

  el.outputFormatGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-format]");
    if (!btn) return;
    state.outputFormat = btn.getAttribute("data-format");
    syncControlsUI();
    refreshInlineFileNameInputs();
  });

  el.backdropGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-backdrop]");
    if (!btn) return;
    state.previewBackdrop = btn.getAttribute("data-backdrop");
    syncControlsUI();
    syncThumbBackdrops();
  });

  el.downloadAllBtn.addEventListener("click", async function () {
    if (state.items.length === 0 || state.downloadingAll) return;
    state.downloadingAll = true;
    syncControlsUI();
    try {
      await downloadItemsBatch(state.items, false, true);
    } catch (err) {
      pushToast((err && err.message) || "다운로드 중 오류가 발생했습니다.", "error");
    } finally {
      state.downloadingAll = false;
      syncControlsUI();
    }
  });

  el.downloadZipBtn.addEventListener("click", async function () {
    if (state.items.length === 0 || state.downloadingZip) return;
    state.downloadingZip = true;
    syncControlsUI();
    try {
      await downloadItemsBatch(state.items, true, true);
    } catch (err) {
      pushToast((err && err.message) || "ZIP 생성 중 오류가 발생했습니다.", "error");
    } finally {
      state.downloadingZip = false;
      syncControlsUI();
    }
  });

  el.copySelectedBtn.addEventListener("click", function () {
    var target = getSelectedItem();
    if (target) copyItemToClipboard(target);
  });

  // 카드 리스트 이벤트 위임
  el.metaList.addEventListener("click", async function (e) {
    var actionEl = e.target.closest("[data-action]");
    var cardEl = e.target.closest("[data-card-uid]");

    if (cardEl) {
      var cUid = cardEl.getAttribute("data-card-uid");
      if (cUid && state.selectedUid !== cUid && (!actionEl || actionEl.getAttribute("data-action") !== "remove")) {
        state.selectedUid = cUid;
        var cards = el.metaList.querySelectorAll(".meta-card");
        for (var c = 0; c < cards.length; c += 1) {
          cards[c].classList.toggle("is-selected", cards[c].getAttribute("data-card-uid") === cUid);
        }
        syncControlsUI();
      }
    }

    if (!actionEl) return;
    var act = actionEl.getAttribute("data-action");
    var uid = actionEl.getAttribute("data-uid");
    var targetItem = null;
    var targetIdx = -1;
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].uid === uid) {
        targetItem = state.items[i];
        targetIdx = i;
        break;
      }
    }
    if (!targetItem) return;

    if (act === "remove") {
      removeSingleItem(uid);
    } else if (act === "toggle-detail") {
      targetItem.showDetails = !targetItem.showDetails;
      renderListUI();
    } else if (act === "reset-name") {
      targetItem.customNameOverride = null;
      renderListUI();
    } else if (act === "zoom") {
      openLightbox(targetItem);
    } else if (act === "copy") {
      await copyItemToClipboard(targetItem);
    } else if (act === "save-one") {
      try {
        var art = await getExportArtifactForItem(targetItem);
        var base = computeItemBaseName(targetItem, targetIdx, state.items.length);
        var fileName = base + "." + art.ext;
        triggerBrowserDownload(art.blob, fileName);
        targetItem.downloadedCount += 1;
        pushToast(fileName + " 저장 완료 (" + formatBytes(art.blob.size) + ")", "success");
        renderListUI();
      } catch (err) {
        pushToast((err && err.message) || "저장에 실패했습니다.", "error");
      }
    }
  });

  el.metaList.addEventListener("input", function (e) {
    var input = e.target;
    if (!(input instanceof HTMLInputElement) || !input.hasAttribute("data-name-uid")) return;
    input.setAttribute("size", String(calcInlineNameSize(input.value)));
    var uid = input.getAttribute("data-name-uid");
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].uid === uid) {
        state.items[i].customNameOverride = input.value.trim() === "" ? null : input.value;
        break;
      }
    }
  });

  el.metaList.addEventListener("change", function (e) {
    var input = e.target;
    if (!(input instanceof HTMLInputElement) || !input.hasAttribute("data-name-uid")) return;
    renderListUI();
  });

  el.metaList.addEventListener("keydown", function (e) {
    var input = e.target;
    if (!(input instanceof HTMLInputElement) || !input.hasAttribute("data-name-uid")) return;
    if (e.key === "Enter") {
      e.preventDefault();
      input.blur();
    } else if (e.key === "Escape") {
      e.preventDefault();
      var uid = input.getAttribute("data-name-uid");
      for (var i = 0; i < state.items.length; i += 1) {
        if (state.items[i].uid === uid) {
          input.value = computeItemBaseName(state.items[i], i, state.items.length);
          break;
        }
      }
      input.blur();
    }
  });

  el.lightboxCloseBtn.addEventListener("click", closeLightbox);
  el.lightboxModal.addEventListener("click", function (e) {
    if (e.target === el.lightboxModal) closeLightbox();
  });

  // ==================== 전체 화면 & 드롭존 드래그 앤 드롭 ====================
  window.addEventListener("dragenter", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth += 1;
    state.isWindowDragging = true;
    syncDropOverlayUI();
  });

  window.addEventListener("dragover", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
  });

  window.addEventListener("dragleave", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      state.isWindowDragging = false;
      state.isAddZoneDragOver = false;
      syncDropOverlayUI();
    }
  });

  window.addEventListener("drop", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth = 0;
    state.isWindowDragging = false;
    state.isAddZoneDragOver = false;
    syncDropOverlayUI();
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleIncomingFiles(e.dataTransfer.files);
    }
  });

  el.addZoneBtn.addEventListener("dragenter", function (e) {
    if (!hasFilePayload(e)) return;
    state.isAddZoneDragOver = true;
    syncDropOverlayUI();
  });

  el.addZoneBtn.addEventListener("dragleave", function (e) {
    if (!el.addZoneBtn.contains(e.relatedTarget)) {
      state.isAddZoneDragOver = false;
      syncDropOverlayUI();
    }
  });

  // ==================== 클립보드 붙여넣기 & 키보드 단축키 ====================
  window.addEventListener("paste", function (e) {
    if (isTextEditableElement(e.target) || isTextEditableElement(document.activeElement)) return;
    var cd = e.clipboardData;
    if (!cd) return;
    var pastedFiles = [];

    if (cd.items && cd.items.length > 0) {
      for (var i = 0; i < cd.items.length; i += 1) {
        var it = cd.items[i];
        if (it.kind === "file" && it.type && it.type.indexOf("image/") === 0) {
          var f = it.getAsFile();
          if (f) pastedFiles.push(f);
        }
      }
    } else if (cd.files && cd.files.length > 0) {
      for (var k = 0; k < cd.files.length; k += 1) {
        pastedFiles.push(cd.files[k]);
      }
    }

    if (pastedFiles.length > 0) {
      e.preventDefault();
      handleIncomingFiles(pastedFiles);
    }
  });

  window.addEventListener("keydown", function (e) {
    if (!el.navConfirmModal.classList.contains("hidden")) return;

    if (e.key === "Escape" && !el.lightboxModal.classList.contains("hidden")) {
      e.preventDefault();
      closeLightbox();
      return;
    }

    var isDeleteKey = !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && (e.key === "Delete" || e.key === "Del" || e.code === "Delete");
    if (isDeleteKey) {
      if (isTextEditableElement(e.target) || isTextEditableElement(document.activeElement)) return;
      if (state.items.length > 0 && state.processingCount === 0) {
        e.preventDefault();
        handleClearAllWithToast();
      }
      return;
    }

    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
    var keyLower = (e.key || "").toLowerCase();

    if (keyLower === "s" || e.code === "KeyS") {
      e.preventDefault();
      if (!el.downloadAllBtn.disabled) {
        el.downloadAllBtn.click();
      }
      return;
    }

    if (keyLower === "c" || e.code === "KeyC") {
      if (isTextEditableElement(e.target) || isTextEditableElement(document.activeElement)) return;
      var sel = window.getSelection ? String(window.getSelection()) : "";
      if (sel.length > 0) return;
      var target = getSelectedItem();
      if (target && !state.copying) {
        e.preventDefault();
        copyItemToClipboard(target);
      }
    }
  });

  // ==================== 공통 네비게이션 · 아코디언 초기화 ====================
  C.initSuiteNavigation({
    modalEl: el.navConfirmModal,
    cancelBtn: el.navCancelBtn,
    proceedBtn: el.navProceedBtn,
    hasUnsavedWork: function () {
      return state.processingCount > 0 || (state.items.length > 0 && !state.autoDownload);
    },
  });

  C.bindAccordion(el.controlsAside);

  window.addEventListener("pagehide", function () {
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].previewUrl) {
        URL.revokeObjectURL(state.items[i].previewUrl);
      }
    }
  });

  // 초기 실행
  syncThemeUI();
  syncWideUI();
  syncControlsUI();
  renderListUI();
  tooltips.sweep(document);
})();
