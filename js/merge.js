(function () {
  "use strict";

  var C = window.SL109;
  var MAX_CANVAS_SIDE = C.MAX_CANVAS_SIDE;
  var MAX_CANVAS_AREA = C.MAX_CANVAS_AREA;
  var ACCEPTED_IMAGE_EXT = /\.(png|jpe?g|webp|gif|bmp|avif|svg|ico)$/i;

  var ICONS = {
    arrowLR: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg>',
    arrowUD: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/></svg>',
    grip: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>',
    x: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    chevUp: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>',
    chevDown: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    flipH: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 7 5 5-5 5V7"/><path d="m21 7-5 5 5 5V7"/><path d="M12 20v2"/><path d="M12 14v2"/><path d="M12 8v2"/><path d="M12 2v2"/></svg>',
    flipV: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 3-5 5-5-5h10"/><path d="m17 21-5-5-5 5h10"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/></svg>',
    rotateCw: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',
    sliders: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>',
    checkMini: '<svg class="icon-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    refresh: '<svg class="icon-11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
    download: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    copy: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg class="icon-14" style="color:#10b981" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    loader: '<svg class="icon-14 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>',
    alert: '<svg class="icon-14" style="margin-top:2px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
  };

  // 애플리케이션 상태
  var state = {
    darkMode: document.documentElement.classList.contains("dark"),
    wideMode: document.documentElement.classList.contains("wide"),
    images: [],
    direction: "horizontal",
    gridCols: 2,
    layoutMode: "original",
    frameScale: "largest",
    fitMode: "contain",
    aspectRatio: "auto",
    align: "center",
    gap: 0,
    padding: 0,
    bgMode: "transparent",
    customBgColor: "#ffffff",
    exportFormat: "png",
    fileName: "",
    previewBackdrop: "checker",
    zoomMode: "fit",
    viewportWidth: 800,
    viewportHeight: 600,
    isWindowDragging: false,
    isAddZoneDragOver: false,
    draggingItemIndex: null,
    dragOverItemIndex: null,
    downloading: false,
    copying: false,
    copiedRecently: false,
    editingImageUid: null,
    exportRegionActive: false,
    exportRegion: null,
    textLayers: [],
    selectedTextUid: null,
    mergePlan: null,
  };

  var dragDepth = 0;
  var pendingReplaceIndex = null;
  var rafRenderId = null;
  var copiedTimerId = null;
  var panState = { active: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 };
  var cropDragState = {
    active: false,
    pointerId: null,
    uid: null,
    startClientX: 0,
    startClientY: 0,
    startRatioX: 0.5,
    startRatioY: 0.5,
    overflowW: 0,
    overflowH: 0,
    canDragX: false,
    canDragY: false,
  };
  var textDragState = {
    active: false,
    pointerId: null,
    uid: null,
    startClientX: 0,
    startClientY: 0,
    startXRatio: 0.5,
    startYRatio: 0.1,
  };
  var textResizeState = {
    active: false,
    pointerId: null,
    handleEl: null,
    uid: null,
    dir: "se",
    startClientX: 0,
    startClientY: 0,
    lastClientX: 0,
    lastClientY: 0,
    lastShiftKey: false,
    anchorX: 0,
    anchorY: 0,
    signX: 1,
    signY: 1,
    startBoxW: 100,
    startBoxH: 50,
    startFontSize: 36,
    startScaleX: 1,
    startPadX: 20,
    startPadY: 12,
    startBorderRadius: 12,
    startTextStrokeWidth: 0,
  };
  var inlineEditUid = null;
  var canvasActiveTextUid = null;
  var regionDragState = {
    active: false,
    pointerId: null,
    mode: null, // 'draw' | 'move' | 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w'
    startClientX: 0,
    startClientY: 0,
    anchorCanvasX: 0,
    anchorCanvasY: 0,
    startRegion: null,
  };
  var hoveredClipUid = null;
  var hoveredTextUid = null;
  var measureScratchCtx = null;

  // DOM 참조
  var el = {
    appRoot: document.getElementById("appRoot"),
    controlsAside: document.getElementById("controlsAside"),
    multiInput: document.getElementById("multiInput"),
    replaceInput: document.getElementById("replaceInput"),
    windowDropOverlay: document.getElementById("windowDropOverlay"),
    headerCopyShortcutLabel: document.getElementById("headerCopyShortcutLabel"),
    headerSaveShortcutLabel: document.getElementById("headerSaveShortcutLabel"),
    wideToggleBtn: document.getElementById("wideToggleBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    imageCountBadge: document.getElementById("imageCountBadge"),
    toggleSelectAllBtn: document.getElementById("toggleSelectAllBtn"),
    toggleSelectAllText: document.getElementById("toggleSelectAllText"),
    reverseOrderBtn: document.getElementById("reverseOrderBtn"),
    reverseOrderIcon: document.getElementById("reverseOrderIcon"),
    resetAllBtn: document.getElementById("resetAllBtn"),
    addZoneBtn: document.getElementById("addZoneBtn"),
    imageListWrap: document.getElementById("imageListWrap"),
    reorderHint: document.getElementById("reorderHint"),
    imageList: document.getElementById("imageList"),
    directionAccSummary: document.getElementById("directionAccSummary"),
    directionGroup: document.getElementById("directionGroup"),
    gridColsRow: document.getElementById("gridColsRow"),
    gridColsGroup: document.getElementById("gridColsGroup"),
    layoutModeGroup: document.getElementById("layoutModeGroup"),
    layoutModeHint: document.getElementById("layoutModeHint"),
    originalOptionsWrap: document.getElementById("originalOptionsWrap"),
    fitOptionsWrap: document.getElementById("fitOptionsWrap"),
    aspectRatioGroup: document.getElementById("aspectRatioGroup"),
    aspectRatioHint: document.getElementById("aspectRatioHint"),
    fitModeGroup: document.getElementById("fitModeGroup"),
    fitModeHint: document.getElementById("fitModeHint"),
    frameScaleGroup: document.getElementById("frameScaleGroup"),
    frameScaleHint: document.getElementById("frameScaleHint"),
    alignRow: document.getElementById("alignRow"),
    alignRowLabel: document.getElementById("alignRowLabel"),
    alignGroup: document.getElementById("alignGroup"),
    cropDragGuideBox: document.getElementById("cropDragGuideBox"),
    spacingAccSummary: document.getElementById("spacingAccSummary"),
    gapPresets: document.getElementById("gapPresets"),
    gapInput: document.getElementById("gapInput"),
    paddingPresets: document.getElementById("paddingPresets"),
    paddingInput: document.getElementById("paddingInput"),
    jpgBgHint: document.getElementById("jpgBgHint"),
    bgModeGroup: document.getElementById("bgModeGroup"),
    customSwatchDot: document.getElementById("customSwatchDot"),
    customColorRow: document.getElementById("customColorRow"),
    customColorPicker: document.getElementById("customColorPicker"),
    customColorText: document.getElementById("customColorText"),
    textCountBadge: document.getElementById("textCountBadge"),
    clearAllTextsBtn: document.getElementById("clearAllTextsBtn"),
    quickAddTextBtn: document.getElementById("quickAddTextBtn"),
    textEmptyPanel: document.getElementById("textEmptyPanel"),
    textQuickCreateGrid: document.getElementById("textQuickCreateGrid"),
    textEditorWrap: document.getElementById("textEditorWrap"),
    textChipList: document.getElementById("textChipList"),
    dupTextBtn: document.getElementById("dupTextBtn"),
    delTextBtn: document.getElementById("delTextBtn"),
    textApplyPresetGroup: document.getElementById("textApplyPresetGroup"),
    txtContentInput: document.getElementById("txtContentInput"),
    txtFontSelect: document.getElementById("txtFontSelect"),
    txtSizeSlider: document.getElementById("txtSizeSlider"),
    txtSizeInput: document.getElementById("txtSizeInput"),
    txtWeightGroup: document.getElementById("txtWeightGroup"),
    txtAlignGroup: document.getElementById("txtAlignGroup"),
    txtQuickColorSwatches: document.getElementById("txtQuickColorSwatches"),
    txtColorPicker: document.getElementById("txtColorPicker"),
    txtColorText: document.getElementById("txtColorText"),
    txtStrokeSlider: document.getElementById("txtStrokeSlider"),
    txtStrokeColorPicker: document.getElementById("txtStrokeColorPicker"),
    txtStrokeValLabel: document.getElementById("txtStrokeValLabel"),
    txtBoxOpacityPresets: document.getElementById("txtBoxOpacityPresets"),
    txtBgOpacitySlider: document.getElementById("txtBgOpacitySlider"),
    txtBgColorPicker: document.getElementById("txtBgColorPicker"),
    txtBgOpacityLabel: document.getElementById("txtBgOpacityLabel"),
    txtBorderWidthSlider: document.getElementById("txtBorderWidthSlider"),
    txtBorderColorPicker: document.getElementById("txtBorderColorPicker"),
    txtBorderWidthLabel: document.getElementById("txtBorderWidthLabel"),
    txtBorderStyleRow: document.getElementById("txtBorderStyleRow"),
    txtBorderStyleGroup: document.getElementById("txtBorderStyleGroup"),
    txtRadiusSlider: document.getElementById("txtRadiusSlider"),
    txtRadiusLabel: document.getElementById("txtRadiusLabel"),
    txtRadiusPresets: document.getElementById("txtRadiusPresets"),
    txtPadXSlider: document.getElementById("txtPadXSlider"),
    txtPadXLabel: document.getElementById("txtPadXLabel"),
    txtPadYSlider: document.getElementById("txtPadYSlider"),
    txtPadYLabel: document.getElementById("txtPadYLabel"),
    txtPosSnapGrid: document.getElementById("txtPosSnapGrid"),
    formatQualityLabel: document.getElementById("formatQualityLabel"),
    formatGroup: document.getElementById("formatGroup"),
    exportScopeHint: document.getElementById("exportScopeHint"),
    exportScopeGroup: document.getElementById("exportScopeGroup"),
    exportRegionPanel: document.getElementById("exportRegionPanel"),
    resetRegionBtn: document.getElementById("resetRegionBtn"),
    regXInput: document.getElementById("regXInput"),
    regYInput: document.getElementById("regYInput"),
    regWInput: document.getElementById("regWInput"),
    regHInput: document.getElementById("regHInput"),
    fileNameAccHint: document.getElementById("fileNameAccHint"),
    fileNameInput: document.getElementById("fileNameInput"),
    fileExtLabel: document.getElementById("fileExtLabel"),
    planSummaryBox: document.getElementById("planSummaryBox"),
    downloadBtn: document.getElementById("downloadBtn"),
    downloadBtnIcon: document.getElementById("downloadBtnIcon"),
    downloadBtnText: document.getElementById("downloadBtnText"),
    downloadBtnKbd: document.getElementById("downloadBtnKbd"),
    copyBtn: document.getElementById("copyBtn"),
    copyBtnIcon: document.getElementById("copyBtnIcon"),
    copyBtnText: document.getElementById("copyBtnText"),
    copyBtnKbd: document.getElementById("copyBtnKbd"),
    toolbarDims: document.getElementById("toolbarDims"),
    singleImgHint: document.getElementById("singleImgHint"),
    cropDragToolbarHint: document.getElementById("cropDragToolbarHint"),
    regionToolbarHint: document.getElementById("regionToolbarHint"),
    toolbarRegionBtn: document.getElementById("toolbarRegionBtn"),
    backdropGroup: document.getElementById("backdropGroup"),
    zoomFitBtn: document.getElementById("zoomFitBtn"),
    zoomFitLabel: document.getElementById("zoomFitLabel"),
    zoom100Btn: document.getElementById("zoom100Btn"),
    zoomOutBtn: document.getElementById("zoomOutBtn"),
    zoomInBtn: document.getElementById("zoomInBtn"),
    previewViewport: document.getElementById("previewViewport"),
    emptyStateCard: document.getElementById("emptyStateCard"),
    emptyPickBtn: document.getElementById("emptyPickBtn"),
    noSelectedCard: document.getElementById("noSelectedCard"),
    selectAllFromEmptyBtn: document.getElementById("selectAllFromEmptyBtn"),
    limitErrorCard: document.getElementById("limitErrorCard"),
    limitErrorReason: document.getElementById("limitErrorReason"),
    canvasHolder: document.getElementById("canvasHolder"),
    previewCanvas: document.getElementById("previewCanvas"),
    cropSlotHighlight: document.getElementById("cropSlotHighlight"),
    cropSlotBadge: document.getElementById("cropSlotBadge"),
    textSlotHighlight: document.getElementById("textSlotHighlight"),
    textSlotBadge: document.getElementById("textSlotBadge"),
    inlineTextEditor: document.getElementById("inlineTextEditor"),
    exportCropOverlay: document.getElementById("exportCropOverlay"),
    cropMaskTop: document.getElementById("cropMaskTop"),
    cropMaskBottom: document.getElementById("cropMaskBottom"),
    cropMaskLeft: document.getElementById("cropMaskLeft"),
    cropMaskRight: document.getElementById("cropMaskRight"),
    exportCropBox: document.getElementById("exportCropBox"),
    exportCropPill: document.getElementById("exportCropPill"),
    exportCropDimsText: document.getElementById("exportCropDimsText"),
    exportCropCloseBtn: document.getElementById("exportCropCloseBtn"),
    toastStack: document.getElementById("toastStack"),
    uiTooltip: document.getElementById("uiTooltip"),
    uiTooltipText: document.getElementById("uiTooltipText"),
  };

  // ==================== 공통 런타임 바인딩 (SL109) ====================
  var escapeHtml = C.escapeHtml;
  var hasFilePayload = C.hasFilePayload;
  var formatBytes = C.formatBytes;
  var formatTimestampFileName = C.formatTimestampFileName;
  var isTextEditableElement = C.isTextEditableElement;
  var canvasToBlobAsync = C.canvasToBlobAsync;
  var stripImageMetadataBuffer = C.stripImageMetadataBuffer;
  var cleanStealthOnCanvas = C.cleanStealthOnCanvas;
  var ensureCleanExportBlob = C.ensureCleanExportBlob;
  var loadHtmlImageFromBlob = C.loadHtmlImageFromBlob;
  var pushToast = C.createToast(el.toastStack, 3000);
  var tooltips = C.initTooltips({
    tooltipEl: el.uiTooltip,
    textEl: el.uiTooltipText,
    shouldSuppress: function () {
      return cropDragState.active || regionDragState.active || textDragState.active || textResizeState.active || panState.active || state.draggingItemIndex !== null;
    },
    shouldSkipTarget: function (target) {
      return target.classList.contains("item-name") && target.scrollWidth <= target.clientWidth;
    },
  });
  var sweepNativeTitles = tooltips.sweep;
  var hideCustomTooltip = tooltips.hide;

  function probeHtmlImageHasStealth(img) {
    return C.probeHtmlImageStealthDetections(img).length > 0;
  }

  function stripPngPixelStealthBinary(pngBytes) {
    return C.stripPngPixelStealthBinary(pngBytes, { fastFilter: true });
  }

  function getOrientedDimensions(img) {
    if (img.rotation === 90 || img.rotation === 270) {
      return { width: img.rawHeight, height: img.rawWidth };
    }
    return { width: img.rawWidth, height: img.rawHeight };
  }

  async function bakeCleanPixelsFromBlob(sourceBlob, fileName) {
    var loaded = await loadHtmlImageFromBlob(sourceBlob, fileName);
    var w = loaded.img.naturalWidth;
    var h = loaded.img.naturalHeight;
    if (w > MAX_CANVAS_SIDE || h > MAX_CANVAS_SIDE || w * h > MAX_CANVAS_AREA) {
      return { loaded: loaded, blobSize: sourceBlob.size, baked: false };
    }

    var canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext("2d");
    if (!ctx) {
      return { loaded: loaded, blobSize: sourceBlob.size, baked: false };
    }
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = "copy";
    ctx.drawImage(loaded.img, 0, 0, w, h);
    URL.revokeObjectURL(loaded.objectUrl);

    cleanStealthOnCanvas(canvas);

    var rawPngBlob = await canvasToBlobAsync(canvas, "image/png");
    canvas.width = 0;
    canvas.height = 0;

    var cleanBlob = await ensureCleanExportBlob(rawPngBlob);
    var cleanLoaded = await loadHtmlImageFromBlob(cleanBlob, fileName);
    return { loaded: cleanLoaded, blobSize: cleanBlob.size, baked: true };
  }

  // ==================== 개별 이미지 색감·필터·디테일 편집 엔진 (WebGL GPU + 2D 폴백) ====================
  var ADJUSTMENT_SLIDER_SPECS = [
    { key: "brightness", label: "명도", min: -100, max: 100, step: 1, unit: "" },
    { key: "contrast", label: "대비", min: -100, max: 100, step: 1, unit: "" },
    { key: "saturation", label: "채도", min: -100, max: 100, step: 1, unit: "" },
    { key: "hue", label: "색상", min: -180, max: 180, step: 1, unit: "°" },
    { key: "temperature", label: "색온도", min: -100, max: 100, step: 1, unit: "" },
    { key: "tint", label: "틴트", min: -100, max: 100, step: 1, unit: "" },
    { key: "sharpen", label: "선명도", min: 0, max: 100, step: 1, unit: "" },
    { key: "blur", label: "흐림", min: 0, max: 100, step: 1, unit: "" },
  ];

  function createDefaultAdjustments() {
    return {
      brightness: 0,
      contrast: 0,
      saturation: 0,
      hue: 0,
      temperature: 0,
      tint: 0,
      sharpen: 0,
      blur: 0,
      grayscale: false,
      sepia: false,
      invert: false,
    };
  }

  function cloneAdjustments(adj) {
    var base = createDefaultAdjustments();
    if (!adj) return base;
    base.brightness = Number(adj.brightness) || 0;
    base.contrast = Number(adj.contrast) || 0;
    base.saturation = Number(adj.saturation) || 0;
    base.hue = Number(adj.hue) || 0;
    base.temperature = Number(adj.temperature) || 0;
    base.tint = Number(adj.tint) || 0;
    base.sharpen = Math.max(0, Number(adj.sharpen) || 0);
    base.blur = Math.max(0, Number(adj.blur) || 0);
    base.grayscale = Boolean(adj.grayscale);
    base.sepia = Boolean(adj.sepia);
    base.invert = Boolean(adj.invert);
    return base;
  }

  function hasImageAdjustments(img) {
    if (!img || !img.adjustments) return false;
    var a = img.adjustments;
    return a.brightness !== 0 || a.contrast !== 0 || a.saturation !== 0 || a.hue !== 0 || a.temperature !== 0 || a.tint !== 0 || a.sharpen !== 0 || a.blur !== 0 || Boolean(a.grayscale) || Boolean(a.sepia) || Boolean(a.invert);
  }

  function getAdjustmentCacheKey(img) {
    var a = img.adjustments;
    return [img.objectUrl, a.brightness, a.contrast, a.saturation, a.hue, a.temperature, a.tint, a.sharpen, a.blur, a.grayscale ? 1 : 0, a.sepia ? 1 : 0, a.invert ? 1 : 0].join("|");
  }

  function formatAdjValueText(key, val) {
    var n = Math.round(Number(val) || 0);
    var suffix = key === "hue" ? "°" : "";
    if (n > 0 && key !== "sharpen" && key !== "blur") {
      return "+" + n + suffix;
    }
    return String(n) + suffix;
  }

  function computeHueMatrix(hueDeg) {
    var rad = (hueDeg * Math.PI) / 180;
    var c = Math.cos(rad);
    var s = Math.sin(rad);
    var m00 = 0.213 + c * 0.787 - s * 0.213;
    var m01 = 0.715 - c * 0.715 - s * 0.715;
    var m02 = 0.072 - c * 0.072 + s * 0.928;
    var m10 = 0.213 - c * 0.213 + s * 0.143;
    var m11 = 0.715 + c * 0.285 + s * 0.14;
    var m12 = 0.072 - c * 0.072 - s * 0.283;
    var m20 = 0.213 - c * 0.213 - s * 0.787;
    var m21 = 0.715 - c * 0.715 + s * 0.715;
    var m22 = 0.072 + c * 0.928 + s * 0.072;
    return new Float32Array([m00, m10, m20, m01, m11, m21, m02, m12, m22]);
  }

  function computeContrastFactor(contrastVal) {
    var cn = (Number(contrastVal) || 0) / 100;
    return cn >= 0 ? 1 / (1 - cn * 0.75) : 1 + cn * 0.85;
  }

  function computeBlurRadiusPx(blurVal) {
    var b = Math.max(0, Math.min(100, Number(blurVal) || 0));
    if (b <= 0) return 0;
    return Math.pow(b / 100, 1.35) * 28;
  }

  var glFilterEngine = null;
  var glFilterInitTried = false;

  function compileGlShader(gl, type, source) {
    var shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function linkGlProgram(gl, vsSrc, fsSrc) {
    var vs = compileGlShader(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compileGlShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return null;
    }
    var prog = gl.createProgram();
    if (!prog) return null;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function createNpLinearTexture(gl) {
    var tex = gl.createTexture();
    if (!tex) return null;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return tex;
  }

  function getGlFilterEngine() {
    if (glFilterEngine && glFilterEngine.gl && !glFilterEngine.gl.isContextLost()) {
      return glFilterEngine;
    }
    if (glFilterInitTried && (!glFilterEngine || glFilterEngine.failed)) {
      return null;
    }
    glFilterInitTried = true;

    try {
      var glCanvas = document.createElement("canvas");
      var glAttrs = {
        alpha: true,
        premultipliedAlpha: false,
        preserveDrawingBuffer: true,
        antialias: false,
        depth: false,
        stencil: false,
      };
      var gl = glCanvas.getContext("webgl", glAttrs) || glCanvas.getContext("experimental-webgl", glAttrs);
      if (!gl) {
        glFilterEngine = { failed: true };
        return null;
      }

      var vsSrc = ["attribute vec2 a_pos;", "uniform float u_flipY;", "varying vec2 v_uv;", "void main() {", "  float v = u_flipY > 0.5 ? (0.5 - a_pos.y * 0.5) : (a_pos.y * 0.5 + 0.5);", "  v_uv = vec2(a_pos.x * 0.5 + 0.5, v);", "  gl_Position = vec4(a_pos, 0.0, 1.0);", "}"].join("\n");

      var blurFsSrc = [
        "precision highp float;",
        "varying vec2 v_uv;",
        "uniform sampler2D u_tex;",
        "uniform vec2 u_step;",
        "uniform float u_sigma;",
        "void main() {",
        "  vec4 center = texture2D(u_tex, v_uv);",
        "  if (u_sigma <= 0.001) { gl_FragColor = center; return; }",
        "  float twoSigmaSq = 2.0 * u_sigma * u_sigma;",
        "  vec3 sumPremult = vec3(0.0);",
        "  float sumAlpha = 0.0;",
        "  float sumWeight = 0.0;",
        "  for (int i = -8; i <= 8; i++) {",
        "    float fi = float(i);",
        "    float w = exp(-(fi * fi) / twoSigmaSq);",
        "    vec4 s = texture2D(u_tex, v_uv + u_step * fi);",
        "    sumPremult += s.rgb * s.a * w;",
        "    sumAlpha += s.a * w;",
        "    sumWeight += w;",
        "  }",
        "  float outA = sumAlpha / sumWeight;",
        "  vec3 outRgb = sumAlpha > 0.00001 ? (sumPremult / sumAlpha) : vec3(0.0);",
        "  gl_FragColor = vec4(clamp(outRgb, 0.0, 1.0), clamp(outA, 0.0, 1.0));",
        "}",
      ].join("\n");

      var adjustFsSrc = [
        "precision highp float;",
        "varying vec2 v_uv;",
        "uniform sampler2D u_tex;",
        "uniform vec2 u_texel;",
        "uniform float u_sharpen;",
        "uniform float u_invert;",
        "uniform mat3 u_hueMat;",
        "uniform float u_temp;",
        "uniform float u_tint;",
        "uniform float u_sat;",
        "uniform float u_grayscale;",
        "uniform float u_sepia;",
        "uniform float u_bright;",
        "uniform float u_contrast;",
        "void main() {",
        "  vec4 base = texture2D(u_tex, v_uv);",
        "  if (base.a <= 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0); return; }",
        "  vec3 rgb = base.rgb;",
        "  if (u_sharpen > 0.001) {",
        "    vec4 tl = texture2D(u_tex, v_uv + vec2(-u_texel.x, -u_texel.y));",
        "    vec4 tc = texture2D(u_tex, v_uv + vec2(0.0, -u_texel.y));",
        "    vec4 tr = texture2D(u_tex, v_uv + vec2(u_texel.x, -u_texel.y));",
        "    vec4 ml = texture2D(u_tex, v_uv + vec2(-u_texel.x, 0.0));",
        "    vec4 mr = texture2D(u_tex, v_uv + vec2(u_texel.x, 0.0));",
        "    vec4 bl = texture2D(u_tex, v_uv + vec2(-u_texel.x, u_texel.y));",
        "    vec4 bc = texture2D(u_tex, v_uv + vec2(0.0, u_texel.y));",
        "    vec4 br = texture2D(u_tex, v_uv + vec2(u_texel.x, u_texel.y));",
        "    vec3 sumP = base.rgb * base.a * 4.0",
        "      + (tc.rgb * tc.a + ml.rgb * ml.a + mr.rgb * mr.a + bc.rgb * bc.a) * 2.0",
        "      + (tl.rgb * tl.a + tr.rgb * tr.a + bl.rgb * bl.a + br.rgb * br.a);",
        "    float sumA = base.a * 4.0 + (tc.a + ml.a + mr.a + bc.a) * 2.0 + (tl.a + tr.a + bl.a + br.a);",
        "    vec3 localBlur = sumA > 0.0001 ? (sumP / sumA) : rgb;",
        "    rgb = clamp(rgb + (rgb - localBlur) * u_sharpen, 0.0, 1.0);",
        "  }",
        "  if (u_invert > 0.5) { rgb = vec3(1.0) - rgb; }",
        "  rgb = clamp(u_hueMat * rgb, 0.0, 1.0);",
        "  if (abs(u_temp) > 0.001 || abs(u_tint) > 0.001) {",
        "    float lumT = dot(rgb, vec3(0.2126, 0.7152, 0.0722));",
        "    vec3 curve = rgb * (vec3(1.2) - 0.5 * rgb);",
        "    rgb.r += u_temp * (0.18 * curve.r + 0.04 * lumT) + u_tint * (0.12 * curve.r + 0.03 * lumT);",
        "    rgb.g += u_temp * (0.03 * curve.g) - u_tint * (0.16 * curve.g + 0.04 * lumT);",
        "    rgb.b -= u_temp * (0.18 * curve.b + 0.04 * lumT) - u_tint * (0.12 * curve.b + 0.03 * lumT);",
        "    rgb = clamp(rgb, 0.0, 1.0);",
        "  }",
        "  float lumS = dot(rgb, vec3(0.2126, 0.7152, 0.0722));",
        "  rgb = clamp(mix(vec3(lumS), rgb, u_sat), 0.0, 1.0);",
        "  if (u_grayscale > 0.5) {",
        "    float g = dot(rgb, vec3(0.2126, 0.7152, 0.0722));",
        "    rgb = vec3(g);",
        "  }",
        "  if (u_sepia > 0.5) {",
        "    vec3 sep = vec3(",
        "      dot(rgb, vec3(0.393, 0.769, 0.189)),",
        "      dot(rgb, vec3(0.349, 0.686, 0.168)),",
        "      dot(rgb, vec3(0.272, 0.534, 0.131))",
        "    );",
        "    rgb = clamp(sep, 0.0, 1.0);",
        "  }",
        "  if (u_bright > 0.001) {",
        "    rgb = pow(clamp(rgb, 0.0, 1.0), vec3(1.0 / (1.0 + u_bright * 1.2))) * (1.0 + u_bright * 0.25);",
        "    rgb = clamp(rgb, 0.0, 1.0);",
        "  } else if (u_bright < -0.001) {",
        "    rgb = pow(clamp(rgb, 0.0, 1.0), vec3(1.0 - u_bright * 0.8)) * (1.0 + u_bright);",
        "    rgb = clamp(rgb, 0.0, 1.0);",
        "  }",
        "  if (abs(u_contrast - 1.0) > 0.001) {",
        "    rgb = clamp((rgb - vec3(0.5)) * u_contrast + vec3(0.5), 0.0, 1.0);",
        "  }",
        "  gl_FragColor = vec4(rgb, base.a);",
        "}",
      ].join("\n");

      var blurProg = linkGlProgram(gl, vsSrc, blurFsSrc);
      var adjustProg = linkGlProgram(gl, vsSrc, adjustFsSrc);
      if (!blurProg || !adjustProg) {
        glFilterEngine = { failed: true };
        return null;
      }

      var quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

      var srcTex = createNpLinearTexture(gl);
      var pingTex = createNpLinearTexture(gl);
      var pongTex = createNpLinearTexture(gl);
      var pingFbo = gl.createFramebuffer();
      var pongFbo = gl.createFramebuffer();

      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

      glFilterEngine = {
        failed: false,
        canvas: glCanvas,
        gl: gl,
        maxTexSize: gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096,
        quadBuf: quadBuf,
        srcTex: srcTex,
        cachedUid: null,
        cachedUrl: null,
        fboW: 0,
        fboH: 0,
        pingTex: pingTex,
        pongTex: pongTex,
        pingFbo: pingFbo,
        pongFbo: pongFbo,
        blurProg: blurProg,
        blurLoc: {
          pos: gl.getAttribLocation(blurProg, "a_pos"),
          flipY: gl.getUniformLocation(blurProg, "u_flipY"),
          tex: gl.getUniformLocation(blurProg, "u_tex"),
          step: gl.getUniformLocation(blurProg, "u_step"),
          sigma: gl.getUniformLocation(blurProg, "u_sigma"),
        },
        adjustProg: adjustProg,
        adjLoc: {
          pos: gl.getAttribLocation(adjustProg, "a_pos"),
          flipY: gl.getUniformLocation(adjustProg, "u_flipY"),
          tex: gl.getUniformLocation(adjustProg, "u_tex"),
          texel: gl.getUniformLocation(adjustProg, "u_texel"),
          sharpen: gl.getUniformLocation(adjustProg, "u_sharpen"),
          invert: gl.getUniformLocation(adjustProg, "u_invert"),
          hueMat: gl.getUniformLocation(adjustProg, "u_hueMat"),
          temp: gl.getUniformLocation(adjustProg, "u_temp"),
          tint: gl.getUniformLocation(adjustProg, "u_tint"),
          sat: gl.getUniformLocation(adjustProg, "u_sat"),
          grayscale: gl.getUniformLocation(adjustProg, "u_grayscale"),
          sepia: gl.getUniformLocation(adjustProg, "u_sepia"),
          bright: gl.getUniformLocation(adjustProg, "u_bright"),
          contrast: gl.getUniformLocation(adjustProg, "u_contrast"),
        },
      };
      return glFilterEngine;
    } catch (_) {
      glFilterEngine = { failed: true };
      return null;
    }
  }

  function renderAdjustmentsWebGL(img, outCanvas) {
    var eng = getGlFilterEngine();
    if (!eng) return false;
    var w = img.rawWidth;
    var h = img.rawHeight;
    if (w > eng.maxTexSize || h > eng.maxTexSize) return false;

    var gl = eng.gl;
    var a = img.adjustments;

    try {
      if (eng.canvas.width !== w) eng.canvas.width = w;
      if (eng.canvas.height !== h) eng.canvas.height = h;

      if (eng.cachedUid !== img.uid || eng.cachedUrl !== img.objectUrl) {
        gl.bindTexture(gl.TEXTURE_2D, eng.srcTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img.element);
        eng.cachedUid = img.uid;
        eng.cachedUrl = img.objectUrl;
      }

      var activeInputTex = eng.srcTex;
      var blurPx = computeBlurRadiusPx(a.blur);

      if (blurPx > 0.05) {
        if (eng.fboW !== w || eng.fboH !== h) {
          gl.bindTexture(gl.TEXTURE_2D, eng.pingTex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
          gl.bindFramebuffer(gl.FRAMEBUFFER, eng.pingFbo);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, eng.pingTex, 0);
          if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            return false;
          }

          gl.bindTexture(gl.TEXTURE_2D, eng.pongTex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
          gl.bindFramebuffer(gl.FRAMEBUFFER, eng.pongFbo);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, eng.pongTex, 0);
          if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            return false;
          }

          eng.fboW = w;
          eng.fboH = h;
        }

        var passes = blurPx <= 5 ? 1 : blurPx <= 14 ? 2 : 3;
        var iterRadius = blurPx / Math.sqrt(passes);
        var stride = Math.max(1, iterRadius / 3.2);
        var sigma = iterRadius / stride;

        gl.useProgram(eng.blurProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, eng.quadBuf);
        gl.enableVertexAttribArray(eng.blurLoc.pos);
        gl.vertexAttribPointer(eng.blurLoc.pos, 2, gl.FLOAT, false, 0, 0);
        gl.uniform1f(eng.blurLoc.flipY, 0);
        gl.uniform1i(eng.blurLoc.tex, 0);
        gl.uniform1f(eng.blurLoc.sigma, sigma);
        gl.viewport(0, 0, w, h);

        for (var p = 0; p < passes; p += 1) {
          // 가로 패스 -> pingFbo
          gl.bindFramebuffer(gl.FRAMEBUFFER, eng.pingFbo);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, activeInputTex);
          gl.uniform2f(eng.blurLoc.step, stride / w, 0);
          gl.drawArrays(gl.TRIANGLES, 0, 6);

          // 세로 패스 -> pongFbo
          gl.bindFramebuffer(gl.FRAMEBUFFER, eng.pongFbo);
          gl.bindTexture(gl.TEXTURE_2D, eng.pingTex);
          gl.uniform2f(eng.blurLoc.step, 0, stride / h);
          gl.drawArrays(gl.TRIANGLES, 0, 6);

          activeInputTex = eng.pongTex;
        }
      }

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(eng.adjustProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, eng.quadBuf);
      gl.enableVertexAttribArray(eng.adjLoc.pos);
      gl.vertexAttribPointer(eng.adjLoc.pos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, activeInputTex);
      gl.uniform1i(eng.adjLoc.tex, 0);
      gl.uniform1f(eng.adjLoc.flipY, 1);
      gl.uniform2f(eng.adjLoc.texel, 1 / w, 1 / h);
      gl.uniform1f(eng.adjLoc.sharpen, (Math.max(0, a.sharpen) / 100) * 2.2);
      gl.uniform1f(eng.adjLoc.invert, a.invert ? 1 : 0);
      gl.uniformMatrix3fv(eng.adjLoc.hueMat, false, computeHueMatrix(a.hue));
      gl.uniform1f(eng.adjLoc.temp, a.temperature / 100);
      gl.uniform1f(eng.adjLoc.tint, a.tint / 100);
      var sn = a.saturation / 100;
      gl.uniform1f(eng.adjLoc.sat, sn >= 0 ? 1 + sn * 1.5 : 1 + sn);
      gl.uniform1f(eng.adjLoc.grayscale, a.grayscale ? 1 : 0);
      gl.uniform1f(eng.adjLoc.sepia, a.sepia ? 1 : 0);
      gl.uniform1f(eng.adjLoc.bright, a.brightness / 100);
      gl.uniform1f(eng.adjLoc.contrast, computeContrastFactor(a.contrast));

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (outCanvas.width !== w) outCanvas.width = w;
      if (outCanvas.height !== h) outCanvas.height = h;
      var outCtx = outCanvas.getContext("2d");
      if (!outCtx) return false;
      outCtx.imageSmoothingEnabled = false;
      outCtx.globalCompositeOperation = "copy";
      outCtx.drawImage(eng.canvas, 0, 0, w, h);
      outCtx.globalCompositeOperation = "source-over";
      return true;
    } catch (_) {
      return false;
    }
  }

  function applySeparableBlurRgba(data, w, h, radiusPx) {
    var r = Math.max(1, Math.min(32, Math.round(radiusPx * 0.65)));
    if (w < 1 || h < 1) return;
    var total = w * h * 4;
    var premult = new Float32Array(total);
    var tmp = new Float32Array(total);

    for (var i = 0; i < total; i += 4) {
      var a = data[i + 3];
      premult[i] = data[i] * a;
      premult[i + 1] = data[i + 1] * a;
      premult[i + 2] = data[i + 2] * a;
      premult[i + 3] = a;
    }

    var invWin = 1 / (2 * r + 1);
    for (var pass = 0; pass < 2; pass += 1) {
      // 가로 패스 (CLAMP_TO_EDGE 슬라이딩 윈도우)
      for (var y = 0; y < h; y += 1) {
        var rowOff = y * w * 4;
        var sr = 0,
          sg = 0,
          sb = 0,
          sa = 0;
        for (var k = -r; k <= r; k += 1) {
          var cx = k < 0 ? 0 : k >= w ? w - 1 : k;
          var idx = rowOff + cx * 4;
          sr += premult[idx];
          sg += premult[idx + 1];
          sb += premult[idx + 2];
          sa += premult[idx + 3];
        }
        for (var x = 0; x < w; x += 1) {
          var outIdx = rowOff + x * 4;
          tmp[outIdx] = sr * invWin;
          tmp[outIdx + 1] = sg * invWin;
          tmp[outIdx + 2] = sb * invWin;
          tmp[outIdx + 3] = sa * invWin;

          var leftX = x - r < 0 ? 0 : x - r;
          var rightX = x + r + 1 >= w ? w - 1 : x + r + 1;
          var lIdx = rowOff + leftX * 4;
          var rIdx = rowOff + rightX * 4;
          sr += premult[rIdx] - premult[lIdx];
          sg += premult[rIdx + 1] - premult[lIdx + 1];
          sb += premult[rIdx + 2] - premult[lIdx + 2];
          sa += premult[rIdx + 3] - premult[lIdx + 3];
        }
      }

      // 세로 패스 (CLAMP_TO_EDGE 슬라이딩 윈도우)
      var stride = w * 4;
      for (var col = 0; col < w; col += 1) {
        var colOff = col * 4;
        var vr = 0,
          vg = 0,
          vb = 0,
          va = 0;
        for (var ky = -r; ky <= r; ky += 1) {
          var cy = ky < 0 ? 0 : ky >= h ? h - 1 : ky;
          var vIdx = cy * stride + colOff;
          vr += tmp[vIdx];
          vg += tmp[vIdx + 1];
          vb += tmp[vIdx + 2];
          va += tmp[vIdx + 3];
        }
        for (var py = 0; py < h; py += 1) {
          var dstIdx = py * stride + colOff;
          premult[dstIdx] = vr * invWin;
          premult[dstIdx + 1] = vg * invWin;
          premult[dstIdx + 2] = vb * invWin;
          premult[dstIdx + 3] = va * invWin;

          var topY = py - r < 0 ? 0 : py - r;
          var botY = py + r + 1 >= h ? h - 1 : py + r + 1;
          var tIdx = topY * stride + colOff;
          var bIdx = botY * stride + colOff;
          vr += tmp[bIdx] - tmp[tIdx];
          vg += tmp[bIdx + 1] - tmp[tIdx + 1];
          vb += tmp[bIdx + 2] - tmp[tIdx + 2];
          va += tmp[bIdx + 3] - tmp[tIdx + 3];
        }
      }
    }

    for (var j = 0; j < total; j += 4) {
      var outA = premult[j + 3];
      if (outA <= 0.01) {
        data[j] = 0;
        data[j + 1] = 0;
        data[j + 2] = 0;
        data[j + 3] = 0;
      } else {
        var rUn = Math.round(premult[j] / outA);
        var gUn = Math.round(premult[j + 1] / outA);
        var bUn = Math.round(premult[j + 2] / outA);
        var aUn = Math.round(outA);
        data[j] = rUn < 0 ? 0 : rUn > 255 ? 255 : rUn;
        data[j + 1] = gUn < 0 ? 0 : gUn > 255 ? 255 : gUn;
        data[j + 2] = bUn < 0 ? 0 : bUn > 255 ? 255 : bUn;
        data[j + 3] = aUn < 0 ? 0 : aUn > 255 ? 255 : aUn;
      }
    }
  }

  function renderAdjustmentsCpu2D(img, outCanvas) {
    var w = img.rawWidth;
    var h = img.rawHeight;
    if (outCanvas.width !== w) outCanvas.width = w;
    if (outCanvas.height !== h) outCanvas.height = h;
    var ctx = outCanvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    var a = img.adjustments;
    var blurPx = computeBlurRadiusPx(a.blur);
    ctx.clearRect(0, 0, w, h);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img.element, 0, 0, w, h);

    var imgData = ctx.getImageData(0, 0, w, h);
    var data = imgData.data;

    if (blurPx >= 0.5) {
      applySeparableBlurRgba(data, w, h, blurPx);
    }

    if (a.sharpen > 0) {
      var srcCopy = new Uint8ClampedArray(data);
      var amount = (a.sharpen / 100) * 2.2;
      for (var y = 0; y < h; y += 1) {
        var y0 = y > 0 ? y - 1 : 0;
        var y2 = y + 1 < h ? y + 1 : h - 1;
        for (var x = 0; x < w; x += 1) {
          var cIdx = (y * w + x) * 4;
          var ca = srcCopy[cIdx + 3];
          if (ca === 0) continue;
          var x0 = x > 0 ? x - 1 : 0;
          var x2 = x + 1 < w ? x + 1 : w - 1;
          var iTL = (y0 * w + x0) * 4;
          var iTC = (y0 * w + x) * 4;
          var iTR = (y0 * w + x2) * 4;
          var iML = (y * w + x0) * 4;
          var iMR = (y * w + x2) * 4;
          var iBL = (y2 * w + x0) * 4;
          var iBC = (y2 * w + x) * 4;
          var iBR = (y2 * w + x2) * 4;

          var sumA = ca * 4 + (srcCopy[iTC + 3] + srcCopy[iML + 3] + srcCopy[iMR + 3] + srcCopy[iBC + 3]) * 2 + (srcCopy[iTL + 3] + srcCopy[iTR + 3] + srcCopy[iBL + 3] + srcCopy[iBR + 3]);
          if (sumA > 0) {
            for (var ch = 0; ch < 3; ch += 1) {
              var cv = srcCopy[cIdx + ch];
              var sumP = cv * ca * 4 + (srcCopy[iTC + ch] * srcCopy[iTC + 3] + srcCopy[iML + ch] * srcCopy[iML + 3] + srcCopy[iMR + ch] * srcCopy[iMR + 3] + srcCopy[iBC + ch] * srcCopy[iBC + 3]) * 2 + (srcCopy[iTL + ch] * srcCopy[iTL + 3] + srcCopy[iTR + ch] * srcCopy[iTR + 3] + srcCopy[iBL + ch] * srcCopy[iBL + 3] + srcCopy[iBR + ch] * srcCopy[iBR + 3]);
              var lb = sumP / sumA;
              var sv = cv + (cv - lb) * amount;
              data[cIdx + ch] = sv < 0 ? 0 : sv > 255 ? 255 : Math.round(sv);
            }
          }
        }
      }
    }

    var hm = computeHueMatrix(a.hue);
    var hasHue = a.hue !== 0;
    var tempN = a.temperature / 100;
    var tintN = a.tint / 100;
    var hasTempTint = tempN !== 0 || tintN !== 0;
    var sn = a.saturation / 100;
    var satFactor = sn >= 0 ? 1 + sn * 1.5 : 1 + sn;
    var hasSat = a.saturation !== 0;
    var brightN = a.brightness / 100;
    var contrastF = computeContrastFactor(a.contrast);
    var hasContrast = a.contrast !== 0;

    var brightLut = null;
    if (brightN !== 0 || hasContrast) {
      brightLut = new Uint8ClampedArray(256);
      for (var v = 0; v < 256; v += 1) {
        var nv = v / 255;
        if (brightN > 0) {
          nv = Math.pow(nv, 1 / (1 + brightN * 1.2)) * (1 + brightN * 0.25);
          if (nv > 1) nv = 1;
        } else if (brightN < 0) {
          nv = Math.pow(nv, 1 - brightN * 0.8) * (1 + brightN);
          if (nv < 0) nv = 0;
        }
        if (hasContrast) {
          nv = (nv - 0.5) * contrastF + 0.5;
        }
        brightLut[v] = Math.max(0, Math.min(255, Math.round(nv * 255)));
      }
    }

    for (var i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0) continue;
      var r = data[i] / 255;
      var g = data[i + 1] / 255;
      var b = data[i + 2] / 255;

      if (a.invert) {
        r = 1 - r;
        g = 1 - g;
        b = 1 - b;
      }

      if (hasHue) {
        var hr = hm[0] * r + hm[3] * g + hm[6] * b;
        var hg = hm[1] * r + hm[4] * g + hm[7] * b;
        var hb = hm[2] * r + hm[5] * g + hm[8] * b;
        r = hr < 0 ? 0 : hr > 1 ? 1 : hr;
        g = hg < 0 ? 0 : hg > 1 ? 1 : hg;
        b = hb < 0 ? 0 : hb > 1 ? 1 : hb;
      }

      if (hasTempTint) {
        var lumT = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        var cr = r * (1.2 - 0.5 * r);
        var cg = g * (1.2 - 0.5 * g);
        var cb = b * (1.2 - 0.5 * b);
        r += tempN * (0.18 * cr + 0.04 * lumT) + tintN * (0.12 * cr + 0.03 * lumT);
        g += tempN * (0.03 * cg) - tintN * (0.16 * cg + 0.04 * lumT);
        b -= tempN * (0.18 * cb + 0.04 * lumT) - tintN * (0.12 * cb + 0.03 * lumT);
        r = r < 0 ? 0 : r > 1 ? 1 : r;
        g = g < 0 ? 0 : g > 1 ? 1 : g;
        b = b < 0 ? 0 : b > 1 ? 1 : b;
      }

      if (hasSat) {
        var lumS = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = lumS + (r - lumS) * satFactor;
        g = lumS + (g - lumS) * satFactor;
        b = lumS + (b - lumS) * satFactor;
        r = r < 0 ? 0 : r > 1 ? 1 : r;
        g = g < 0 ? 0 : g > 1 ? 1 : g;
        b = b < 0 ? 0 : b > 1 ? 1 : b;
      }

      if (a.grayscale) {
        var gr = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = gr;
        g = gr;
        b = gr;
      }

      if (a.sepia) {
        var sr = 0.393 * r + 0.769 * g + 0.189 * b;
        var sg = 0.349 * r + 0.686 * g + 0.168 * b;
        var sb = 0.272 * r + 0.534 * g + 0.131 * b;
        r = sr > 1 ? 1 : sr;
        g = sg > 1 ? 1 : sg;
        b = sb > 1 ? 1 : sb;
      }

      var ri = Math.round(r * 255);
      var gi = Math.round(g * 255);
      var bi = Math.round(b * 255);
      if (brightLut) {
        data[i] = brightLut[ri];
        data[i + 1] = brightLut[gi];
        data[i + 2] = brightLut[bi];
      } else {
        data[i] = ri;
        data[i + 1] = gi;
        data[i + 2] = bi;
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  function disposeImageEditResources(img) {
    if (!img) return;
    if (img.editedCanvas) {
      img.editedCanvas.width = 0;
      img.editedCanvas.height = 0;
      img.editedCanvas = null;
    }
    img.editedCacheKey = null;
    if (glFilterEngine && glFilterEngine.cachedUid === img.uid) {
      glFilterEngine.cachedUid = null;
      glFilterEngine.cachedUrl = null;
    }
  }

  function getRenderableImageSource(img) {
    if (!img) return null;
    if (!hasImageAdjustments(img)) {
      if (img.editedCanvas) {
        img.editedCanvas.width = 0;
        img.editedCanvas.height = 0;
        img.editedCanvas = null;
        img.editedCacheKey = null;
      }
      return img.element;
    }

    var key = getAdjustmentCacheKey(img);
    if (img.editedCanvas && img.editedCacheKey === key) {
      return img.editedCanvas;
    }

    if (!img.editedCanvas) {
      img.editedCanvas = document.createElement("canvas");
    }
    var okGl = renderAdjustmentsWebGL(img, img.editedCanvas);
    if (!okGl) {
      renderAdjustmentsCpu2D(img, img.editedCanvas);
    }
    img.editedCacheKey = key;
    return img.editedCanvas;
  }

  function renderThumbForImage(img) {
    if (!img || !el.imageList) return;
    var thumbImg = el.imageList.querySelector('img[data-img-uid="' + img.uid + '"]');
    var thumbCanvas = el.imageList.querySelector('canvas[data-thumb-uid="' + img.uid + '"]');
    var edited = hasImageAdjustments(img);
    if (!edited) {
      disposeImageEditResources(img);
      if (thumbImg) thumbImg.classList.remove("hidden");
      if (thumbCanvas) thumbCanvas.classList.add("hidden");
      return;
    }
    if (!thumbCanvas) return;
    var src = getRenderableImageSource(img);
    if (!src) return;

    var rawW = Math.max(1, img.rawWidth);
    var rawH = Math.max(1, img.rawHeight);
    var maxSide = 76;
    var scale = Math.min(1, maxSide / rawW, maxSide / rawH);
    var tw = Math.max(1, Math.round(rawW * scale));
    var th = Math.max(1, Math.round(rawH * scale));
    if (thumbCanvas.width !== tw) thumbCanvas.width = tw;
    if (thumbCanvas.height !== th) thumbCanvas.height = th;

    var boxCss = 36;
    var cssScale = Math.min(1, boxCss / rawW, boxCss / rawH);
    thumbCanvas.style.width = Math.max(1, Math.round(rawW * cssScale)) + "px";
    thumbCanvas.style.height = Math.max(1, Math.round(rawH * cssScale)) + "px";

    var tCtx = thumbCanvas.getContext("2d");
    if (tCtx) {
      tCtx.clearRect(0, 0, tw, th);
      tCtx.drawImage(src, 0, 0, tw, th);
    }
    if (thumbImg) thumbImg.classList.add("hidden");
    thumbCanvas.classList.remove("hidden");
  }

  function getActiveImages() {
    var out = [];
    for (var i = 0; i < state.images.length; i += 1) {
      if (state.images[i].selected !== false) {
        out.push(state.images[i]);
      }
    }
    return out;
  }

  function clampStoredRegionToPlan(reg, plan) {
    if (!reg || !plan || plan.exceedsLimit) return null;
    var cw = plan.canvasWidth;
    var ch = plan.canvasHeight;
    var rawX = Math.round(reg.x || 0);
    var rawY = Math.round(reg.y || 0);
    if (rawX >= cw || rawY >= ch) {
      return null;
    }
    var rx = Math.max(0, Math.min(cw - 1, rawX));
    var ry = Math.max(0, Math.min(ch - 1, rawY));
    var rw = Math.max(1, Math.min(cw - rx, Math.round(reg.w || cw)));
    var rh = Math.max(1, Math.min(ch - ry, Math.round(reg.h || ch)));
    if (rx === 0 && ry === 0 && rw === cw && rh === ch) {
      return null;
    }
    return { x: rx, y: ry, w: rw, h: rh };
  }

  function getClampedExportRegion(plan) {
    if (!plan || plan.exceedsLimit) return null;
    if (!state.exportRegionActive || !state.exportRegion) {
      return { x: 0, y: 0, w: plan.canvasWidth, h: plan.canvasHeight };
    }
    var clamped = clampStoredRegionToPlan(state.exportRegion, plan);
    if (!clamped) {
      return { x: 0, y: 0, w: plan.canvasWidth, h: plan.canvasHeight };
    }
    return clamped;
  }

  function isPartialExportRegion(plan) {
    if (!plan || plan.exceedsLimit || !state.exportRegionActive) return false;
    var r = getClampedExportRegion(plan);
    if (!r) return false;
    return r.x > 0 || r.y > 0 || r.w < plan.canvasWidth || r.h < plan.canvasHeight;
  }

  // 업로드 즉시 렌더링을 위해 파일 디코딩만 먼저 수행 (메타데이터/스텔스 정리는 화면 표시 직후 백그라운드에서 비동기 처리)
  async function decodeImageFile(file) {
    var displayName = file.name || "clipboard-image.png";
    var isImage = (file.type && file.type.indexOf("image/") === 0) || ACCEPTED_IMAGE_EXT.test(displayName);
    if (!isImage) {
      throw new Error("이미지 파일이 아닙니다: " + displayName);
    }

    var loaded = await loadHtmlImageFromBlob(file, displayName);
    return {
      uid: Date.now() + "-" + Math.random().toString(36).slice(2, 9),
      name: displayName,
      mimeType: file.type || "image/png",
      fileSize: file.size,
      objectUrl: loaded.objectUrl,
      element: loaded.img,
      rawWidth: loaded.img.naturalWidth,
      rawHeight: loaded.img.naturalHeight,
      selected: true,
      rotation: 0,
      flipX: false,
      flipY: false,
      cropPosX: null,
      cropPosY: null,
      adjustments: createDefaultAdjustments(),
      editedCanvas: null,
      editedCacheKey: null,
      rawFile: file,
      sanitizePromise: null,
    };
  }

  async function sanitizeImageItem(item) {
    var file = item.rawFile;
    item.rawFile = null;
    if (!file || state.images.indexOf(item) === -1) return;

    var displayName = item.name;
    var metaRes = null;
    var pngStealthChecked = false;

    if (typeof file.arrayBuffer === "function") {
      try {
        var rawBuffer = await file.arrayBuffer();
        if (state.images.indexOf(item) === -1) return;
        metaRes = stripImageMetadataBuffer(rawBuffer, file.type, displayName);
        if (metaRes && metaRes.mimeType === "image/png" && !metaRes.needsCanvasStrip && metaRes.orientation <= 1) {
          var pngStealth = await stripPngPixelStealthBinary(metaRes.bytes);
          if (state.images.indexOf(item) === -1) return;
          pngStealthChecked = pngStealth.checked;
          if (pngStealth.changed) {
            metaRes = {
              changed: true,
              needsCanvasStrip: false,
              bytes: pngStealth.bytes,
              mimeType: "image/png",
              orientation: 1,
              tags: metaRes.tags,
              removedBytes: metaRes.removedBytes,
            };
          }
        }
      } catch (_) {
        metaRes = null;
      }
    }

    if (state.images.indexOf(item) === -1) return;

    var cleanLoaded = null;
    var effectiveMime = (metaRes && metaRes.mimeType) || item.mimeType;
    var effectiveSize = item.fileSize;
    var alreadyBaked = false;
    var currentSourceBlob = file;

    if (metaRes && (metaRes.needsCanvasStrip || (metaRes.changed && metaRes.orientation > 1))) {
      var bakedRes = await bakeCleanPixelsFromBlob(file, displayName);
      if (!bakedRes.baked) {
        URL.revokeObjectURL(bakedRes.loaded.objectUrl);
        return;
      }
      cleanLoaded = bakedRes.loaded;
      effectiveMime = "image/png";
      effectiveSize = bakedRes.blobSize;
      alreadyBaked = true;
    } else if (metaRes && metaRes.changed) {
      var strippedBlob = new Blob([metaRes.bytes], { type: effectiveMime });
      currentSourceBlob = strippedBlob;
      try {
        cleanLoaded = await loadHtmlImageFromBlob(strippedBlob, displayName);
        effectiveSize = strippedBlob.size;
      } catch (_) {
        var fallbackBaked = await bakeCleanPixelsFromBlob(file, displayName);
        if (!fallbackBaked.baked) {
          URL.revokeObjectURL(fallbackBaked.loaded.objectUrl);
          return;
        }
        cleanLoaded = fallbackBaked.loaded;
        effectiveMime = "image/png";
        effectiveSize = fallbackBaked.blobSize;
        alreadyBaked = true;
      }
    }

    if (state.images.indexOf(item) === -1) {
      if (cleanLoaded) URL.revokeObjectURL(cleanLoaded.objectUrl);
      return;
    }

    var checkTargetImg = cleanLoaded ? cleanLoaded.img : item.element;
    if (!alreadyBaked && !pngStealthChecked && checkTargetImg && probeHtmlImageHasStealth(checkTargetImg)) {
      var stealthBaked = await bakeCleanPixelsFromBlob(currentSourceBlob, displayName);
      if (stealthBaked.baked) {
        if (cleanLoaded) URL.revokeObjectURL(cleanLoaded.objectUrl);
        cleanLoaded = stealthBaked.loaded;
        effectiveMime = "image/png";
        effectiveSize = stealthBaked.blobSize;
      } else {
        URL.revokeObjectURL(stealthBaked.loaded.objectUrl);
      }
    }

    if (!cleanLoaded) return;

    if (state.images.indexOf(item) === -1) {
      URL.revokeObjectURL(cleanLoaded.objectUrl);
      return;
    }

    var oldUrl = item.objectUrl;
    var dimsChanged = cleanLoaded.img.naturalWidth > 0 && cleanLoaded.img.naturalHeight > 0 && (cleanLoaded.img.naturalWidth !== item.rawWidth || cleanLoaded.img.naturalHeight !== item.rawHeight);
    item.objectUrl = cleanLoaded.objectUrl;
    item.element = cleanLoaded.img;
    item.mimeType = effectiveMime;
    item.fileSize = effectiveSize;
    if (dimsChanged) {
      item.rawWidth = cleanLoaded.img.naturalWidth;
      item.rawHeight = cleanLoaded.img.naturalHeight;
    }
    item.editedCacheKey = null;
    if (glFilterEngine && glFilterEngine.cachedUid === item.uid) {
      glFilterEngine.cachedUid = null;
      glFilterEngine.cachedUrl = null;
    }

    var thumbEl = el.imageList.querySelector('img[data-img-uid="' + item.uid + '"]');
    if (thumbEl) {
      thumbEl.src = cleanLoaded.objectUrl;
    }
    URL.revokeObjectURL(oldUrl);

    if (dimsChanged) {
      recomputeAndRender({ rebuildList: true });
      return;
    }

    if (state.mergePlan && state.mergePlan.placements) {
      for (var p = 0; p < state.mergePlan.placements.length; p += 1) {
        if (state.mergePlan.placements[p].uid === item.uid) {
          state.mergePlan.placements[p].element = cleanLoaded.img;
        }
      }
    }

    if (hasImageAdjustments(item)) {
      renderThumbForImage(item);
      scheduleCanvasRender();
    }
  }

  function ensureItemSanitized(item) {
    if (!item) return Promise.resolve();
    if (!item.sanitizePromise) {
      item.sanitizePromise = sanitizeImageItem(item).catch(function () {});
    }
    return item.sanitizePromise;
  }

  function computeAlignOffset(containerSpan, itemSpan, align) {
    var diff = containerSpan - itemSpan;
    if (diff === 0 || align === "start") return 0;
    if (align === "end") return diff;
    // 정수 좌표 유지로 0.5px 서브픽셀 블러 원천 방지 (음수 오프셋에서도 대칭 유지)
    return diff > 0 ? Math.floor(diff / 2) : -Math.floor(-diff / 2);
  }

  function alignToRatio(align) {
    if (align === "start") return 0;
    if (align === "end") return 1;
    return 0.5;
  }

  function computeCoverAxisOffset(slotSpan, coverSpan, customRatio, align) {
    var overflow = coverSpan - slotSpan;
    if (overflow <= 0) return 0;
    if (typeof customRatio === "number" && Number.isFinite(customRatio)) {
      var clamped = Math.max(0, Math.min(1, customRatio));
      return -Math.round(overflow * clamped);
    }
    return computeAlignOffset(slotSpan, coverSpan, align);
  }

  function hasAnyCustomCrop() {
    var active = getActiveImages();
    for (var i = 0; i < active.length; i += 1) {
      var img = active[i];
      if (typeof img.cropPosX === "number" || typeof img.cropPosY === "number") {
        return true;
      }
    }
    return false;
  }

  function resetAllCustomCrops() {
    for (var i = 0; i < state.images.length; i += 1) {
      state.images[i].cropPosX = null;
      state.images[i].cropPosY = null;
    }
  }

  function buildSlotPlacement(params) {
    var img = params.img;
    var srcW = params.srcW;
    var srcH = params.srcH;
    var fitW = params.fitW;
    var fitH = params.fitH;
    var isFitScaled = params.isFitScaled;
    var slotX = params.slotX;
    var slotY = params.slotY;
    var slotW = params.slotW;
    var slotH = params.slotH;
    var fitMode = params.fitMode;
    var align = params.align;

    if (fitMode === "cover") {
      var coverW;
      var coverH;
      if (srcW === slotW && srcH === slotH) {
        coverW = slotW;
        coverH = slotH;
      } else if (srcW * slotH >= srcH * slotW) {
        coverH = slotH;
        coverW = Math.max(slotW, Math.round((srcW * slotH) / srcH));
      } else {
        coverW = slotW;
        coverH = Math.max(slotH, Math.round((srcH * slotW) / srcW));
      }

      var canDragX = coverW > slotW;
      var canDragY = coverH > slotH;
      var defaultRatio = alignToRatio(align);
      var effRatioX = canDragX ? (typeof img.cropPosX === "number" ? Math.max(0, Math.min(1, img.cropPosX)) : defaultRatio) : 0.5;
      var effRatioY = canDragY ? (typeof img.cropPosY === "number" ? Math.max(0, Math.min(1, img.cropPosY)) : defaultRatio) : 0.5;

      return {
        uid: img.uid,
        img: img,
        element: img.element,
        rotation: img.rotation,
        flipX: img.flipX,
        flipY: img.flipY,
        x: slotX + computeCoverAxisOffset(slotW, coverW, img.cropPosX, align),
        y: slotY + computeCoverAxisOffset(slotH, coverH, img.cropPosY, align),
        drawW: coverW,
        drawH: coverH,
        isScaled: coverW !== srcW || coverH !== srcH,
        hasClip: canDragX || canDragY,
        canDragX: canDragX,
        canDragY: canDragY,
        effRatioX: effRatioX,
        effRatioY: effRatioY,
        clipX: slotX,
        clipY: slotY,
        clipW: slotW,
        clipH: slotH,
      };
    }

    return {
      uid: img.uid,
      img: img,
      element: img.element,
      rotation: img.rotation,
      flipX: img.flipX,
      flipY: img.flipY,
      x: slotX + computeAlignOffset(slotW, fitW, align),
      y: slotY + computeAlignOffset(slotH, fitH, align),
      drawW: fitW,
      drawH: fitH,
      isScaled: isFitScaled,
      hasClip: false,
      canDragX: false,
      canDragY: false,
      effRatioX: 0.5,
      effRatioY: 0.5,
      clipX: slotX,
      clipY: slotY,
      clipW: slotW,
      clipH: slotH,
    };
  }

  function parseAspectRatioSpec(aspectRatio) {
    if (!aspectRatio || aspectRatio === "auto") return null;
    var parts = String(aspectRatio).split(":");
    if (parts.length !== 2) return null;
    var rw = Number(parts[0]);
    var rh = Number(parts[1]);
    if (!Number.isFinite(rw) || !Number.isFinite(rh) || rw <= 0 || rh <= 0) return null;
    return { rw: rw, rh: rh };
  }

  function computeMergePlan(images, options) {
    if (!images || images.length === 0) return null;

    var gap = Math.max(0, Math.round(options.gap));
    var padding = Math.max(0, Math.round(options.padding));
    var isOriginalMode = options.layoutMode !== "fit";
    var frameScale = options.frameScale || "largest";
    var fitMode = !isOriginalMode && options.fitMode === "cover" ? "cover" : "contain";
    var ratioSpec = isOriginalMode ? null : parseAspectRatioSpec(options.aspectRatio);
    var oriented = images.map(function (img) {
      var dim = getOrientedDimensions(img);
      return { img: img, width: dim.width, height: dim.height };
    });

    var placements = [];
    var contentWidth = 0;
    var contentHeight = 0;
    var uniformCellWidth = null;
    var uniformCellHeight = null;
    var unifiedAxisLabel = null;

    // 크기 맞춰 붙이기 모드에서 고정 비율(1:1 등)을 지정했거나 꽉 채우기(Cover)를 선택한 경우: 모든 칸을 동일한 크기(cellW × cellH)로 통일
    if (!isOriginalMode && (ratioSpec || fitMode === "cover")) {
      var cellW;
      var cellH;

      if (ratioSpec) {
        var rw = ratioSpec.rw;
        var rh = ratioSpec.rh;
        var unitWidths = oriented.map(function (o) {
          return Math.max(o.width, Math.round((o.height * rw) / rh));
        });

        var baseCellW;
        if (frameScale === "smallest") {
          baseCellW = Math.min.apply(null, unitWidths);
        } else if (frameScale === "first") {
          baseCellW = unitWidths[0];
        } else {
          baseCellW = Math.max.apply(null, unitWidths);
        }

        cellW = Math.max(1, Math.round(baseCellW));
        cellH = Math.max(1, Math.round((cellW * rh) / rw));
      } else if (frameScale === "first") {
        cellW = Math.max(1, Math.round(oriented[0].width));
        cellH = Math.max(1, Math.round(oriented[0].height));
      } else if (frameScale === "smallest") {
        cellW = Math.max(
          1,
          Math.round(
            Math.min.apply(
              null,
              oriented.map(function (o) {
                return o.width;
              }),
            ),
          ),
        );
        cellH = Math.max(
          1,
          Math.round(
            Math.min.apply(
              null,
              oriented.map(function (o) {
                return o.height;
              }),
            ),
          ),
        );
      } else {
        cellW = Math.max(
          1,
          Math.round(
            Math.max.apply(
              null,
              oriented.map(function (o) {
                return o.width;
              }),
            ),
          ),
        );
        cellH = Math.max(
          1,
          Math.round(
            Math.max.apply(
              null,
              oriented.map(function (o) {
                return o.height;
              }),
            ),
          ),
        );
      }

      uniformCellWidth = cellW;
      uniformCellHeight = cellH;

      var sizedFixed = oriented.map(function (o) {
        if (o.width === cellW && o.height === cellH) {
          return {
            img: o.img,
            srcW: o.width,
            srcH: o.height,
            drawW: o.width,
            drawH: o.height,
            isScaled: false,
          };
        }
        var fitW;
        var fitH;
        if (o.width * cellH >= o.height * cellW) {
          fitW = cellW;
          fitH = Math.min(cellH, Math.max(1, Math.round((o.height * cellW) / o.width)));
        } else {
          fitH = cellH;
          fitW = Math.min(cellW, Math.max(1, Math.round((o.width * cellH) / o.height)));
        }
        return {
          img: o.img,
          srcW: o.width,
          srcH: o.height,
          drawW: fitW,
          drawH: fitH,
          isScaled: fitW !== o.width || fitH !== o.height,
        };
      });

      if (options.direction === "horizontal") {
        contentWidth = cellW * sizedFixed.length + gap * Math.max(0, sizedFixed.length - 1);
        contentHeight = cellH;
        for (var fi = 0; fi < sizedFixed.length; fi += 1) {
          var sfH = sizedFixed[fi];
          placements.push(
            buildSlotPlacement({
              img: sfH.img,
              srcW: sfH.srcW,
              srcH: sfH.srcH,
              fitW: sfH.drawW,
              fitH: sfH.drawH,
              isFitScaled: sfH.isScaled,
              slotX: padding + fi * (cellW + gap),
              slotY: padding,
              slotW: cellW,
              slotH: cellH,
              fitMode: fitMode,
              align: options.align,
            }),
          );
        }
      } else if (options.direction === "vertical") {
        contentWidth = cellW;
        contentHeight = cellH * sizedFixed.length + gap * Math.max(0, sizedFixed.length - 1);
        for (var fj = 0; fj < sizedFixed.length; fj += 1) {
          var sfV = sizedFixed[fj];
          placements.push(
            buildSlotPlacement({
              img: sfV.img,
              srcW: sfV.srcW,
              srcH: sfV.srcH,
              fitW: sfV.drawW,
              fitH: sfV.drawH,
              isFitScaled: sfV.isScaled,
              slotX: padding,
              slotY: padding + fj * (cellH + gap),
              slotW: cellW,
              slotH: cellH,
              fitMode: fitMode,
              align: options.align,
            }),
          );
        }
      } else {
        var fixedCols = Math.max(1, Math.min(Math.max(2, options.gridCols), sizedFixed.length));
        var fixedRows = Math.ceil(sizedFixed.length / fixedCols);
        contentWidth = cellW * fixedCols + gap * Math.max(0, fixedCols - 1);
        contentHeight = cellH * fixedRows + gap * Math.max(0, fixedRows - 1);

        sizedFixed.forEach(function (sfG, idx) {
          var fRow = Math.floor(idx / fixedCols);
          var fCol = idx % fixedCols;
          placements.push(
            buildSlotPlacement({
              img: sfG.img,
              srcW: sfG.srcW,
              srcH: sfG.srcH,
              fitW: sfG.drawW,
              fitH: sfG.drawH,
              isFitScaled: sfG.isScaled,
              slotX: padding + fCol * (cellW + gap),
              slotY: padding + fRow * (cellH + gap),
              slotW: cellW,
              slotH: cellH,
              fitMode: fitMode,
              align: options.align,
            }),
          );
        });
      }
    } else if (options.direction === "horizontal") {
      var targetHeight = null;
      if (!isOriginalMode) {
        if (frameScale === "smallest") {
          targetHeight = Math.min.apply(
            null,
            oriented.map(function (o) {
              return o.height;
            }),
          );
        } else if (frameScale === "first") {
          targetHeight = oriented[0].height;
        } else {
          targetHeight = Math.max.apply(
            null,
            oriented.map(function (o) {
              return o.height;
            }),
          );
        }
        unifiedAxisLabel = "높이 " + Math.round(targetHeight).toLocaleString() + "px 통일";
      }

      var sizedH = oriented.map(function (o) {
        if (targetHeight === null || o.height === targetHeight) {
          return {
            img: o.img,
            srcW: o.width,
            srcH: o.height,
            drawW: o.width,
            drawH: o.height,
            isScaled: false,
          };
        }
        var scale = targetHeight / o.height;
        return {
          img: o.img,
          srcW: o.width,
          srcH: o.height,
          drawW: Math.max(1, Math.round(o.width * scale)),
          drawH: targetHeight,
          isScaled: true,
        };
      });

      contentWidth =
        sizedH.reduce(function (acc, s) {
          return acc + s.drawW;
        }, 0) +
        gap * Math.max(0, sizedH.length - 1);
      contentHeight = Math.max.apply(
        null,
        sizedH.map(function (s) {
          return s.drawH;
        }),
      );

      var cursorX = padding;
      for (var i = 0; i < sizedH.length; i += 1) {
        var sh = sizedH[i];
        placements.push(
          buildSlotPlacement({
            img: sh.img,
            srcW: sh.srcW,
            srcH: sh.srcH,
            fitW: sh.drawW,
            fitH: sh.drawH,
            isFitScaled: sh.isScaled,
            slotX: cursorX,
            slotY: padding,
            slotW: sh.drawW,
            slotH: contentHeight,
            fitMode: fitMode,
            align: options.align,
          }),
        );
        cursorX += sh.drawW + gap;
      }
    } else if (options.direction === "vertical") {
      var targetWidth = null;
      if (!isOriginalMode) {
        if (frameScale === "smallest") {
          targetWidth = Math.min.apply(
            null,
            oriented.map(function (o) {
              return o.width;
            }),
          );
        } else if (frameScale === "first") {
          targetWidth = oriented[0].width;
        } else {
          targetWidth = Math.max.apply(
            null,
            oriented.map(function (o) {
              return o.width;
            }),
          );
        }
        unifiedAxisLabel = "가로 " + Math.round(targetWidth).toLocaleString() + "px 통일";
      }

      var sizedV = oriented.map(function (o) {
        if (targetWidth === null || o.width === targetWidth) {
          return {
            img: o.img,
            srcW: o.width,
            srcH: o.height,
            drawW: o.width,
            drawH: o.height,
            isScaled: false,
          };
        }
        var scale = targetWidth / o.width;
        return {
          img: o.img,
          srcW: o.width,
          srcH: o.height,
          drawW: targetWidth,
          drawH: Math.max(1, Math.round(o.height * scale)),
          isScaled: true,
        };
      });

      contentWidth = Math.max.apply(
        null,
        sizedV.map(function (s) {
          return s.drawW;
        }),
      );
      contentHeight =
        sizedV.reduce(function (acc, s) {
          return acc + s.drawH;
        }, 0) +
        gap * Math.max(0, sizedV.length - 1);

      var cursorY = padding;
      for (var j = 0; j < sizedV.length; j += 1) {
        var sv = sizedV[j];
        placements.push(
          buildSlotPlacement({
            img: sv.img,
            srcW: sv.srcW,
            srcH: sv.srcH,
            fitW: sv.drawW,
            fitH: sv.drawH,
            isFitScaled: sv.isScaled,
            slotX: padding,
            slotY: cursorY,
            slotW: contentWidth,
            slotH: sv.drawH,
            fitMode: fitMode,
            align: options.align,
          }),
        );
        cursorY += sv.drawH + gap;
      }
    } else {
      // Grid (바둑판 배치)
      var effectiveCols = Math.max(1, Math.min(Math.max(2, options.gridCols), oriented.length));
      var targetGridWidth = null;
      if (!isOriginalMode) {
        if (frameScale === "smallest") {
          targetGridWidth = Math.min.apply(
            null,
            oriented.map(function (o) {
              return o.width;
            }),
          );
        } else if (frameScale === "first") {
          targetGridWidth = oriented[0].width;
        } else {
          targetGridWidth = Math.max.apply(
            null,
            oriented.map(function (o) {
              return o.width;
            }),
          );
        }
        unifiedAxisLabel = "열 가로 " + Math.round(targetGridWidth).toLocaleString() + "px 통일";
      }

      var sizedG = oriented.map(function (o) {
        if (targetGridWidth === null || o.width === targetGridWidth) {
          return {
            img: o.img,
            srcW: o.width,
            srcH: o.height,
            drawW: o.width,
            drawH: o.height,
            isScaled: false,
          };
        }
        var scale = targetGridWidth / o.width;
        return {
          img: o.img,
          srcW: o.width,
          srcH: o.height,
          drawW: targetGridWidth,
          drawH: Math.max(1, Math.round(o.height * scale)),
          isScaled: true,
        };
      });

      var numRows = Math.ceil(sizedG.length / effectiveCols);
      var colWidths = new Array(effectiveCols).fill(0);
      var rowHeights = new Array(numRows).fill(0);

      sizedG.forEach(function (s, idx) {
        var r = Math.floor(idx / effectiveCols);
        var c = idx % effectiveCols;
        if (s.drawW > colWidths[c]) colWidths[c] = s.drawW;
        if (s.drawH > rowHeights[r]) rowHeights[r] = s.drawH;
      });

      contentWidth =
        colWidths.reduce(function (acc, w) {
          return acc + w;
        }, 0) +
        gap * Math.max(0, effectiveCols - 1);
      contentHeight =
        rowHeights.reduce(function (acc, h) {
          return acc + h;
        }, 0) +
        gap * Math.max(0, numRows - 1);

      var colOffsets = new Array(effectiveCols).fill(0);
      var accX = padding;
      for (var c = 0; c < effectiveCols; c += 1) {
        colOffsets[c] = accX;
        accX += colWidths[c] + gap;
      }

      var rowOffsets = new Array(numRows).fill(0);
      var accY = padding;
      for (var r = 0; r < numRows; r += 1) {
        rowOffsets[r] = accY;
        accY += rowHeights[r] + gap;
      }

      sizedG.forEach(function (s, idx) {
        var row = Math.floor(idx / effectiveCols);
        var col = idx % effectiveCols;
        placements.push(
          buildSlotPlacement({
            img: s.img,
            srcW: s.srcW,
            srcH: s.srcH,
            fitW: s.drawW,
            fitH: s.drawH,
            isFitScaled: s.isScaled,
            slotX: colOffsets[col],
            slotY: rowOffsets[row],
            slotW: colWidths[col],
            slotH: rowHeights[row],
            fitMode: fitMode,
            align: options.align,
          }),
        );
      });
    }

    var canvasWidth = contentWidth + padding * 2;
    var canvasHeight = contentHeight + padding * 2;
    var area = canvasWidth * canvasHeight;

    var exceedsLimit = false;
    var limitReason = null;
    if (canvasWidth > MAX_CANVAS_SIDE || canvasHeight > MAX_CANVAS_SIDE) {
      exceedsLimit = true;
      limitReason = "결과 이미지의 가로 또는 세로 길이(" + canvasWidth.toLocaleString() + " × " + canvasHeight.toLocaleString() + " px)가 처리 가능한 최대 크기(" + MAX_CANVAS_SIDE.toLocaleString() + " px)를 초과합니다.";
    } else if (area > MAX_CANVAS_AREA) {
      exceedsLimit = true;
      limitReason = "결과 이미지의 총 픽셀 수(" + (area / 1000000).toFixed(1) + " MP)가 처리 가능한 안전 한계(약 268.4 MP)를 초과합니다.";
    }

    return {
      canvasWidth: canvasWidth,
      canvasHeight: canvasHeight,
      uniformCellWidth: uniformCellWidth,
      uniformCellHeight: uniformCellHeight,
      unifiedAxisLabel: unifiedAxisLabel,
      placements: placements,
      hasAnyScaling: placements.some(function (p) {
        return p.isScaled;
      }),
      hasAnyClip: placements.some(function (p) {
        return p.hasClip;
      }),
      exceedsLimit: exceedsLimit,
      limitReason: limitReason,
    };
  }

  function drawPlacementExact(ctx, p) {
    var sourceEl = p.img ? getRenderableImageSource(p.img) : p.element;
    if (!sourceEl) return;

    if (p.isScaled) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    } else {
      // 1:1 픽셀 매칭 시 보간 필터를 완전히 꺼서 원본 픽셀 그대로 복사
      ctx.imageSmoothingEnabled = false;
    }

    if (!p.hasClip && p.rotation === 0 && !p.flipX && !p.flipY) {
      ctx.drawImage(sourceEl, p.x, p.y, p.drawW, p.drawH);
      return;
    }

    // 삼각함수 부동소수점 오차 없이 정수 행렬로 정확히 좌우/상하 반전 및 90°/180°/270° 회전 렌더링
    ctx.save();
    if (p.hasClip) {
      ctx.beginPath();
      ctx.rect(p.clipX, p.clipY, p.clipW, p.clipH);
      ctx.clip();
    }
    ctx.translate(p.flipX ? p.x + p.drawW : p.x, p.flipY ? p.y + p.drawH : p.y);
    ctx.scale(p.flipX ? -1 : 1, p.flipY ? -1 : 1);

    if (p.rotation === 0) {
      ctx.drawImage(sourceEl, 0, 0, p.drawW, p.drawH);
    } else if (p.rotation === 90) {
      ctx.transform(0, 1, -1, 0, p.drawW, 0);
      ctx.drawImage(sourceEl, 0, 0, p.drawH, p.drawW);
    } else if (p.rotation === 180) {
      ctx.transform(-1, 0, 0, -1, p.drawW, p.drawH);
      ctx.drawImage(sourceEl, 0, 0, p.drawW, p.drawH);
    } else {
      ctx.transform(0, -1, 1, 0, 0, p.drawH);
      ctx.drawImage(sourceEl, 0, 0, p.drawH, p.drawW);
    }
    ctx.restore();
  }

  // ==================== 텍스트(메모 · 타이틀) 오버레이 측정 및 렌더링 ====================
  function getScratchMeasureCtx() {
    if (!measureScratchCtx) {
      var c = document.createElement("canvas");
      c.width = 4;
      c.height = 4;
      measureScratchCtx = c.getContext("2d");
    }
    return measureScratchCtx;
  }

  function resolveTextFontStack(fontFamily) {
    var key = String(fontFamily || "Pretendard");
    if (key === "Black Han Sans") return '"Black Han Sans", "Pretendard Variable", Pretendard, sans-serif';
    if (key === "Do Hyeon") return '"Do Hyeon", "Pretendard Variable", Pretendard, sans-serif';
    if (key === "Jua") return '"Jua", "Pretendard Variable", Pretendard, sans-serif';
    if (key === "Gowun Dodum") return '"Gowun Dodum", "Pretendard Variable", Pretendard, sans-serif';
    if (key === "Noto Serif KR") return '"Noto Serif KR", Georgia, serif';
    if (key === "monospace") return 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Courier New", "Pretendard Variable", Pretendard, sans-serif';
    return '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif';
  }

  function hexToRgbaString(hexColor, opacityPct) {
    var raw = String(hexColor || "#18181b").trim();
    var m = raw.match(/^#?([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/);
    var r = 24;
    var g = 24;
    var b = 27;
    if (m) {
      var h = m[1];
      if (h.length === 3) {
        r = parseInt(h[0] + h[0], 16);
        g = parseInt(h[1] + h[1], 16);
        b = parseInt(h[2] + h[2], 16);
      } else {
        r = parseInt(h.slice(0, 2), 16);
        g = parseInt(h.slice(2, 4), 16);
        b = parseInt(h.slice(4, 6), 16);
      }
    }
    var alpha = Math.max(0, Math.min(1, (Number(opacityPct) || 0) / 100));
    return "rgba(" + r + ", " + g + ", " + b + ", " + alpha.toFixed(3) + ")";
  }

  function traceRoundedRect(ctx, x, y, w, h, radius) {
    var r = Math.max(0, Math.min(Number(radius) || 0, w / 2, h / 2));
    ctx.beginPath();
    if (r <= 0.5) {
      ctx.rect(x, y, w, h);
      return;
    }
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function computeTextOverlayLayout(ctx, layer, canvasW, canvasH) {
    var rawStr = String(layer.text || "");
    var measureLines = (rawStr.length > 0 ? rawStr : " ").split(/\r?\n/);
    var drawLines = rawStr.length > 0 ? rawStr.split(/\r?\n/) : [];
    var fontSize = Math.max(8, Math.min(2000, Math.round(Number(layer.fontSize) || 36)));
    var weight = Number(layer.fontWeight) || 700;
    var fontSpec = weight + " " + fontSize + "px " + resolveTextFontStack(layer.fontFamily);

    ctx.save();
    ctx.font = fontSpec;
    ctx.textBaseline = "alphabetic";
    var maxLineW = 0;
    var sampleMetrics = ctx.measureText("가Ag");
    var asc = typeof sampleMetrics.actualBoundingBoxAscent === "number" && sampleMetrics.actualBoundingBoxAscent > 0 ? sampleMetrics.actualBoundingBoxAscent : fontSize * 0.78;
    var desc = typeof sampleMetrics.actualBoundingBoxDescent === "number" && sampleMetrics.actualBoundingBoxDescent >= 0 ? sampleMetrics.actualBoundingBoxDescent : fontSize * 0.22;
    var glyphVisualH = Math.max(fontSize * 0.72, asc + desc);
    var baselineShiftFromCenter = (asc - desc) / 2;

    for (var i = 0; i < measureLines.length; i += 1) {
      var lw = ctx.measureText(measureLines[i] || " ").width;
      if (lw > maxLineW) maxLineW = lw;
    }
    ctx.restore();

    var scaleX = Math.max(0.2, Math.min(8, Number(layer.scaleX) || 1));
    var lineStep = Math.max(fontSize, Math.round(fontSize * (Number(layer.lineHeight) || 1.3)));
    var textBlockW = Math.ceil(maxLineW * scaleX);
    var textBlockH = Math.ceil(glyphVisualH + Math.max(0, measureLines.length - 1) * lineStep);
    var strokePad = Math.max(0, Math.round(Number(layer.textStrokeWidth) || 0));
    var horizStrokePad = Math.round(strokePad * scaleX);
    var padX = Math.max(0, Math.round(Number(layer.padX) || 0));
    var padY = Math.max(0, Math.round(Number(layer.padY) || 0));

    var boxW = Math.max(20, textBlockW + horizStrokePad * 2 + padX * 2);
    var boxH = Math.max(20, textBlockH + strokePad * 2 + padY * 2);
    var cx = Math.round((typeof layer.xRatio === "number" ? layer.xRatio : 0.5) * canvasW);
    var cy = Math.round((typeof layer.yRatio === "number" ? layer.yRatio : 0.12) * canvasH);
    var boxX = Math.round(cx - boxW / 2);
    var boxY = Math.round(cy - boxH / 2);

    return {
      boxX: boxX,
      boxY: boxY,
      boxW: boxW,
      boxH: boxH,
      fontSize: fontSize,
      scaleX: scaleX,
      fontSpec: fontSpec,
      glyphVisualH: glyphVisualH,
      baselineShiftFromCenter: baselineShiftFromCenter,
      lineStep: lineStep,
      strokePad: strokePad,
      horizStrokePad: horizStrokePad,
      padX: padX,
      padY: padY,
      lines: drawLines,
    };
  }

  function drawAllTextOverlays(ctx, plan, isPreviewCanvas) {
    if (!plan || !state.textLayers || state.textLayers.length === 0) return;
    var cw = plan.canvasWidth;
    var ch = plan.canvasHeight;

    for (var i = 0; i < state.textLayers.length; i += 1) {
      var layer = state.textLayers[i];
      if (!layer || layer.visible === false) continue;

      var layout = computeTextOverlayLayout(ctx, layer, cw, ch);
      ctx.save();

      var bgOp = Math.max(0, Math.min(100, Number(layer.boxBgOpacity) || 0));
      if (bgOp > 0) {
        traceRoundedRect(ctx, layout.boxX, layout.boxY, layout.boxW, layout.boxH, layer.borderRadius);
        ctx.fillStyle = hexToRgbaString(layer.boxBgColor, bgOp);
        ctx.fill();
      }

      var bWidth = Math.max(0, Number(layer.boxBorderWidth) || 0);
      if (bWidth > 0) {
        traceRoundedRect(ctx, layout.boxX, layout.boxY, layout.boxW, layout.boxH, layer.borderRadius);
        ctx.lineWidth = bWidth;
        ctx.strokeStyle = layer.boxBorderColor || "#ffffff";
        ctx.lineJoin = "round";
        if (layer.boxBorderStyle === "dashed") {
          ctx.setLineDash([Math.max(4, Math.round(bWidth * 2.6)), Math.max(3, Math.round(bWidth * 1.8))]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (isPreviewCanvas && inlineEditUid === layer.uid) {
        ctx.restore();
        continue;
      }

      if (layout.lines.length > 0) {
        ctx.font = layout.fontSpec;
        ctx.textBaseline = "alphabetic";
        var align = layer.textAlign || "center";
        var tx;
        if (align === "left") {
          ctx.textAlign = "left";
          tx = layout.boxX + layout.padX + layout.horizStrokePad;
        } else if (align === "right") {
          ctx.textAlign = "right";
          tx = layout.boxX + layout.boxW - layout.padX - layout.horizStrokePad;
        } else {
          ctx.textAlign = "center";
          tx = layout.boxX + layout.boxW / 2;
        }

        var firstLineCenterY = layout.boxY + layout.padY + layout.strokePad + layout.glyphVisualH / 2;
        var sWidth = Math.max(0, Number(layer.textStrokeWidth) || 0);
        var hasStretchX = Math.abs((layout.scaleX || 1) - 1) > 0.002;

        for (var l = 0; l < layout.lines.length; l += 1) {
          var lineText = layout.lines[l];
          if (!lineText) continue;
          var ty = Math.round(firstLineCenterY + l * layout.lineStep + layout.baselineShiftFromCenter);
          if (hasStretchX) {
            ctx.save();
            ctx.translate(tx, ty);
            ctx.scale(layout.scaleX, 1);
            if (sWidth > 0) {
              ctx.lineJoin = "round";
              ctx.lineCap = "round";
              ctx.miterLimit = 2;
              ctx.lineWidth = sWidth * 2;
              ctx.strokeStyle = layer.textStrokeColor || "#18181b";
              ctx.strokeText(lineText, 0, 0);
            }
            ctx.fillStyle = layer.textColor || "#ffffff";
            ctx.fillText(lineText, 0, 0);
            ctx.restore();
          } else {
            if (sWidth > 0) {
              ctx.lineJoin = "round";
              ctx.lineCap = "round";
              ctx.miterLimit = 2;
              ctx.lineWidth = sWidth * 2;
              ctx.strokeStyle = layer.textStrokeColor || "#18181b";
              ctx.strokeText(lineText, tx, ty);
            }
            ctx.fillStyle = layer.textColor || "#ffffff";
            ctx.fillText(lineText, tx, ty);
          }
        }
      }

      ctx.restore();
    }
  }

  function renderPlanToCanvas(canvas, plan, fillBackgroundColor) {
    if (canvas.width !== plan.canvasWidth) canvas.width = plan.canvasWidth;
    if (canvas.height !== plan.canvasHeight) canvas.height = plan.canvasHeight;

    var ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("이미지 처리 화면을 불러올 수 없습니다.");
    }

    ctx.clearRect(0, 0, plan.canvasWidth, plan.canvasHeight);

    if (fillBackgroundColor) {
      ctx.fillStyle = fillBackgroundColor;
      ctx.fillRect(0, 0, plan.canvasWidth, plan.canvasHeight);
    }

    for (var i = 0; i < plan.placements.length; i += 1) {
      drawPlacementExact(ctx, plan.placements[i]);
    }

    drawAllTextOverlays(ctx, plan, canvas === el.previewCanvas);
  }

  function renderRegionToCanvas(canvas, plan, region, fillBackgroundColor) {
    var rx = Math.max(0, Math.round(region.x));
    var ry = Math.max(0, Math.round(region.y));
    var rw = Math.max(1, Math.round(region.w));
    var rh = Math.max(1, Math.round(region.h));

    if (canvas.width !== rw) canvas.width = rw;
    if (canvas.height !== rh) canvas.height = rh;

    var ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("이미지 처리 화면을 불러올 수 없습니다.");
    }

    ctx.clearRect(0, 0, rw, rh);

    if (fillBackgroundColor) {
      ctx.fillStyle = fillBackgroundColor;
      ctx.fillRect(0, 0, rw, rh);
    }

    ctx.save();
    ctx.translate(-rx, -ry);
    for (var i = 0; i < plan.placements.length; i += 1) {
      var p = plan.placements[i];
      var bx = p.hasClip ? p.clipX : p.x;
      var by = p.hasClip ? p.clipY : p.y;
      var bw = p.hasClip ? p.clipW : p.drawW;
      var bh = p.hasClip ? p.clipH : p.drawH;
      if (bx + bw <= rx || by + bh <= ry || bx >= rx + rw || by >= ry + rh) {
        continue;
      }
      drawPlacementExact(ctx, p);
    }
    drawAllTextOverlays(ctx, plan);
    ctx.restore();
  }

  function getFormatLabel(format) {
    if (format === "jpeg") return "JPG";
    if (format === "webp") return "WebP";
    return "PNG";
  }

  function getFormatMime(format) {
    if (format === "jpeg") return "image/jpeg";
    if (format === "webp") return "image/webp";
    return "image/png";
  }

  function getEffectiveBgColor(forFormat) {
    var fmt = forFormat || state.exportFormat;
    if (state.bgMode === "white") return "#ffffff";
    if (state.bgMode === "black") return "#000000";
    if (state.bgMode === "custom") return state.customBgColor || "#ffffff";
    if (fmt === "jpeg") return "#ffffff";
    return null;
  }

  function getFitScale() {
    if (!state.mergePlan) return 1;
    var availW = Math.max(120, state.viewportWidth - 40);
    var availH = Math.max(120, state.viewportHeight - 40);
    return Math.min(1, availW / state.mergePlan.canvasWidth, availH / state.mergePlan.canvasHeight);
  }

  function slotPositionLabel(index, total) {
    if (total === 2) {
      if (state.direction === "horizontal") return index === 0 ? "1 · 왼쪽" : "2 · 오른쪽";
      if (state.direction === "vertical") return index === 0 ? "1 · 위쪽" : "2 · 아래쪽";
    }
    return index + 1 + "번";
  }

  // ==================== DOM 렌더링 & 동기화 ====================
  function syncThemeUI() {
    C.applyThemeUI(state.darkMode, el.themeToggleBtn);
    syncPreviewSurfaceUI();
    syncImageThumbsBackdrop();
  }

  function syncWideUI() {
    C.applyWideUI(state.wideMode, el.wideToggleBtn);
    updateViewportSize();
  }

  function syncImageThumbsBackdrop() {
    var boxes = el.imageList.querySelectorAll(".thumb-box");
    for (var i = 0; i < boxes.length; i += 1) {
      boxes[i].classList.toggle("checker-dark", state.darkMode);
      boxes[i].classList.toggle("checker-light", !state.darkMode);
    }
  }

  function syncDropOverlayUI() {
    var showWindowOverlay = state.isWindowDragging && !state.isAddZoneDragOver;
    el.windowDropOverlay.classList.toggle("hidden", !showWindowOverlay);
    el.addZoneBtn.classList.toggle("drag-over", state.isAddZoneDragOver);
  }

  function formatImageTransformTag(img) {
    var hasFlip = Boolean(img.flipX || img.flipY);
    var hasRot = img.rotation !== 0;
    if (!hasFlip && !hasRot) return "";
    if (hasFlip && hasRot) {
      return "반전·" + img.rotation + "°";
    }
    if (hasFlip) {
      return img.flipX ? "좌우반전" : "상하반전";
    }
    return img.rotation + "°";
  }

  var pendingThumbUids = {};

  function renderImageList() {
    var count = state.images.length;
    var activeImages = getActiveImages();
    var selectedCount = activeImages.length;

    el.imageCountBadge.textContent = count > 0 && selectedCount < count ? selectedCount + "/" + count + "장 선택" : count + "장";
    el.toggleSelectAllBtn.classList.toggle("hidden", count === 0);
    el.toggleSelectAllText.textContent = selectedCount < count ? "전체 선택" : "선택 해제";
    el.reverseOrderBtn.disabled = count < 2;
    el.resetAllBtn.disabled = count === 0;
    el.reverseOrderIcon.innerHTML = state.direction === "horizontal" ? ICONS.arrowLR : ICONS.arrowUD;
    el.addZoneBtn.classList.toggle("compact", count > 0);

    if (count === 0) {
      el.imageListWrap.classList.add("hidden");
      el.imageList.innerHTML = "";
      return;
    }

    el.imageListWrap.classList.remove("hidden");
    el.reorderHint.classList.toggle("hidden", count < 2);

    var checkerClass = state.darkMode ? "checker-dark" : "checker-light";
    var html = "";
    var activeIdx = 0;

    for (var i = 0; i < count; i += 1) {
      var img = state.images[i];
      var oriented = getOrientedDimensions(img);
      var isDraggable = count > 1;
      var isSelected = img.selected !== false;
      var isEditing = state.editingImageUid === img.uid;
      var hasEdits = hasImageAdjustments(img);
      var hasTransform = img.flipX || img.flipY || img.rotation !== 0;
      var transformTag = formatImageTransformTag(img);
      var transformStyle = hasTransform ? ' style="transform: scale(' + (img.flipX ? -1 : 1) + ", " + (img.flipY ? -1 : 1) + ") rotate(" + img.rotation + 'deg)"' : "";

      var slotBadgeHtml;
      if (isSelected) {
        slotBadgeHtml = '<span class="slot-badge">' + escapeHtml(slotPositionLabel(activeIdx, selectedCount)) + "</span>";
        activeIdx += 1;
      } else {
        slotBadgeHtml = '<span class="slot-badge excluded">제외</span>';
      }

      var editPanelHtml = "";
      if (isEditing) {
        var slidersHtml = "";
        for (var sIdx = 0; sIdx < ADJUSTMENT_SLIDER_SPECS.length; sIdx += 1) {
          var spec = ADJUSTMENT_SLIDER_SPECS[sIdx];
          var curVal = Number(img.adjustments[spec.key]) || 0;
          var curText = formatAdjValueText(spec.key, curVal);
          slidersHtml +=
            '<div class="adj-row">' +
            '<span class="adj-label" data-reset-key="' +
            spec.key +
            '" data-index="' +
            i +
            '" title="클릭하면 0으로 되돌립니다">' +
            escapeHtml(spec.label) +
            "</span>" +
            '<input type="range" class="adj-slider" data-adj-key="' +
            spec.key +
            '" data-index="' +
            i +
            '" min="' +
            spec.min +
            '" max="' +
            spec.max +
            '" step="' +
            spec.step +
            '" value="' +
            curVal +
            '" title="더블클릭하면 0으로 되돌립니다" />' +
            '<button type="button" class="adj-val-btn' +
            (curVal !== 0 ? " non-zero" : "") +
            '" data-reset-key="' +
            spec.key +
            '" data-val-for="' +
            spec.key +
            '" data-index="' +
            i +
            '" title="클릭하면 0으로 되돌립니다">' +
            escapeHtml(curText) +
            "</button>" +
            "</div>";
        }

        editPanelHtml =
          '<div class="item-edit-panel" data-panel-uid="' +
          escapeHtml(img.uid) +
          '">' +
          '<div class="edit-panel-header">' +
          '<span class="edit-panel-title">' +
          ICONS.sliders +
          "<span>개별 이미지 편집</span></span>" +
          '<div class="edit-panel-actions">' +
          (count > 1 ? '<button type="button" class="btn-edit-mini" data-edit-action="apply-all" data-index="' + i + '" title="현재 이미지의 보정·필터 값을 다른 모든 이미지에 동일하게 복사합니다">전체 적용</button>' : "") +
          '<button type="button" class="btn-edit-mini" data-edit-action="reset-edit" data-index="' +
          i +
          '" data-reset-all-uid="' +
          escapeHtml(img.uid) +
          '" title="이 이미지의 모든 보정·필터를 원래 상태로 되돌립니다"' +
          (hasEdits ? "" : " disabled") +
          ">초기화</button>" +
          "</div>" +
          "</div>" +
          '<div class="filter-toggle-grid">' +
          '<button type="button" class="filter-pill-btn' +
          (img.adjustments.grayscale ? " active" : "") +
          '" data-filter-key="grayscale" data-index="' +
          i +
          '">흑백</button>' +
          '<button type="button" class="filter-pill-btn' +
          (img.adjustments.sepia ? " active" : "") +
          '" data-filter-key="sepia" data-index="' +
          i +
          '">세피아</button>' +
          '<button type="button" class="filter-pill-btn' +
          (img.adjustments.invert ? " active" : "") +
          '" data-filter-key="invert" data-index="' +
          i +
          '">색상반전</button>' +
          "</div>" +
          '<div class="adj-sliders-list">' +
          slidersHtml +
          "</div>" +
          "</div>";
      }

      html +=
        '<div class="image-item' +
        (isDraggable ? " draggable" : "") +
        (isEditing ? " is-editing" : "") +
        (!isSelected ? " is-unchecked" : "") +
        '" data-item-index="' +
        i +
        '" data-item-uid="' +
        escapeHtml(img.uid) +
        '"' +
        (isDraggable ? ' draggable="true"' : "") +
        ">" +
        '<div class="image-item-main">' +
        '<button type="button" class="btn-select-check' +
        (isSelected ? " checked" : "") +
        '" data-action="toggle-select" data-index="' +
        i +
        '" title="' +
        (isSelected ? "체크 해제 시 미리보기·저장에서 제외됩니다" : "체크 시 미리보기·저장에 포함됩니다") +
        '">' +
        ICONS.checkMini +
        "</button>" +
        (isDraggable ? '<div class="grip-handle" title="드래그하여 순서 변경">' + ICONS.grip + "</div>" : "") +
        '<div class="thumb-box ' +
        checkerClass +
        '">' +
        '<img data-img-uid="' +
        escapeHtml(img.uid) +
        '" src="' +
        escapeHtml(img.objectUrl) +
        '" alt="' +
        escapeHtml(img.name) +
        '" draggable="false"' +
        (hasEdits ? ' class="hidden"' : "") +
        transformStyle +
        " />" +
        '<canvas data-thumb-uid="' +
        escapeHtml(img.uid) +
        '" class="thumb-canvas' +
        (hasEdits ? "" : " hidden") +
        '"' +
        transformStyle +
        "></canvas>" +
        "</div>" +
        '<div class="item-body">' +
        '<div class="item-top-row">' +
        '<div class="item-name-wrap">' +
        slotBadgeHtml +
        '<p class="item-name" title="' +
        escapeHtml(img.name) +
        '">' +
        escapeHtml(img.name) +
        "</p>" +
        "</div>" +
        '<div class="item-top-actions">' +
        '<button type="button" class="btn-replace" data-action="replace" data-index="' +
        i +
        '" title="다른 이미지로 교체">' +
        ICONS.refresh +
        "</button>" +
        '<button type="button" class="btn-remove" data-action="remove" data-index="' +
        i +
        '" title="이미지 제거">' +
        ICONS.x +
        "</button>" +
        "</div>" +
        "</div>" +
        '<div class="item-bottom-row">' +
        '<div class="item-meta">' +
        "<span>" +
        oriented.width.toLocaleString() +
        "×" +
        oriented.height.toLocaleString() +
        "</span>" +
        (transformTag ? '<span class="rot-tag">' + escapeHtml(transformTag) + "</span>" : "") +
        '<span class="adj-tag' +
        (hasEdits ? "" : " hidden") +
        '" data-adj-badge="' +
        escapeHtml(img.uid) +
        '">보정됨</span>' +
        "</div>" +
        '<div class="item-tools">' +
        (count > 1 ? '<button type="button" class="btn-order" data-action="move-up" data-index="' + i + '" title="순서 앞으로 이동"' + (i === 0 ? " disabled" : "") + ">" + ICONS.chevUp + "</button>" + '<button type="button" class="btn-order" style="margin-right:2px" data-action="move-down" data-index="' + i + '" title="순서 뒤로 이동"' + (i === count - 1 ? " disabled" : "") + ">" + ICONS.chevDown + "</button>" : "") +
        '<button type="button" class="btn-tool" data-action="flip-x" data-index="' +
        i +
        '" title="좌우반전">' +
        ICONS.flipH +
        "</button>" +
        '<button type="button" class="btn-tool" data-action="flip-y" data-index="' +
        i +
        '" title="상하반전">' +
        ICONS.flipV +
        "</button>" +
        '<button type="button" class="btn-tool" data-action="rotate" data-index="' +
        i +
        '" title="90° 시계방향 회전">' +
        ICONS.rotateCw +
        "</button>" +
        '<button type="button" class="btn-tool' +
        (isEditing ? " active" : hasEdits ? " has-edits" : "") +
        '" data-action="toggle-edit" data-index="' +
        i +
        '" data-edit-btn-uid="' +
        escapeHtml(img.uid) +
        '" title="색상·명도·채도·대비·색온도·흑백 등 개별 편집">' +
        ICONS.sliders +
        "</button>" +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>" +
        editPanelHtml +
        "</div>";
    }

    el.imageList.innerHTML = html;
    for (var t = 0; t < count; t += 1) {
      if (hasImageAdjustments(state.images[t])) {
        renderThumbForImage(state.images[t]);
      }
    }
    sweepNativeTitles(el.imageList);
    tooltips.checkDisconnected();
  }

  function syncImageItemAdjustmentUI(img) {
    if (!img || !el.imageList) return;
    var hasEdits = hasImageAdjustments(img);
    var isEditing = state.editingImageUid === img.uid;

    var badge = el.imageList.querySelector('[data-adj-badge="' + img.uid + '"]');
    if (badge) {
      badge.classList.toggle("hidden", !hasEdits);
    }

    var editBtn = el.imageList.querySelector('[data-edit-btn-uid="' + img.uid + '"]');
    if (editBtn) {
      editBtn.classList.toggle("active", isEditing);
      editBtn.classList.toggle("has-edits", !isEditing && hasEdits);
    }

    var panel = el.imageList.querySelector('[data-panel-uid="' + img.uid + '"]');
    if (panel) {
      var resetBtn = panel.querySelector('[data-reset-all-uid="' + img.uid + '"]');
      if (resetBtn) {
        resetBtn.disabled = !hasEdits;
      }

      var filterBtns = panel.querySelectorAll("[data-filter-key]");
      for (var f = 0; f < filterBtns.length; f += 1) {
        var fKey = filterBtns[f].getAttribute("data-filter-key");
        filterBtns[f].classList.toggle("active", Boolean(img.adjustments[fKey]));
      }

      var sliders = panel.querySelectorAll("input[data-adj-key]");
      for (var s = 0; s < sliders.length; s += 1) {
        var aKey = sliders[s].getAttribute("data-adj-key");
        var targetVal = Number(img.adjustments[aKey]) || 0;
        if (Number(sliders[s].value) !== targetVal) {
          sliders[s].value = String(targetVal);
        }
      }

      var valBtns = panel.querySelectorAll("[data-val-for]");
      for (var v = 0; v < valBtns.length; v += 1) {
        var vKey = valBtns[v].getAttribute("data-val-for");
        var cur = Number(img.adjustments[vKey]) || 0;
        valBtns[v].textContent = formatAdjValueText(vKey, cur);
        valBtns[v].classList.toggle("non-zero", cur !== 0);
      }
    }

    pendingThumbUids[img.uid] = true;
  }

  function setGroupActive(container, attrName, activeValue) {
    var buttons = container.querySelectorAll("[" + attrName + "]");
    for (var i = 0; i < buttons.length; i += 1) {
      var val = buttons[i].getAttribute(attrName);
      buttons[i].classList.toggle("active", val === String(activeValue));
    }
  }

  function syncControlsUI() {
    var isFitModeTab = state.layoutMode === "fit";
    var isEffectiveCover = isFitModeTab && state.fitMode === "cover";

    el.reverseOrderIcon.innerHTML = state.direction === "horizontal" ? ICONS.arrowLR : ICONS.arrowUD;

    setGroupActive(el.directionGroup, "data-direction", state.direction);
    el.gridColsRow.classList.toggle("hidden", state.direction !== "grid");
    setGroupActive(el.gridColsGroup, "data-cols", state.gridCols);

    setGroupActive(el.layoutModeGroup, "data-layout", state.layoutMode);
    el.layoutModeHint.textContent = isFitModeTab ? "기준 크기에 맞춰 확대 · 축소" : "원본 크기 유지 · 잘림 없음";
    el.originalOptionsWrap.classList.toggle("hidden", isFitModeTab);
    el.fitOptionsWrap.classList.toggle("hidden", !isFitModeTab);

    setGroupActive(el.frameScaleGroup, "data-frame-scale", state.frameScale);
    if (state.mergePlan && state.mergePlan.uniformCellWidth && state.mergePlan.uniformCellHeight) {
      el.frameScaleHint.textContent = "1칸 " + state.mergePlan.uniformCellWidth.toLocaleString() + "×" + state.mergePlan.uniformCellHeight.toLocaleString();
    } else if (state.mergePlan && state.mergePlan.unifiedAxisLabel) {
      el.frameScaleHint.textContent = state.mergePlan.unifiedAxisLabel;
    } else {
      el.frameScaleHint.textContent = state.frameScale === "smallest" ? "확대 최소화" : state.frameScale === "first" ? "1번 이미지 기준" : "고화질 유지";
    }

    setGroupActive(el.fitModeGroup, "data-fit", state.fitMode);
    el.fitModeHint.textContent = state.fitMode === "cover" ? "여백 없음 · 넘치는 부분 자름" : "잘림 없음 · 비율 유지";

    setGroupActive(el.aspectRatioGroup, "data-aspect", state.aspectRatio);
    var autoAspectHint = state.fitMode === "cover" ? (state.frameScale === "first" ? "1번 이미지 크기로 모든 칸 통일" : "모든 칸 동일 크기로 자동 통일") : state.direction === "horizontal" ? "각 비율 유지 (높이만 통일)" : state.direction === "vertical" ? "각 비율 유지 (가로폭만 통일)" : "각 비율 유지 (열 가로폭 통일)";
    var aspectHints = {
      auto: autoAspectHint,
      "1:1": "모든 칸 정사각형 통일",
      "4:3": "모든 칸 4:3 가로형 통일",
      "3:4": "모든 칸 3:4 세로형 통일",
      "16:9": "모든 칸 16:9 와이드 통일",
    };
    el.aspectRatioHint.textContent = aspectHints[state.aspectRatio] || autoAspectHint;

    var showAlign = !isFitModeTab || isEffectiveCover || state.aspectRatio !== "auto" || state.direction === "grid";
    var customCropped = isEffectiveCover && hasAnyCustomCrop();
    el.alignRow.classList.toggle("hidden", !showAlign);
    el.alignRowLabel.textContent = isEffectiveCover ? (customCropped ? "잘라내기 (직접 조정됨)" : "잘라내기 기준") : isFitModeTab ? "여백 내 정렬" : "크기 차이 정렬";

    var isVerticalAxisAlign = isFitModeTab || state.direction === "grid" ? null : state.direction === "horizontal";

    var alignButtons = el.alignGroup.querySelectorAll("[data-align]");
    for (var i = 0; i < alignButtons.length; i += 1) {
      var key = alignButtons[i].getAttribute("data-align");
      if (key === "start") {
        alignButtons[i].textContent = isVerticalAxisAlign === null ? "시작" : isVerticalAxisAlign ? "상단" : "좌측";
      } else if (key === "end") {
        alignButtons[i].textContent = isVerticalAxisAlign === null ? "끝" : isVerticalAxisAlign ? "하단" : "우측";
      }
      alignButtons[i].classList.toggle("active", !customCropped && key === state.align);
    }

    var hasActiveClip = Boolean(isEffectiveCover && state.mergePlan && !state.mergePlan.exceedsLimit && state.mergePlan.hasAnyClip);
    el.cropDragGuideBox.classList.toggle("hidden", !hasActiveClip);

    setGroupActive(el.gapPresets, "data-gap", state.gap);
    setGroupActive(el.paddingPresets, "data-padding", state.padding);

    el.jpgBgHint.classList.toggle("hidden", !(state.bgMode === "transparent" && state.exportFormat === "jpeg"));
    setGroupActive(el.bgModeGroup, "data-bg", state.bgMode);
    el.customSwatchDot.style.backgroundColor = state.customBgColor;
    el.customColorRow.classList.toggle("hidden", state.bgMode !== "custom");

    var fmtPrefix = state.exportFormat === "jpeg" ? "JPG" : state.exportFormat === "webp" ? "WebP" : "PNG";
    el.formatQualityLabel.textContent = fmtPrefix + " · " + (state.exportFormat === "png" ? "무손실 압축" : "100% 최고 품질");
    setGroupActive(el.formatGroup, "data-format", state.exportFormat);
    el.fileExtLabel.textContent = "." + (state.exportFormat === "jpeg" ? "jpg" : state.exportFormat);

    // 아코디언 접힘 헤더 요약 텍스트 동기화
    if (el.directionAccSummary) {
      el.directionAccSummary.textContent =
        state.direction === "horizontal"
          ? "좌우 (가로)"
          : state.direction === "vertical"
           ? "상하 (세로)"
           : "바둑판 " + state.gridCols + "열";
    }
    if (el.spacingAccSummary) {
      var bgLabel = state.bgMode === "white" ? "흰색" : state.bgMode === "black" ? "검정" : state.bgMode === "custom" ? state.customBgColor.toUpperCase() : "투명";
      var spParts = [];
      if (state.gap > 0) spParts.push("간격 " + state.gap + "px");
      if (state.padding > 0) spParts.push("여백 " + state.padding + "px");
      if (spParts.length === 0) spParts.push("0px");
      spParts.push(bgLabel);
      el.spacingAccSummary.textContent = spParts.join(" · ");
    }
    if (el.fileNameAccHint) {
      var trimmedName = state.fileName.trim();
      el.fileNameAccHint.textContent = trimmedName ? trimmedName + "." + (state.exportFormat === "jpeg" ? "jpg" : state.exportFormat) : "자동 (날짜·시간)";
    }

    syncTextControlsUI();
    syncExportRegionUI();
    syncExportActionsUI();
  }

  function syncExportRegionUI() {
    var plan = state.mergePlan;
    var hasValidPlan = Boolean(plan && !plan.exceedsLimit);
    var isPartial = isPartialExportRegion(plan);
    var reg = hasValidPlan ? getClampedExportRegion(plan) : null;

    setGroupActive(el.exportScopeGroup, "data-scope", state.exportRegionActive ? "region" : "full");

    if (!state.exportRegionActive) {
      el.exportScopeHint.textContent = "전체 이미지 저장";
    } else if (isPartial && reg) {
      el.exportScopeHint.textContent = reg.w.toLocaleString() + " × " + reg.h.toLocaleString() + " px";
    } else {
      el.exportScopeHint.textContent = "미리보기에서 영역 드래그";
    }

    el.exportRegionPanel.classList.toggle("hidden", !state.exportRegionActive);
    el.resetRegionBtn.disabled = !isPartial;

    el.regXInput.disabled = !hasValidPlan;
    el.regYInput.disabled = !hasValidPlan;
    el.regWInput.disabled = !hasValidPlan;
    el.regHInput.disabled = !hasValidPlan;

    if (hasValidPlan && reg) {
      el.regXInput.max = String(Math.max(0, plan.canvasWidth - 1));
      el.regYInput.max = String(Math.max(0, plan.canvasHeight - 1));
      el.regWInput.max = String(plan.canvasWidth);
      el.regHInput.max = String(plan.canvasHeight);

      if (document.activeElement !== el.regXInput) el.regXInput.value = String(reg.x);
      if (document.activeElement !== el.regYInput) el.regYInput.value = String(reg.y);
      if (document.activeElement !== el.regWInput) el.regWInput.value = String(reg.w);
      if (document.activeElement !== el.regHInput) el.regHInput.value = String(reg.h);
    } else {
      if (document.activeElement !== el.regXInput) el.regXInput.value = "0";
      if (document.activeElement !== el.regYInput) el.regYInput.value = "0";
      if (document.activeElement !== el.regWInput) el.regWInput.value = "0";
      if (document.activeElement !== el.regHInput) el.regHInput.value = "0";
    }

    if (!hasValidPlan || !state.exportRegionActive || !reg) {
      el.exportCropOverlay.classList.add("hidden");
      el.exportCropOverlay.classList.remove("dragging");
      return;
    }

    el.exportCropOverlay.classList.remove("hidden");
    el.exportCropOverlay.classList.toggle("dragging", regionDragState.active);

    var cw = plan.canvasWidth;
    var ch = plan.canvasHeight;
    var leftPct = (reg.x / cw) * 100;
    var topPct = (reg.y / ch) * 100;
    var widthPct = (reg.w / cw) * 100;
    var heightPct = (reg.h / ch) * 100;
    var bottomPct = Math.max(0, 100 - topPct - heightPct);
    var rightPct = Math.max(0, 100 - leftPct - widthPct);

    el.cropMaskTop.style.left = "0%";
    el.cropMaskTop.style.top = "0%";
    el.cropMaskTop.style.width = "100%";
    el.cropMaskTop.style.height = topPct.toFixed(4) + "%";

    el.cropMaskBottom.style.left = "0%";
    el.cropMaskBottom.style.top = (topPct + heightPct).toFixed(4) + "%";
    el.cropMaskBottom.style.width = "100%";
    el.cropMaskBottom.style.height = bottomPct.toFixed(4) + "%";

    el.cropMaskLeft.style.left = "0%";
    el.cropMaskLeft.style.top = topPct.toFixed(4) + "%";
    el.cropMaskLeft.style.width = leftPct.toFixed(4) + "%";
    el.cropMaskLeft.style.height = heightPct.toFixed(4) + "%";

    el.cropMaskRight.style.left = (leftPct + widthPct).toFixed(4) + "%";
    el.cropMaskRight.style.top = topPct.toFixed(4) + "%";
    el.cropMaskRight.style.width = rightPct.toFixed(4) + "%";
    el.cropMaskRight.style.height = heightPct.toFixed(4) + "%";

    el.exportCropBox.style.left = leftPct.toFixed(4) + "%";
    el.exportCropBox.style.top = topPct.toFixed(4) + "%";
    el.exportCropBox.style.width = widthPct.toFixed(4) + "%";
    el.exportCropBox.style.height = heightPct.toFixed(4) + "%";
    el.exportCropBox.classList.toggle("movable", isPartial);
    el.exportCropBox.classList.toggle("full-initial", !isPartial);

    el.exportCropDimsText.textContent = (isPartial ? "영역 " : "전체 ") + reg.w.toLocaleString() + " × " + reg.h.toLocaleString() + " px";

    var canvasCssH = parseFloat(el.previewCanvas.style.height) || el.previewCanvas.clientHeight || ch;
    var topCssPx = ch > 0 ? (reg.y / ch) * canvasCssH : 0;
    el.exportCropPill.classList.toggle("inside-top", topCssPx < 30);
    el.exportCropPill.classList.toggle("align-right", leftPct > 55 && widthPct < 45);
  }

  function syncExportActionsUI() {
    var plan = state.mergePlan;
    var isPartial = isPartialExportRegion(plan);
    var reg = plan && !plan.exceedsLimit ? getClampedExportRegion(plan) : null;

    if (!plan) {
      el.planSummaryBox.classList.add("hidden");
      el.planSummaryBox.innerHTML = "";
    } else {
      el.planSummaryBox.classList.remove("hidden");
      el.planSummaryBox.classList.toggle("exceeds", plan.exceedsLimit);
      if (plan.exceedsLimit) {
        el.planSummaryBox.innerHTML = '<div class="exceeds-row">' + ICONS.alert + "<div>" + '<p class="exceeds-title">최대 이미지 크기 초과</p>' + '<p class="exceeds-desc">' + escapeHtml(plan.limitReason || "") + "</p>" + "</div>" + "</div>";
      } else {
        var anyAdjusted = getActiveImages().some(hasImageAdjustments);
        var hasTexts = state.textLayers.length > 0;
        var isPureLossless = state.exportFormat === "png" && !plan.hasAnyScaling && !anyAdjusted && !hasTexts;
        var isEditedLossless = state.exportFormat === "png" && !plan.hasAnyScaling && (anyAdjusted || hasTexts);
        var outW = isPartial && reg ? reg.w : plan.canvasWidth;
        var outH = isPartial && reg ? reg.h : plan.canvasHeight;

        el.planSummaryBox.innerHTML =
          '<div class="row-between">' +
          '<span class="plan-dims">' +
          (isPartial ? "영역 " : "") +
          outW.toLocaleString() +
          " × " +
          outH.toLocaleString() +
          " px</span>" +
          '<span class="quality-pill' +
          (isPureLossless || isEditedLossless ? " lossless" : "") +
          '">' +
          (isPureLossless ? "1:1 픽셀 무손실" : isEditedLossless ? (hasTexts ? "텍스트 적용 · 무손실" : "보정 적용 · 무손실") : "고화질 출력") +
          "</span>" +
          "</div>" +
          (isPartial ? '<div style="margin-top:3px;font-size:10px;color:var(--text-muted);font-family:var(--font-mono)">전체 크기: ' + plan.canvasWidth.toLocaleString() + " × " + plan.canvasHeight.toLocaleString() + " px (X:" + reg.x + ", Y:" + reg.y + ")</div>" : "");
      }
    }

    var fmtLabel = getFormatLabel(state.exportFormat);
    var scopePrefix = isPartial ? "영역 " : "";
    if (el.headerCopyShortcutLabel) {
      el.headerCopyShortcutLabel.textContent = scopePrefix + fmtLabel + " 복사";
    }
    if (el.headerSaveShortcutLabel) {
      el.headerSaveShortcutLabel.textContent = scopePrefix + fmtLabel + " 저장";
    }

    var canExport = Boolean(plan && !plan.exceedsLimit);
    el.downloadBtn.disabled = !canExport || state.downloading;
    el.downloadBtn.setAttribute("data-tooltip", scopePrefix + fmtLabel + " 파일로 저장\n단축키: Ctrl + S");
    el.downloadBtn.removeAttribute("title");
    el.downloadBtnIcon.innerHTML = state.downloading ? ICONS.loader : ICONS.download;
    el.downloadBtnText.textContent = state.downloading ? "저장 중..." : scopePrefix + fmtLabel + " 저장";
    el.downloadBtnKbd.classList.toggle("hidden", state.downloading);

    el.copyBtn.disabled = !canExport || state.copying;
    el.copyBtn.setAttribute("data-tooltip", "클립보드에 " + scopePrefix + fmtLabel + " 이미지 복사\n단축키: Ctrl + C · 복사+비우기: Ctrl + X");
    el.copyBtn.removeAttribute("title");
    el.copyBtnIcon.innerHTML = state.copying ? ICONS.loader : state.copiedRecently ? ICONS.check : ICONS.copy;
    el.copyBtnText.textContent = state.copiedRecently ? "복사됨" : scopePrefix + fmtLabel + " 복사";
    el.copyBtnKbd.classList.toggle("hidden", state.copying || state.copiedRecently);
  }

  function syncPreviewSurfaceUI() {
    setGroupActive(el.backdropGroup, "data-backdrop", state.previewBackdrop);
    el.previewViewport.classList.remove("checker-light", "checker-dark");
    el.previewViewport.style.backgroundColor = "";

    if (state.previewBackdrop === "light") {
      el.previewViewport.style.backgroundColor = "#f4f4f5";
    } else if (state.previewBackdrop === "dark") {
      el.previewViewport.style.backgroundColor = "#121316";
    } else {
      el.previewViewport.classList.add(state.darkMode ? "checker-dark" : "checker-light");
    }
  }

  function syncCropHighlightUI() {
    var plan = state.mergePlan;
    var targetUid = cropDragState.active ? cropDragState.uid : hoveredClipUid;
    if (!plan || plan.exceedsLimit || !targetUid || state.exportRegionActive) {
      el.cropSlotHighlight.classList.add("hidden");
      el.cropSlotHighlight.classList.remove("dragging");
      el.previewCanvas.style.cursor = "";
      return;
    }

    var targetPlacement = null;
    for (var i = 0; i < plan.placements.length; i += 1) {
      if (plan.placements[i].uid === targetUid && plan.placements[i].hasClip) {
        targetPlacement = plan.placements[i];
        break;
      }
    }

    if (!targetPlacement) {
      el.cropSlotHighlight.classList.add("hidden");
      el.cropSlotHighlight.classList.remove("dragging");
      el.previewCanvas.style.cursor = "";
      return;
    }

    el.previewCanvas.style.cursor = cropDragState.active ? "grabbing" : "grab";
    el.cropSlotHighlight.classList.remove("hidden");
    el.cropSlotHighlight.classList.toggle("dragging", cropDragState.active);
    el.cropSlotHighlight.style.left = ((targetPlacement.clipX / plan.canvasWidth) * 100).toFixed(4) + "%";
    el.cropSlotHighlight.style.top = ((targetPlacement.clipY / plan.canvasHeight) * 100).toFixed(4) + "%";
    el.cropSlotHighlight.style.width = ((targetPlacement.clipW / plan.canvasWidth) * 100).toFixed(4) + "%";
    el.cropSlotHighlight.style.height = ((targetPlacement.clipH / plan.canvasHeight) * 100).toFixed(4) + "%";

    var canvasCssW = parseFloat(el.previewCanvas.style.width) || el.previewCanvas.clientWidth || 0;
    var slotCssW = plan.canvasWidth > 0 ? (targetPlacement.clipW / plan.canvasWidth) * canvasCssW : 0;
    var slotCssH = plan.canvasWidth > 0 ? (targetPlacement.clipH / plan.canvasWidth) * canvasCssW : 0;

    if (slotCssW < 84 || slotCssH < 40) {
      el.cropSlotBadge.classList.add("hidden");
    } else {
      el.cropSlotBadge.classList.remove("hidden");
      if (cropDragState.active) {
        if (targetPlacement.canDragX && targetPlacement.canDragY) {
          el.cropSlotBadge.textContent = "✥ " + Math.round(targetPlacement.effRatioX * 100) + "% · " + Math.round(targetPlacement.effRatioY * 100) + "%";
        } else if (targetPlacement.canDragX) {
          el.cropSlotBadge.textContent = "↔ 좌우 " + Math.round(targetPlacement.effRatioX * 100) + "%";
        } else {
          el.cropSlotBadge.textContent = "↕ 상하 " + Math.round(targetPlacement.effRatioY * 100) + "%";
        }
      } else {
        if (targetPlacement.canDragX && targetPlacement.canDragY) {
          el.cropSlotBadge.textContent = "✥ 드래그로 위치 조정";
        } else if (targetPlacement.canDragX) {
          el.cropSlotBadge.textContent = "↔ 좌우 드래그로 조정";
        } else {
          el.cropSlotBadge.textContent = "↕ 상하 드래그로 조정";
        }
      }
    }
  }

  function syncPreviewLayoutUI() {
    var plan = state.mergePlan;
    var totalCount = state.images.length;
    var activeCount = getActiveImages().length;
    var fitScale = getFitScale();
    var displayScale = state.zoomMode === "fit" ? fitScale : state.zoomMode;

    var hasValidPlan = Boolean(plan && !plan.exceedsLimit);
    var hasDraggableClip = Boolean(hasValidPlan && plan.hasAnyClip && !state.exportRegionActive);

    el.singleImgHint.classList.toggle("hidden", activeCount !== 1 || hasDraggableClip || state.exportRegionActive);
    el.cropDragToolbarHint.classList.toggle("hidden", !hasDraggableClip);
    el.regionToolbarHint.classList.toggle("hidden", !(hasValidPlan && state.exportRegionActive));
    el.toolbarRegionBtn.disabled = !hasValidPlan;
    el.toolbarRegionBtn.classList.toggle("active", Boolean(hasValidPlan && state.exportRegionActive));
    el.previewCanvas.style.touchAction = hasDraggableClip || state.exportRegionActive ? "none" : "auto";

    if (hasValidPlan) {
      if (isPartialExportRegion(plan)) {
        var reg = getClampedExportRegion(plan);
        el.toolbarDims.textContent = "영역 " + reg.w.toLocaleString() + " × " + reg.h.toLocaleString() + " px (전체 " + plan.canvasWidth.toLocaleString() + "×" + plan.canvasHeight.toLocaleString() + ")";
      } else {
        el.toolbarDims.textContent = plan.canvasWidth.toLocaleString() + " × " + plan.canvasHeight.toLocaleString() + " px";
      }
      el.toolbarDims.classList.remove("hidden");
    } else {
      el.toolbarDims.classList.add("hidden");
    }

    var hasPlan = Boolean(plan);
    el.zoomFitBtn.disabled = !hasPlan;
    el.zoom100Btn.disabled = !hasPlan;
    el.zoomOutBtn.disabled = !hasPlan;
    el.zoomInBtn.disabled = !hasPlan;

    el.zoomFitBtn.classList.toggle("active", state.zoomMode === "fit");
    el.zoom100Btn.classList.toggle("active", state.zoomMode === 1);
    el.zoomFitLabel.textContent = "맞춤" + (plan ? " (" + Math.round(fitScale * 100) + "%)" : "");

    el.previewViewport.classList.toggle("mode-fit", state.zoomMode === "fit");
    el.previewViewport.classList.toggle("mode-zoom", state.zoomMode !== "fit");

    if (totalCount === 0) {
      el.emptyStateCard.classList.remove("hidden");
      el.noSelectedCard.classList.add("hidden");
      el.limitErrorCard.classList.add("hidden");
      el.canvasHolder.classList.add("hidden");
    } else if (!plan) {
      el.emptyStateCard.classList.add("hidden");
      el.noSelectedCard.classList.remove("hidden");
      el.limitErrorCard.classList.add("hidden");
      el.canvasHolder.classList.add("hidden");
    } else if (plan.exceedsLimit) {
      el.emptyStateCard.classList.add("hidden");
      el.noSelectedCard.classList.add("hidden");
      el.limitErrorCard.classList.remove("hidden");
      el.canvasHolder.classList.add("hidden");
      el.limitErrorReason.innerHTML = escapeHtml(plan.limitReason || "") + " 좌측 <strong>크기 맞춰 붙이기</strong>에서 기준 크기를 <strong>작은 이미지 기준</strong>으로 선택해 주세요.";
    } else {
      el.emptyStateCard.classList.add("hidden");
      el.noSelectedCard.classList.add("hidden");
      el.limitErrorCard.classList.add("hidden");
      el.canvasHolder.classList.remove("hidden");

      el.previewCanvas.style.width = Math.max(1, Math.round(plan.canvasWidth * displayScale)) + "px";
      el.previewCanvas.style.height = Math.max(1, Math.round(plan.canvasHeight * displayScale)) + "px";
      el.previewCanvas.style.imageRendering = displayScale > 1 ? "pixelated" : "auto";
    }

    syncCropHighlightUI();
    syncTextHighlightUI();
    syncExportRegionUI();
  }

  function isAccordionOpen(accKey) {
    if (!el.controlsAside) return false;
    var sec = el.controlsAside.querySelector('.acc-section[data-acc="' + accKey + '"]');
    return Boolean(sec && !sec.classList.contains("is-collapsed"));
  }

  function setAccordionOpen(accKey, shouldOpen) {
    if (!el.controlsAside) return;
    var sec = el.controlsAside.querySelector('.acc-section[data-acc="' + accKey + '"]');
    if (!sec) return;
    sec.classList.toggle("is-collapsed", !shouldOpen);
    var hdr = sec.querySelector(".acc-header");
    if (hdr) {
      hdr.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    }
    if (accKey === "text") {
      syncTextHighlightUI();
    }
  }

  function getSelectedTextLayer() {
    if (!state.textLayers || state.textLayers.length === 0) return null;
    if (state.selectedTextUid) {
      for (var i = 0; i < state.textLayers.length; i += 1) {
        if (state.textLayers[i].uid === state.selectedTextUid) return state.textLayers[i];
      }
    }
    state.selectedTextUid = state.textLayers[0].uid;
    return state.textLayers[0];
  }

  function findTextLayerByUid(uid) {
    for (var i = 0; i < state.textLayers.length; i += 1) {
      if (state.textLayers[i].uid === uid) return state.textLayers[i];
    }
    return null;
  }

  function getRecommendedScaleFactor() {
    var plan = state.mergePlan;
    var refSide = plan && !plan.exceedsLimit ? Math.min(plan.canvasWidth, plan.canvasHeight) : 900;
    return Math.max(0.6, Math.min(4.2, refSide / 900));
  }

  function applyTextStylePreset(layer, presetKey, resizeMetrics) {
    if (!layer) return;
    var k = resizeMetrics ? getRecommendedScaleFactor() : 1;
    layer.stylePreset = presetKey;

    if (presetKey === "light-memo") {
      layer.textColor = "#18181b";
      layer.textStrokeWidth = 0;
      layer.textStrokeColor = "#ffffff";
      layer.boxBgColor = "#ffffff";
      layer.boxBgOpacity = 94;
      layer.boxBorderWidth = resizeMetrics ? Math.max(2, Math.round(2.5 * k)) : Math.max(2, layer.boxBorderWidth || 2);
      layer.boxBorderColor = "#18181b";
      layer.boxBorderStyle = "solid";
      if (resizeMetrics) {
        layer.borderRadius = Math.round(12 * k);
        layer.padX = Math.round(22 * k);
        layer.padY = Math.round(13 * k);
      } else if (layer.borderRadius === 0 || layer.borderRadius > 200) {
        layer.borderRadius = 12;
      }
    } else if (presetKey === "outline-title") {
      layer.textColor = "#ffffff";
      layer.textStrokeWidth = resizeMetrics ? Math.max(3, Math.round(5 * k)) : Math.max(4, layer.textStrokeWidth || 5);
      layer.textStrokeColor = "#18181b";
      layer.boxBgOpacity = 0;
      layer.boxBorderWidth = 0;
      layer.fontWeight = 900;
      if (resizeMetrics) {
        layer.borderRadius = 0;
        layer.padX = Math.round(12 * k);
        layer.padY = Math.round(8 * k);
      }
    } else if (presetKey === "yellow-pill") {
      layer.textColor = "#18181b";
      layer.textStrokeWidth = 0;
      layer.textStrokeColor = "#ffffff";
      layer.boxBgColor = "#facc15";
      layer.boxBgOpacity = 96;
      layer.boxBorderWidth = resizeMetrics ? Math.max(2, Math.round(2.5 * k)) : Math.max(2, layer.boxBorderWidth || 2);
      layer.boxBorderColor = "#18181b";
      layer.boxBorderStyle = "solid";
      layer.borderRadius = 999;
      layer.fontWeight = 700;
      if (resizeMetrics) {
        layer.padX = Math.round(26 * k);
        layer.padY = Math.round(12 * k);
      }
    } else {
      // dark-box (기본 어두운 라벨)
      layer.textColor = "#ffffff";
      layer.textStrokeWidth = 0;
      layer.textStrokeColor = "#18181b";
      layer.boxBgColor = "#18181b";
      layer.boxBgOpacity = 78;
      layer.boxBorderWidth = resizeMetrics ? Math.max(1, Math.round(2 * k)) : layer.boxBorderWidth || 2;
      layer.boxBorderColor = "#ffffff";
      layer.boxBorderStyle = "solid";
      if (resizeMetrics) {
        layer.borderRadius = Math.round(12 * k);
        layer.padX = Math.round(22 * k);
        layer.padY = Math.round(13 * k);
      } else if (layer.borderRadius > 200) {
        layer.borderRadius = 12;
      }
    }
  }

  function createNewTextLayer(presetKey) {
    var k = getRecommendedScaleFactor();
    var count = state.textLayers.length;
    var isTitle = presetKey === "outline-title";
    var baseSize = Math.max(18, Math.round((isTitle ? 52 : 36) * k));
    var yOffset = Math.min(0.84, 0.11 + (count % 6) * 0.11);

    var layer = {
      uid: "txt-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      text: isTitle ? "제목을 입력하세요" : count === 0 ? "메모를 입력하세요" : "메모 #" + (count + 1),
      fontFamily: "Pretendard",
      fontSize: baseSize,
      fontWeight: isTitle ? 900 : 700,
      textAlign: "center",
      lineHeight: 1.3,
      textColor: "#ffffff",
      textStrokeWidth: 0,
      textStrokeColor: "#18181b",
      boxBgColor: "#18181b",
      boxBgOpacity: 78,
      boxBorderWidth: 2,
      boxBorderColor: "#ffffff",
      boxBorderStyle: "solid",
      borderRadius: 12,
      padX: 20,
      padY: 12,
      scaleX: 1,
      xRatio: 0.5,
      yRatio: yOffset,
      stylePreset: presetKey || "dark-box",
      createdWithoutPlan: !Boolean(state.mergePlan && !state.mergePlan.exceedsLimit),
      visible: true,
    };

    applyTextStylePreset(layer, presetKey || "dark-box", true);
    state.textLayers.push(layer);
    state.selectedTextUid = layer.uid;
    canvasActiveTextUid = layer.uid;
    setAccordionOpen("text", true);
    syncControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();

    window.requestAnimationFrame(function () {
      if (el.txtContentInput) {
        el.txtContentInput.focus();
        el.txtContentInput.select();
      }
    });
  }

  function syncTextControlsUI() {
    var count = state.textLayers.length;
    if (el.textCountBadge) {
      el.textCountBadge.textContent = count + "개";
    }
    if (el.clearAllTextsBtn) {
      el.clearAllTextsBtn.classList.toggle("hidden", count === 0);
    }
    if (!el.textEmptyPanel || !el.textEditorWrap) return;

    if (count === 0) {
      el.textEmptyPanel.classList.remove("hidden");
      el.textEditorWrap.classList.add("hidden");
      el.textChipList.innerHTML = "";
      return;
    }

    el.textEmptyPanel.classList.add("hidden");
    el.textEditorWrap.classList.remove("hidden");

    var selected = getSelectedTextLayer();
    var chipsHtml = [];
    for (var i = 0; i < count; i += 1) {
      var item = state.textLayers[i];
      var firstLine = String(item.text || "").split(/\r?\n/)[0].trim() || "텍스트";
      var shortLabel = "#" + (i + 1) + " " + (firstLine.length > 9 ? firstLine.slice(0, 9) + "…" : firstLine);
      chipsHtml.push(
        '<button type="button" class="text-chip' +
          (selected && item.uid === selected.uid ? " active" : "") +
          '" data-select-txt="' +
          escapeHtml(item.uid) +
          '">' +
          '<span class="text-chip-label">' +
          escapeHtml(shortLabel) +
          "</span>" +
          "</button>"
      );
    }
    el.textChipList.innerHTML = chipsHtml.join("");

    if (!selected) return;

    setGroupActive(el.textApplyPresetGroup, "data-apply-preset", selected.stylePreset || "");

    if (document.activeElement !== el.txtContentInput) {
      el.txtContentInput.value = selected.text;
    }
    el.txtFontSelect.value = selected.fontFamily || "Pretendard";

    var scaleK = getRecommendedScaleFactor();
    var fSize = Math.round(Number(selected.fontSize) || 36);
    el.txtSizeSlider.max = String(Math.max(240, Math.round(220 * scaleK), fSize));
    el.txtSizeSlider.value = String(fSize);
    if (document.activeElement !== el.txtSizeInput) {
      el.txtSizeInput.value = String(fSize);
    }

    setGroupActive(el.txtWeightGroup, "data-txt-weight", selected.fontWeight || 700);
    setGroupActive(el.txtAlignGroup, "data-txt-align", selected.textAlign || "center");

    if (/^#[0-9a-fA-F]{6}$/.test(selected.textColor)) {
      el.txtColorPicker.value = selected.textColor;
    }
    if (document.activeElement !== el.txtColorText) {
      el.txtColorText.value = String(selected.textColor || "#ffffff").toUpperCase();
    }

    var sW = Math.round(Number(selected.textStrokeWidth) || 0);
    el.txtStrokeSlider.value = String(Math.min(24, sW));
    el.txtStrokeValLabel.textContent = sW + "px";
    if (/^#[0-9a-fA-F]{6}$/.test(selected.textStrokeColor)) {
      el.txtStrokeColorPicker.value = selected.textStrokeColor;
    }

    var bgOp = Math.round(Number(selected.boxBgOpacity) || 0);
    el.txtBgOpacitySlider.value = String(bgOp);
    el.txtBgOpacityLabel.textContent = bgOp + "%";
    if (/^#[0-9a-fA-F]{6}$/.test(selected.boxBgColor)) {
      el.txtBgColorPicker.value = selected.boxBgColor;
    }
    setGroupActive(el.txtBoxOpacityPresets, "data-bg-op", bgOp);

    var bdW = Math.round(Number(selected.boxBorderWidth) || 0);
    el.txtBorderWidthSlider.value = String(Math.min(20, bdW));
    el.txtBorderWidthLabel.textContent = bdW + "px";
    if (/^#[0-9a-fA-F]{6}$/.test(selected.boxBorderColor)) {
      el.txtBorderColorPicker.value = selected.boxBorderColor;
    }
    el.txtBorderStyleRow.classList.toggle("hidden", bdW <= 0);
    setGroupActive(el.txtBorderStyleGroup, "data-border-style", selected.boxBorderStyle || "solid");

    var rad = Math.round(Number(selected.borderRadius) || 0);
    el.txtRadiusSlider.value = String(Math.min(100, rad));
    el.txtRadiusLabel.textContent = rad >= 300 ? "알약형" : rad + "px";
    setGroupActive(el.txtRadiusPresets, "data-rad", rad >= 300 ? 999 : rad);

    var px = Math.round(Number(selected.padX) || 0);
    var py = Math.round(Number(selected.padY) || 0);
    el.txtPadXSlider.max = String(Math.max(120, Math.round(110 * scaleK), px));
    el.txtPadXSlider.value = String(px);
    el.txtPadXLabel.textContent = px + "px";
    el.txtPadYSlider.max = String(Math.max(80, Math.round(75 * scaleK), py));
    el.txtPadYSlider.value = String(py);
    el.txtPadYLabel.textContent = py + "px";
  }

  function syncInlineTextEditorUI() {
    if (!el.inlineTextEditor) return;
    var plan = state.mergePlan;
    var layer = inlineEditUid ? findTextLayerByUid(inlineEditUid) : null;
    var scratch = getScratchMeasureCtx();

    if (!plan || plan.exceedsLimit || !layer || layer.visible === false || state.exportRegionActive || !scratch) {
      el.inlineTextEditor.classList.add("hidden");
      return;
    }

    var cssW = parseFloat(el.previewCanvas.style.width) || el.previewCanvas.clientWidth || plan.canvasWidth;
    var displayScale = cssW / Math.max(1, plan.canvasWidth);
    var layout = computeTextOverlayLayout(scratch, layer, plan.canvasWidth, plan.canvasHeight);
    var sx = layout.scaleX || 1;
    var unscaledBoxW = layout.boxW / sx;

    el.inlineTextEditor.classList.remove("hidden");
    el.inlineTextEditor.style.left = (layout.boxX * displayScale).toFixed(2) + "px";
    el.inlineTextEditor.style.top = (layout.boxY * displayScale).toFixed(2) + "px";
    el.inlineTextEditor.style.width = Math.max(24, unscaledBoxW * displayScale).toFixed(2) + "px";
    el.inlineTextEditor.style.height = Math.max(20, layout.boxH * displayScale).toFixed(2) + "px";
    el.inlineTextEditor.style.transform = Math.abs(sx - 1) > 0.002 ? "scaleX(" + sx.toFixed(4) + ")" : "none";

    var dispFontPx = Math.max(8, layout.fontSize * displayScale);
    el.inlineTextEditor.style.fontFamily = resolveTextFontStack(layer.fontFamily);
    el.inlineTextEditor.style.fontWeight = String(layer.fontWeight || 700);
    el.inlineTextEditor.style.fontSize = dispFontPx.toFixed(2) + "px";
    el.inlineTextEditor.style.lineHeight = (layout.lineStep * displayScale).toFixed(2) + "px";
    el.inlineTextEditor.style.textAlign = layer.textAlign || "center";
    el.inlineTextEditor.style.color = layer.textColor || "#ffffff";
    el.inlineTextEditor.style.caretColor = layer.textColor || "#ffffff";

    var padTopPx = Math.max(0, (layout.padY + layout.strokePad - (layout.lineStep - layout.glyphVisualH) / 2) * displayScale);
    var padSidePx = Math.max(0, ((layout.padX + layout.horizStrokePad) / sx) * displayScale);
    el.inlineTextEditor.style.padding = padTopPx.toFixed(2) + "px " + padSidePx.toFixed(2) + "px";

    var sW = Math.max(0, Number(layer.textStrokeWidth) || 0) * displayScale;
    var sc = layer.textStrokeColor || "#18181b";
    if (sW > 0.25) {
      el.inlineTextEditor.style.webkitTextStroke = (sW * 1.4).toFixed(2) + "px " + sc;
      el.inlineTextEditor.style.paintOrder = "stroke fill";
      el.inlineTextEditor.style.textShadow = "none";
    } else {
      el.inlineTextEditor.style.webkitTextStroke = "0px transparent";
      el.inlineTextEditor.style.textShadow = (Number(layer.boxBgOpacity) || 0) < 15 ? "0 1px 3px rgba(0, 0, 0, 0.45)" : "none";
    }

    if (document.activeElement !== el.inlineTextEditor && el.inlineTextEditor.value !== (layer.text || "")) {
      el.inlineTextEditor.value = layer.text || "";
    }
  }

  function openInlineTextEditor(layer) {
    if (!layer || !el.inlineTextEditor) return;
    state.selectedTextUid = layer.uid;
    canvasActiveTextUid = layer.uid;
    inlineEditUid = layer.uid;
    el.inlineTextEditor.value = layer.text || "";
    syncTextControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();

    window.requestAnimationFrame(function () {
      if (el.inlineTextEditor && inlineEditUid === layer.uid) {
        el.inlineTextEditor.focus();
        el.inlineTextEditor.select();
      }
    });
  }

  function closeInlineTextEditor() {
    if (!inlineEditUid) return;
    var uid = inlineEditUid;
    var layer = findTextLayerByUid(uid);
    inlineEditUid = null;
    if (el.inlineTextEditor) {
      if (layer) {
        layer.text = el.inlineTextEditor.value;
      }
      el.inlineTextEditor.classList.add("hidden");
    }
    if (layer && String(layer.text || "").trim() === "") {
      var removeIdx = state.textLayers.indexOf(layer);
      if (removeIdx !== -1) {
        state.textLayers.splice(removeIdx, 1);
      }
      if (hoveredTextUid === uid) hoveredTextUid = null;
      var nextUid = state.textLayers.length > 0 ? state.textLayers[Math.max(0, removeIdx - 1)].uid : null;
      if (state.selectedTextUid === uid) state.selectedTextUid = nextUid;
      if (canvasActiveTextUid === uid) canvasActiveTextUid = nextUid;
    }
    syncControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  }

  function syncTextHighlightUI() {
    if (!el.textSlotHighlight) return;
    var plan = state.mergePlan;
    var isEditingText = Boolean(el.textEditorWrap && el.textEditorWrap.contains(document.activeElement));
    var targetUid =
      inlineEditUid ||
      (textResizeState.active ? textResizeState.uid : null) ||
      (textDragState.active ? textDragState.uid : null) ||
      hoveredTextUid ||
      canvasActiveTextUid ||
      (isEditingText ? state.selectedTextUid : null);

    if (!plan || plan.exceedsLimit || !targetUid || state.exportRegionActive) {
      el.textSlotHighlight.classList.add("hidden");
      el.textSlotHighlight.classList.remove("dragging", "selected", "editing");
      el.textSlotHighlight.removeAttribute("data-active-uid");
      syncInlineTextEditorUI();
      if (!cropDragState.active && !hoveredClipUid) {
        el.previewCanvas.style.cursor = "";
      }
      return;
    }

    var layer = findTextLayerByUid(targetUid);
    var scratch = getScratchMeasureCtx();
    if (!layer || layer.visible === false || !scratch) {
      if (canvasActiveTextUid === targetUid) canvasActiveTextUid = null;
      el.textSlotHighlight.classList.add("hidden");
      el.textSlotHighlight.classList.remove("dragging", "selected", "editing");
      el.textSlotHighlight.removeAttribute("data-active-uid");
      syncInlineTextEditorUI();
      return;
    }

    var layout = computeTextOverlayLayout(scratch, layer, plan.canvasWidth, plan.canvasHeight);
    var bHalf = Math.ceil((Number(layer.boxBorderWidth) || 0) / 2);
    var hx = layout.boxX - bHalf;
    var hy = layout.boxY - bHalf;
    var hw = layout.boxW + bHalf * 2;
    var hh = layout.boxH + bHalf * 2;

    var isInlineEditing = inlineEditUid === layer.uid;
    var isActiveDragOrResize = textDragState.active || textResizeState.active;
    var isSelectedBox = targetUid === canvasActiveTextUid || isEditingText || isInlineEditing;

    el.textSlotHighlight.classList.remove("hidden");
    el.textSlotHighlight.setAttribute("data-active-uid", layer.uid);
    el.textSlotHighlight.classList.toggle("dragging", isActiveDragOrResize);
    el.textSlotHighlight.classList.toggle("selected", Boolean(isSelectedBox && !isActiveDragOrResize && !isInlineEditing));
    el.textSlotHighlight.classList.toggle("editing", isInlineEditing);
    el.textSlotHighlight.style.left = ((hx / plan.canvasWidth) * 100).toFixed(4) + "%";
    el.textSlotHighlight.style.top = ((hy / plan.canvasHeight) * 100).toFixed(4) + "%";
    el.textSlotHighlight.style.width = ((hw / plan.canvasWidth) * 100).toFixed(4) + "%";
    el.textSlotHighlight.style.height = ((hh / plan.canvasHeight) * 100).toFixed(4) + "%";

    if (textDragState.active || hoveredTextUid) {
      el.previewCanvas.style.cursor = textDragState.active ? "grabbing" : "move";
    } else if (!cropDragState.active && !hoveredClipUid) {
      el.previewCanvas.style.cursor = "";
    }

    if (el.textSlotBadge) {
      var cssWForBadge = parseFloat(el.previewCanvas.style.width) || el.previewCanvas.clientWidth || plan.canvasWidth;
      var dispScaleForBadge = cssWForBadge / Math.max(1, plan.canvasWidth);
      el.textSlotBadge.classList.toggle("badge-bottom", hy * dispScaleForBadge < 26);

      if (isInlineEditing) {
        el.textSlotBadge.textContent = "직접 입력 중 · Esc 또는 바깥 클릭 완료";
      } else if (textResizeState.active) {
        el.textSlotBadge.textContent = textResizeState.lastShiftKey ? "비율 고정 크기 조절 (" + layer.fontSize + "px)" : "크기 조절 중 (Shift: 비율 고정)";
      } else if (textDragState.active) {
        el.textSlotBadge.textContent = "위치 이동 중";
      } else {
        el.textSlotBadge.textContent = "드래그 이동 · 모서리 크기 조절 · 더블클릭 입력";
      }
    }

    syncInlineTextEditorUI();
  }

  function findTextOverlayAtClientPoint(clientX, clientY) {
    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit || !state.textLayers || state.textLayers.length === 0) return null;
    var rect = el.previewCanvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    var scratch = getScratchMeasureCtx();
    if (!scratch) return null;

    var cx = ((clientX - rect.left) / rect.width) * plan.canvasWidth;
    var cy = ((clientY - rect.top) / rect.height) * plan.canvasHeight;

    for (var i = state.textLayers.length - 1; i >= 0; i -= 1) {
      var layer = state.textLayers[i];
      if (!layer || layer.visible === false) continue;
      var layout = computeTextOverlayLayout(scratch, layer, plan.canvasWidth, plan.canvasHeight);
      var pad = Math.ceil((Number(layer.boxBorderWidth) || 0) / 2) + 4;
      if (cx >= layout.boxX - pad && cx <= layout.boxX + layout.boxW + pad && cy >= layout.boxY - pad && cy <= layout.boxY + layout.boxH + pad) {
        return { layer: layer, layout: layout, rect: rect };
      }
    }
    return null;
  }

  function scheduleCanvasRender() {
    if (rafRenderId !== null) {
      window.cancelAnimationFrame(rafRenderId);
    }
    rafRenderId = window.requestAnimationFrame(function () {
      rafRenderId = null;
      var plan = state.mergePlan;
      if (plan && !plan.exceedsLimit) {
        try {
          renderPlanToCanvas(el.previewCanvas, plan, getEffectiveBgColor());
        } catch (err) {
          pushToast((err && err.message) || "미리보기를 그리는 중 오류가 발생했습니다.", "error");
        }
      }
      var uids = Object.keys(pendingThumbUids);
      if (uids.length > 0) {
        pendingThumbUids = {};
        for (var i = 0; i < uids.length; i += 1) {
          var targetImg = findImageByUid(uids[i]);
          if (targetImg) {
            renderThumbForImage(targetImg);
          }
        }
      }
    });
  }

  function recomputeAndRender(options) {
    var opts = options || {};
    var hadPlanBefore = Boolean(state.mergePlan && !state.mergePlan.exceedsLimit);
    var activeImages = getActiveImages();
    state.mergePlan = computeMergePlan(activeImages, {
      direction: state.direction,
      gridCols: state.gridCols,
      layoutMode: state.layoutMode,
      frameScale: state.frameScale,
      fitMode: state.fitMode,
      aspectRatio: state.aspectRatio,
      align: state.align,
      gap: state.gap,
      padding: state.padding,
    });

    // 이미지를 넣기 전에 미리 추가해 둔 텍스트가 있다면 실제 이미지 해상도가 잡힐 때 비율에 맞춰 크기 자동 보정
    if (!hadPlanBefore && state.mergePlan && !state.mergePlan.exceedsLimit && state.textLayers.length > 0) {
      var newK = getRecommendedScaleFactor();
      for (var t = 0; t < state.textLayers.length; t += 1) {
        var tl = state.textLayers[t];
        if (tl.createdWithoutPlan) {
          tl.createdWithoutPlan = false;
          if (Math.abs(newK - 1) > 0.15) {
            tl.fontSize = Math.max(16, Math.round(tl.fontSize * newK));
            tl.padX = Math.round(tl.padX * newK);
            tl.padY = Math.round(tl.padY * newK);
            if (tl.borderRadius > 0 && tl.borderRadius < 300) {
              tl.borderRadius = Math.round(tl.borderRadius * newK);
            }
            if (tl.boxBorderWidth > 0) {
              tl.boxBorderWidth = Math.max(1, Math.round(tl.boxBorderWidth * newK));
            }
            if (tl.textStrokeWidth > 0) {
              tl.textStrokeWidth = Math.max(2, Math.round(tl.textStrokeWidth * newK));
            }
          }
        }
      }
    }

    if (state.mergePlan && !state.mergePlan.exceedsLimit && state.exportRegion) {
      state.exportRegion = clampStoredRegionToPlan(state.exportRegion, state.mergePlan);
    }

    if (opts.rebuildList) {
      renderImageList();
    }
    syncControlsUI();
    syncPreviewLayoutUI();
    if (opts.redrawCanvas !== false) {
      scheduleCanvasRender();
    }
  }

  // ==================== 액션 핸들러 ====================
  async function addFiles(fileList, replaceIndex) {
    var files = Array.from(fileList || []);
    if (files.length === 0) return false;

    var settled = await Promise.all(
      files.map(function (file) {
        return decodeImageFile(file).then(
          function (item) {
            return { ok: true, item: item };
          },
          function (err) {
            return {
              ok: false,
              message: (err && err.message) || file.name + " 불러오기 실패",
            };
          },
        );
      }),
    );

    var decoded = [];
    var errors = [];
    for (var i = 0; i < settled.length; i += 1) {
      if (settled[i].ok) {
        decoded.push(settled[i].item);
      } else {
        errors.push(settled[i].message);
      }
    }

    if (errors.length > 0) {
      pushToast(errors[0], "error");
    }
    if (decoded.length === 0) return false;

    if (typeof replaceIndex === "number" && replaceIndex >= 0 && replaceIndex < state.images.length) {
      var old = state.images[replaceIndex];
      if (old) {
        if (decoded.length === 1) {
          decoded[0].selected = old.selected;
        }
        if (state.editingImageUid === old.uid) {
          state.editingImageUid = decoded.length === 1 ? decoded[0].uid : null;
        }
        disposeImageEditResources(old);
        URL.revokeObjectURL(old.objectUrl);
      }
      var args = [replaceIndex, 1].concat(decoded);
      Array.prototype.splice.apply(state.images, args);
    } else {
      state.images = state.images.concat(decoded);
    }

    recomputeAndRender({ rebuildList: true });

    // 화면에 즉시 표시한 뒤 다음 프레임 유휴 시점에 백그라운드에서 순차적으로 메타데이터/스텔스 제거
    window.requestAnimationFrame(function () {
      window.setTimeout(function () {
        (async function () {
          for (var s = 0; s < decoded.length; s += 1) {
            await ensureItemSanitized(decoded[s]);
          }
        })();
      }, 0);
    });

    return true;
  }

  function handleMoveImage(fromIndex, toIndex) {
    if (toIndex < 0 || toIndex >= state.images.length || fromIndex < 0 || fromIndex >= state.images.length || fromIndex === toIndex) {
      return;
    }
    var moved = state.images.splice(fromIndex, 1)[0];
    state.images.splice(toIndex, 0, moved);
    recomputeAndRender({ rebuildList: true });
  }

  function handleRemoveImage(index) {
    var target = state.images[index];
    if (!target) return;
    if (state.editingImageUid === target.uid) {
      state.editingImageUid = null;
    }
    disposeImageEditResources(target);
    URL.revokeObjectURL(target.objectUrl);
    state.images.splice(index, 1);
    if (state.images.length === 0) {
      state.exportRegionActive = false;
      state.exportRegion = null;
    }
    recomputeAndRender({ rebuildList: true });
  }

  function normalizeImageTransform(img) {
    img.rotation = ((img.rotation % 360) + 360) % 360;
    // 좌우반전 + 상하반전 동시 적용은 180° 회전과 동일하므로 표준형으로 정규화
    if (img.flipX && img.flipY) {
      img.flipX = false;
      img.flipY = false;
      img.rotation = (img.rotation + 180) % 360;
    }
  }

  function handleRotateImage(index) {
    var img = state.images[index];
    if (!img) return;
    // 화면 좌표계에서 90° 시계방향 회전: R_90 * S(fx, fy) * R_θ = S(fy, fx) * R_{θ+90}
    var prevFlipX = img.flipX;
    img.rotation = (img.rotation + 90) % 360;
    img.flipX = img.flipY;
    img.flipY = prevFlipX;
    normalizeImageTransform(img);
    img.cropPosX = null;
    img.cropPosY = null;
    recomputeAndRender({ rebuildList: true });
  }

  function handleFlipImageX(index) {
    var img = state.images[index];
    if (!img) return;
    img.flipX = !img.flipX;
    normalizeImageTransform(img);
    if (typeof img.cropPosX === "number") {
      img.cropPosX = 1 - img.cropPosX;
    }
    recomputeAndRender({ rebuildList: true });
  }

  function handleFlipImageY(index) {
    var img = state.images[index];
    if (!img) return;
    img.flipY = !img.flipY;
    normalizeImageTransform(img);
    if (typeof img.cropPosY === "number") {
      img.cropPosY = 1 - img.cropPosY;
    }
    recomputeAndRender({ rebuildList: true });
  }

  function clearAllUploadedImages() {
    for (var i = 0; i < state.images.length; i += 1) {
      disposeImageEditResources(state.images[i]);
      URL.revokeObjectURL(state.images[i].objectUrl);
    }
    state.images = [];
    state.editingImageUid = null;
    state.exportRegionActive = false;
    state.exportRegion = null;
    state.zoomMode = "fit";
    state.fileName = "";
    el.fileNameInput.value = "";
    cropDragState.active = false;
    cropDragState.pointerId = null;
    textDragState.active = false;
    textDragState.pointerId = null;
    textResizeState.active = false;
    textResizeState.pointerId = null;
    inlineEditUid = null;
    canvasActiveTextUid = null;
    regionDragState.active = false;
    regionDragState.pointerId = null;
    hoveredClipUid = null;
    hoveredTextUid = null;
    state.draggingItemIndex = null;
    state.dragOverItemIndex = null;
    recomputeAndRender({ rebuildList: true });
    hideCustomTooltip();
  }

  function handleResetAll() {
    if (state.images.length === 0) return;
    clearAllUploadedImages();
    pushToast("이미지 목록을 비웠습니다.", "info");
  }

  async function buildMergedBlob(format, encodeMimeOverride) {
    if (!state.mergePlan) {
      throw new Error(state.images.length > 0 ? "저장할 이미지를 최소 1장 이상 선택(체크)해 주세요." : "합칠 이미지를 먼저 추가해 주세요.");
    }
    if (state.mergePlan.exceedsLimit) {
      throw new Error(state.mergePlan.limitReason || "처리 가능한 최대 이미지 크기를 초과했습니다.");
    }

    var activeImages = getActiveImages();
    if (activeImages.length > 0) {
      await Promise.all(activeImages.map(ensureItemSanitized));
    }

    var plan = state.mergePlan;
    if (!plan) {
      throw new Error("저장할 이미지를 먼저 선택해 주세요.");
    }
    if (plan.exceedsLimit) {
      throw new Error(plan.limitReason || "처리 가능한 최대 이미지 크기를 초과했습니다.");
    }

    var offscreen = document.createElement("canvas");
    var bg = getEffectiveBgColor(format);
    var usePartial = isPartialExportRegion(plan);
    var region = usePartial ? getClampedExportRegion(plan) : null;
    if (usePartial && region) {
      renderRegionToCanvas(offscreen, plan, region, bg);
    } else {
      renderPlanToCanvas(offscreen, plan, bg);
    }
    cleanStealthOnCanvas(offscreen);

    var mime = encodeMimeOverride || getFormatMime(format);
    var quality = mime === "image/png" ? undefined : 1.0;

    var rawBlob = await canvasToBlobAsync(offscreen, mime, quality);
    // 메모리 즉시 반환 유도
    offscreen.width = 0;
    offscreen.height = 0;
    return ensureCleanExportBlob(rawBlob);
  }

  async function handleDownload(overrideFormat) {
    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit || state.downloading) return;

    var targetFormat = overrideFormat || state.exportFormat;
    state.downloading = true;
    syncExportActionsUI();

    try {
      var blob = await buildMergedBlob(targetFormat);
      var finalPlan = state.mergePlan || plan;
      var usePartial = isPartialExportRegion(finalPlan);
      var reg = usePartial ? getClampedExportRegion(finalPlan) : null;
      var outW = usePartial && reg ? reg.w : finalPlan.canvasWidth;
      var outH = usePartial && reg ? reg.h : finalPlan.canvasHeight;

      var ext = targetFormat === "jpeg" ? "jpg" : targetFormat;
      var nowStamp = formatTimestampFileName(new Date());
      var rawCustom = state.fileName.trim();
      var cleanBase = rawCustom.replace(/[\\/:*?"<>|]+/g, "_").replace(/\.(png|jpe?g|webp)$/i, "") || nowStamp;
      var downloadName = cleanBase + "." + ext;

      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 10000);

      pushToast(downloadName + (usePartial ? " 영역 저장 완료 · " : " 저장 완료 · ") + outW.toLocaleString() + "×" + outH.toLocaleString() + " (" + formatBytes(blob.size) + ")", "success");
    } catch (err) {
      pushToast((err && err.message) || "다운로드 중 오류가 발생했습니다.", "error");
    } finally {
      state.downloading = false;
      syncExportActionsUI();
    }
  }

  async function writeBlobToClipboard(mimeType, blobPromise) {
    var itemMap = {};
    itemMap[mimeType] = blobPromise;
    try {
      // Safari 등 사용자 제스처 컨텍스트 유지를 위해 Promise<Blob> 우선 전달
      await navigator.clipboard.write([new ClipboardItem(itemMap)]);
      await blobPromise;
    } catch (firstErr) {
      // Promise<Blob> 미지원 브라우저 폴백
      var resolvedBlob = await blobPromise;
      var resolvedMap = {};
      resolvedMap[mimeType] = resolvedBlob;
      await navigator.clipboard.write([new ClipboardItem(resolvedMap)]);
    }
  }

  async function handleCopyClipboard(overrideFormat, clearAfterCopy) {
    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit || state.copying) return;

    if (typeof ClipboardItem === "undefined" || !navigator.clipboard || !navigator.clipboard.write) {
      pushToast("현재 브라우저에서는 이미지 클립보드 복사를 지원하지 않습니다.", "error");
      return;
    }

    var targetFormat = overrideFormat || state.exportFormat;
    var targetMime = getFormatMime(targetFormat);
    var fmtLabel = getFormatLabel(targetFormat);
    var canWriteTargetMime = targetMime === "image/png" || (typeof ClipboardItem.supports === "function" ? ClipboardItem.supports(targetMime) : true);

    state.copying = true;
    syncExportActionsUI();

    try {
      if (canWriteTargetMime) {
        try {
          await writeBlobToClipboard(targetMime, buildMergedBlob(targetFormat));
        } catch (mimeErr) {
          if (targetMime === "image/png") throw mimeErr;
          // 브라우저 클립보드가 image/png 컨테이너만 허용하는 경우 선택 포맷 렌더링(배경 등)을 유지한 채 폴백
          await writeBlobToClipboard("image/png", buildMergedBlob(targetFormat, "image/png"));
        }
      } else {
        await writeBlobToClipboard("image/png", buildMergedBlob(targetFormat, "image/png"));
      }

      var wasPartial = isPartialExportRegion(state.mergePlan || plan);
      if (clearAfterCopy) {
        if (copiedTimerId) {
          window.clearTimeout(copiedTimerId);
          copiedTimerId = null;
        }
        state.copiedRecently = false;
        if (state.images.length > 0) {
          clearAllUploadedImages();
        }
        pushToast((wasPartial ? "선택 영역 " : "") + fmtLabel + " 이미지를 복사하고 목록을 비웠습니다.", "success");
      } else {
        state.copiedRecently = true;
        if (copiedTimerId) window.clearTimeout(copiedTimerId);
        copiedTimerId = window.setTimeout(function () {
          state.copiedRecently = false;
          syncExportActionsUI();
        }, 2000);

        pushToast((wasPartial ? "선택 영역 " : "") + fmtLabel + " 이미지를 클립보드에 복사했습니다.", "success");
      }
    } catch (err) {
      pushToast((err && err.message) || "클립보드 복사에 실패했습니다.", "error");
    } finally {
      state.copying = false;
      syncExportActionsUI();
    }
  }

  // ==================== 이벤트 바인딩 ====================
  el.wideToggleBtn.addEventListener("click", function () {
    state.wideMode = !state.wideMode;
    syncWideUI();
  });

  el.themeToggleBtn.addEventListener("click", function () {
    state.darkMode = !state.darkMode;
    syncThemeUI();
  });

  function openMultiPicker() {
    el.multiInput.value = "";
    el.multiInput.click();
  }

  el.addZoneBtn.addEventListener("click", openMultiPicker);
  el.emptyPickBtn.addEventListener("click", openMultiPicker);

  el.multiInput.addEventListener("change", function (e) {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(e.target.files);
    }
  });

  el.replaceInput.addEventListener("change", function (e) {
    var targetIdx = pendingReplaceIndex;
    pendingReplaceIndex = null;
    if (e.target.files && e.target.files.length > 0 && targetIdx !== null) {
      addFiles(e.target.files, targetIdx);
    }
  });

  el.toggleSelectAllBtn.addEventListener("click", function () {
    if (state.images.length === 0) return;
    var activeCount = getActiveImages().length;
    var selectAll = activeCount < state.images.length;
    for (var i = 0; i < state.images.length; i += 1) {
      state.images[i].selected = selectAll;
    }
    recomputeAndRender({ rebuildList: true });
  });

  el.selectAllFromEmptyBtn.addEventListener("click", function () {
    if (state.images.length === 0) return;
    for (var i = 0; i < state.images.length; i += 1) {
      state.images[i].selected = true;
    }
    recomputeAndRender({ rebuildList: true });
  });

  el.reverseOrderBtn.addEventListener("click", function () {
    if (state.images.length < 2) return;
    state.images.reverse();
    recomputeAndRender({ rebuildList: true });
  });

  el.resetAllBtn.addEventListener("click", handleResetAll);

  // 이미지 목록 내 버튼 및 개별 보정 패널 클릭 (이벤트 위임)
  el.imageList.addEventListener("click", function (e) {
    var filterBtn = e.target.closest("button[data-filter-key]");
    if (filterBtn) {
      var fIndex = Number(filterBtn.getAttribute("data-index"));
      var fKey = filterBtn.getAttribute("data-filter-key");
      var fImg = state.images[fIndex];
      if (fImg && fKey) {
        fImg.adjustments[fKey] = !fImg.adjustments[fKey];
        syncImageItemAdjustmentUI(fImg);
        syncExportActionsUI();
        scheduleCanvasRender();
      }
      return;
    }

    var valResetBtn = e.target.closest("[data-reset-key]");
    if (valResetBtn) {
      var rIndex = Number(valResetBtn.getAttribute("data-index"));
      var rKey = valResetBtn.getAttribute("data-reset-key");
      var rImg = state.images[rIndex];
      if (rImg && rKey && rImg.adjustments[rKey] !== 0) {
        rImg.adjustments[rKey] = 0;
        syncImageItemAdjustmentUI(rImg);
        syncExportActionsUI();
        scheduleCanvasRender();
      }
      return;
    }

    var editActBtn = e.target.closest("button[data-edit-action]");
    if (editActBtn) {
      var eIndex = Number(editActBtn.getAttribute("data-index"));
      var eAct = editActBtn.getAttribute("data-edit-action");
      var eImg = state.images[eIndex];
      if (!eImg) return;

      if (eAct === "reset-edit") {
        eImg.adjustments = createDefaultAdjustments();
        disposeImageEditResources(eImg);
        syncImageItemAdjustmentUI(eImg);
        syncExportActionsUI();
        scheduleCanvasRender();
        pushToast("이 이미지의 보정값을 초기화했습니다.", "info");
      } else if (eAct === "apply-all") {
        var hasSourceEdits = hasImageAdjustments(eImg);
        for (var k = 0; k < state.images.length; k += 1) {
          if (state.images[k] !== eImg) {
            state.images[k].adjustments = cloneAdjustments(eImg.adjustments);
            if (!hasSourceEdits) {
              disposeImageEditResources(state.images[k]);
            }
            syncImageItemAdjustmentUI(state.images[k]);
          }
        }
        syncExportActionsUI();
        scheduleCanvasRender();
        pushToast("현재 보정값을 모든 이미지(" + state.images.length + "장)에 적용했습니다.", "success");
      }
      return;
    }

    var btn = e.target.closest("button[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    var index = Number(btn.getAttribute("data-index"));
    if (!Number.isFinite(index)) return;

    if (action === "toggle-select") {
      var selImg = state.images[index];
      if (selImg) {
        selImg.selected = selImg.selected === false;
        recomputeAndRender({ rebuildList: true });
      }
    } else if (action === "toggle-edit") {
      var editImg = state.images[index];
      if (editImg) {
        state.editingImageUid = state.editingImageUid === editImg.uid ? null : editImg.uid;
        renderImageList();
      }
    } else if (action === "remove") handleRemoveImage(index);
    else if (action === "move-up") handleMoveImage(index, index - 1);
    else if (action === "move-down") handleMoveImage(index, index + 1);
    else if (action === "flip-x") handleFlipImageX(index);
    else if (action === "flip-y") handleFlipImageY(index);
    else if (action === "rotate") handleRotateImage(index);
    else if (action === "replace") {
      pendingReplaceIndex = index;
      el.replaceInput.value = "";
      el.replaceInput.click();
    }
  });

  // 개별 이미지 슬라이더 실시간 입력 (DOM 재생성 없이 값·미리보기만 즉시 갱신)
  el.imageList.addEventListener("input", function (e) {
    var slider = e.target.closest("input.adj-slider[data-adj-key]");
    if (!slider) return;
    var idx = Number(slider.getAttribute("data-index"));
    var key = slider.getAttribute("data-adj-key");
    var img = state.images[idx];
    if (!img || !key) return;
    var nextVal = Number(slider.value) || 0;
    if (img.adjustments[key] === nextVal) return;
    img.adjustments[key] = nextVal;
    syncImageItemAdjustmentUI(img);
    syncExportActionsUI();
    scheduleCanvasRender();
  });

  // 라벨 또는 슬라이더 더블클릭 시 해당 항목 0으로 초기화
  el.imageList.addEventListener("dblclick", function (e) {
    var resetEl = e.target.closest(".adj-label[data-reset-key], input.adj-slider[data-adj-key]");
    if (!resetEl) return;
    var idx = Number(resetEl.getAttribute("data-index"));
    var key = resetEl.getAttribute("data-reset-key") || resetEl.getAttribute("data-adj-key");
    var img = state.images[idx];
    if (!img || !key || img.adjustments[key] === 0) return;
    img.adjustments[key] = 0;
    syncImageItemAdjustmentUI(img);
    syncExportActionsUI();
    scheduleCanvasRender();
  });

  // 슬라이더·보정 패널 조작 중 카드 HTML5 드래그가 발동하지 않도록 보호
  el.imageList.addEventListener("pointerdown", function (e) {
    if (e.target && e.target.closest && e.target.closest("button, input, .item-edit-panel")) {
      var card = e.target.closest(".image-item[data-item-index]");
      if (card) {
        card.setAttribute("draggable", "false");
      }
    }
  });

  function restoreListCardsDraggable() {
    if (state.images.length <= 1) return;
    var cards = el.imageList.querySelectorAll(".image-item[data-item-index]");
    for (var i = 0; i < cards.length; i += 1) {
      if (cards[i].getAttribute("draggable") !== "true") {
        cards[i].setAttribute("draggable", "true");
      }
    }
  }

  el.imageList.addEventListener("pointerup", restoreListCardsDraggable);
  el.imageList.addEventListener("pointercancel", restoreListCardsDraggable);

  // 이미지 목록 드래그 앤 드롭 순서 변경 (이벤트 위임)
  function updateDragItemVisuals() {
    var items = el.imageList.querySelectorAll(".image-item");
    for (var i = 0; i < items.length; i += 1) {
      var idx = Number(items[i].getAttribute("data-item-index"));
      items[i].classList.toggle("being-dragged", state.draggingItemIndex === idx);
      items[i].classList.toggle("drop-target", state.dragOverItemIndex === idx && state.draggingItemIndex !== null && state.draggingItemIndex !== idx);
    }
  }

  el.imageList.addEventListener("dragstart", function (e) {
    if (e.target && e.target.closest && e.target.closest("button, input, label, .item-edit-panel")) {
      e.preventDefault();
      return;
    }
    var card = e.target.closest(".image-item[data-item-index]");
    if (!card || state.images.length <= 1) return;
    var idx = Number(card.getAttribute("data-item-index"));
    state.draggingItemIndex = idx;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(idx));
    window.requestAnimationFrame(updateDragItemVisuals);
  });

  el.imageList.addEventListener("dragover", function (e) {
    if (hasFilePayload(e)) return;
    var card = e.target.closest(".image-item[data-item-index]");
    if (!card) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    var idx = Number(card.getAttribute("data-item-index"));
    if (state.dragOverItemIndex !== idx) {
      state.dragOverItemIndex = idx;
      updateDragItemVisuals();
    }
  });

  el.imageList.addEventListener("dragleave", function (e) {
    if (hasFilePayload(e)) return;
    var card = e.target.closest(".image-item[data-item-index]");
    if (!card) return;
    if (e.relatedTarget && card.contains(e.relatedTarget)) return;
    var idx = Number(card.getAttribute("data-item-index"));
    if (state.dragOverItemIndex === idx) {
      state.dragOverItemIndex = null;
      updateDragItemVisuals();
    }
  });

  el.imageList.addEventListener("drop", function (e) {
    if (hasFilePayload(e)) return;
    var card = e.target.closest(".image-item[data-item-index]");
    if (!card) return;
    e.preventDefault();
    e.stopPropagation();
    var toIdx = Number(card.getAttribute("data-item-index"));
    var fromIdx = state.draggingItemIndex !== null ? state.draggingItemIndex : Number(e.dataTransfer.getData("text/plain"));
    state.draggingItemIndex = null;
    state.dragOverItemIndex = null;
    updateDragItemVisuals();
    if (Number.isFinite(fromIdx) && Number.isFinite(toIdx) && fromIdx !== toIdx) {
      handleMoveImage(fromIdx, toIdx);
    }
  });

  el.imageList.addEventListener("dragend", function () {
    state.draggingItemIndex = null;
    state.dragOverItemIndex = null;
    updateDragItemVisuals();
  });

  // 외부 파일 드래그 앤 드롭 (추가 버튼 영역 & 전체 창)
  el.addZoneBtn.addEventListener("dragover", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    e.stopPropagation();
    if (!state.isAddZoneDragOver) {
      state.isAddZoneDragOver = true;
      syncDropOverlayUI();
    }
  });

  el.addZoneBtn.addEventListener("dragleave", function (e) {
    e.stopPropagation();
    if (e.relatedTarget && el.addZoneBtn.contains(e.relatedTarget)) return;
    state.isAddZoneDragOver = false;
    syncDropOverlayUI();
  });

  el.addZoneBtn.addEventListener("drop", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    e.stopPropagation();
    dragDepth = 0;
    state.isWindowDragging = false;
    state.isAddZoneDragOver = false;
    syncDropOverlayUI();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  });

  el.appRoot.addEventListener("dragenter", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth += 1;
    state.isWindowDragging = true;
    syncDropOverlayUI();
  });

  el.appRoot.addEventListener("dragover", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  });

  el.appRoot.addEventListener("dragleave", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      state.isWindowDragging = false;
      state.isAddZoneDragOver = false;
      syncDropOverlayUI();
    }
  });

  el.appRoot.addEventListener("drop", function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth = 0;
    state.isWindowDragging = false;
    state.isAddZoneDragOver = false;
    syncDropOverlayUI();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(e.dataTransfer.files);
    }
  });

  // Ctrl+V 클립보드 붙여넣기
  window.addEventListener("paste", function (e) {
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;

    var imageFiles = [];
    for (var i = 0; i < items.length; i += 1) {
      var item = items[i];
      if (item.kind === "file" && item.type && item.type.indexOf("image/") === 0) {
        var file = item.getAsFile();
        if (file) imageFiles.push(file);
      }
    }

    if (imageFiles.length > 0) {
      e.preventDefault();
      addFiles(imageFiles).then(function (added) {
        if (added) pushToast("클립보드 이미지를 추가했습니다.", "success");
      });
      return;
    }

    var target = e.target;
    var isEditable = target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || Boolean(target && target.isContentEditable);
    if (!isEditable) {
      pushToast("클립보드에 붙여넣을 이미지가 없습니다.", "info");
    }
  });

  // 옵션 컨트롤 클릭 이벤트
  el.directionGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-direction]");
    if (!btn) return;
    var dir = btn.getAttribute("data-direction");
    if (dir && dir !== state.direction) {
      state.direction = dir;
      // 활성 이미지가 2장일 때 슬롯 위치 배지(왼쪽/오른쪽 vs 위쪽/아래쪽) 텍스트 갱신
      recomputeAndRender({ rebuildList: getActiveImages().length === 2 });
    }
  });

  el.gridColsGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cols]");
    if (!btn) return;
    var cols = Number(btn.getAttribute("data-cols"));
    if (cols && cols !== state.gridCols) {
      state.gridCols = cols;
      recomputeAndRender();
    }
  });

  el.layoutModeGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-layout]");
    if (!btn) return;
    var layout = btn.getAttribute("data-layout");
    if (layout && layout !== state.layoutMode) {
      state.layoutMode = layout;
      hoveredClipUid = null;
      recomputeAndRender();
    }
  });

  el.aspectRatioGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-aspect]");
    if (!btn) return;
    var aspect = btn.getAttribute("data-aspect");
    if (aspect && aspect !== state.aspectRatio) {
      state.aspectRatio = aspect;
      recomputeAndRender();
    }
  });

  el.fitModeGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-fit]");
    if (!btn) return;
    var fit = btn.getAttribute("data-fit");
    if (fit && fit !== state.fitMode) {
      state.fitMode = fit;
      hoveredClipUid = null;
      recomputeAndRender();
    }
  });

  el.frameScaleGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-frame-scale]");
    if (!btn) return;
    var scale = btn.getAttribute("data-frame-scale");
    if (scale && scale !== state.frameScale) {
      state.frameScale = scale;
      recomputeAndRender();
    }
  });

  el.alignGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-align]");
    if (!btn) return;
    var align = btn.getAttribute("data-align");
    if (!align) return;
    var hadCustom = hasAnyCustomCrop();
    if (align !== state.align || hadCustom) {
      state.align = align;
      resetAllCustomCrops();
      recomputeAndRender();
    }
  });

  el.gapPresets.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-gap]");
    if (!btn) return;
    var val = Number(btn.getAttribute("data-gap"));
    state.gap = val;
    el.gapInput.value = String(val);
    recomputeAndRender();
  });

  el.gapInput.addEventListener("input", function (e) {
    var val = Math.max(0, Math.min(2000, Number(e.target.value) || 0));
    state.gap = val;
    recomputeAndRender();
  });

  el.gapInput.addEventListener("blur", function () {
    el.gapInput.value = String(state.gap);
  });

  el.paddingPresets.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-padding]");
    if (!btn) return;
    var val = Number(btn.getAttribute("data-padding"));
    state.padding = val;
    el.paddingInput.value = String(val);
    recomputeAndRender();
  });

  el.paddingInput.addEventListener("input", function (e) {
    var val = Math.max(0, Math.min(2000, Number(e.target.value) || 0));
    state.padding = val;
    recomputeAndRender();
  });

  el.paddingInput.addEventListener("blur", function () {
    el.paddingInput.value = String(state.padding);
  });

  el.bgModeGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-bg]");
    if (!btn) return;
    var bg = btn.getAttribute("data-bg");
    if (bg && bg !== state.bgMode) {
      state.bgMode = bg;
      syncControlsUI();
      scheduleCanvasRender();
    }
  });

  el.customColorPicker.addEventListener("input", function (e) {
    state.customBgColor = e.target.value;
    el.customColorText.value = e.target.value;
    el.customSwatchDot.style.backgroundColor = state.customBgColor;
    scheduleCanvasRender();
  });

  el.customColorText.addEventListener("input", function (e) {
    var val = e.target.value;
    state.customBgColor = val;
    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
      el.customColorPicker.value = val;
    }
    el.customSwatchDot.style.backgroundColor = val || "#ffffff";
    scheduleCanvasRender();
  });

  el.formatGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-format]");
    if (!btn) return;
    var fmt = btn.getAttribute("data-format");
    if (fmt && fmt !== state.exportFormat) {
      var prevBg = getEffectiveBgColor();
      state.exportFormat = fmt;
      var nextBg = getEffectiveBgColor();
      syncControlsUI();
      if (prevBg !== nextBg) {
        scheduleCanvasRender();
      }
    }
  });

  function setExportRegionMode(active) {
    var next = Boolean(active);
    if (state.exportRegionActive === next) return;
    state.exportRegionActive = next;
    if (next) {
      setAccordionOpen("scope", true);
    }
    if (!next && regionDragState.active) {
      regionDragState.active = false;
      regionDragState.pointerId = null;
    }
    hoveredClipUid = null;
    hoveredTextUid = null;
    syncControlsUI();
    syncPreviewLayoutUI();
  }

  el.exportScopeGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-scope]");
    if (!btn) return;
    var scope = btn.getAttribute("data-scope");
    setExportRegionMode(scope === "region");
  });

  el.toolbarRegionBtn.addEventListener("click", function () {
    if (!state.mergePlan || state.mergePlan.exceedsLimit) return;
    setExportRegionMode(!state.exportRegionActive);
  });

  el.exportCropCloseBtn.addEventListener("pointerdown", function (e) {
    e.stopPropagation();
  });

  el.exportCropCloseBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    setExportRegionMode(false);
  });

  el.resetRegionBtn.addEventListener("click", function () {
    state.exportRegion = null;
    syncControlsUI();
    syncPreviewLayoutUI();
  });

  function handleRegionNumericInput() {
    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit) return;
    var cur = getClampedExportRegion(plan);
    var cw = plan.canvasWidth;
    var ch = plan.canvasHeight;

    var rawX = el.regXInput.value === "" ? cur.x : Number(el.regXInput.value);
    var rawY = el.regYInput.value === "" ? cur.y : Number(el.regYInput.value);
    var rawW = el.regWInput.value === "" ? cur.w : Number(el.regWInput.value);
    var rawH = el.regHInput.value === "" ? cur.h : Number(el.regHInput.value);

    var nx = Math.max(0, Math.min(cw - 1, Math.round(Number.isFinite(rawX) ? rawX : 0)));
    var ny = Math.max(0, Math.min(ch - 1, Math.round(Number.isFinite(rawY) ? rawY : 0)));
    var nw = Math.max(1, Math.min(cw - nx, Math.round(Number.isFinite(rawW) ? rawW : cw)));
    var nh = Math.max(1, Math.min(ch - ny, Math.round(Number.isFinite(rawH) ? rawH : ch)));

    if (nx === 0 && ny === 0 && nw === cw && nh === ch) {
      state.exportRegion = null;
    } else {
      state.exportRegion = { x: nx, y: ny, w: nw, h: nh };
    }
    syncControlsUI();
    syncPreviewLayoutUI();
  }

  [el.regXInput, el.regYInput, el.regWInput, el.regHInput].forEach(function (inp) {
    inp.addEventListener("input", handleRegionNumericInput);
    inp.addEventListener("blur", syncExportRegionUI);
  });

  el.fileNameInput.addEventListener("input", function (e) {
    state.fileName = e.target.value;
    if (el.fileNameAccHint) {
      var trimmed = state.fileName.trim();
      el.fileNameAccHint.textContent = trimmed ? trimmed + "." + (state.exportFormat === "jpeg" ? "jpg" : state.exportFormat) : "자동 (날짜·시간)";
    }
  });

  // ==================== 좌측 메뉴 아코디언 토글 및 텍스트 컨트롤 이벤트 ====================
  C.bindAccordion(el.controlsAside, function (accKey) {
    if (accKey === "text") syncTextHighlightUI();
  });

  if (el.clearAllTextsBtn) {
    el.clearAllTextsBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (state.textLayers.length === 0) return;
      closeInlineTextEditor();
      state.textLayers = [];
      state.selectedTextUid = null;
      canvasActiveTextUid = null;
      hoveredTextUid = null;
      textDragState.active = false;
      textDragState.pointerId = null;
      textResizeState.active = false;
      textResizeState.pointerId = null;
      syncControlsUI();
      syncTextHighlightUI();
      scheduleCanvasRender();
      pushToast("추가된 텍스트를 모두 비웠습니다.", "info");
    });
  }

  el.quickAddTextBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    createNewTextLayer("dark-box");
  });

  el.textQuickCreateGrid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-create-preset]");
    if (!btn) return;
    createNewTextLayer(btn.getAttribute("data-create-preset") || "dark-box");
  });

  el.textChipList.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-select-txt]");
    if (!btn) return;
    var uid = btn.getAttribute("data-select-txt");
    if (uid && uid !== state.selectedTextUid) {
      if (inlineEditUid) closeInlineTextEditor();
      state.selectedTextUid = uid;
      canvasActiveTextUid = uid;
      syncTextControlsUI();
      syncTextHighlightUI();
    }
  });

  el.dupTextBtn.addEventListener("click", function () {
    var src = getSelectedTextLayer();
    if (!src) return;
    var copy = JSON.parse(JSON.stringify(src));
    copy.uid = "txt-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
    copy.xRatio = Math.min(0.92, (copy.xRatio || 0.5) + 0.04);
    copy.yRatio = Math.min(0.92, (copy.yRatio || 0.12) + 0.06);
    state.textLayers.push(copy);
    state.selectedTextUid = copy.uid;
    syncControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.delTextBtn.addEventListener("click", function () {
    var cur = getSelectedTextLayer();
    if (!cur) return;
    if (inlineEditUid === cur.uid) closeInlineTextEditor();
    var idx = state.textLayers.indexOf(cur);
    if (idx === -1) return;
    state.textLayers.splice(idx, 1);
    if (hoveredTextUid === cur.uid) hoveredTextUid = null;
    var nextUid = state.textLayers.length > 0 ? state.textLayers[Math.max(0, idx - 1)].uid : null;
    state.selectedTextUid = nextUid;
    if (canvasActiveTextUid === cur.uid) canvasActiveTextUid = nextUid;
    syncControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.textApplyPresetGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-apply-preset]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    applyTextStylePreset(layer, btn.getAttribute("data-apply-preset"), false);
    syncTextControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtContentInput.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.text = e.target.value;
    syncTextControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtFontSelect.addEventListener("change", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.fontFamily = e.target.value;
    syncTextHighlightUI();
    scheduleCanvasRender();
    if (document.fonts && typeof document.fonts.load === "function") {
      document.fonts
        .load((layer.fontWeight || 700) + " 32px " + resolveTextFontStack(layer.fontFamily))
        .then(function () {
          syncTextHighlightUI();
          scheduleCanvasRender();
        })
        .catch(function () {});
    }
  });

  el.txtSizeSlider.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.fontSize = Math.max(8, Math.min(1600, Number(e.target.value) || 36));
    el.txtSizeInput.value = String(layer.fontSize);
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtSizeInput.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    var val = Math.max(8, Math.min(1600, Math.round(Number(e.target.value) || 36)));
    layer.fontSize = val;
    el.txtSizeSlider.max = String(Math.max(240, val));
    el.txtSizeSlider.value = String(val);
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtSizeInput.addEventListener("blur", function () {
    var layer = getSelectedTextLayer();
    if (layer) el.txtSizeInput.value = String(layer.fontSize);
  });

  el.txtWeightGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-txt-weight]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.fontWeight = Number(btn.getAttribute("data-txt-weight")) || 700;
    syncTextControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtAlignGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-txt-align]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.textAlign = btn.getAttribute("data-txt-align") || "center";
    syncTextControlsUI();
    syncInlineTextEditorUI();
    scheduleCanvasRender();
  });

  el.txtQuickColorSwatches.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-q-color]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.textColor = btn.getAttribute("data-q-color") || "#ffffff";
    layer.stylePreset = "";
    syncTextControlsUI();
    syncInlineTextEditorUI();
    scheduleCanvasRender();
  });

  el.txtColorPicker.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.textColor = e.target.value;
    layer.stylePreset = "";
    el.txtColorText.value = e.target.value.toUpperCase();
    syncInlineTextEditorUI();
    scheduleCanvasRender();
  });

  el.txtColorText.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    var val = e.target.value.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
      layer.textColor = val;
      layer.stylePreset = "";
      el.txtColorPicker.value = val;
      syncInlineTextEditorUI();
      scheduleCanvasRender();
    }
  });

  el.txtStrokeSlider.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.textStrokeWidth = Math.max(0, Number(e.target.value) || 0);
    layer.stylePreset = "";
    el.txtStrokeValLabel.textContent = layer.textStrokeWidth + "px";
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtStrokeColorPicker.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.textStrokeColor = e.target.value;
    layer.stylePreset = "";
    if (layer.textStrokeWidth === 0) {
      layer.textStrokeWidth = 3;
      el.txtStrokeSlider.value = "3";
      el.txtStrokeValLabel.textContent = "3px";
    }
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtBoxOpacityPresets.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-bg-op]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.boxBgOpacity = Number(btn.getAttribute("data-bg-op")) || 0;
    layer.stylePreset = "";
    syncTextControlsUI();
    scheduleCanvasRender();
  });

  el.txtBgOpacitySlider.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.boxBgOpacity = Math.max(0, Math.min(100, Number(e.target.value) || 0));
    layer.stylePreset = "";
    el.txtBgOpacityLabel.textContent = layer.boxBgOpacity + "%";
    setGroupActive(el.txtBoxOpacityPresets, "data-bg-op", layer.boxBgOpacity);
    scheduleCanvasRender();
  });

  el.txtBgColorPicker.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.boxBgColor = e.target.value;
    layer.stylePreset = "";
    if (layer.boxBgOpacity === 0) {
      layer.boxBgOpacity = 85;
      el.txtBgOpacitySlider.value = "85";
      el.txtBgOpacityLabel.textContent = "85%";
    }
    scheduleCanvasRender();
  });

  el.txtBorderWidthSlider.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.boxBorderWidth = Math.max(0, Number(e.target.value) || 0);
    layer.stylePreset = "";
    el.txtBorderWidthLabel.textContent = layer.boxBorderWidth + "px";
    el.txtBorderStyleRow.classList.toggle("hidden", layer.boxBorderWidth <= 0);
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtBorderColorPicker.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.boxBorderColor = e.target.value;
    layer.stylePreset = "";
    if (layer.boxBorderWidth === 0) {
      layer.boxBorderWidth = 2;
      el.txtBorderWidthSlider.value = "2";
      el.txtBorderWidthLabel.textContent = "2px";
      el.txtBorderStyleRow.classList.remove("hidden");
    }
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtBorderStyleGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-border-style]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.boxBorderStyle = btn.getAttribute("data-border-style") || "solid";
    syncTextControlsUI();
    scheduleCanvasRender();
  });

  el.txtRadiusSlider.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.borderRadius = Math.max(0, Number(e.target.value) || 0);
    layer.stylePreset = "";
    el.txtRadiusLabel.textContent = layer.borderRadius + "px";
    setGroupActive(el.txtRadiusPresets, "data-rad", layer.borderRadius);
    scheduleCanvasRender();
  });

  el.txtRadiusPresets.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-rad]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.borderRadius = Number(btn.getAttribute("data-rad")) || 0;
    layer.stylePreset = "";
    syncTextControlsUI();
    scheduleCanvasRender();
  });

  el.txtPadXSlider.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.padX = Math.max(0, Number(e.target.value) || 0);
    el.txtPadXLabel.textContent = layer.padX + "px";
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtPadYSlider.addEventListener("input", function (e) {
    var layer = getSelectedTextLayer();
    if (!layer) return;
    layer.padY = Math.max(0, Number(e.target.value) || 0);
    el.txtPadYLabel.textContent = layer.padY + "px";
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.textEditorWrap.addEventListener("click", function (e) {
    var resetLabel = e.target.closest("[data-txt-reset]");
    if (!resetLabel) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    var key = resetLabel.getAttribute("data-txt-reset");
    var k = getRecommendedScaleFactor();
    if (key === "fontSize") {
      layer.fontSize = Math.max(18, Math.round(36 * k));
      layer.scaleX = 1;
    }
    else if (key === "textStrokeWidth") layer.textStrokeWidth = 0;
    else if (key === "boxBgOpacity") layer.boxBgOpacity = layer.boxBgOpacity > 0 ? 0 : 78;
    else if (key === "boxBorderWidth") layer.boxBorderWidth = 0;
    else if (key === "borderRadius") layer.borderRadius = 0;
    else if (key === "padX") layer.padX = Math.round(20 * k);
    else if (key === "padY") layer.padY = Math.round(12 * k);
    syncTextControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.txtPosSnapGrid.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-pos-snap]");
    if (!btn) return;
    var layer = getSelectedTextLayer();
    if (!layer) return;
    var snap = btn.getAttribute("data-pos-snap") || "c";
    var plan = state.mergePlan;
    var scratch = getScratchMeasureCtx();

    if (plan && !plan.exceedsLimit && scratch) {
      var cw = plan.canvasWidth;
      var ch = plan.canvasHeight;
      var layout = computeTextOverlayLayout(scratch, layer, cw, ch);
      var margin = Math.max(12, Math.round(Math.min(cw, ch) * 0.03));
      var halfW = layout.boxW / 2 + Math.ceil((Number(layer.boxBorderWidth) || 0) / 2);
      var halfH = layout.boxH / 2 + Math.ceil((Number(layer.boxBorderWidth) || 0) / 2);

      var minRatioX = Math.min(0.5, (margin + halfW) / cw);
      var maxRatioX = Math.max(0.5, (cw - margin - halfW) / cw);
      var minRatioY = Math.min(0.5, (margin + halfH) / ch);
      var maxRatioY = Math.max(0.5, (ch - margin - halfH) / ch);

      if (snap.indexOf("w") !== -1) layer.xRatio = minRatioX;
      else if (snap.indexOf("e") !== -1) layer.xRatio = maxRatioX;
      else layer.xRatio = 0.5;

      if (snap.indexOf("n") !== -1) layer.yRatio = minRatioY;
      else if (snap.indexOf("s") !== -1) layer.yRatio = maxRatioY;
      else layer.yRatio = 0.5;
    } else {
      layer.xRatio = snap.indexOf("w") !== -1 ? 0.14 : snap.indexOf("e") !== -1 ? 0.86 : 0.5;
      layer.yRatio = snap.indexOf("n") !== -1 ? 0.12 : snap.indexOf("s") !== -1 ? 0.88 : 0.5;
    }

    syncTextHighlightUI();
    scheduleCanvasRender();
  });

  el.downloadBtn.addEventListener("click", function () {
    handleDownload();
  });

  el.copyBtn.addEventListener("click", function () {
    handleCopyClipboard();
  });

  // 단축키: Esc (영역 지정 해제 / 텍스트 선택 해제), Delete (모든 이미지 비우기), Ctrl+S (다운로드), Ctrl+C (복사), Ctrl+X (복사 후 비우기)
  window.addEventListener("keydown", function (e) {
    if (e.isComposing) return;

    if (textResizeState.active && e.key === "Shift") {
      applyTextResizeFromPointer(textResizeState.lastClientX, textResizeState.lastClientY, true);
    }

    if (e.key === "Escape" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (inlineEditUid) {
        e.preventDefault();
        closeInlineTextEditor();
        return;
      }
      if (state.exportRegionActive) {
        e.preventDefault();
        setExportRegionMode(false);
        pushToast("영역 지정 모드를 해제했습니다.", "info");
        return;
      }
      if (canvasActiveTextUid) {
        e.preventDefault();
        canvasActiveTextUid = null;
        syncTextHighlightUI();
        return;
      }
    }

    var isDeleteKey = !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && (e.key === "Delete" || e.key === "Del" || e.code === "Delete");

    if (isDeleteKey) {
      if (isTextEditableElement(e.target) || isTextEditableElement(document.activeElement)) {
        return;
      }
      if (state.images.length === 0) return;

      e.preventDefault();
      if (e.repeat) return;
      handleResetAll();
      return;
    }

    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;

    var keyLower = (e.key || "").toLowerCase();
    var isKeyS = e.code === "KeyS" || keyLower === "s" || e.key === "ㄴ";
    var isKeyC = e.code === "KeyC" || keyLower === "c" || e.key === "ㅊ";
    var isKeyX = e.code === "KeyX" || keyLower === "x" || e.key === "ㅌ";

    if (isKeyS) {
      e.preventDefault();
      if (e.repeat) return;
      if (!state.mergePlan) {
        pushToast(state.images.length > 0 ? "선택된 이미지가 없습니다. 좌측 목록에서 저장할 이미지를 체크해 주세요." : "저장할 이미지가 없습니다. 먼저 이미지를 추가해 주세요.", "info");
        return;
      }
      if (state.mergePlan.exceedsLimit) {
        pushToast(state.mergePlan.limitReason || "처리 가능한 최대 이미지 크기를 초과했습니다.", "error");
        return;
      }
      handleDownload();
      return;
    }

    if (isKeyC || isKeyX) {
      var activeEl = document.activeElement;
      if (isTextEditableElement(activeEl) || isTextEditableElement(e.target)) {
        // 텍스트·숫자 입력칸 내에서의 Ctrl+X는 항상 기본 잘라내기로 동작하여 실수로 이미지가 모두 비워지는 것을 방지
        if (isKeyX) return;
        if (activeEl instanceof HTMLInputElement || activeEl instanceof HTMLTextAreaElement) {
          var hasInputSelection = typeof activeEl.selectionStart === "number" && typeof activeEl.selectionEnd === "number" && activeEl.selectionStart !== activeEl.selectionEnd;
          if (hasInputSelection) return;
        }
      }
      var pageSelection = (window.getSelection && window.getSelection().toString()) || "";
      if (pageSelection.length > 0 && (!isKeyX || isTextEditableElement(activeEl))) {
        return;
      }

      e.preventDefault();
      if (e.repeat) return;
      if (!state.mergePlan) {
        pushToast(state.images.length > 0 ? "선택된 이미지가 없습니다. 좌측 목록에서 복사할 이미지를 체크해 주세요." : "복사할 이미지가 없습니다. 먼저 이미지를 추가해 주세요.", "info");
        return;
      }
      if (state.mergePlan.exceedsLimit) {
        pushToast(state.mergePlan.limitReason || "처리 가능한 최대 이미지 크기를 초과했습니다.", "error");
        return;
      }
      handleCopyClipboard(undefined, isKeyX);
    }
  });

  // 프리뷰 배경 스위치 & 줌 컨트롤
  el.backdropGroup.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-backdrop]");
    if (!btn) return;
    var bd = btn.getAttribute("data-backdrop");
    if (bd && bd !== state.previewBackdrop) {
      state.previewBackdrop = bd;
      syncPreviewSurfaceUI();
    }
  });

  el.zoomFitBtn.addEventListener("click", function () {
    state.zoomMode = "fit";
    syncPreviewLayoutUI();
  });

  el.zoom100Btn.addEventListener("click", function () {
    state.zoomMode = 1;
    syncPreviewLayoutUI();
  });

  el.zoomOutBtn.addEventListener("click", function () {
    var steps = [0.25, 0.5, 1, 2];
    var current = state.zoomMode === "fit" ? getFitScale() : state.zoomMode;
    var prev = 0.25;
    for (var i = steps.length - 1; i >= 0; i -= 1) {
      if (steps[i] < current - 0.01) {
        prev = steps[i];
        break;
      }
    }
    state.zoomMode = prev;
    syncPreviewLayoutUI();
  });

  el.zoomInBtn.addEventListener("click", function () {
    var steps = [0.25, 0.5, 1, 2];
    var current = state.zoomMode === "fit" ? getFitScale() : state.zoomMode;
    var next = 2;
    for (var i = 0; i < steps.length; i += 1) {
      if (steps[i] > current + 0.01) {
        next = steps[i];
        break;
      }
    }
    state.zoomMode = next;
    syncPreviewLayoutUI();
  });

  // 프리뷰 캔버스 내 이미지 잘라내기(Cover) 위치 직접 드래그 조정
  function findClipPlacementAtClientPoint(clientX, clientY) {
    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit) return null;
    var rect = el.previewCanvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;

    var cx = ((clientX - rect.left) / rect.width) * plan.canvasWidth;
    var cy = ((clientY - rect.top) / rect.height) * plan.canvasHeight;
    if (cx < 0 || cy < 0 || cx > plan.canvasWidth || cy > plan.canvasHeight) {
      return null;
    }

    for (var i = plan.placements.length - 1; i >= 0; i -= 1) {
      var p = plan.placements[i];
      if (p.hasClip && cx >= p.clipX && cx <= p.clipX + p.clipW && cy >= p.clipY && cy <= p.clipY + p.clipH) {
        return { placement: p, rect: rect };
      }
    }
    return null;
  }

  function findImageByUid(uid) {
    for (var i = 0; i < state.images.length; i += 1) {
      if (state.images[i].uid === uid) return state.images[i];
    }
    return null;
  }

  // 미리보기 저장 영역(Export Region) 드래그 선택 · 이동 · 8방향 크기 조절
  function clientPointToCanvasCoords(clientX, clientY) {
    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit) return null;
    var rect = el.previewCanvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    var cx = ((clientX - rect.left) / rect.width) * plan.canvasWidth;
    var cy = ((clientY - rect.top) / rect.height) * plan.canvasHeight;
    return {
      x: Math.max(0, Math.min(plan.canvasWidth, cx)),
      y: Math.max(0, Math.min(plan.canvasHeight, cy)),
      scaleX: plan.canvasWidth / rect.width,
      scaleY: plan.canvasHeight / rect.height,
    };
  }

  el.exportCropOverlay.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (!state.exportRegionActive) return;
    if (e.target && e.target.closest && e.target.closest("#exportCropCloseBtn")) return;

    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit) return;
    var pt = clientPointToCanvasCoords(e.clientX, e.clientY);
    if (!pt) return;

    e.preventDefault();
    e.stopPropagation();

    var mode = "draw";
    var handleEl = e.target && e.target.closest ? e.target.closest("[data-crop-dir]") : null;
    if (handleEl) {
      mode = handleEl.getAttribute("data-crop-dir") || "se";
    } else if (e.target && e.target.closest && e.target.closest("#exportCropBox") && isPartialExportRegion(plan)) {
      mode = "move";
    }

    var curReg = getClampedExportRegion(plan);
    regionDragState.active = true;
    regionDragState.pointerId = e.pointerId;
    regionDragState.mode = mode;
    regionDragState.startClientX = e.clientX;
    regionDragState.startClientY = e.clientY;
    regionDragState.anchorCanvasX = Math.round(pt.x);
    regionDragState.anchorCanvasY = Math.round(pt.y);
    regionDragState.startRegion = {
      x: curReg.x,
      y: curReg.y,
      w: curReg.w,
      h: curReg.h,
    };

    try {
      el.exportCropOverlay.setPointerCapture(e.pointerId);
    } catch (_) {}
    syncExportRegionUI();
  });

  el.exportCropOverlay.addEventListener("pointermove", function (e) {
    if (!regionDragState.active) return;
    if (regionDragState.pointerId !== null && e.pointerId !== regionDragState.pointerId) {
      return;
    }

    var plan = state.mergePlan;
    if (!plan || plan.exceedsLimit) return;
    var pt = clientPointToCanvasCoords(e.clientX, e.clientY);
    if (!pt) return;

    var cw = plan.canvasWidth;
    var ch = plan.canvasHeight;
    var mode = regionDragState.mode;
    var sr = regionDragState.startRegion;
    var dx = Math.round((e.clientX - regionDragState.startClientX) * pt.scaleX);
    var dy = Math.round((e.clientY - regionDragState.startClientY) * pt.scaleY);
    var nextReg = null;

    if (mode === "draw") {
      var distCss = Math.hypot(e.clientX - regionDragState.startClientX, e.clientY - regionDragState.startClientY);
      if (distCss < 4) return;
      var curX = Math.round(pt.x);
      var curY = Math.round(pt.y);
      var x1 = Math.max(0, Math.min(cw - 1, Math.min(regionDragState.anchorCanvasX, curX)));
      var y1 = Math.max(0, Math.min(ch - 1, Math.min(regionDragState.anchorCanvasY, curY)));
      var x2 = Math.max(x1 + 1, Math.min(cw, Math.max(regionDragState.anchorCanvasX, curX)));
      var y2 = Math.max(y1 + 1, Math.min(ch, Math.max(regionDragState.anchorCanvasY, curY)));
      nextReg = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
    } else if (mode === "move") {
      var mx = Math.max(0, Math.min(cw - sr.w, sr.x + dx));
      var my = Math.max(0, Math.min(ch - sr.h, sr.y + dy));
      nextReg = { x: mx, y: my, w: sr.w, h: sr.h };
    } else {
      var left = sr.x;
      var right = sr.x + sr.w;
      var top = sr.y;
      var bottom = sr.y + sr.h;
      if (mode.indexOf("w") !== -1) {
        left = Math.max(0, Math.min(right - 1, sr.x + dx));
      }
      if (mode.indexOf("e") !== -1) {
        right = Math.min(cw, Math.max(left + 1, sr.x + sr.w + dx));
      }
      if (mode.indexOf("n") !== -1) {
        top = Math.max(0, Math.min(bottom - 1, sr.y + dy));
      }
      if (mode.indexOf("s") !== -1) {
        bottom = Math.min(ch, Math.max(top + 1, sr.y + sr.h + dy));
      }
      nextReg = { x: left, y: top, w: right - left, h: bottom - top };
    }

    if (nextReg) {
      if (nextReg.x === 0 && nextReg.y === 0 && nextReg.w === cw && nextReg.h === ch) {
        state.exportRegion = null;
      } else {
        state.exportRegion = nextReg;
      }
      syncControlsUI();
      syncPreviewLayoutUI();
    }
  });

  function finishExportRegionDrag(e) {
    if (!regionDragState.active) return;
    if (e && regionDragState.pointerId !== null && e.pointerId !== undefined && e.pointerId !== regionDragState.pointerId) {
      return;
    }
    if (e && regionDragState.pointerId !== null) {
      try {
        el.exportCropOverlay.releasePointerCapture(regionDragState.pointerId);
      } catch (_) {}
    }
    regionDragState.active = false;
    regionDragState.pointerId = null;
    syncExportRegionUI();
  }

  el.exportCropOverlay.addEventListener("pointerup", finishExportRegionDrag);
  el.exportCropOverlay.addEventListener("pointercancel", finishExportRegionDrag);

  el.exportCropOverlay.addEventListener("dblclick", function (e) {
    if (e.target && e.target.closest && e.target.closest("#exportCropCloseBtn")) return;
    if (!isPartialExportRegion(state.mergePlan)) return;
    state.exportRegion = null;
    syncControlsUI();
    syncPreviewLayoutUI();
    pushToast("저장 영역을 전체 이미지 범위로 되돌렸습니다.", "info");
  });

  window.addEventListener("keyup", function (e) {
    if (textResizeState.active && e.key === "Shift") {
      applyTextResizeFromPointer(textResizeState.lastClientX, textResizeState.lastClientY, false);
    }
  });

  function applyTextResizeFromPointer(clientX, clientY, shiftKey) {
    if (!textResizeState.active) return;
    var plan = state.mergePlan;
    var rect = el.previewCanvas.getBoundingClientRect();
    var scratch = getScratchMeasureCtx();
    if (!plan || plan.exceedsLimit || !rect || rect.width <= 0 || rect.height <= 0 || !scratch) return;

    var layer = findTextLayerByUid(textResizeState.uid);
    if (!layer) return;

    textResizeState.lastClientX = clientX;
    textResizeState.lastClientY = clientY;
    textResizeState.lastShiftKey = Boolean(shiftKey);

    var deltaCanvasX = ((clientX - textResizeState.startClientX) / rect.width) * plan.canvasWidth;
    var deltaCanvasY = ((clientY - textResizeState.startClientY) / rect.height) * plan.canvasHeight;

    var rawW = Math.max(24, textResizeState.startBoxW + textResizeState.signX * deltaCanvasX);
    var rawH = Math.max(20, textResizeState.startBoxH + textResizeState.signY * deltaCanvasY);

    var kx = rawW / Math.max(1, textResizeState.startBoxW);
    var ky = rawH / Math.max(1, textResizeState.startBoxH);

    if (shiftKey) {
      var w2 = textResizeState.startBoxW * textResizeState.startBoxW;
      var h2 = textResizeState.startBoxH * textResizeState.startBoxH;
      var uni = (kx * w2 + ky * h2) / Math.max(1, w2 + h2);
      uni = Math.max(0.15, Math.min(20, uni));
      kx = uni;
      ky = uni;
    }

    var nextFontSize = Math.max(8, Math.min(1600, Math.round(textResizeState.startFontSize * ky)));
    var effKy = nextFontSize / Math.max(1, textResizeState.startFontSize);

    layer.fontSize = nextFontSize;
    layer.padY = Math.max(0, Math.round(textResizeState.startPadY * effKy));
    layer.padX = Math.max(0, Math.round(textResizeState.startPadX * kx));

    if (shiftKey) {
      layer.scaleX = textResizeState.startScaleX;
    } else {
      layer.scaleX = Math.max(0.25, Math.min(6, textResizeState.startScaleX * (kx / Math.max(0.05, effKy))));
    }

    if (textResizeState.startBorderRadius < 300) {
      layer.borderRadius = Math.max(0, Math.round(textResizeState.startBorderRadius * Math.min(kx, effKy)));
    }
    if (textResizeState.startTextStrokeWidth > 0) {
      layer.textStrokeWidth = Math.max(1, Math.min(48, Math.round(textResizeState.startTextStrokeWidth * Math.sqrt(kx * effKy))));
    }

    var newLayout = computeTextOverlayLayout(scratch, layer, plan.canvasWidth, plan.canvasHeight);
    var newCenterX = textResizeState.anchorX + (textResizeState.signX * newLayout.boxW) / 2;
    var newCenterY = textResizeState.anchorY + (textResizeState.signY * newLayout.boxH) / 2;
    layer.xRatio = Math.max(-0.25, Math.min(1.25, newCenterX / plan.canvasWidth));
    layer.yRatio = Math.max(-0.25, Math.min(1.25, newCenterY / plan.canvasHeight));

    syncTextControlsUI();
    syncTextHighlightUI();
    scheduleCanvasRender();
  }

  function finishTextResizeDrag(e) {
    if (!textResizeState.active) return;
    if (e && textResizeState.pointerId !== null && e.pointerId !== undefined && e.pointerId !== textResizeState.pointerId) {
      return;
    }
    if (textResizeState.handleEl && textResizeState.pointerId !== null) {
      try {
        textResizeState.handleEl.releasePointerCapture(textResizeState.pointerId);
      } catch (_) {}
    }
    textResizeState.active = false;
    textResizeState.pointerId = null;
    textResizeState.handleEl = null;
    syncTextHighlightUI();
  }

  if (el.textSlotHighlight) {
    el.textSlotHighlight.addEventListener("pointerdown", function (e) {
      var handle = e.target && e.target.closest ? e.target.closest(".text-resize-handle[data-text-dir]") : null;
      if (!handle || state.exportRegionActive) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;

      var activeUid = el.textSlotHighlight.getAttribute("data-active-uid") || canvasActiveTextUid || state.selectedTextUid;
      var targetLayer = activeUid ? findTextLayerByUid(activeUid) : null;
      var plan = state.mergePlan;
      var scratch = getScratchMeasureCtx();
      if (!targetLayer || !plan || plan.exceedsLimit || !scratch) return;

      e.preventDefault();
      e.stopPropagation();
      if (inlineEditUid) {
        closeInlineTextEditor();
      }

      state.selectedTextUid = targetLayer.uid;
      canvasActiveTextUid = targetLayer.uid;

      var layout = computeTextOverlayLayout(scratch, targetLayer, plan.canvasWidth, plan.canvasHeight);
      var dir = handle.getAttribute("data-text-dir") || "se";
      var signX = dir.indexOf("e") !== -1 ? 1 : -1;
      var signY = dir.indexOf("s") !== -1 ? 1 : -1;

      textResizeState.active = true;
      textResizeState.pointerId = e.pointerId;
      textResizeState.handleEl = handle;
      textResizeState.uid = targetLayer.uid;
      textResizeState.dir = dir;
      textResizeState.startClientX = e.clientX;
      textResizeState.startClientY = e.clientY;
      textResizeState.lastClientX = e.clientX;
      textResizeState.lastClientY = e.clientY;
      textResizeState.lastShiftKey = Boolean(e.shiftKey);
      textResizeState.signX = signX;
      textResizeState.signY = signY;
      textResizeState.anchorX = signX === 1 ? layout.boxX : layout.boxX + layout.boxW;
      textResizeState.anchorY = signY === 1 ? layout.boxY : layout.boxY + layout.boxH;
      textResizeState.startBoxW = layout.boxW;
      textResizeState.startBoxH = layout.boxH;
      textResizeState.startFontSize = Math.max(8, Number(targetLayer.fontSize) || 36);
      textResizeState.startScaleX = Number(targetLayer.scaleX) || 1;
      textResizeState.startPadX = Math.max(0, Number(targetLayer.padX) || 0);
      textResizeState.startPadY = Math.max(0, Number(targetLayer.padY) || 0);
      textResizeState.startBorderRadius = Math.max(0, Number(targetLayer.borderRadius) || 0);
      textResizeState.startTextStrokeWidth = Math.max(0, Number(targetLayer.textStrokeWidth) || 0);

      try {
        handle.setPointerCapture(e.pointerId);
      } catch (_) {}
      syncTextControlsUI();
      syncTextHighlightUI();
    });

    el.textSlotHighlight.addEventListener("pointermove", function (e) {
      if (!textResizeState.active) return;
      if (textResizeState.pointerId !== null && e.pointerId !== textResizeState.pointerId) return;
      applyTextResizeFromPointer(e.clientX, e.clientY, Boolean(e.shiftKey));
    });

    el.textSlotHighlight.addEventListener("pointerup", finishTextResizeDrag);
    el.textSlotHighlight.addEventListener("pointercancel", finishTextResizeDrag);
    el.textSlotHighlight.addEventListener("dblclick", function (e) {
      var handle = e.target && e.target.closest ? e.target.closest(".text-resize-handle[data-text-dir]") : null;
      if (!handle) return;
      e.preventDefault();
      e.stopPropagation();
      var activeUid = el.textSlotHighlight.getAttribute("data-active-uid") || canvasActiveTextUid || state.selectedTextUid;
      var targetLayer = activeUid ? findTextLayerByUid(activeUid) : null;
      if (targetLayer && Math.abs((Number(targetLayer.scaleX) || 1) - 1) > 0.002) {
        targetLayer.scaleX = 1;
        syncTextHighlightUI();
        scheduleCanvasRender();
        pushToast("텍스트 가로·세로 비율을 원래대로 맞추었습니다.", "info");
      }
    });
  }

  if (el.inlineTextEditor) {
    el.inlineTextEditor.addEventListener("mousedown", function (e) {
      e.stopPropagation();
    });
    el.inlineTextEditor.addEventListener("pointerdown", function (e) {
      e.stopPropagation();
    });
    el.inlineTextEditor.addEventListener("dblclick", function (e) {
      e.stopPropagation();
    });
    el.inlineTextEditor.addEventListener("input", function () {
      if (!inlineEditUid) return;
      var layer = findTextLayerByUid(inlineEditUid);
      if (!layer) return;
      layer.text = el.inlineTextEditor.value;
      syncTextControlsUI();
      syncTextHighlightUI();
      scheduleCanvasRender();
    });
    el.inlineTextEditor.addEventListener("keydown", function (e) {
      if (e.isComposing) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        el.inlineTextEditor.blur();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        e.stopPropagation();
        el.inlineTextEditor.blur();
      }
    });
    el.inlineTextEditor.addEventListener("blur", function () {
      closeInlineTextEditor();
    });
  }

  el.previewCanvas.addEventListener("pointerdown", function (e) {
    if (state.exportRegionActive) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    if (inlineEditUid) {
      closeInlineTextEditor();
    }

    var txtHit = findTextOverlayAtClientPoint(e.clientX, e.clientY);
    if (txtHit) {
      e.preventDefault();
      var tLayer = txtHit.layer;
      state.selectedTextUid = tLayer.uid;
      canvasActiveTextUid = tLayer.uid;
      textDragState.active = true;
      textDragState.pointerId = e.pointerId;
      textDragState.uid = tLayer.uid;
      textDragState.startClientX = e.clientX;
      textDragState.startClientY = e.clientY;
      textDragState.startXRatio = typeof tLayer.xRatio === "number" ? tLayer.xRatio : 0.5;
      textDragState.startYRatio = typeof tLayer.yRatio === "number" ? tLayer.yRatio : 0.12;
      hoveredTextUid = tLayer.uid;
      hoveredClipUid = null;

      try {
        el.previewCanvas.setPointerCapture(e.pointerId);
      } catch (_) {}
      syncTextControlsUI();
      syncCropHighlightUI();
      syncTextHighlightUI();
      return;
    }

    if (canvasActiveTextUid !== null) {
      canvasActiveTextUid = null;
      syncTextHighlightUI();
    }

    var hit = findClipPlacementAtClientPoint(e.clientX, e.clientY);
    if (!hit) return;

    e.preventDefault();
    var p = hit.placement;
    cropDragState.active = true;
    cropDragState.pointerId = e.pointerId;
    cropDragState.uid = p.uid;
    cropDragState.startClientX = e.clientX;
    cropDragState.startClientY = e.clientY;
    cropDragState.startRatioX = p.effRatioX;
    cropDragState.startRatioY = p.effRatioY;
    cropDragState.overflowW = Math.max(0, p.drawW - p.clipW);
    cropDragState.overflowH = Math.max(0, p.drawH - p.clipH);
    cropDragState.canDragX = p.canDragX;
    cropDragState.canDragY = p.canDragY;
    hoveredClipUid = p.uid;

    try {
      el.previewCanvas.setPointerCapture(e.pointerId);
    } catch (_) {}
    syncCropHighlightUI();
  });

  el.previewCanvas.addEventListener("pointermove", function (e) {
    if (state.exportRegionActive) return;

    if (textDragState.active) {
      if (textDragState.pointerId !== null && e.pointerId !== textDragState.pointerId) {
        return;
      }
      var tPlan = state.mergePlan;
      var tRect = el.previewCanvas.getBoundingClientRect();
      if (!tPlan || !tRect || tRect.width <= 0 || tRect.height <= 0) return;

      var dragLayer = findTextLayerByUid(textDragState.uid);
      if (!dragLayer) return;

      var dxRatio = (e.clientX - textDragState.startClientX) / tRect.width;
      var dyRatio = (e.clientY - textDragState.startClientY) / tRect.height;
      var nextXR = Math.max(0.01, Math.min(0.99, textDragState.startXRatio + dxRatio));
      var nextYR = Math.max(0.01, Math.min(0.99, textDragState.startYRatio + dyRatio));

      if (dragLayer.xRatio !== nextXR || dragLayer.yRatio !== nextYR) {
        dragLayer.xRatio = nextXR;
        dragLayer.yRatio = nextYR;
        syncTextHighlightUI();
        scheduleCanvasRender();
      }
      return;
    }

    if (cropDragState.active) {
      if (cropDragState.pointerId !== null && e.pointerId !== cropDragState.pointerId) {
        return;
      }
      var plan = state.mergePlan;
      var rect = el.previewCanvas.getBoundingClientRect();
      if (!plan || !rect || rect.width <= 0 || rect.height <= 0) return;

      var targetImg = findImageByUid(cropDragState.uid);
      if (!targetImg) return;

      var scaleX = plan.canvasWidth / rect.width;
      var scaleY = plan.canvasHeight / rect.height;
      var deltaCanvasX = (e.clientX - cropDragState.startClientX) * scaleX;
      var deltaCanvasY = (e.clientY - cropDragState.startClientY) * scaleY;

      var changed = false;
      if (cropDragState.canDragX && cropDragState.overflowW > 0) {
        var nextRX = Math.max(0, Math.min(1, cropDragState.startRatioX - deltaCanvasX / cropDragState.overflowW));
        if (targetImg.cropPosX !== nextRX) {
          targetImg.cropPosX = nextRX;
          changed = true;
        }
      }
      if (cropDragState.canDragY && cropDragState.overflowH > 0) {
        var nextRY = Math.max(0, Math.min(1, cropDragState.startRatioY - deltaCanvasY / cropDragState.overflowH));
        if (targetImg.cropPosY !== nextRY) {
          targetImg.cropPosY = nextRY;
          changed = true;
        }
      }

      if (changed) {
        recomputeAndRender({ rebuildList: false });
      }
      return;
    }

    if (panState.active || e.pointerType !== "mouse") return;

    var hoverTxt = findTextOverlayAtClientPoint(e.clientX, e.clientY);
    var nextTxtUid = hoverTxt ? hoverTxt.layer.uid : null;
    if (hoveredTextUid !== nextTxtUid) {
      hoveredTextUid = nextTxtUid;
      syncTextHighlightUI();
    }
    if (nextTxtUid) {
      if (hoveredClipUid !== null) {
        hoveredClipUid = null;
        syncCropHighlightUI();
      }
      return;
    }

    var hoverHit = findClipPlacementAtClientPoint(e.clientX, e.clientY);
    var nextUid = hoverHit ? hoverHit.placement.uid : null;
    if (hoveredClipUid !== nextUid) {
      hoveredClipUid = nextUid;
      syncCropHighlightUI();
    }
  });

  function finishCropPointerDrag(e) {
    if (textDragState.active) {
      if (e && textDragState.pointerId !== null && e.pointerId !== undefined && e.pointerId !== textDragState.pointerId) {
        return;
      }
      if (e && textDragState.pointerId !== null) {
        try {
          el.previewCanvas.releasePointerCapture(textDragState.pointerId);
        } catch (_) {}
      }
      textDragState.active = false;
      textDragState.pointerId = null;
      if (e && e.pointerType === "mouse") {
        var hTxt = findTextOverlayAtClientPoint(e.clientX, e.clientY);
        hoveredTextUid = hTxt ? hTxt.layer.uid : null;
      } else {
        hoveredTextUid = null;
      }
      syncTextHighlightUI();
      return;
    }

    if (!cropDragState.active) return;
    if (e && cropDragState.pointerId !== null && e.pointerId !== undefined && e.pointerId !== cropDragState.pointerId) {
      return;
    }
    if (e && cropDragState.pointerId !== null) {
      try {
        el.previewCanvas.releasePointerCapture(cropDragState.pointerId);
      } catch (_) {}
    }
    cropDragState.active = false;
    cropDragState.pointerId = null;

    if (e && e.pointerType === "mouse") {
      var hoverHit = findClipPlacementAtClientPoint(e.clientX, e.clientY);
      hoveredClipUid = hoverHit ? hoverHit.placement.uid : null;
    } else {
      hoveredClipUid = null;
    }
    syncCropHighlightUI();
  }

  el.previewCanvas.addEventListener("pointerup", finishCropPointerDrag);
  el.previewCanvas.addEventListener("pointercancel", finishCropPointerDrag);
  el.previewCanvas.addEventListener("pointerleave", function (e) {
    if (e && e.relatedTarget && el.textSlotHighlight && el.textSlotHighlight.contains(e.relatedTarget)) {
      return;
    }
    if (!textDragState.active && !textResizeState.active && hoveredTextUid !== null) {
      hoveredTextUid = null;
      syncTextHighlightUI();
    }
    if (!cropDragState.active && hoveredClipUid !== null) {
      hoveredClipUid = null;
      syncCropHighlightUI();
    }
  });

  el.previewCanvas.addEventListener("dblclick", function (e) {
    if (state.exportRegionActive) return;

    var txtHit = findTextOverlayAtClientPoint(e.clientX, e.clientY);
    if (txtHit) {
      e.preventDefault();
      openInlineTextEditor(txtHit.layer);
      return;
    }

    var hit = findClipPlacementAtClientPoint(e.clientX, e.clientY);
    if (!hit) return;
    var targetImg = findImageByUid(hit.placement.uid);
    if (!targetImg) return;
    if (typeof targetImg.cropPosX === "number" || typeof targetImg.cropPosY === "number") {
      targetImg.cropPosX = null;
      targetImg.cropPosY = null;
      recomputeAndRender({ rebuildList: false });
      pushToast("이미지 위치를 기본 정렬로 되돌렸습니다.", "info");
    }
  });

  // 프리뷰 드래그 패닝
  el.previewViewport.addEventListener("mousedown", function (e) {
    if (e.button !== 0 || inlineEditUid || textResizeState.active || textDragState.active || cropDragState.active || regionDragState.active || (state.exportRegionActive && e.target && e.target.closest && e.target.closest("#canvasHolder"))) {
      return;
    }
    var container = el.previewViewport;
    var canScroll = container.scrollWidth > container.clientWidth || container.scrollHeight > container.clientHeight;
    if (!canScroll) return;

    panState.active = true;
    panState.startX = e.clientX;
    panState.startY = e.clientY;
    panState.scrollLeft = container.scrollLeft;
    panState.scrollTop = container.scrollTop;
    container.classList.add("panning");
  });

  el.previewViewport.addEventListener("mousemove", function (e) {
    if (!panState.active) return;
    var dx = e.clientX - panState.startX;
    var dy = e.clientY - panState.startY;
    el.previewViewport.scrollLeft = panState.scrollLeft - dx;
    el.previewViewport.scrollTop = panState.scrollTop - dy;
  });

  function stopPreviewPan() {
    if (panState.active) {
      panState.active = false;
      el.previewViewport.classList.remove("panning");
    }
  }

  el.previewViewport.addEventListener("mouseup", stopPreviewPan);
  el.previewViewport.addEventListener("mouseleave", stopPreviewPan);

  // 뷰포트 크기 추적 (Fit 배율 실시간 재계산)
  function updateViewportSize() {
    state.viewportWidth = el.previewViewport.clientWidth || 800;
    state.viewportHeight = el.previewViewport.clientHeight || 600;
    syncPreviewLayoutUI();
  }

  if (typeof ResizeObserver !== "undefined") {
    var ro = new ResizeObserver(updateViewportSize);
    ro.observe(el.previewViewport);
  } else {
    window.addEventListener("resize", updateViewportSize);
  }

  C.initSuiteNavigation({
    modalEl: document.getElementById("navConfirmModal"),
    cancelBtn: document.getElementById("navCancelBtn"),
    proceedBtn: document.getElementById("navProceedBtn"),
    hasUnsavedWork: function () {
      return (
        state.images.length > 0 ||
        state.textLayers.length > 0 ||
        state.direction !== "horizontal" ||
        state.gridCols !== 2 ||
        state.layoutMode !== "original" ||
        state.frameScale !== "largest" ||
        state.fitMode !== "contain" ||
        state.aspectRatio !== "auto" ||
        state.align !== "center" ||
        state.gap !== 0 ||
        state.padding !== 0 ||
        state.bgMode !== "transparent" ||
        String(state.customBgColor || "#ffffff").toLowerCase() !== "#ffffff" ||
        state.exportFormat !== "png" ||
        state.fileName.trim() !== ""
      );
    },
  });

  // 실제 페이지 종료 확정 시 Object URL 메모리 해제
  window.addEventListener("pagehide", function () {
    for (var i = 0; i < state.images.length; i += 1) {
      URL.revokeObjectURL(state.images[i].objectUrl);
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready
      .then(function () {
        if (state.textLayers.length > 0) {
          syncTextHighlightUI();
          scheduleCanvasRender();
        }
      })
      .catch(function () {});
  }

  // 초기 렌더링
  syncThemeUI();
  syncWideUI();
  updateViewportSize();
  recomputeAndRender({ rebuildList: true, redrawCanvas: false });
  sweepNativeTitles(document);
})();
