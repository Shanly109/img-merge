(function () {
  'use strict';

  var MAX_CANVAS_SIDE = 16384;
  var MAX_CANVAS_AREA = 134217728; // ~134MP 안전 한계
  var ACCEPTED_IMAGE_EXT = /\.(png|jpe?g|webp|gif|bmp|avif|svg|ico)$/i;
  var ACCEPTED_FONT_EXT = /\.(ttf|otf|woff2?)$/i;

  var C = window.SL109;

  var ICONS = {
    x: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    refresh: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>',
    flipH: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 7 5 5-5 5V7"/><path d="m21 7-5 5 5 5V7"/><path d="M12 20v2"/><path d="M12 14v2"/><path d="M12 8v2"/><path d="M12 2v2"/></svg>',
    flipV: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 3-5 5-5-5h10"/><path d="m17 21-5-5-5 5h10"/><path d="M4 12H2"/><path d="M10 12H8"/><path d="M16 12h-2"/><path d="M22 12h-2"/></svg>',
    rotateCw: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',
    sliders: '<svg class="icon-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>',
    download: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    copy: '<svg class="icon-14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg class="icon-14" style="color:#10b981" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    loader: '<svg class="icon-14 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>'
  };

  // 무료 웹폰트 카탈로그 (클리핑 최적 폰트 엄선)
  var FREE_FONTS = [
    { id: 'SBAggroB', label: 'SB 어그로 Bold', family: 'SBAggroB', cat: 'display', tag: '한글' },
    { id: 'Black Han Sans', label: '검은고딕', family: 'Black Han Sans', cat: 'display', tag: '한글' },
    { id: 'PartialSansKR', label: '파셜산스', family: 'PartialSansKR', cat: 'display', tag: '한글' },
    { id: 'RiaSansExtraBold', label: '리아산스', family: 'RiaSansExtraBold', cat: 'display', tag: '한글' },
    { id: 'Gasoek One', label: '가석체', family: 'Gasoek One', cat: 'display', tag: '한글' },
    { id: 'Bagel Fat One', label: '베이글팻', family: 'Bagel Fat One', cat: 'display', tag: '한글' },
    { id: 'PaperlogyExtraBold', label: '페이퍼로지 EB', family: 'PaperlogyExtraBold', cat: 'display', tag: '한글' },
    { id: 'GmarketSansBold', label: '지마켓 산스 B', family: 'GmarketSansBold', cat: 'display', tag: '한글' },
    { id: 'Cafe24Ssurround', label: '카페24 써라운드', family: 'Cafe24Ssurround', cat: 'display', tag: '한글' },
    { id: 'Do Hyeon', label: '배민 도현체', family: 'Do Hyeon', cat: 'sans', tag: '한글' },
    { id: 'Jua', label: '배민 주아체', family: 'Jua', cat: 'hand', tag: '한글' },
    { id: 'Pretendard Variable', label: '프리텐다드', family: 'Pretendard Variable', cat: 'sans', tag: '가변' },
    { id: 'Noto Sans KR', label: '본고딕 (Noto)', family: 'Noto Sans KR', cat: 'sans', tag: '한글' },
    { id: 'Noto Serif KR', label: '본명조 (Serif)', family: 'Noto Serif KR', cat: 'sans', tag: '명조' },
    { id: 'Song Myung', label: '송명체', family: 'Song Myung', cat: 'sans', tag: '명조' },
    { id: 'Gowun Batang', label: '고운바탕', family: 'Gowun Batang', cat: 'sans', tag: '명조' },
    { id: 'Gowun Dodum', label: '고운돋움', family: 'Gowun Dodum', cat: 'sans', tag: '고딕' },
    { id: 'Gaegu', label: '개구쟁이', family: 'Gaegu', cat: 'hand', tag: '손글씨' },
    { id: 'Hi Melody', label: '하이멜로디', family: 'Hi Melody', cat: 'hand', tag: '손글씨' },
    { id: 'Montserrat', label: 'Montserrat', family: 'Montserrat', cat: 'en', tag: 'EN' },
    { id: 'Anton', label: 'Anton', family: 'Anton', cat: 'en', tag: 'EN' },
    { id: 'Archivo Black', label: 'Archivo Black', family: 'Archivo Black', cat: 'en', tag: 'EN' },
    { id: 'Bebas Neue', label: 'Bebas Neue', family: 'Bebas Neue', cat: 'en', tag: 'EN' },
    { id: 'Rubik Bubbles', label: 'Rubik Bubbles', family: 'Rubik Bubbles', cat: 'en', tag: 'EN' },
    { id: 'Playfair Display', label: 'Playfair', family: 'Playfair Display', cat: 'en', tag: 'EN' },
    { id: 'Pacifico', label: 'Pacifico', family: 'Pacifico', cat: 'en', tag: 'EN' }
  ];

  var SOLID_SWATCHES = [
    '#18181B', '#EF4444', '#F97316', '#EAB308', '#10B981',
    '#06B6D4', '#2563EB', '#7C3AED', '#EC4899'
  ];

  var GRADIENT_PRESETS = [
    { name: '인디고 핑크', c1: '#6366F1', c2: '#EC4899', angle: 135 },
    { name: '오션 시안', c1: '#0EA5E9', c2: '#10B981', angle: 120 },
    { name: '선셋 오렌지', c1: '#F97316', c2: '#E11D48', angle: 135 },
    { name: '사이버 네온', c1: '#8B5CF6', c2: '#06B6D4', angle: 45 },
    { name: '트로피컬 골드', c1: '#F59E0B', c2: '#EF4444', angle: 90 },
    { name: '오로라 그린', c1: '#34D399', c2: '#3B82F6', angle: 150 },
    { name: '체리 블라썸', c1: '#FB7185', c2: '#C084FC', angle: 135 },
    { name: '메탈릭 다크', c1: '#27272A', c2: '#71717A', angle: 135 }
  ];

  var ADJUSTMENT_SLIDER_SPECS = [
    { key: 'brightness', label: '명도', min: -100, max: 100, step: 1 },
    { key: 'contrast', label: '대비', min: -100, max: 100, step: 1 },
    { key: 'saturation', label: '채도', min: -100, max: 100, step: 1 },
    { key: 'hue', label: '색상', min: -180, max: 180, step: 1 },
    { key: 'temperature', label: '색온도', min: -100, max: 100, step: 1 },
    { key: 'tint', label: '틴트', min: -100, max: 100, step: 1 },
    { key: 'sharpen', label: '선명도', min: 0, max: 100, step: 1 },
    { key: 'blur', label: '흐림', min: 0, max: 100, step: 1 }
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
      invert: false
    };
  }

  // 애플리케이션 상태
  var state = {
    darkMode: document.documentElement.classList.contains('dark'),
    wideMode: document.documentElement.classList.contains('wide'),
    canvasWidth: 1200,
    canvasHeight: 720,
    lockCanvasRatio: false,
    canvasAspect: 1200 / 720,

    // 텍스트 상태
    text: '웃으면 복이 와요\nSMILE ^^@',
    fontFamily: 'SBAggroB',
    fontCategory: 'all',
    fontSize: 148,
    fontWeight: '900',
    fontItalic: false,
    textAlign: 'center',
    letterSpacing: 0,
    lineHeight: 1.15,
    textRotation: 0,
    textX: 600,
    textY: 360,
    measuredTextBox: { x: 250, y: 180, w: 700, h: 360 },

    // 클리핑 채우기 소스 ('image' | 'color' | 'gradient')
    fillMode: 'image',
    solidColor: '#2563EB',
    gradType: 'linear',
    gradColor1: '#6366F1',
    gradColor2: '#EC4899',
    gradAngle: 135,

    // 업로드된 클리핑 이미지 상태
    clipImage: null, // { uid, name, objectUrl, element, rawWidth, rawHeight, rotation, flipX, flipY, adjustments, editedCanvas, editedCacheKey }
    imgX: 200,
    imgY: 100,
    imgW: 800,
    imgH: 520,
    lockImgRatio: true,
    imgOverlayColor: '#3B82F6',
    imgOverlayAlpha: 0,
    imgBaseFillEnabled: false,
    imgBaseColor: '#18181B',
    adjustPanelOpen: true,

    // 반전 / 외곽선 / 그림자
    invertClip: false,
    strokeEnabled: false,
    strokeMode: 'color', // 'color' | 'clip-both' | 'clip-only'
    strokeWidth: 10,
    strokeJoin: 'round',
    strokeColor: '#18181B',

    shadowEnabled: false,
    shadowColor: '#000000',
    shadowOpacity: 35,
    shadowBlur: 18,
    shadowX: 0,
    shadowY: 10,

    // 배경 & 내보내기
    bgMode: 'transparent',
    customBgColor: '#F4F4F5',
    exportFormat: 'png',
    fileName: '',

    // 미리보기 뷰포트 & 인터랙션
    previewBackdrop: 'checker',
    zoomMode: 'fit',
    viewportWidth: 800,
    viewportHeight: 600,
    activeTarget: 'text', // 'text' | 'image'
    showGuides: true,
    snapV: null,
    snapH: null,

    isWindowDragging: false,
    isAddZoneDragOver: false,
    downloading: false,
    copying: false,
    copiedRecently: false
  };

  var dragDepth = 0;
  var rafRenderId = null;
  var copiedTimerId = null;
  var customFontCount = 0;

  // 재사용 오프스크린 합성 캔버스 (GC 최소화)
  var scratchMaskCanvas = document.createElement('canvas');
  var scratchSourceCanvas = document.createElement('canvas');
  var scratchImgPatchCanvas = document.createElement('canvas');
  var scratchContentCanvas = document.createElement('canvas');
  var scratchStrokeCanvas = document.createElement('canvas');
  var scratchFgCanvas = document.createElement('canvas');
  var measureCanvas = document.createElement('canvas');
  var measureCtx = measureCanvas.getContext('2d');
  var panState = { active: false, startX: 0, startY: 0, scrollLeft: 0, scrollTop: 0 };

  // DOM 참조
  var el = {
    appRoot: document.getElementById('appRoot'),
    imageFileInput: document.getElementById('imageFileInput'),
    fontFileInput: document.getElementById('fontFileInput'),
    windowDropOverlay: document.getElementById('windowDropOverlay'),
    headerCopyShortcutLabel: document.getElementById('headerCopyShortcutLabel'),
    headerSaveShortcutLabel: document.getElementById('headerSaveShortcutLabel'),
    wideToggleBtn: document.getElementById('wideToggleBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),

    fontLoadingBadge: document.getElementById('fontLoadingBadge'),
    centerTextBtn: document.getElementById('centerTextBtn'),
    textInput: document.getElementById('textInput'),
    uploadFontBtn: document.getElementById('uploadFontBtn'),
    fontCategoryBar: document.getElementById('fontCategoryBar'),
    fontGrid: document.getElementById('fontGrid'),
    fontSizeSlider: document.getElementById('fontSizeSlider'),
    fontSizeInput: document.getElementById('fontSizeInput'),
    fontWeightGroup: document.getElementById('fontWeightGroup'),
    italicToggleBtn: document.getElementById('italicToggleBtn'),
    textAlignGroup: document.getElementById('textAlignGroup'),
    letterSpacingSlider: document.getElementById('letterSpacingSlider'),
    letterSpacingValBtn: document.getElementById('letterSpacingValBtn'),
    lineHeightSlider: document.getElementById('lineHeightSlider'),
    lineHeightValBtn: document.getElementById('lineHeightValBtn'),
    textRotationSlider: document.getElementById('textRotationSlider'),
    textRotationValBtn: document.getElementById('textRotationValBtn'),

    fillModeHint: document.getElementById('fillModeHint'),
    fillModeTabs: document.getElementById('fillModeTabs'),
    fillImagePanel: document.getElementById('fillImagePanel'),
    fillColorPanel: document.getElementById('fillColorPanel'),
    fillGradientPanel: document.getElementById('fillGradientPanel'),

    addZoneBtn: document.getElementById('addZoneBtn'),
    noImageSampleRow: document.getElementById('noImageSampleRow'),
    loadSampleImgBtn: document.getElementById('loadSampleImgBtn'),
    uploadedImageCard: document.getElementById('uploadedImageCard'),
    imgThumbBox: document.getElementById('imgThumbBox'),
    imgThumbEl: document.getElementById('imgThumbEl'),
    imgThumbCanvas: document.getElementById('imgThumbCanvas'),
    imgNameLabel: document.getElementById('imgNameLabel'),
    replaceImgBtn: document.getElementById('replaceImgBtn'),
    removeImgBtn: document.getElementById('removeImgBtn'),
    imgDimsLabel: document.getElementById('imgDimsLabel'),
    imgTransformTag: document.getElementById('imgTransformTag'),
    imgAdjustedBadge: document.getElementById('imgAdjustedBadge'),
    imgFlipXBtn: document.getElementById('imgFlipXBtn'),
    imgFlipYBtn: document.getElementById('imgFlipYBtn'),
    imgRotateBtn: document.getElementById('imgRotateBtn'),
    toggleAdjustPanelBtn: document.getElementById('toggleAdjustPanelBtn'),

    lockImgRatioBtn: document.getElementById('lockImgRatioBtn'),
    fitImgToTextBtn: document.getElementById('fitImgToTextBtn'),
    fitImgToCanvasBtn: document.getElementById('fitImgToCanvasBtn'),
    resetImgOriginalBtn: document.getElementById('resetImgOriginalBtn'),
    imgScaleResetLabel: document.getElementById('imgScaleResetLabel'),
    imgScaleSlider: document.getElementById('imgScaleSlider'),
    imgScaleValBtn: document.getElementById('imgScaleValBtn'),
    imgOverlayResetLabel: document.getElementById('imgOverlayResetLabel'),
    imgOverlayAlphaSlider: document.getElementById('imgOverlayAlphaSlider'),
    imgOverlayColorPicker: document.getElementById('imgOverlayColorPicker'),
    imgOverlayAlphaLabel: document.getElementById('imgOverlayAlphaLabel'),
    imgBaseFillToggleBtn: document.getElementById('imgBaseFillToggleBtn'),
    imgBaseFillText: document.getElementById('imgBaseFillText'),
    imgBaseColorPicker: document.getElementById('imgBaseColorPicker'),

    imageAdjustPanel: document.getElementById('imageAdjustPanel'),
    adjHeaderIcon: document.getElementById('adjHeaderIcon'),
    resetAdjustBtn: document.getElementById('resetAdjustBtn'),
    filterToggleGrid: document.getElementById('filterToggleGrid'),
    adjSlidersContainer: document.getElementById('adjSlidersContainer'),

    solidColorPicker: document.getElementById('solidColorPicker'),
    solidColorText: document.getElementById('solidColorText'),
    solidSwatchGrid: document.getElementById('solidSwatchGrid'),

    gradTypeGroup: document.getElementById('gradTypeGroup'),
    swapGradColorsBtn: document.getElementById('swapGradColorsBtn'),
    gradColor1Picker: document.getElementById('gradColor1Picker'),
    gradColor1Text: document.getElementById('gradColor1Text'),
    gradColor2Picker: document.getElementById('gradColor2Picker'),
    gradColor2Text: document.getElementById('gradColor2Text'),
    gradAngleRow: document.getElementById('gradAngleRow'),
    gradAngleReset: document.getElementById('gradAngleReset'),
    gradAngleSlider: document.getElementById('gradAngleSlider'),
    gradAngleValBtn: document.getElementById('gradAngleValBtn'),
    gradSwatchGrid: document.getElementById('gradSwatchGrid'),

    invertClipHint: document.getElementById('invertClipHint'),
    invertClipGroup: document.getElementById('invertClipGroup'),
    strokeToggleBtn: document.getElementById('strokeToggleBtn'),
    strokeBody: document.getElementById('strokeBody'),
    strokeModeGroup: document.getElementById('strokeModeGroup'),
    strokeWidthSlider: document.getElementById('strokeWidthSlider'),
    strokeWidthLabel: document.getElementById('strokeWidthLabel'),
    strokeJoinGroup: document.getElementById('strokeJoinGroup'),
    strokeColorRow: document.getElementById('strokeColorRow'),
    strokeColorPicker: document.getElementById('strokeColorPicker'),
    strokeColorText: document.getElementById('strokeColorText'),

    shadowToggleBtn: document.getElementById('shadowToggleBtn'),
    shadowBody: document.getElementById('shadowBody'),
    shadowPresetGroup: document.getElementById('shadowPresetGroup'),
    shadowColorPicker: document.getElementById('shadowColorPicker'),
    shadowColorText: document.getElementById('shadowColorText'),
    shadowOpacitySlider: document.getElementById('shadowOpacitySlider'),
    shadowOpacityLabel: document.getElementById('shadowOpacityLabel'),
    shadowBlurSlider: document.getElementById('shadowBlurSlider'),
    shadowBlurValBtn: document.getElementById('shadowBlurValBtn'),
    shadowXSlider: document.getElementById('shadowXSlider'),
    shadowXValBtn: document.getElementById('shadowXValBtn'),
    shadowYSlider: document.getElementById('shadowYSlider'),
    shadowYValBtn: document.getElementById('shadowYValBtn'),

    canvasWidthInput: document.getElementById('canvasWidthInput'),
    canvasHeightInput: document.getElementById('canvasHeightInput'),
    lockCanvasRatioBtn: document.getElementById('lockCanvasRatioBtn'),
    canvasSizePresets: document.getElementById('canvasSizePresets'),
    fitCanvasToImgPresetBtn: document.getElementById('fitCanvasToImgPresetBtn'),
    jpgBgHint: document.getElementById('jpgBgHint'),
    bgModeGroup: document.getElementById('bgModeGroup'),
    customBgSwatchDot: document.getElementById('customBgSwatchDot'),
    customBgColorRow: document.getElementById('customBgColorRow'),
    customBgColorPicker: document.getElementById('customBgColorPicker'),
    customBgColorText: document.getElementById('customBgColorText'),

    formatQualityLabel: document.getElementById('formatQualityLabel'),
    formatGroup: document.getElementById('formatGroup'),
    fileNameInput: document.getElementById('fileNameInput'),
    fileExtLabel: document.getElementById('fileExtLabel'),
    summaryDimsText: document.getElementById('summaryDimsText'),
    summaryQualityPill: document.getElementById('summaryQualityPill'),
    downloadBtn: document.getElementById('downloadBtn'),
    downloadBtnIcon: document.getElementById('downloadBtnIcon'),
    downloadBtnText: document.getElementById('downloadBtnText'),
    downloadBtnKbd: document.getElementById('downloadBtnKbd'),
    copyBtn: document.getElementById('copyBtn'),
    copyBtnIcon: document.getElementById('copyBtnIcon'),
    copyBtnText: document.getElementById('copyBtnText'),
    copyBtnKbd: document.getElementById('copyBtnKbd'),

    toolbarDims: document.getElementById('toolbarDims'),
    undoBtn: document.getElementById('undoBtn'),
    redoBtn: document.getElementById('redoBtn'),
    targetSwitchGroup: document.getElementById('targetSwitchGroup'),
    targetImageBtn: document.getElementById('targetImageBtn'),
    toggleGuidesBtn: document.getElementById('toggleGuidesBtn'),
    backdropGroup: document.getElementById('backdropGroup'),
    zoomFitBtn: document.getElementById('zoomFitBtn'),
    zoomFitLabel: document.getElementById('zoomFitLabel'),
    zoom100Btn: document.getElementById('zoom100Btn'),
    zoomOutBtn: document.getElementById('zoomOutBtn'),
    zoomInBtn: document.getElementById('zoomInBtn'),
    previewViewport: document.getElementById('previewViewport'),
    canvasHolder: document.getElementById('canvasHolder'),
    previewCanvas: document.getElementById('previewCanvas'),
    interactionStage: document.getElementById('interactionStage'),
    ghostImageWrap: document.getElementById('ghostImageWrap'),
    ghostImageCanvas: document.getElementById('ghostImageCanvas'),
    snapGuideV: document.getElementById('snapGuideV'),
    snapGuideH: document.getElementById('snapGuideH'),
    canvasResizeGroup: document.getElementById('canvasResizeGroup'),
    canvasResizeHud: document.getElementById('canvasResizeHud'),
    imageTransformBox: document.getElementById('imageTransformBox'),
    imageBoxBadge: document.getElementById('imageBoxBadge'),
    imageBoxDimsText: document.getElementById('imageBoxDimsText'),
    textTransformBox: document.getElementById('textTransformBox'),
    textBoxBadge: document.getElementById('textBoxBadge'),
    textBoxSizeText: document.getElementById('textBoxSizeText'),
    footerHintText: document.getElementById('footerHintText'),

    toastStack: document.getElementById('toastStack'),
    navConfirmModal: document.getElementById('navConfirmModal'),
    navCancelBtn: document.getElementById('navCancelBtn'),
    navProceedBtn: document.getElementById('navProceedBtn'),
    uiTooltip: document.getElementById('uiTooltip'),
    uiTooltipText: document.getElementById('uiTooltipText')
  };

  // 정적 아이콘 주입
  el.replaceImgBtn.innerHTML = ICONS.refresh;
  el.removeImgBtn.innerHTML = ICONS.x;
  el.imgFlipXBtn.innerHTML = ICONS.flipH;
  el.imgFlipYBtn.innerHTML = ICONS.flipV;
  el.imgRotateBtn.innerHTML = ICONS.rotateCw;
  el.toggleAdjustPanelBtn.innerHTML = ICONS.sliders + '<span>보정</span>';
  el.adjHeaderIcon.innerHTML = ICONS.sliders;

  // ==================== 공통 런타임 바인딩 (SL109) ====================
  var escapeHtml = C.escapeHtml;
  var formatBytes = C.formatBytes;
  var hasFilePayload = C.hasFilePayload;
  var isTextEditableElement = C.isTextEditableElement;
  var canvasToBlobAsync = C.canvasToBlobAsync;
  var pushToast = C.createToast(el.toastStack, 3000);
  var tooltips = C.initTooltips({
    tooltipEl: el.uiTooltip,
    textEl: el.uiTooltipText,
    shouldSuppress: function () {
      return dragState.active;
    },
  });
  var sweepNativeTitles = tooltips.sweep;

  function formatTimestampFileName(d) {
    return "clip_" + C.formatTimestampFileName(d);
  }

  function normalizeHexColor(val, fallback) {
    var clean = String(val || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toUpperCase();
    if (/^[0-9a-fA-F]{6}$/.test(clean)) return ('#' + clean).toUpperCase();
    if (/^#[0-9a-fA-F]{3}$/.test(clean)) {
      return (
        '#' +
        clean[1] +
        clean[1] +
        clean[2] +
        clean[2] +
        clean[3] +
        clean[3]
      ).toUpperCase();
    }
    return fallback || '#000000';
  }

  function hexToRgba(hex, alpha) {
    var h = normalizeHexColor(hex, '#000000');
    var r = parseInt(h.slice(1, 3), 16);
    var g = parseInt(h.slice(3, 5), 16);
    var b = parseInt(h.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + Math.max(0, Math.min(1, alpha)) + ')';
  }

  function setGroupActive(container, attrName, activeValue) {
    if (!container) return;
    var buttons = container.querySelectorAll('[' + attrName + ']');
    for (var i = 0; i < buttons.length; i += 1) {
      var val = buttons[i].getAttribute(attrName);
      buttons[i].classList.toggle('active', val === String(activeValue));
    }
  }

  // ==================== 이미지 보정 엔진 (WebGL GPU + CPU 2D 폴백) ====================
  function hasImageAdjustments(img) {
    if (!img || !img.adjustments) return false;
    var a = img.adjustments;
    return (
      a.brightness !== 0 ||
      a.contrast !== 0 ||
      a.saturation !== 0 ||
      a.hue !== 0 ||
      a.temperature !== 0 ||
      a.tint !== 0 ||
      a.sharpen !== 0 ||
      a.blur !== 0 ||
      Boolean(a.grayscale) ||
      Boolean(a.sepia) ||
      Boolean(a.invert)
    );
  }

  function getAdjustmentCacheKey(img) {
    var a = img.adjustments;
    return [
      img.uid,
      a.brightness,
      a.contrast,
      a.saturation,
      a.hue,
      a.temperature,
      a.tint,
      a.sharpen,
      a.blur,
      a.grayscale ? 1 : 0,
      a.sepia ? 1 : 0,
      a.invert ? 1 : 0
    ].join('|');
  }

  function formatAdjValueText(key, val) {
    var n = Math.round(Number(val) || 0);
    var suffix = key === 'hue' ? '°' : '';
    if (n > 0 && key !== 'sharpen' && key !== 'blur') {
      return '+' + n + suffix;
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
      var glCanvas = document.createElement('canvas');
      var glAttrs = {
        alpha: true,
        premultipliedAlpha: false,
        preserveDrawingBuffer: true,
        antialias: false,
        depth: false,
        stencil: false
      };
      var gl =
        glCanvas.getContext('webgl', glAttrs) ||
        glCanvas.getContext('experimental-webgl', glAttrs);
      if (!gl) {
        glFilterEngine = { failed: true };
        return null;
      }

      var vsSrc = [
        'attribute vec2 a_pos;',
        'uniform float u_flipY;',
        'varying vec2 v_uv;',
        'void main() {',
        '  float v = u_flipY > 0.5 ? (0.5 - a_pos.y * 0.5) : (a_pos.y * 0.5 + 0.5);',
        '  v_uv = vec2(a_pos.x * 0.5 + 0.5, v);',
        '  gl_Position = vec4(a_pos, 0.0, 1.0);',
        '}'
      ].join('\n');

      var blurFsSrc = [
        'precision highp float;',
        'varying vec2 v_uv;',
        'uniform sampler2D u_tex;',
        'uniform vec2 u_step;',
        'uniform float u_sigma;',
        'void main() {',
        '  vec4 center = texture2D(u_tex, v_uv);',
        '  if (u_sigma <= 0.001) { gl_FragColor = center; return; }',
        '  float twoSigmaSq = 2.0 * u_sigma * u_sigma;',
        '  vec3 sumPremult = vec3(0.0);',
        '  float sumAlpha = 0.0;',
        '  float sumWeight = 0.0;',
        '  for (int i = -8; i <= 8; i++) {',
        '    float fi = float(i);',
        '    float w = exp(-(fi * fi) / twoSigmaSq);',
        '    vec4 s = texture2D(u_tex, v_uv + u_step * fi);',
        '    sumPremult += s.rgb * s.a * w;',
        '    sumAlpha += s.a * w;',
        '    sumWeight += w;',
        '  }',
        '  float outA = sumAlpha / sumWeight;',
        '  vec3 outRgb = sumAlpha > 0.00001 ? (sumPremult / sumAlpha) : vec3(0.0);',
        '  gl_FragColor = vec4(clamp(outRgb, 0.0, 1.0), clamp(outA, 0.0, 1.0));',
        '}'
      ].join('\n');

      var adjustFsSrc = [
        'precision highp float;',
        'varying vec2 v_uv;',
        'uniform sampler2D u_tex;',
        'uniform vec2 u_texel;',
        'uniform float u_sharpen;',
        'uniform float u_invert;',
        'uniform mat3 u_hueMat;',
        'uniform float u_temp;',
        'uniform float u_tint;',
        'uniform float u_sat;',
        'uniform float u_grayscale;',
        'uniform float u_sepia;',
        'uniform float u_bright;',
        'uniform float u_contrast;',
        'void main() {',
        '  vec4 base = texture2D(u_tex, v_uv);',
        '  if (base.a <= 0.0) { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0); return; }',
        '  vec3 rgb = base.rgb;',
        '  if (u_sharpen > 0.001) {',
        '    vec4 tl = texture2D(u_tex, v_uv + vec2(-u_texel.x, -u_texel.y));',
        '    vec4 tc = texture2D(u_tex, v_uv + vec2(0.0, -u_texel.y));',
        '    vec4 tr = texture2D(u_tex, v_uv + vec2(u_texel.x, -u_texel.y));',
        '    vec4 ml = texture2D(u_tex, v_uv + vec2(-u_texel.x, 0.0));',
        '    vec4 mr = texture2D(u_tex, v_uv + vec2(u_texel.x, 0.0));',
        '    vec4 bl = texture2D(u_tex, v_uv + vec2(-u_texel.x, u_texel.y));',
        '    vec4 bc = texture2D(u_tex, v_uv + vec2(0.0, u_texel.y));',
        '    vec4 br = texture2D(u_tex, v_uv + vec2(u_texel.x, u_texel.y));',
        '    vec3 sumP = base.rgb * base.a * 4.0',
        '      + (tc.rgb * tc.a + ml.rgb * ml.a + mr.rgb * mr.a + bc.rgb * bc.a) * 2.0',
        '      + (tl.rgb * tl.a + tr.rgb * tr.a + bl.rgb * bl.a + br.rgb * br.a);',
        '    float sumA = base.a * 4.0 + (tc.a + ml.a + mr.a + bc.a) * 2.0 + (tl.a + tr.a + bl.a + br.a);',
        '    vec3 localBlur = sumA > 0.0001 ? (sumP / sumA) : rgb;',
        '    rgb = clamp(rgb + (rgb - localBlur) * u_sharpen, 0.0, 1.0);',
        '  }',
        '  if (u_invert > 0.5) { rgb = vec3(1.0) - rgb; }',
        '  rgb = clamp(u_hueMat * rgb, 0.0, 1.0);',
        '  if (abs(u_temp) > 0.001 || abs(u_tint) > 0.001) {',
        '    float lumT = dot(rgb, vec3(0.2126, 0.7152, 0.0722));',
        '    vec3 curve = rgb * (vec3(1.2) - 0.5 * rgb);',
        '    rgb.r += u_temp * (0.18 * curve.r + 0.04 * lumT) + u_tint * (0.12 * curve.r + 0.03 * lumT);',
        '    rgb.g += u_temp * (0.03 * curve.g) - u_tint * (0.16 * curve.g + 0.04 * lumT);',
        '    rgb.b -= u_temp * (0.18 * curve.b + 0.04 * lumT) - u_tint * (0.12 * curve.b + 0.03 * lumT);',
        '    rgb = clamp(rgb, 0.0, 1.0);',
        '  }',
        '  float lumS = dot(rgb, vec3(0.2126, 0.7152, 0.0722));',
        '  rgb = clamp(mix(vec3(lumS), rgb, u_sat), 0.0, 1.0);',
        '  if (u_grayscale > 0.5) {',
        '    float g = dot(rgb, vec3(0.2126, 0.7152, 0.0722));',
        '    rgb = vec3(g);',
        '  }',
        '  if (u_sepia > 0.5) {',
        '    vec3 sep = vec3(',
        '      dot(rgb, vec3(0.393, 0.769, 0.189)),',
        '      dot(rgb, vec3(0.349, 0.686, 0.168)),',
        '      dot(rgb, vec3(0.272, 0.534, 0.131))',
        '    );',
        '    rgb = clamp(sep, 0.0, 1.0);',
        '  }',
        '  if (u_bright > 0.001) {',
        '    rgb = pow(clamp(rgb, 0.0, 1.0), vec3(1.0 / (1.0 + u_bright * 1.2))) * (1.0 + u_bright * 0.25);',
        '    rgb = clamp(rgb, 0.0, 1.0);',
        '  } else if (u_bright < -0.001) {',
        '    rgb = pow(clamp(rgb, 0.0, 1.0), vec3(1.0 - u_bright * 0.8)) * (1.0 + u_bright);',
        '    rgb = clamp(rgb, 0.0, 1.0);',
        '  }',
        '  if (abs(u_contrast - 1.0) > 0.001) {',
        '    rgb = clamp((rgb - vec3(0.5)) * u_contrast + vec3(0.5), 0.0, 1.0);',
        '  }',
        '  gl_FragColor = vec4(rgb, base.a);',
        '}'
      ].join('\n');

      var blurProg = linkGlProgram(gl, vsSrc, blurFsSrc);
      var adjustProg = linkGlProgram(gl, vsSrc, adjustFsSrc);
      if (!blurProg || !adjustProg) {
        glFilterEngine = { failed: true };
        return null;
      }

      var quadBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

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
        fboW: 0,
        fboH: 0,
        pingTex: pingTex,
        pongTex: pongTex,
        pingFbo: pingFbo,
        pongFbo: pongFbo,
        blurProg: blurProg,
        blurLoc: {
          pos: gl.getAttribLocation(blurProg, 'a_pos'),
          flipY: gl.getUniformLocation(blurProg, 'u_flipY'),
          tex: gl.getUniformLocation(blurProg, 'u_tex'),
          step: gl.getUniformLocation(blurProg, 'u_step'),
          sigma: gl.getUniformLocation(blurProg, 'u_sigma')
        },
        adjustProg: adjustProg,
        adjLoc: {
          pos: gl.getAttribLocation(adjustProg, 'a_pos'),
          flipY: gl.getUniformLocation(adjustProg, 'u_flipY'),
          tex: gl.getUniformLocation(adjustProg, 'u_tex'),
          texel: gl.getUniformLocation(adjustProg, 'u_texel'),
          sharpen: gl.getUniformLocation(adjustProg, 'u_sharpen'),
          invert: gl.getUniformLocation(adjustProg, 'u_invert'),
          hueMat: gl.getUniformLocation(adjustProg, 'u_hueMat'),
          temp: gl.getUniformLocation(adjustProg, 'u_temp'),
          tint: gl.getUniformLocation(adjustProg, 'u_tint'),
          sat: gl.getUniformLocation(adjustProg, 'u_sat'),
          grayscale: gl.getUniformLocation(adjustProg, 'u_grayscale'),
          sepia: gl.getUniformLocation(adjustProg, 'u_sepia'),
          bright: gl.getUniformLocation(adjustProg, 'u_bright'),
          contrast: gl.getUniformLocation(adjustProg, 'u_contrast')
        }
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

      if (eng.cachedUid !== img.uid) {
        gl.bindTexture(gl.TEXTURE_2D, eng.srcTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img.element);
        eng.cachedUid = img.uid;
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
          gl.bindFramebuffer(gl.FRAMEBUFFER, eng.pingFbo);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, activeInputTex);
          gl.uniform2f(eng.blurLoc.step, stride / w, 0);
          gl.drawArrays(gl.TRIANGLES, 0, 6);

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
      var outCtx = outCanvas.getContext('2d');
      if (!outCtx) return false;
      outCtx.imageSmoothingEnabled = false;
      outCtx.globalCompositeOperation = 'copy';
      outCtx.drawImage(eng.canvas, 0, 0, w, h);
      outCtx.globalCompositeOperation = 'source-over';
      return true;
    } catch (_) {
      return false;
    }
  }

  function renderAdjustmentsCpu2D(img, outCanvas) {
    var w = img.rawWidth;
    var h = img.rawHeight;
    if (outCanvas.width !== w) outCanvas.width = w;
    if (outCanvas.height !== h) outCanvas.height = h;
    var ctx = outCanvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    var a = img.adjustments;
    var blurPx = computeBlurRadiusPx(a.blur);
    ctx.clearRect(0, 0, w, h);
    if (blurPx >= 0.5 && 'filter' in ctx) {
      ctx.filter = 'blur(' + blurPx.toFixed(1) + 'px)';
    }
    ctx.drawImage(img.element, 0, 0, w, h);
    ctx.filter = 'none';

    var imgData = ctx.getImageData(0, 0, w, h);
    var data = imgData.data;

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
        r = Math.max(0, Math.min(1, r + tempN * (0.18 * cr + 0.04 * lumT) + tintN * (0.12 * cr + 0.03 * lumT)));
        g = Math.max(0, Math.min(1, g + tempN * (0.03 * cg) - tintN * (0.16 * cg + 0.04 * lumT)));
        b = Math.max(0, Math.min(1, b - tempN * (0.18 * cb + 0.04 * lumT) - tintN * (0.12 * cb + 0.03 * lumT)));
      }
      if (hasSat) {
        var lumS = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = Math.max(0, Math.min(1, lumS + (r - lumS) * satFactor));
        g = Math.max(0, Math.min(1, lumS + (g - lumS) * satFactor));
        b = Math.max(0, Math.min(1, lumS + (b - lumS) * satFactor));
      }
      if (a.grayscale) {
        var gr = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = gr;
        g = gr;
        b = gr;
      }
      if (a.sepia) {
        var sr = Math.min(1, 0.393 * r + 0.769 * g + 0.189 * b);
        var sg = Math.min(1, 0.349 * r + 0.686 * g + 0.168 * b);
        var sb = Math.min(1, 0.272 * r + 0.534 * g + 0.131 * b);
        r = sr;
        g = sg;
        b = sb;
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

  function disposeImageResources(img) {
    if (!img) return;
    if (img.editedCanvas) {
      img.editedCanvas.width = 0;
      img.editedCanvas.height = 0;
      img.editedCanvas = null;
    }
    img.editedCacheKey = null;
    if (glFilterEngine && glFilterEngine.cachedUid === img.uid) {
      glFilterEngine.cachedUid = null;
    }
    if (img.objectUrl) {
      URL.revokeObjectURL(img.objectUrl);
      img.objectUrl = '';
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
      img.editedCanvas = document.createElement('canvas');
    }
    if (!renderAdjustmentsWebGL(img, img.editedCanvas)) {
      renderAdjustmentsCpu2D(img, img.editedCanvas);
    }
    img.editedCacheKey = key;
    return img.editedCanvas;
  }

  function getOrientedImageDims(img) {
    if (!img) return { width: 1, height: 1 };
    var swapped = img.rotation === 90 || img.rotation === 270;
    return {
      width: swapped ? img.rawHeight : img.rawWidth,
      height: swapped ? img.rawWidth : img.rawHeight
    };
  }

  // ==================== 타이포그래피 측정 & 클리핑 렌더링 엔진 ====================
  function buildCanvasFontString(fontSize) {
    var italic = state.fontItalic ? 'italic ' : '';
    var weight = state.fontWeight || '900';
    var size = Math.max(4, Math.round(fontSize || state.fontSize));
    var fam = '"' + state.fontFamily.replace(/"/g, '') + '", "Pretendard Variable", sans-serif';
    return italic + weight + ' ' + size + 'px ' + fam;
  }

  function applyTextContextProps(ctx, fontSize) {
    ctx.font = buildCanvasFontString(fontSize);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    if ('letterSpacing' in ctx) {
      ctx.letterSpacing = state.letterSpacing + 'px';
    }
  }

  function measureSingleLineWidth(ctx, line) {
    if (!line) return 0;
    if ('letterSpacing' in ctx || state.letterSpacing === 0) {
      return ctx.measureText(line).width;
    }
    var chars = Array.from(line);
    var sum = 0;
    for (var i = 0; i < chars.length; i += 1) {
      sum += ctx.measureText(chars[i]).width;
    }
    return sum + Math.max(0, chars.length - 1) * state.letterSpacing;
  }

  function computeTextLayout(ctx) {
    var rawText = state.text.length > 0 ? state.text : ' ';
    var lines = rawText.replace(/\r\n/g, '\n').split('\n');
    var fSize = Math.max(8, state.fontSize);
    applyTextContextProps(ctx, fSize);

    var lineStep = fSize * state.lineHeight;
    var lineMetrics = [];
    var maxW = 0;

    for (var i = 0; i < lines.length; i += 1) {
      var str = lines[i];
      var m = ctx.measureText(str || 'M');
      var w = str ? measureSingleLineWidth(ctx, str) : 0;
      var ascent = m.actualBoundingBoxAscent || fSize * 0.82;
      var descent = m.actualBoundingBoxDescent || fSize * 0.2;
      if (w > maxW) maxW = w;
      lineMetrics.push({
        text: str,
        width: w,
        ascent: ascent,
        descent: descent
      });
    }

    var firstAscent = lineMetrics[0].ascent;
    var lastDescent = lineMetrics[lineMetrics.length - 1].descent;
    var totalInkH = Math.max(fSize * 0.8, firstAscent + (lines.length - 1) * lineStep + lastDescent);
    var boxW = Math.max(24, maxW);
    var boxH = Math.max(24, totalInkH);

    // state.textX, state.textY는 텍스트 잉크 박스의 중심점
    var localLeft = -boxW / 2;
    var localTop = -boxH / 2;
    var firstBaselineY = localTop + firstAscent;

    var drawLines = [];
    for (var j = 0; j < lineMetrics.length; j += 1) {
      var lm = lineMetrics[j];
      var lineX;
      if (state.textAlign === 'left') {
        lineX = localLeft;
      } else if (state.textAlign === 'right') {
        lineX = localLeft + boxW - lm.width;
      } else {
        lineX = -lm.width / 2;
      }
      drawLines.push({
        text: lm.text,
        x: lineX,
        y: firstBaselineY + j * lineStep
      });
    }

    return {
      cx: state.textX,
      cy: state.textY,
      w: boxW,
      h: boxH,
      rotationDeg: state.textRotation,
      lines: drawLines
    };
  }

  function drawTextLines(ctx, layout, mode) {
    var nativeSpacing = 'letterSpacing' in ctx || state.letterSpacing === 0;
    for (var i = 0; i < layout.lines.length; i += 1) {
      var ln = layout.lines[i];
      if (!ln.text) continue;
      if (nativeSpacing) {
        if (mode === 'stroke') {
          ctx.strokeText(ln.text, ln.x, ln.y);
        } else {
          ctx.fillText(ln.text, ln.x, ln.y);
        }
      } else {
        // 구형 브라우저 자간 수동 폴백
        var chars = Array.from(ln.text);
        var curX = ln.x;
        for (var c = 0; c < chars.length; c += 1) {
          if (mode === 'stroke') {
            ctx.strokeText(chars[c], curX, ln.y);
          } else {
            ctx.fillText(chars[c], curX, ln.y);
          }
          curX += ctx.measureText(chars[c]).width + state.letterSpacing;
        }
      }
    }
  }

  function drawTransformedImageRect(ctx, sourceEl, x, y, w, h, rotation, flipX, flipY) {
    if (!sourceEl || w <= 0 || h <= 0) return;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.translate(flipX ? x + w : x, flipY ? y + h : y);
    ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

    if (rotation === 0) {
      ctx.drawImage(sourceEl, 0, 0, w, h);
    } else if (rotation === 90) {
      ctx.transform(0, 1, -1, 0, w, 0);
      ctx.drawImage(sourceEl, 0, 0, h, w);
    } else if (rotation === 180) {
      ctx.transform(-1, 0, 0, -1, w, h);
      ctx.drawImage(sourceEl, 0, 0, w, h);
    } else {
      ctx.transform(0, -1, 1, 0, 0, h);
      ctx.drawImage(sourceEl, 0, 0, h, w);
    }
    ctx.restore();
  }

  function drawClipSourceLayer(ctx, cw, ch, layout) {
    if (state.fillMode === 'image' && state.clipImage) {
      if (state.imgBaseFillEnabled) {
        ctx.fillStyle = state.imgBaseColor;
        ctx.fillRect(0, 0, cw, ch);
      }
      var src = getRenderableImageSource(state.clipImage);
      if (state.imgOverlayAlpha > 0) {
        var patchCtx = ensureCanvasSize(scratchImgPatchCanvas, cw, ch);
        drawTransformedImageRect(
          patchCtx,
          src,
          state.imgX,
          state.imgY,
          state.imgW,
          state.imgH,
          state.clipImage.rotation,
          state.clipImage.flipX,
          state.clipImage.flipY
        );
        patchCtx.globalCompositeOperation = 'source-atop';
        patchCtx.fillStyle = hexToRgba(state.imgOverlayColor, state.imgOverlayAlpha / 100);
        patchCtx.fillRect(state.imgX, state.imgY, state.imgW, state.imgH);
        patchCtx.globalCompositeOperation = 'source-over';
        ctx.drawImage(scratchImgPatchCanvas, 0, 0);
      } else {
        drawTransformedImageRect(
          ctx,
          src,
          state.imgX,
          state.imgY,
          state.imgW,
          state.imgH,
          state.clipImage.rotation,
          state.clipImage.flipX,
          state.clipImage.flipY
        );
      }
      return;
    }

    if (state.fillMode === 'color') {
      ctx.fillStyle = state.solidColor;
      ctx.fillRect(0, 0, cw, ch);
      return;
    }

    // 그라데이션 채우기 (이미지 탭인데 아직 이미지를 안 올린 경우에도 세련된 기본 그라데이션으로 미리보기 제공)
    var refX = state.invertClip ? 0 : layout.cx - layout.w / 2;
    var refY = state.invertClip ? 0 : layout.cy - layout.h / 2;
    var refW = state.invertClip ? cw : Math.max(1, layout.w);
    var refH = state.invertClip ? ch : Math.max(1, layout.h);

    var grad;
    if (state.gradType === 'radial') {
      var gcx = refX + refW / 2;
      var gcy = refY + refH / 2;
      var gr = Math.max(refW, refH) * 0.65;
      grad = ctx.createRadialGradient(gcx, gcy, 0, gcx, gcy, gr);
    } else {
      var rad = ((state.gradAngle - 90) * Math.PI) / 180;
      var halfDiag = Math.hypot(refW, refH) / 2;
      var mcx = refX + refW / 2;
      var mcy = refY + refH / 2;
      var dx = Math.cos(rad) * halfDiag;
      var dy = Math.sin(rad) * halfDiag;
      grad = ctx.createLinearGradient(mcx - dx, mcy - dy, mcx + dx, mcy + dy);
    }
    grad.addColorStop(0, state.gradColor1);
    grad.addColorStop(1, state.gradColor2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);
  }

  function ensureCanvasSize(canvas, w, h) {
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    return ctx;
  }

  function renderSceneToCanvas(targetCanvas, fillBgColor) {
    var cw = Math.max(32, Math.min(MAX_CANVAS_SIDE, Math.round(state.canvasWidth)));
    var ch = Math.max(32, Math.min(MAX_CANVAS_SIDE, Math.round(state.canvasHeight)));
    var outCtx = ensureCanvasSize(targetCanvas, cw, ch);

    var layout = computeTextLayout(measureCtx);
    state.measuredTextBox = {
      x: layout.cx - layout.w / 2,
      y: layout.cy - layout.h / 2,
      w: layout.w,
      h: layout.h
    };

    // 1) 텍스트 클리핑 마스크 생성 (scratchMaskCanvas)
    var maskCtx = ensureCanvasSize(scratchMaskCanvas, cw, ch);
    maskCtx.save();
    maskCtx.translate(layout.cx, layout.cy);
    if (layout.rotationDeg !== 0) {
      maskCtx.rotate((layout.rotationDeg * Math.PI) / 180);
    }
    applyTextContextProps(maskCtx, state.fontSize);
    maskCtx.fillStyle = '#ffffff';
    maskCtx.strokeStyle = '#ffffff';
    maskCtx.lineJoin = state.strokeJoin;
    maskCtx.lineCap = 'round';
    maskCtx.miterLimit = 4;

    var sWidth = Math.max(1, state.strokeWidth);

    if (state.strokeEnabled && state.strokeMode === 'clip-both') {
      // 바깥쪽 외곽선 영역까지 하나로 합쳐서 클리핑 마스크 확장
      maskCtx.lineWidth = sWidth * 2;
      drawTextLines(maskCtx, layout, 'stroke');
      drawTextLines(maskCtx, layout, 'fill');
    } else if (state.strokeEnabled && state.strokeMode === 'clip-only') {
      // 속은 비우고 순수 바깥 테두리 링에만 클리핑
      maskCtx.lineWidth = sWidth * 2;
      drawTextLines(maskCtx, layout, 'stroke');
      maskCtx.globalCompositeOperation = 'destination-out';
      drawTextLines(maskCtx, layout, 'fill');
      maskCtx.globalCompositeOperation = 'source-over';
    } else {
      // 일반 글자 본체 마스크
      drawTextLines(maskCtx, layout, 'fill');
    }
    maskCtx.restore();

    // 2) 클리핑 소스 레이어 생성 (scratchSourceCanvas) 및 마스크 합성 (scratchContentCanvas)
    var sourceCtx = ensureCanvasSize(scratchSourceCanvas, cw, ch);
    drawClipSourceLayer(sourceCtx, cw, ch, layout);

    var contentCtx = ensureCanvasSize(scratchContentCanvas, cw, ch);
    if (!state.invertClip) {
      // 일반 클리핑: 마스크 내부에만 소스 채우기
      contentCtx.drawImage(scratchMaskCanvas, 0, 0);
      contentCtx.globalCompositeOperation = 'source-in';
      contentCtx.drawImage(scratchSourceCanvas, 0, 0);
      contentCtx.globalCompositeOperation = 'source-over';
    } else {
      // 클리핑 반전: 소스 레이어에서 텍스트 마스크 모양을 투명하게 뚫어냄
      contentCtx.drawImage(scratchSourceCanvas, 0, 0);
      contentCtx.globalCompositeOperation = 'destination-out';
      contentCtx.drawImage(scratchMaskCanvas, 0, 0);
      contentCtx.globalCompositeOperation = 'source-over';
    }

    // 3) 포그라운드 통합 레이어 (단색 외곽선 결합 -> 그림자 일괄 적용용)
    var fgCtx = ensureCanvasSize(scratchFgCanvas, cw, ch);

    if (state.strokeEnabled && state.strokeMode === 'color') {
      // 반투명 이미지 클리핑 시에도 내부를 침범하지 않는 순수 바깥 단색 외곽선 생성
      var stCtx = ensureCanvasSize(scratchStrokeCanvas, cw, ch);
      stCtx.save();
      stCtx.translate(layout.cx, layout.cy);
      if (layout.rotationDeg !== 0) {
        stCtx.rotate((layout.rotationDeg * Math.PI) / 180);
      }
      applyTextContextProps(stCtx, state.fontSize);
      stCtx.strokeStyle = state.strokeColor;
      stCtx.fillStyle = '#ffffff';
      stCtx.lineJoin = state.strokeJoin;
      stCtx.lineCap = 'round';
      stCtx.miterLimit = 4;
      stCtx.lineWidth = sWidth * 2;
      drawTextLines(stCtx, layout, 'stroke');
      stCtx.globalCompositeOperation = 'destination-out';
      drawTextLines(stCtx, layout, 'fill');
      stCtx.restore();

      fgCtx.drawImage(scratchContentCanvas, 0, 0);
      fgCtx.drawImage(scratchStrokeCanvas, 0, 0);
    } else {
      fgCtx.drawImage(scratchContentCanvas, 0, 0);
    }

    // 4) 최종 출력 캔버스에 배경 + 그림자 + 포그라운드 렌더링
    if (fillBgColor) {
      outCtx.fillStyle = fillBgColor;
      outCtx.fillRect(0, 0, cw, ch);
    }

    outCtx.save();
    if (state.shadowEnabled && state.shadowOpacity > 0) {
      outCtx.shadowColor = hexToRgba(state.shadowColor, state.shadowOpacity / 100);
      outCtx.shadowBlur = state.shadowBlur;
      outCtx.shadowOffsetX = state.shadowX;
      outCtx.shadowOffsetY = state.shadowY;
    }
    outCtx.drawImage(scratchFgCanvas, 0, 0);
    outCtx.restore();
  }

  var isSpacePressed = false;

  function isEffectiveGuidesVisible() {
    return isSpacePressed ? !state.showGuides : state.showGuides;
  }

  function renderGhostOverlayCanvas() {
    var hasImg = state.fillMode === 'image' && Boolean(state.clipImage);
    if (!hasImg || !isEffectiveGuidesVisible()) {
      el.ghostImageWrap.classList.add('hidden');
      return;
    }
    var img = state.clipImage;
    var src = getRenderableImageSource(img);
    if (!src) return;

    var orient = getOrientedImageDims(img);
    var maxGhostSide = 900;
    var gScale = Math.min(1, maxGhostSide / Math.max(1, orient.width), maxGhostSide / Math.max(1, orient.height));
    var gw = Math.max(1, Math.round(orient.width * gScale));
    var gh = Math.max(1, Math.round(orient.height * gScale));

    var gCanvas = el.ghostImageCanvas;
    if (gCanvas.width !== gw) gCanvas.width = gw;
    if (gCanvas.height !== gh) gCanvas.height = gh;
    var gCtx = gCanvas.getContext('2d');
    gCtx.clearRect(0, 0, gw, gh);
    drawTransformedImageRect(gCtx, src, 0, 0, gw, gh, img.rotation, img.flipX, img.flipY);
  }

  function renderThumbPreview() {
    var img = state.clipImage;
    if (!img) return;
    var edited = hasImageAdjustments(img);
    var hasTr = img.flipX || img.flipY || img.rotation !== 0;
    var trCss = hasTr
      ? 'scale(' + (img.flipX ? -1 : 1) + ',' + (img.flipY ? -1 : 1) + ') rotate(' + img.rotation + 'deg)'
      : '';

    el.imgThumbEl.style.transform = trCss;
    el.imgThumbCanvas.style.transform = trCss;

    if (!edited) {
      el.imgThumbEl.classList.remove('hidden');
      el.imgThumbCanvas.classList.add('hidden');
      return;
    }

    var src = getRenderableImageSource(img);
    if (!src) return;
    var scale = Math.min(1, 80 / Math.max(1, img.rawWidth), 80 / Math.max(1, img.rawHeight));
    var tw = Math.max(1, Math.round(img.rawWidth * scale));
    var th = Math.max(1, Math.round(img.rawHeight * scale));
    if (el.imgThumbCanvas.width !== tw) el.imgThumbCanvas.width = tw;
    if (el.imgThumbCanvas.height !== th) el.imgThumbCanvas.height = th;
    var tCtx = el.imgThumbCanvas.getContext('2d');
    tCtx.clearRect(0, 0, tw, th);
    tCtx.drawImage(src, 0, 0, tw, th);
    el.imgThumbEl.classList.add('hidden');
    el.imgThumbCanvas.classList.remove('hidden');
  }

  // ==================== UI 동기화 ====================
  function getEffectiveBgColor(forFormat) {
    var fmt = forFormat || state.exportFormat;
    if (state.bgMode === 'white') return '#FFFFFF';
    if (state.bgMode === 'black') return '#000000';
    if (state.bgMode === 'custom') return state.customBgColor || '#F4F4F5';
    if (fmt === 'jpeg') return '#FFFFFF';
    return null;
  }

  function getFormatLabel(format) {
    if (format === 'jpeg') return 'JPG';
    if (format === 'webp') return 'WebP';
    return 'PNG';
  }

  function getFormatMime(format) {
    if (format === 'jpeg') return 'image/jpeg';
    if (format === 'webp') return 'image/webp';
    return 'image/png';
  }

  function getFitScale() {
    var availW = Math.max(120, state.viewportWidth - 60);
    var availH = Math.max(120, state.viewportHeight - 60);
    return Math.min(1, availW / state.canvasWidth, availH / state.canvasHeight);
  }

  function getDisplayScale() {
    if (dragState.active && dragState.target === 'canvas' && dragState.lockedDisplayScale > 0) {
      return state.zoomMode === 'fit'
        ? Math.min(dragState.lockedDisplayScale, getFitScale())
        : state.zoomMode;
    }
    return state.zoomMode === 'fit' ? getFitScale() : state.zoomMode;
  }

  // ==================== 실행 취소(Undo) · 다시 실행(Redo) 히스토리 매니저 ====================
  var MAX_HISTORY_STEPS = 60;
  var undoStack = [];
  var redoStack = [];
  var lastCommittedSnap = null;
  var initialSnapshot = null;
  var historyDebounceTimer = null;

  function cloneAdjPlain(adj) {
    var base = createDefaultAdjustments();
    if (!adj) return base;
    base.brightness = Number(adj.brightness) || 0;
    base.contrast = Number(adj.contrast) || 0;
    base.saturation = Number(adj.saturation) || 0;
    base.hue = Number(adj.hue) || 0;
    base.temperature = Number(adj.temperature) || 0;
    base.tint = Number(adj.tint) || 0;
    base.sharpen = Number(adj.sharpen) || 0;
    base.blur = Number(adj.blur) || 0;
    base.grayscale = Boolean(adj.grayscale);
    base.sepia = Boolean(adj.sepia);
    base.invert = Boolean(adj.invert);
    return base;
  }

  function captureSnapshot() {
    var imgEntry = null;
    if (state.clipImage) {
      imgEntry = {
        ref: state.clipImage,
        rotation: state.clipImage.rotation,
        flipX: state.clipImage.flipX,
        flipY: state.clipImage.flipY,
        adjustments: cloneAdjPlain(state.clipImage.adjustments)
      };
    }
    return {
      canvasWidth: state.canvasWidth,
      canvasHeight: state.canvasHeight,
      lockCanvasRatio: state.lockCanvasRatio,
      canvasAspect: state.canvasAspect,
      text: state.text,
      fontFamily: state.fontFamily,
      fontSize: state.fontSize,
      fontWeight: state.fontWeight,
      fontItalic: state.fontItalic,
      textAlign: state.textAlign,
      letterSpacing: state.letterSpacing,
      lineHeight: state.lineHeight,
      textRotation: state.textRotation,
      textX: state.textX,
      textY: state.textY,
      fillMode: state.fillMode,
      solidColor: state.solidColor,
      gradType: state.gradType,
      gradColor1: state.gradColor1,
      gradColor2: state.gradColor2,
      gradAngle: state.gradAngle,
      imgEntry: imgEntry,
      imgX: state.imgX,
      imgY: state.imgY,
      imgW: state.imgW,
      imgH: state.imgH,
      lockImgRatio: state.lockImgRatio,
      imgOverlayColor: state.imgOverlayColor,
      imgOverlayAlpha: state.imgOverlayAlpha,
      imgBaseFillEnabled: state.imgBaseFillEnabled,
      imgBaseColor: state.imgBaseColor,
      invertClip: state.invertClip,
      strokeEnabled: state.strokeEnabled,
      strokeMode: state.strokeMode,
      strokeWidth: state.strokeWidth,
      strokeJoin: state.strokeJoin,
      strokeColor: state.strokeColor,
      shadowEnabled: state.shadowEnabled,
      shadowColor: state.shadowColor,
      shadowOpacity: state.shadowOpacity,
      shadowBlur: state.shadowBlur,
      shadowX: state.shadowX,
      shadowY: state.shadowY,
      bgMode: state.bgMode,
      customBgColor: state.customBgColor
    };
  }

  function snapshotsEqual(a, b) {
    if (!a || !b) return false;
    var aImgUid = a.imgEntry ? a.imgEntry.ref.uid : null;
    var bImgUid = b.imgEntry ? b.imgEntry.ref.uid : null;
    if (aImgUid !== bImgUid) return false;
    if (a.imgEntry && b.imgEntry) {
      if (
        a.imgEntry.rotation !== b.imgEntry.rotation ||
        a.imgEntry.flipX !== b.imgEntry.flipX ||
        a.imgEntry.flipY !== b.imgEntry.flipY ||
        JSON.stringify(a.imgEntry.adjustments) !== JSON.stringify(b.imgEntry.adjustments)
      ) {
        return false;
      }
    }
    var keys = [
      'canvasWidth', 'canvasHeight', 'text', 'fontFamily', 'fontSize', 'fontWeight',
      'fontItalic', 'textAlign', 'letterSpacing', 'lineHeight', 'textRotation',
      'textX', 'textY', 'fillMode', 'solidColor', 'gradType', 'gradColor1',
      'gradColor2', 'gradAngle', 'imgX', 'imgY', 'imgW', 'imgH', 'imgOverlayColor',
      'imgOverlayAlpha', 'imgBaseFillEnabled', 'imgBaseColor', 'invertClip',
      'strokeEnabled', 'strokeMode', 'strokeWidth', 'strokeJoin', 'strokeColor',
      'shadowEnabled', 'shadowColor', 'shadowOpacity', 'shadowBlur', 'shadowX',
      'shadowY', 'bgMode', 'customBgColor'
    ];
    for (var i = 0; i < keys.length; i += 1) {
      var k = keys[i];
      if (a[k] !== b[k]) return false;
    }
    return true;
  }

  // 히스토리 스택에서 완전히 탈락한 이미지 객체만 안전하게 메모리 해제
  var knownImagePool = [];

  function registerClipImageInPool(img) {
    if (!img) return;
    if (knownImagePool.indexOf(img) === -1) {
      knownImagePool.push(img);
    }
  }

  function gcOrphanedClipImages() {
    if (knownImagePool.length === 0) return;
    var aliveUids = {};
    if (state.clipImage) aliveUids[state.clipImage.uid] = true;
    if (initialSnapshot && initialSnapshot.imgEntry) aliveUids[initialSnapshot.imgEntry.ref.uid] = true;
    if (lastCommittedSnap && lastCommittedSnap.imgEntry) aliveUids[lastCommittedSnap.imgEntry.ref.uid] = true;
    for (var i = 0; i < undoStack.length; i += 1) {
      if (undoStack[i].imgEntry) aliveUids[undoStack[i].imgEntry.ref.uid] = true;
    }
    for (var j = 0; j < redoStack.length; j += 1) {
      if (redoStack[j].imgEntry) aliveUids[redoStack[j].imgEntry.ref.uid] = true;
    }

    var kept = [];
    for (var k = 0; k < knownImagePool.length; k += 1) {
      var cand = knownImagePool[k];
      if (aliveUids[cand.uid]) {
        kept.push(cand);
      } else {
        disposeImageResources(cand);
      }
    }
    knownImagePool = kept;
  }

  function syncHistoryButtonsUI() {
    if (!el.undoBtn || !el.redoBtn) return;
    var hasPending = historyDebounceTimer !== null && lastCommittedSnap && !snapshotsEqual(lastCommittedSnap, captureSnapshot());
    el.undoBtn.disabled = undoStack.length === 0 && !hasPending;
    el.redoBtn.disabled = redoStack.length === 0;
  }

  function commitHistory() {
    if (historyDebounceTimer !== null) {
      window.clearTimeout(historyDebounceTimer);
      historyDebounceTimer = null;
    }
    var cur = captureSnapshot();
    if (!lastCommittedSnap) {
      lastCommittedSnap = cur;
      syncHistoryButtonsUI();
      return;
    }
    if (snapshotsEqual(lastCommittedSnap, cur)) {
      syncHistoryButtonsUI();
      return;
    }
    undoStack.push(lastCommittedSnap);
    if (undoStack.length > MAX_HISTORY_STEPS) {
      undoStack.shift();
    }
    lastCommittedSnap = cur;
    redoStack = [];
    gcOrphanedClipImages();
    syncHistoryButtonsUI();
  }

  function flushPendingHistory() {
    if (historyDebounceTimer !== null) {
      commitHistory();
    }
  }

  function scheduleHistoryCommit(delayMs) {
    if (historyDebounceTimer !== null) {
      window.clearTimeout(historyDebounceTimer);
    }
    syncHistoryButtonsUI();
    historyDebounceTimer = window.setTimeout(function () {
      historyDebounceTimer = null;
      commitHistory();
    }, delayMs || 400);
  }

  function restoreSnapshot(snap) {
    if (!snap) return;
    state.canvasWidth = snap.canvasWidth;
    state.canvasHeight = snap.canvasHeight;
    state.lockCanvasRatio = snap.lockCanvasRatio;
    state.canvasAspect = snap.canvasAspect;
    state.text = snap.text;
    el.textInput.value = snap.text;
    state.fontFamily = snap.fontFamily;
    state.fontSize = snap.fontSize;
    state.fontWeight = snap.fontWeight;
    state.fontItalic = snap.fontItalic;
    state.textAlign = snap.textAlign;
    state.letterSpacing = snap.letterSpacing;
    state.lineHeight = snap.lineHeight;
    state.textRotation = snap.textRotation;
    state.textX = snap.textX;
    state.textY = snap.textY;

    state.fillMode = snap.fillMode;
    state.solidColor = snap.solidColor;
    state.gradType = snap.gradType;
    state.gradColor1 = snap.gradColor1;
    state.gradColor2 = snap.gradColor2;
    state.gradAngle = snap.gradAngle;

    if (snap.imgEntry) {
      var imgRef = snap.imgEntry.ref;
      imgRef.rotation = snap.imgEntry.rotation;
      imgRef.flipX = snap.imgEntry.flipX;
      imgRef.flipY = snap.imgEntry.flipY;
      imgRef.adjustments = cloneAdjPlain(snap.imgEntry.adjustments);
      state.clipImage = imgRef;
      el.imgThumbEl.src = imgRef.objectUrl;
      el.imgThumbEl.alt = imgRef.name;
    } else {
      state.clipImage = null;
    }

    state.imgX = snap.imgX;
    state.imgY = snap.imgY;
    state.imgW = snap.imgW;
    state.imgH = snap.imgH;
    state.lockImgRatio = snap.lockImgRatio;
    state.imgOverlayColor = snap.imgOverlayColor;
    state.imgOverlayAlpha = snap.imgOverlayAlpha;
    state.imgBaseFillEnabled = snap.imgBaseFillEnabled;
    state.imgBaseColor = snap.imgBaseColor;

    state.invertClip = snap.invertClip;
    state.strokeEnabled = snap.strokeEnabled;
    state.strokeMode = snap.strokeMode;
    state.strokeWidth = snap.strokeWidth;
    state.strokeJoin = snap.strokeJoin;
    state.strokeColor = snap.strokeColor;

    state.shadowEnabled = snap.shadowEnabled;
    state.shadowColor = snap.shadowColor;
    state.shadowOpacity = snap.shadowOpacity;
    state.shadowBlur = snap.shadowBlur;
    state.shadowX = snap.shadowX;
    state.shadowY = snap.shadowY;

    state.bgMode = snap.bgMode;
    state.customBgColor = snap.customBgColor;

    if (state.fillMode === 'image' && state.clipImage) {
      state.activeTarget = 'image';
    } else {
      state.activeTarget = 'text';
    }

    renderFontGrid();
    syncHistoryButtonsUI();
    scheduleRender();
  }

  function handleUndo() {
    flushPendingHistory();
    if (undoStack.length === 0) return;
    var prev = undoStack.pop();
    if (lastCommittedSnap) {
      redoStack.push(lastCommittedSnap);
    }
    lastCommittedSnap = prev;
    restoreSnapshot(prev);
  }

  function handleRedo() {
    flushPendingHistory();
    if (redoStack.length === 0) return;
    var next = redoStack.pop();
    if (lastCommittedSnap) {
      undoStack.push(lastCommittedSnap);
    }
    lastCommittedSnap = next;
    restoreSnapshot(next);
  }

  function syncThemeUI() {
    C.applyThemeUI(state.darkMode, el.themeToggleBtn);
    el.imgThumbBox.classList.toggle("checker-dark", state.darkMode);
    el.imgThumbBox.classList.toggle("checker-light", !state.darkMode);
    syncPreviewSurfaceUI();
  }

  function syncWideUI() {
    C.applyWideUI(state.wideMode, el.wideToggleBtn);
    updateViewportSize();
  }

  function syncPreviewSurfaceUI() {
    setGroupActive(el.backdropGroup, 'data-backdrop', state.previewBackdrop);
    el.previewViewport.classList.remove('checker-light', 'checker-dark');
    el.previewViewport.style.backgroundColor = '';

    if (state.previewBackdrop === 'light') {
      el.previewViewport.style.backgroundColor = '#f4f4f5';
    } else if (state.previewBackdrop === 'dark') {
      el.previewViewport.style.backgroundColor = '#121316';
    } else {
      el.previewViewport.classList.add(state.darkMode ? 'checker-dark' : 'checker-light');
    }
  }

  function renderFontGrid() {
    setGroupActive(el.fontCategoryBar, 'data-font-cat', state.fontCategory);
    var html = '';
    for (var i = 0; i < FREE_FONTS.length; i += 1) {
      var f = FREE_FONTS[i];
      if (state.fontCategory !== 'all' && f.cat !== state.fontCategory) continue;
      var isActive = state.fontFamily === f.family;
      html +=
        '<button type="button" class="font-chip' +
        (isActive ? ' active' : '') +
        '" data-font-family="' +
        escapeHtml(f.family) +
        '" style="font-family: \'' +
        escapeHtml(f.family) +
        '\', sans-serif">' +
        '<span class="font-chip-sample">' +
        escapeHtml(f.label) +
        '</span>' +
        '<span class="font-chip-tag">' +
        escapeHtml(f.tag) +
        '</span>' +
        '</button>';
    }
    el.fontGrid.innerHTML = html;
  }

  function buildStaticSwatchesAndSliders() {
    // 단색 스와치
    var sHtml = '';
    for (var i = 0; i < SOLID_SWATCHES.length; i += 1) {
      var c = SOLID_SWATCHES[i];
      sHtml +=
        '<button type="button" class="color-chip" data-solid-swatch="' +
        c +
        '" style="background-color:' +
        c +
        '" title="' +
        c +
        '"></button>';
    }
    el.solidSwatchGrid.innerHTML = sHtml;

    // 그라데이션 프리셋 스와치
    var gHtml = '';
    for (var j = 0; j < GRADIENT_PRESETS.length; j += 1) {
      var gp = GRADIENT_PRESETS[j];
      gHtml +=
        '<button type="button" class="color-chip" data-grad-idx="' +
        j +
        '" style="height:26px;background:linear-gradient(' +
        gp.angle +
        'deg,' +
        gp.c1 +
        ',' +
        gp.c2 +
        ')" title="' +
        escapeHtml(gp.name) +
        '"></button>';
    }
    el.gradSwatchGrid.innerHTML = gHtml;

    // 이미지 보정 슬라이더 8종
    var aHtml = '';
    for (var k = 0; k < ADJUSTMENT_SLIDER_SPECS.length; k += 1) {
      var sp = ADJUSTMENT_SLIDER_SPECS[k];
      aHtml +=
        '<div class="adj-row">' +
        '<span class="adj-label" data-adj-reset="' +
        sp.key +
        '" title="더블클릭하여 0으로 초기화">' +
        escapeHtml(sp.label) +
        '</span>' +
        '<input type="range" class="adj-slider" data-adj-key="' +
        sp.key +
        '" min="' +
        sp.min +
        '" max="' +
        sp.max +
        '" step="' +
        sp.step +
        '" value="0" />' +
        '<button type="button" class="adj-val-btn" data-adj-reset="' +
        sp.key +
        '" data-adj-val="' +
        sp.key +
        '" title="클릭하여 0으로 초기화">0</button>' +
        '</div>';
    }
    el.adjSlidersContainer.innerHTML = aHtml;
  }

  function syncControlsUI() {
    // 타이포그래피
    if (document.activeElement !== el.fontSizeInput) {
      el.fontSizeInput.value = String(Math.round(state.fontSize));
    }
    el.fontSizeSlider.value = String(Math.min(500, Math.round(state.fontSize)));
    setGroupActive(el.fontWeightGroup, 'data-weight', state.fontWeight);
    el.italicToggleBtn.classList.toggle('active', state.fontItalic);
    setGroupActive(el.textAlignGroup, 'data-align', state.textAlign);

    el.letterSpacingSlider.value = String(state.letterSpacing);
    el.letterSpacingValBtn.textContent = (state.letterSpacing > 0 ? '+' : '') + state.letterSpacing + 'px';
    el.letterSpacingValBtn.classList.toggle('non-zero', state.letterSpacing !== 0);

    el.lineHeightSlider.value = String(state.lineHeight);
    el.lineHeightValBtn.textContent = state.lineHeight.toFixed(2);
    el.lineHeightValBtn.classList.toggle('non-zero', Math.abs(state.lineHeight - 1.15) > 0.005);

    el.textRotationSlider.value = String(state.textRotation);
    el.textRotationValBtn.textContent = (state.textRotation > 0 ? '+' : '') + state.textRotation + '°';
    el.textRotationValBtn.classList.toggle('non-zero', state.textRotation !== 0);

    // 채우기 모드 탭
    setGroupActive(el.fillModeTabs, 'data-fill-mode', state.fillMode);
    el.fillImagePanel.classList.toggle('hidden', state.fillMode !== 'image');
    el.fillColorPanel.classList.toggle('hidden', state.fillMode !== 'color');
    el.fillGradientPanel.classList.toggle('hidden', state.fillMode !== 'gradient');

    el.fillModeHint.textContent =
      state.fillMode === 'image'
        ? state.clipImage
          ? '캔버스에서 이미지 드래그 · 크기 조절'
          : '이미지 미업로드 (기본 그라데이션 표시)'
        : state.fillMode === 'color'
          ? '지정한 단색으로 클리핑'
          : '그라데이션 색상 클리핑';

    // 업로드된 이미지 카드
    var hasImg = Boolean(state.clipImage);
    el.addZoneBtn.classList.toggle('compact', hasImg);
    el.noImageSampleRow.classList.toggle('hidden', hasImg);
    el.uploadedImageCard.classList.toggle('hidden', !hasImg);
    el.fitCanvasToImgPresetBtn.disabled = !hasImg;
    el.targetImageBtn.disabled = !(hasImg && state.fillMode === 'image');

    if (!(hasImg && state.fillMode === 'image') && state.activeTarget === 'image') {
      state.activeTarget = 'text';
    }

    if (hasImg) {
      var img = state.clipImage;
      var orient = getOrientedImageDims(img);
      el.imgNameLabel.textContent = img.name;
      el.imgDimsLabel.textContent = orient.width.toLocaleString() + '×' + orient.height.toLocaleString();

      var trText = '';
      if (img.flipX && img.rotation) trText = '반전·' + img.rotation + '°';
      else if (img.flipY && img.rotation) trText = '반전·' + img.rotation + '°';
      else if (img.flipX) trText = '좌우반전';
      else if (img.flipY) trText = '상하반전';
      else if (img.rotation) trText = img.rotation + '°';
      el.imgTransformTag.textContent = trText;
      el.imgTransformTag.classList.toggle('hidden', !trText);

      var edited = hasImageAdjustments(img);
      el.imgAdjustedBadge.classList.toggle('hidden', !edited);
      el.resetAdjustBtn.disabled = !edited;
      el.toggleAdjustPanelBtn.classList.toggle('active', state.adjustPanelOpen);
      el.toggleAdjustPanelBtn.classList.toggle('has-edits', !state.adjustPanelOpen && edited);
      el.imageAdjustPanel.classList.toggle('hidden', !state.adjustPanelOpen);

      el.lockImgRatioBtn.classList.toggle('active', state.lockImgRatio);

      var scalePct = Math.max(5, Math.round((state.imgW / Math.max(1, orient.width)) * 100));
      el.imgScaleSlider.value = String(Math.min(300, Math.max(10, scalePct)));
      el.imgScaleValBtn.textContent = scalePct + '%';

      el.imgOverlayAlphaSlider.value = String(state.imgOverlayAlpha);
      el.imgOverlayColorPicker.value = normalizeHexColor(state.imgOverlayColor, '#3B82F6').toLowerCase();
      el.imgOverlayAlphaLabel.textContent = state.imgOverlayAlpha + '%';

      el.imgBaseFillToggleBtn.classList.toggle('active', state.imgBaseFillEnabled);
      el.imgBaseFillText.textContent = state.imgBaseFillEnabled ? '색상 채움' : '투명 비움';
      el.imgBaseColorPicker.classList.toggle('hidden', !state.imgBaseFillEnabled);
      el.imgBaseColorPicker.value = normalizeHexColor(state.imgBaseColor, '#18181B').toLowerCase();

      // 보정 필터 & 슬라이더 값 동기화
      var fBtns = el.filterToggleGrid.querySelectorAll('[data-filter-key]');
      for (var f = 0; f < fBtns.length; f += 1) {
        var fKey = fBtns[f].getAttribute('data-filter-key');
        fBtns[f].classList.toggle('active', Boolean(img.adjustments[fKey]));
      }
      var aSliders = el.adjSlidersContainer.querySelectorAll('input[data-adj-key]');
      for (var s = 0; s < aSliders.length; s += 1) {
        var aKey = aSliders[s].getAttribute('data-adj-key');
        var aVal = Number(img.adjustments[aKey]) || 0;
        aSliders[s].value = String(aVal);
      }
      var aVals = el.adjSlidersContainer.querySelectorAll('[data-adj-val]');
      for (var v = 0; v < aVals.length; v += 1) {
        var vKey = aVals[v].getAttribute('data-adj-val');
        var vVal = Number(img.adjustments[vKey]) || 0;
        aVals[v].textContent = formatAdjValueText(vKey, vVal);
        aVals[v].classList.toggle('non-zero', vVal !== 0);
      }
    }

    // 단색 & 그라데이션
    el.solidColorPicker.value = state.solidColor.toLowerCase();
    if (document.activeElement !== el.solidColorText) {
      el.solidColorText.value = state.solidColor;
    }
    setGroupActive(el.solidSwatchGrid, 'data-solid-swatch', state.solidColor);

    setGroupActive(el.gradTypeGroup, 'data-grad-type', state.gradType);
    el.gradAngleRow.classList.toggle('hidden', state.gradType === 'radial');
    el.gradColor1Picker.value = state.gradColor1.toLowerCase();
    if (document.activeElement !== el.gradColor1Text) el.gradColor1Text.value = state.gradColor1;
    el.gradColor2Picker.value = state.gradColor2.toLowerCase();
    if (document.activeElement !== el.gradColor2Text) el.gradColor2Text.value = state.gradColor2;
    el.gradAngleSlider.value = String(state.gradAngle);
    el.gradAngleValBtn.textContent = state.gradAngle + '°';

    // 반전 · 외곽선 · 그림자
    setGroupActive(el.invertClipGroup, 'data-invert-clip', state.invertClip ? '1' : '0');
    el.invertClipHint.textContent = state.invertClip ? '글자 모양을 투명/배경으로 뚫음' : '글자 내부에 채움';

    el.strokeToggleBtn.classList.toggle('on', state.strokeEnabled);
    el.strokeToggleBtn.setAttribute('aria-checked', state.strokeEnabled ? 'true' : 'false');
    el.strokeBody.classList.toggle('hidden', !state.strokeEnabled);
    setGroupActive(el.strokeModeGroup, 'data-stroke-mode', state.strokeMode);
    el.strokeWidthSlider.value = String(state.strokeWidth);
    el.strokeWidthLabel.textContent = state.strokeWidth + 'px';
    setGroupActive(el.strokeJoinGroup, 'data-join', state.strokeJoin);
    el.strokeColorRow.classList.toggle('hidden', state.strokeMode !== 'color');
    el.strokeColorPicker.value = state.strokeColor.toLowerCase();
    if (document.activeElement !== el.strokeColorText) el.strokeColorText.value = state.strokeColor;

    el.shadowToggleBtn.classList.toggle('on', state.shadowEnabled);
    el.shadowToggleBtn.setAttribute('aria-checked', state.shadowEnabled ? 'true' : 'false');
    el.shadowBody.classList.toggle('hidden', !state.shadowEnabled);
    el.shadowColorPicker.value = state.shadowColor.toLowerCase();
    if (document.activeElement !== el.shadowColorText) el.shadowColorText.value = state.shadowColor;
    el.shadowOpacitySlider.value = String(state.shadowOpacity);
    el.shadowOpacityLabel.textContent = state.shadowOpacity + '%';
    el.shadowBlurSlider.value = String(state.shadowBlur);
    el.shadowBlurValBtn.textContent = state.shadowBlur + 'px';
    el.shadowBlurValBtn.classList.toggle('non-zero', state.shadowBlur !== 0);
    el.shadowXSlider.value = String(state.shadowX);
    el.shadowXValBtn.textContent = (state.shadowX > 0 ? '+' : '') + state.shadowX + 'px';
    el.shadowXValBtn.classList.toggle('non-zero', state.shadowX !== 0);
    el.shadowYSlider.value = String(state.shadowY);
    el.shadowYValBtn.textContent = (state.shadowY > 0 ? '+' : '') + state.shadowY + 'px';
    el.shadowYValBtn.classList.toggle('non-zero', state.shadowY !== 0);

    // 캔버스 크기 & 배경
    if (document.activeElement !== el.canvasWidthInput) {
      el.canvasWidthInput.value = String(state.canvasWidth);
    }
    if (document.activeElement !== el.canvasHeightInput) {
      el.canvasHeightInput.value = String(state.canvasHeight);
    }
    el.lockCanvasRatioBtn.classList.toggle('active', state.lockCanvasRatio);
    var curSizeKey = state.canvasWidth + 'x' + state.canvasHeight;
    setGroupActive(el.canvasSizePresets, 'data-size-preset', curSizeKey);

    el.jpgBgHint.classList.toggle('hidden', !(state.bgMode === 'transparent' && state.exportFormat === 'jpeg'));
    setGroupActive(el.bgModeGroup, 'data-bg', state.bgMode);
    el.customBgSwatchDot.style.backgroundColor = state.customBgColor;
    el.customBgColorRow.classList.toggle('hidden', state.bgMode !== 'custom');
    el.customBgColorPicker.value = state.customBgColor.toLowerCase();
    if (document.activeElement !== el.customBgColorText) {
      el.customBgColorText.value = state.customBgColor;
    }

    // 내보내기
    setGroupActive(el.formatGroup, 'data-format', state.exportFormat);
    var fmtPrefix = state.exportFormat === 'jpeg' ? 'JPG' : state.exportFormat === 'webp' ? 'WebP' : 'PNG';
    el.formatQualityLabel.textContent =
      fmtPrefix +
      ' · ' +
      (state.exportFormat === 'png'
        ? '무손실 · 투명 지원'
        : state.exportFormat === 'webp'
          ? '100% 최고 품질 · 투명 지원'
          : '100% 최고 품질 (불투명)');
    el.fileExtLabel.textContent = '.' + (state.exportFormat === 'jpeg' ? 'jpg' : state.exportFormat);

    var effSummaryEl = document.getElementById('effectsAccSummary');
    if (effSummaryEl) {
      var effParts = [];
      if (state.invertClip) effParts.push('모양 뚫기');
      if (state.strokeEnabled) effParts.push('테두리');
      if (state.shadowEnabled) effParts.push('그림자');
      effSummaryEl.textContent = effParts.length > 0 ? effParts.join(' · ') : '기본 채우기';
    }
    var sizeBgSummaryEl = document.getElementById('sizeBgAccSummary');
    if (sizeBgSummaryEl) {
      var bgName = state.bgMode === 'white' ? '흰색' : state.bgMode === 'black' ? '검정' : state.bgMode === 'custom' ? state.customBgColor : '투명';
      sizeBgSummaryEl.textContent = state.canvasWidth + '×' + state.canvasHeight + ' · ' + bgName;
    }
    var fnHintEl = document.getElementById('fileNameAccHint');
    if (fnHintEl) {
      var fnTrim = state.fileName.trim();
      fnHintEl.textContent = fnTrim ? fnTrim + '.' + (state.exportFormat === 'jpeg' ? 'jpg' : state.exportFormat) : '자동 (날짜·시간)';
    }

    var dimsText = state.canvasWidth.toLocaleString() + ' × ' + state.canvasHeight.toLocaleString() + ' px';
    el.summaryDimsText.textContent = dimsText;
    el.toolbarDims.textContent = dimsText;
    el.summaryQualityPill.textContent =
      state.exportFormat === 'png' ? '무손실 PNG 렌더링' : '100% 고화질 렌더링';

    // 상단 미리보기 툴바 스위치
    var tBtns = el.targetSwitchGroup.querySelectorAll('[data-target-mode]');
    for (var tb = 0; tb < tBtns.length; tb += 1) {
      var m = tBtns[tb].getAttribute('data-target-mode');
      tBtns[tb].classList.toggle('active-text', m === 'text' && state.activeTarget === 'text');
      tBtns[tb].classList.toggle('active-image', m === 'image' && state.activeTarget === 'image');
    }
    el.toggleGuidesBtn.classList.toggle('active', isEffectiveGuidesVisible());

    if (state.fillMode === 'image' && state.clipImage) {
      el.footerHintText.textContent =
        state.activeTarget === 'image'
          ? '캔버스 안·밖(투명 영역) 어디든 드래그해 이미지를 옮기거나 핸들로 크기를 조절하세요. 캔버스 외곽 모서리로 출력 크기도 조절됩니다.'
          : '텍스트를 드래그해 이동하거나 모서리로 글자 크기를 조절하세요. (빈 투명 영역 드래그 시 이미지 이동 · Tab: 전환)';
    } else {
      el.footerHintText.textContent =
        '텍스트를 드래그해 이동하고, 캔버스 외곽 모서리·변 핸들을 드래그해 출력 이미지 크기를 직접 조절할 수 있습니다.';
    }

    syncExportActionsUI();
  }

  function syncExportActionsUI() {
    var fmtLabel = getFormatLabel(state.exportFormat);
    el.headerCopyShortcutLabel.textContent = fmtLabel + ' 복사';
    el.headerSaveShortcutLabel.textContent = fmtLabel + ' 저장';

    el.downloadBtn.disabled = state.downloading;
    el.downloadBtnIcon.innerHTML = state.downloading ? ICONS.loader : ICONS.download;
    el.downloadBtnText.textContent = state.downloading ? '저장 중...' : fmtLabel + ' 저장';
    el.downloadBtnKbd.classList.toggle('hidden', state.downloading);

    el.copyBtn.disabled = state.copying;
    el.copyBtnIcon.innerHTML = state.copying
      ? ICONS.loader
      : state.copiedRecently
        ? ICONS.check
        : ICONS.copy;
    el.copyBtnText.textContent = state.copiedRecently ? '복사됨!' : fmtLabel + ' 복사';
    el.copyBtnKbd.classList.toggle('hidden', state.copying || state.copiedRecently);
  }

  function syncPreviewLayoutAndOverlays() {
    var fitScale = getFitScale();
    var displayScale = getDisplayScale();
    var cssW = Math.max(1, Math.round(state.canvasWidth * displayScale));
    var cssH = Math.max(1, Math.round(state.canvasHeight * displayScale));

    el.zoomFitBtn.classList.toggle('active', state.zoomMode === 'fit');
    el.zoom100Btn.classList.toggle('active', state.zoomMode === 1);
    el.zoomFitLabel.textContent = '맞춤 (' + Math.round(fitScale * 100) + '%)';

    el.previewViewport.classList.toggle('mode-fit', state.zoomMode === 'fit');
    el.previewViewport.classList.toggle('mode-zoom', state.zoomMode !== 'fit');

    el.previewCanvas.style.width = cssW + 'px';
    el.previewCanvas.style.height = cssH + 'px';
    el.previewCanvas.style.imageRendering = displayScale > 1.25 ? 'pixelated' : 'auto';

    // 가이드 비활성화(또는 Space 홀드 미리보기 전환) 시 모든 오버레이 숨김
    if (!isEffectiveGuidesVisible()) {
      el.ghostImageWrap.classList.add('hidden');
      el.imageTransformBox.classList.add('hidden');
      el.textTransformBox.classList.add('hidden');
      el.canvasResizeGroup.classList.add('hidden');
      el.canvasResizeHud.classList.add('hidden');
      el.snapGuideV.classList.add('hidden');
      el.snapGuideH.classList.add('hidden');
      return;
    }

    el.canvasResizeGroup.classList.remove('hidden');
    var isResizingCanvas = dragState.active && dragState.target === 'canvas';
    el.canvasResizeHud.classList.toggle('hidden', !isResizingCanvas);
    if (isResizingCanvas) {
      el.canvasResizeHud.textContent =
        '캔버스 ' + state.canvasWidth.toLocaleString() + ' × ' + state.canvasHeight.toLocaleString() + ' px';
    }

    var cw = state.canvasWidth;
    var ch = state.canvasHeight;

    // 1) 텍스트 박스 위치 동기화
    var tb = state.measuredTextBox;
    el.textTransformBox.classList.remove('hidden');
    el.textTransformBox.classList.toggle('selected', state.activeTarget === 'text');
    el.textTransformBox.style.left = ((tb.x / cw) * 100).toFixed(4) + '%';
    el.textTransformBox.style.top = ((tb.y / ch) * 100).toFixed(4) + '%';
    el.textTransformBox.style.width = ((tb.w / cw) * 100).toFixed(4) + '%';
    el.textTransformBox.style.height = ((tb.h / ch) * 100).toFixed(4) + '%';
    el.textTransformBox.style.transform =
      state.textRotation !== 0 ? 'rotate(' + state.textRotation + 'deg)' : '';
    el.textBoxSizeText.textContent = Math.round(state.fontSize) + 'px';
    el.textBoxBadge.classList.toggle('inside-top', (tb.y / ch) * cssH < 24);

    var textHandles = el.textTransformBox.querySelectorAll('.resize-handle');
    for (var th = 0; th < textHandles.length; th += 1) {
      textHandles[th].classList.toggle('hidden', state.activeTarget !== 'text');
    }

    // 2) 이미지 박스 & 고스트 이미지 위치 동기화
    var showImgBox = state.fillMode === 'image' && Boolean(state.clipImage);
    if (showImgBox) {
      var ixPct = ((state.imgX / cw) * 100).toFixed(4) + '%';
      var iyPct = ((state.imgY / ch) * 100).toFixed(4) + '%';
      var iwPct = ((state.imgW / cw) * 100).toFixed(4) + '%';
      var ihPct = ((state.imgH / ch) * 100).toFixed(4) + '%';

      el.ghostImageWrap.classList.remove('hidden');
      el.ghostImageWrap.classList.toggle('dragging', dragState.active && dragState.target === 'image');
      el.ghostImageWrap.style.left = ixPct;
      el.ghostImageWrap.style.top = iyPct;
      el.ghostImageWrap.style.width = iwPct;
      el.ghostImageWrap.style.height = ihPct;

      el.imageTransformBox.classList.remove('hidden');
      el.imageTransformBox.classList.toggle('selected', state.activeTarget === 'image');
      el.imageTransformBox.style.left = ixPct;
      el.imageTransformBox.style.top = iyPct;
      el.imageTransformBox.style.width = iwPct;
      el.imageTransformBox.style.height = ihPct;
      el.imageBoxDimsText.textContent =
        Math.round(state.imgW) + '×' + Math.round(state.imgH);
      el.imageBoxBadge.classList.toggle('inside-top', (state.imgY / ch) * cssH < 24);

      var imgHandles = el.imageTransformBox.querySelectorAll('.resize-handle');
      for (var ih = 0; ih < imgHandles.length; ih += 1) {
        imgHandles[ih].classList.toggle('hidden', state.activeTarget !== 'image');
      }
    } else {
      el.ghostImageWrap.classList.add('hidden');
      el.imageTransformBox.classList.add('hidden');
    }

    // 3) 중앙 스냅 가이드선 표시
    if (state.snapV !== null) {
      el.snapGuideV.classList.remove('hidden');
      el.snapGuideV.style.left = ((state.snapV / cw) * 100).toFixed(4) + '%';
    } else {
      el.snapGuideV.classList.add('hidden');
    }

    if (state.snapH !== null) {
      el.snapGuideH.classList.remove('hidden');
      el.snapGuideH.style.top = ((state.snapH / ch) * 100).toFixed(4) + '%';
    } else {
      el.snapGuideH.classList.add('hidden');
    }
  }

  function scheduleRender(opts) {
    var options = opts || {};
    if (options.syncControls !== false) {
      syncControlsUI();
    }
    if (rafRenderId !== null) {
      window.cancelAnimationFrame(rafRenderId);
    }
    rafRenderId = window.requestAnimationFrame(function () {
      rafRenderId = null;
      renderSceneToCanvas(el.previewCanvas, getEffectiveBgColor());
      if (state.clipImage) {
        renderThumbPreview();
        renderGhostOverlayCanvas();
      }
      syncPreviewLayoutAndOverlays();
    });
  }

  // ==================== 이미지 업로드 / 샘플 / 폰트 로드 ====================
  function loadHtmlImageFromBlob(blob, fileName) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(blob);
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () {
        if (!img.naturalWidth || !img.naturalHeight) {
          URL.revokeObjectURL(url);
          reject(new Error('유효하지 않은 이미지 해상도입니다: ' + fileName));
          return;
        }
        resolve({ img: img, objectUrl: url });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error('이미지를 불러올 수 없습니다: ' + fileName));
      };
      img.src = url;
    });
  }

  function fitImageToTextBounds() {
    if (!state.clipImage) return;
    var orient = getOrientedImageDims(state.clipImage);
    // 최신 텍스트 박스 계산
    var layout = computeTextLayout(measureCtx);
    var pad = state.strokeEnabled ? state.strokeWidth * 2 : 0;
    var targetW = Math.max(80, layout.w + pad + 24);
    var targetH = Math.max(80, layout.h + pad + 24);
    var scale = Math.max(targetW / orient.width, targetH / orient.height);
    state.imgW = Math.max(20, Math.round(orient.width * scale));
    state.imgH = Math.max(20, Math.round(orient.height * scale));
    state.imgX = Math.round(layout.cx - state.imgW / 2);
    state.imgY = Math.round(layout.cy - state.imgH / 2);
  }

  function fitImageToCanvasBounds() {
    if (!state.clipImage) return;
    var orient = getOrientedImageDims(state.clipImage);
    var scale = Math.max(state.canvasWidth / orient.width, state.canvasHeight / orient.height);
    state.imgW = Math.max(20, Math.round(orient.width * scale));
    state.imgH = Math.max(20, Math.round(orient.height * scale));
    state.imgX = Math.round((state.canvasWidth - state.imgW) / 2);
    state.imgY = Math.round((state.canvasHeight - state.imgH) / 2);
  }

  function resetImageOriginalSize() {
    if (!state.clipImage) return;
    var orient = getOrientedImageDims(state.clipImage);
    state.imgW = orient.width;
    state.imgH = orient.height;
    state.imgX = Math.round(state.textX - state.imgW / 2);
    state.imgY = Math.round(state.textY - state.imgH / 2);
  }

  async function applyUploadedImageFile(file) {
    flushPendingHistory();
    var name = file.name || 'clipboard-image.png';
    var loaded = await loadHtmlImageFromBlob(file, name);
    var newImg = {
      uid: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      name: name,
      objectUrl: loaded.objectUrl,
      element: loaded.img,
      rawWidth: loaded.img.naturalWidth,
      rawHeight: loaded.img.naturalHeight,
      rotation: 0,
      flipX: false,
      flipY: false,
      adjustments: createDefaultAdjustments(),
      editedCanvas: null,
      editedCacheKey: null
    };
    registerClipImageInPool(newImg);
    state.clipImage = newImg;
    el.imgThumbEl.src = loaded.objectUrl;
    el.imgThumbEl.alt = name;

    state.fillMode = 'image';
    state.activeTarget = 'image';
    state.showGuides = true;
    fitImageToTextBounds();
    commitHistory();
    scheduleRender();
  }

  async function loadGeneratedSampleImage() {
    var c = document.createElement('canvas');
    c.width = 1200;
    c.height = 800;
    var gctx = c.getContext('2d');
    var bg = gctx.createLinearGradient(0, 0, 1200, 800);
    bg.addColorStop(0, '#0f172a');
    bg.addColorStop(0.35, '#1e1b4b');
    bg.addColorStop(0.7, '#be185d');
    bg.addColorStop(1, '#f97316');
    gctx.fillStyle = bg;
    gctx.fillRect(0, 0, 1200, 800);

    // 다채로운 보케·오브 광원 아트워크 생성
    var blobs = [
      { x: 260, y: 240, r: 300, c: 'rgba(56, 189, 248, 0.72)' },
      { x: 920, y: 200, r: 340, c: 'rgba(168, 85, 247, 0.70)' },
      { x: 620, y: 540, r: 360, c: 'rgba(251, 146, 60, 0.78)' },
      { x: 320, y: 620, r: 260, c: 'rgba(52, 211, 153, 0.65)' },
      { x: 980, y: 620, r: 280, c: 'rgba(244, 63, 94, 0.68)' }
    ];
    for (var i = 0; i < blobs.length; i += 1) {
      var b = blobs[i];
      var rg = gctx.createRadialGradient(b.x, b.y, 10, b.x, b.y, b.r);
      rg.addColorStop(0, b.c);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      gctx.fillStyle = rg;
      gctx.fillRect(0, 0, 1200, 800);
    }

    // 파도/산 능선 실루엣 디테일
    gctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    gctx.beginPath();
    gctx.moveTo(0, 520);
    for (var wx = 0; wx <= 1200; wx += 40) {
      gctx.lineTo(wx, 490 + Math.sin(wx * 0.008) * 65 + Math.cos(wx * 0.017) * 25);
    }
    gctx.lineTo(1200, 800);
    gctx.lineTo(0, 800);
    gctx.closePath();
    gctx.fill();

    var blob = await canvasToBlobAsync(c, 'image/png');
    var sampleFile = new File([blob], 'sample-artwork.png', { type: 'image/png' });
    await applyUploadedImageFile(sampleFile);
    pushToast('샘플 이미지를 올렸습니다! 캔버스에서 드래그·축소해 보세요.', 'success');
  }

  async function loadCustomFontFile(file) {
    if (typeof FontFace === 'undefined') {
      pushToast('현재 브라우저에서 로컬 폰트 파일 로드를 지원하지 않습니다.', 'error');
      return;
    }
    try {
      var buf = await file.arrayBuffer();
      customFontCount += 1;
      var rawBase = (file.name || 'CustomFont').replace(/\.(ttf|otf|woff2?)$/i, '');
      var familyName = 'UserFont_' + customFontCount + '_' + rawBase.replace(/[^a-zA-Z0-9가-힣_-]/g, '');
      var face = new FontFace(familyName, buf);
      var loadedFace = await face.load();
      document.fonts.add(loadedFace);

      FREE_FONTS.unshift({
        id: familyName,
        label: rawBase.slice(0, 14),
        family: familyName,
        cat: state.fontCategory === 'all' ? 'display' : state.fontCategory,
        tag: '내 폰트'
      });
      state.fontFamily = familyName;
      renderFontGrid();
      commitHistory();
      scheduleRender();
      pushToast('"' + rawBase + '" 폰트를 불러와 적용했습니다.', 'success');
    } catch (err) {
      pushToast('폰트 파일을 읽을 수 없습니다: ' + ((err && err.message) || file.name), 'error');
    }
  }

  async function handleIncomingFiles(fileList) {
    var files = Array.from(fileList || []);
    if (files.length === 0) return;

    for (var i = 0; i < files.length; i += 1) {
      var f = files[i];
      var name = f.name || '';
      if (ACCEPTED_FONT_EXT.test(name)) {
        await loadCustomFontFile(f);
        return;
      }
      if ((f.type && f.type.indexOf('image/') === 0) || ACCEPTED_IMAGE_EXT.test(name)) {
        try {
          await applyUploadedImageFile(f);
          pushToast('이미지를 텍스트에 클리핑했습니다. 드래그해 위치·크기를 조절하세요!', 'success');
        } catch (err) {
          pushToast((err && err.message) || '이미지 로드에 실패했습니다.', 'error');
        }
        return;
      }
    }
    pushToast('지원하는 이미지 또는 폰트(.ttf, .otf, .woff) 파일이 아닙니다.', 'error');
  }

  function handleRemoveClipImage() {
    if (!state.clipImage) return;
    flushPendingHistory();
    state.clipImage = null;
    state.activeTarget = 'text';
    commitHistory();
    scheduleRender();
    pushToast('클리핑 이미지를 비웠습니다. (Ctrl+Z로 복원 가능)', 'info');
  }

  function selectFontFamily(family) {
    if (!family) return;
    flushPendingHistory();
    state.fontFamily = family;
    renderFontGrid();
    commitHistory();
    scheduleRender();

    if (document.fonts && typeof document.fonts.load === 'function') {
      el.fontLoadingBadge.classList.remove('hidden');
      var spec = (state.fontItalic ? 'italic ' : '') + state.fontWeight + ' 64px "' + family + '"';
      document.fonts
        .load(spec, state.text || '한글ABC')
        .then(function () {
          el.fontLoadingBadge.classList.add('hidden');
          scheduleRender();
        })
        .catch(function () {
          el.fontLoadingBadge.classList.add('hidden');
          scheduleRender();
        });
    }
  }

  // ==================== 미리보기 캔버스 드래그 & 리사이즈 인터랙션 ====================
  var dragState = {
    active: false,
    pointerId: null,
    target: null, // 'text' | 'image' | 'canvas'
    mode: null, // 'move' | 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w'
    startClientX: 0,
    startClientY: 0,
    scaleToCanvasX: 1,
    scaleToCanvasY: 1,
    lockedDisplayScale: 1,
    startCanvasW: 1200,
    startCanvasH: 720,
    canvasAspect: 1200 / 720,
    startTextX: 0,
    startTextY: 0,
    startFontSize: 120,
    startRadius: 100,
    startImgRect: null,
    imgAspect: 1
  };

  function clientToCanvasPoint(clientX, clientY) {
    var rect = el.previewCanvas.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return null;
    var scaleX = state.canvasWidth / rect.width;
    var scaleY = state.canvasHeight / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
      scaleX: scaleX,
      scaleY: scaleY
    };
  }

  function isPointInTextBox(cx, cy) {
    var tb = state.measuredTextBox;
    var dx = cx - state.textX;
    var dy = cy - state.textY;
    if (state.textRotation !== 0) {
      var rad = (-state.textRotation * Math.PI) / 180;
      var cos = Math.cos(rad);
      var sin = Math.sin(rad);
      var rx = dx * cos - dy * sin;
      var ry = dx * sin + dy * cos;
      dx = rx;
      dy = ry;
    }
    return Math.abs(dx) <= tb.w / 2 + 8 && Math.abs(dy) <= tb.h / 2 + 8;
  }

  function isPointInImageBox(cx, cy) {
    if (state.fillMode !== 'image' || !state.clipImage) return false;
    return (
      cx >= state.imgX - 6 &&
      cx <= state.imgX + state.imgW + 6 &&
      cy >= state.imgY - 6 &&
      cy <= state.imgY + state.imgH + 6
    );
  }

  function isViewportScrollbarClick(e) {
    if (e.target !== el.previewViewport) return false;
    var vr = el.previewViewport.getBoundingClientRect();
    var relX = e.clientX - vr.left;
    var relY = e.clientY - vr.top;
    return relX > el.previewViewport.clientWidth || relY > el.previewViewport.clientHeight;
  }

  // 미리보기 뷰포트 전체(캔버스 안 + 캔버스 밖 투명 영역 모두 포함)에서 드래그 조작
  el.previewViewport.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 1) return;
    if (isViewportScrollbarClick(e)) return;

    // 확대 모드에서 마우스 휠클릭(가운데 버튼) 또는 Space+드래그 시 뷰포트 스크롤 패닝
    var container = el.previewViewport;
    var canScroll =
      container.scrollWidth > container.clientWidth ||
      container.scrollHeight > container.clientHeight;
    if (canScroll && (e.button === 1 || isSpacePressed)) {
      e.preventDefault();
      panState.active = true;
      panState.startX = e.clientX;
      panState.startY = e.clientY;
      panState.scrollLeft = container.scrollLeft;
      panState.scrollTop = container.scrollTop;
      container.classList.add('dragging-item');
      return;
    }
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    // 배지 클릭 시 대상 즉시 전환
    if (e.target && e.target.closest) {
      if (e.target.closest('#imageBoxBadge') && state.clipImage && state.fillMode === 'image') {
        state.activeTarget = 'image';
        scheduleRender();
        return;
      }
      if (e.target.closest('#textBoxBadge')) {
        state.activeTarget = 'text';
        scheduleRender();
        return;
      }
    }

    var pt = clientToCanvasPoint(e.clientX, e.clientY);
    if (!pt) return;

    flushPendingHistory();

    var canvasHandleEl = e.target && e.target.closest ? e.target.closest('[data-canvas-dir]') : null;
    var handleEl = e.target && e.target.closest ? e.target.closest('.resize-handle') : null;
    var hasActiveImg = state.fillMode === 'image' && Boolean(state.clipImage);
    var chosenTarget = null;
    var chosenMode = 'move';

    if (canvasHandleEl) {
      chosenTarget = 'canvas';
      chosenMode = canvasHandleEl.getAttribute('data-canvas-dir') || 'se';
    } else if (handleEl) {
      chosenTarget = handleEl.getAttribute('data-box');
      chosenMode = handleEl.getAttribute('data-dir') || 'se';
      state.activeTarget = chosenTarget;
    } else {
      var inText = isPointInTextBox(pt.x, pt.y);
      var inImg = isPointInImageBox(pt.x, pt.y);

      if (inText && inImg) {
        chosenTarget = state.activeTarget;
      } else if (inImg) {
        chosenTarget = 'image';
        state.activeTarget = 'image';
      } else if (inText) {
        chosenTarget = 'text';
        state.activeTarget = 'text';
      } else if (hasActiveImg) {
        // 캔버스 밖(투명 영역) 및 빈 배경 어디를 클릭·드래그해도 이미지가 즉시 움직임
        chosenTarget = 'image';
        state.activeTarget = 'image';
      } else {
        chosenTarget = 'text';
        state.activeTarget = 'text';
      }
    }

    e.preventDefault();
    state.showGuides = true;

    dragState.active = true;
    dragState.pointerId = e.pointerId;
    dragState.target = chosenTarget;
    dragState.mode = chosenMode;
    dragState.startClientX = e.clientX;
    dragState.startClientY = e.clientY;
    dragState.scaleToCanvasX = pt.scaleX;
    dragState.scaleToCanvasY = pt.scaleY;
    dragState.lockedDisplayScale = getDisplayScale();
    dragState.startCanvasW = state.canvasWidth;
    dragState.startCanvasH = state.canvasHeight;
    dragState.canvasAspect = state.canvasWidth / Math.max(1, state.canvasHeight);
    dragState.startTextX = state.textX;
    dragState.startTextY = state.textY;
    dragState.startFontSize = state.fontSize;
    dragState.startRadius = Math.max(16, Math.hypot(pt.x - state.textX, pt.y - state.textY));
    dragState.startImgRect = {
      x: state.imgX,
      y: state.imgY,
      w: state.imgW,
      h: state.imgH
    };
    dragState.imgAspect = state.imgW / Math.max(1, state.imgH);

    el.previewViewport.classList.add('dragging-item');
    try {
      el.previewViewport.setPointerCapture(e.pointerId);
    } catch (_) {}

    syncControlsUI();
    syncPreviewLayoutAndOverlays();
  });

  el.previewViewport.addEventListener('pointermove', function (e) {
    if (panState.active) {
      el.previewViewport.scrollLeft = panState.scrollLeft - (e.clientX - panState.startX);
      el.previewViewport.scrollTop = panState.scrollTop - (e.clientY - panState.startY);
      return;
    }
    if (!dragState.active) return;
    if (dragState.pointerId !== null && e.pointerId !== dragState.pointerId) return;

    var pt = clientToCanvasPoint(e.clientX, e.clientY);
    if (!pt) return;

    if (dragState.target === 'canvas') {
      var baseScale = Math.max(0.02, dragState.lockedDisplayScale);
      var cdx = (e.clientX - dragState.startClientX) / baseScale;
      var cdy = (e.clientY - dragState.startClientY) / baseScale;
      var cMode = dragState.mode;
      var minCanvas = 64;
      var startW = dragState.startCanvasW;
      var startH = dragState.startCanvasH;
      var symmetric = Boolean(e.altKey);
      var keepCanvasRatio = state.lockCanvasRatio ? !e.shiftKey : Boolean(e.shiftKey);

      var dLeft = 0;
      var dRight = 0;
      var dTop = 0;
      var dBottom = 0;

      if (cMode.indexOf('w') !== -1) {
        dLeft = -cdx;
        if (symmetric) dRight = -cdx;
      }
      if (cMode.indexOf('e') !== -1) {
        dRight = cdx;
        if (symmetric) dLeft = cdx;
      }
      if (cMode.indexOf('n') !== -1) {
        dTop = -cdy;
        if (symmetric) dBottom = -cdy;
      }
      if (cMode.indexOf('s') !== -1) {
        dBottom = cdy;
        if (symmetric) dTop = cdy;
      }

      var nextW = Math.max(minCanvas, Math.min(MAX_CANVAS_SIDE, Math.round(startW + dLeft + dRight)));
      var nextH = Math.max(minCanvas, Math.min(MAX_CANVAS_SIDE, Math.round(startH + dTop + dBottom)));

      if (keepCanvasRatio && dragState.canvasAspect > 0) {
        if (cMode === 'e' || cMode === 'w') {
          nextH = Math.max(minCanvas, Math.min(MAX_CANVAS_SIDE, Math.round(nextW / dragState.canvasAspect)));
        } else if (cMode === 'n' || cMode === 's') {
          nextW = Math.max(minCanvas, Math.min(MAX_CANVAS_SIDE, Math.round(nextH * dragState.canvasAspect)));
        } else {
          var rScale = ((nextW / startW) + (nextH / startH)) / 2;
          nextW = Math.max(minCanvas, Math.min(MAX_CANVAS_SIDE, Math.round(startW * rScale)));
          nextH = Math.max(minCanvas, Math.min(MAX_CANVAS_SIDE, Math.round(startH * rScale)));
        }
      }

      // 왼쪽/위쪽 가장자리를 당겼을 때 내부 요소가 반대편 기준으로 제자리에 머물도록 보정
      var shiftContentX = 0;
      var shiftContentY = 0;
      if (symmetric) {
        shiftContentX = Math.round((nextW - startW) / 2);
        shiftContentY = Math.round((nextH - startH) / 2);
      } else {
        if (cMode.indexOf('w') !== -1) shiftContentX = nextW - startW;
        else if ((cMode === 'n' || cMode === 's') && keepCanvasRatio) shiftContentX = Math.round((nextW - startW) / 2);

        if (cMode.indexOf('n') !== -1) shiftContentY = nextH - startH;
        else if ((cMode === 'e' || cMode === 'w') && keepCanvasRatio) shiftContentY = Math.round((nextH - startH) / 2);
      }

      state.canvasWidth = nextW;
      state.canvasHeight = nextH;
      state.textX = Math.round(dragState.startTextX + shiftContentX);
      state.textY = Math.round(dragState.startTextY + shiftContentY);
      if (state.clipImage && dragState.startImgRect) {
        state.imgX = Math.round(dragState.startImgRect.x + shiftContentX);
        state.imgY = Math.round(dragState.startImgRect.y + shiftContentY);
      }
      scheduleRender();
      return;
    }

    var dx = (e.clientX - dragState.startClientX) * pt.scaleX;
    var dy = (e.clientY - dragState.startClientY) * pt.scaleY;
    var snapThreshold = 8 * pt.scaleX;
    state.snapV = null;
    state.snapH = null;

    if (dragState.target === 'text') {
      if (dragState.mode === 'move') {
        var nx = dragState.startTextX + dx;
        var ny = dragState.startTextY + dy;

        if (!e.altKey) {
          var midX = state.canvasWidth / 2;
          var midY = state.canvasHeight / 2;
          if (Math.abs(nx - midX) <= snapThreshold) {
            nx = midX;
            state.snapV = midX;
          }
          if (Math.abs(ny - midY) <= snapThreshold) {
            ny = midY;
            state.snapH = midY;
          }
        }

        state.textX = Math.round(nx);
        state.textY = Math.round(ny);
      } else {
        // 텍스트 모서리 핸들 드래그로 글자 크기 직관적 조절
        var curRadius = Math.max(8, Math.hypot(pt.x - state.textX, pt.y - state.textY));
        var ratio = curRadius / dragState.startRadius;
        state.fontSize = Math.max(12, Math.min(2000, Math.round(dragState.startFontSize * ratio)));
      }
      scheduleRender();
      return;
    }

    if (dragState.target === 'image' && state.clipImage) {
      var sr = dragState.startImgRect;
      var mode = dragState.mode;

      if (mode === 'move') {
        var imx = sr.x + dx;
        var imy = sr.y + dy;
        var imgCx = imx + sr.w / 2;
        var imgCy = imy + sr.h / 2;

        if (!e.altKey) {
          // 텍스트 중심 또는 캔버스 중심에 자석 스냅
          var cMidX = state.canvasWidth / 2;
          var cMidY = state.canvasHeight / 2;
          if (Math.abs(imgCx - state.textX) <= snapThreshold) {
            imx = state.textX - sr.w / 2;
            state.snapV = state.textX;
          } else if (Math.abs(imgCx - cMidX) <= snapThreshold) {
            imx = cMidX - sr.w / 2;
            state.snapV = cMidX;
          }

          if (Math.abs(imgCy - state.textY) <= snapThreshold) {
            imy = state.textY - sr.h / 2;
            state.snapH = state.textY;
          } else if (Math.abs(imgCy - cMidY) <= snapThreshold) {
            imy = cMidY - sr.h / 2;
            state.snapH = cMidY;
          }
        }

        state.imgX = Math.round(imx);
        state.imgY = Math.round(imy);
      } else {
        var minSide = 24;
        var left = sr.x;
        var right = sr.x + sr.w;
        var top = sr.y;
        var bottom = sr.y + sr.h;

        var isCorner = mode.length === 2;
        var keepRatio = state.lockImgRatio ? !e.shiftKey : e.shiftKey;

        if (mode.indexOf('w') !== -1) left = Math.min(right - minSide, sr.x + dx);
        if (mode.indexOf('e') !== -1) right = Math.max(left + minSide, sr.x + sr.w + dx);
        if (mode.indexOf('n') !== -1) top = Math.min(bottom - minSide, sr.y + dy);
        if (mode.indexOf('s') !== -1) bottom = Math.max(top + minSide, sr.y + sr.h + dy);

        var nw = right - left;
        var nh = bottom - top;

        if (isCorner && keepRatio && dragState.imgAspect > 0) {
          var scaleW = nw / Math.max(1, sr.w);
          var scaleH = nh / Math.max(1, sr.h);
          var uni = Math.max(minSide / Math.max(1, sr.w), minSide / Math.max(1, sr.h), (scaleW + scaleH) / 2);
          nw = Math.round(sr.w * uni);
          nh = Math.round(sr.h * uni);

          if (mode.indexOf('w') !== -1) left = right - nw;
          else right = left + nw;

          if (mode.indexOf('n') !== -1) top = bottom - nh;
          else bottom = top + nh;
        } else if (!isCorner && state.lockImgRatio && !e.shiftKey && dragState.imgAspect > 0) {
          if (mode === 'e' || mode === 'w') {
            nh = Math.max(minSide, Math.round(nw / dragState.imgAspect));
            var cyMid = sr.y + sr.h / 2;
            top = Math.round(cyMid - nh / 2);
          } else {
            nw = Math.max(minSide, Math.round(nh * dragState.imgAspect));
            var cxMid = sr.x + sr.w / 2;
            left = Math.round(cxMid - nw / 2);
          }
        }

        state.imgX = Math.round(left);
        state.imgY = Math.round(top);
        state.imgW = Math.max(minSide, Math.round(nw));
        state.imgH = Math.max(minSide, Math.round(nh));
      }
      scheduleRender();
    }
  });

  function finishStagePointerDrag(e) {
    if (panState.active) {
      panState.active = false;
      el.previewViewport.classList.remove('dragging-item');
    }
    if (!dragState.active) return;
    if (e && dragState.pointerId !== null && e.pointerId !== undefined && e.pointerId !== dragState.pointerId) {
      return;
    }
    if (e && dragState.pointerId !== null) {
      try {
        el.previewViewport.releasePointerCapture(dragState.pointerId);
      } catch (_) {}
    }
    dragState.active = false;
    dragState.pointerId = null;
    state.snapV = null;
    state.snapH = null;
    el.previewViewport.classList.remove('dragging-item');
    commitHistory();
    syncPreviewLayoutAndOverlays();
  }

  el.previewViewport.addEventListener('pointerup', finishStagePointerDrag);
  el.previewViewport.addEventListener('pointercancel', finishStagePointerDrag);

  // 더블클릭 시 텍스트 <-> 이미지 조작 대상 즉시 전환
  el.previewViewport.addEventListener('dblclick', function (e) {
    if (state.fillMode === 'image' && state.clipImage) {
      e.preventDefault();
      state.activeTarget = state.activeTarget === 'image' ? 'text' : 'image';
      state.showGuides = true;
      scheduleRender();
      pushToast(
        state.activeTarget === 'image'
          ? '이미지 이동·크기 조작으로 전환했습니다.'
          : '텍스트 이동·크기 조작으로 전환했습니다.',
        'info'
      );
    }
  });

  // Alt + 마우스 휠로 미리보기 어디서든 현재 선택된 이미지 또는 텍스트 크기 빠른 조절
  el.previewViewport.addEventListener(
    'wheel',
    function (e) {
      if (!e.altKey) return;
      e.preventDefault();
      var factor = e.deltaY < 0 ? 1.06 : 1 / 1.06;
      if (state.activeTarget === 'image' && state.fillMode === 'image' && state.clipImage) {
        var cx = state.imgX + state.imgW / 2;
        var cy = state.imgY + state.imgH / 2;
        state.imgW = Math.max(24, Math.min(16384, Math.round(state.imgW * factor)));
        state.imgH = Math.max(24, Math.min(16384, Math.round(state.imgH * factor)));
        state.imgX = Math.round(cx - state.imgW / 2);
        state.imgY = Math.round(cy - state.imgH / 2);
      } else {
        state.fontSize = Math.max(12, Math.min(2000, Math.round(state.fontSize * factor)));
      }
      scheduleHistoryCommit(350);
      scheduleRender();
    },
    { passive: false }
  );

  // ==================== 다운로드 & 클립보드 복사 ====================
  async function buildExportBlob(format, encodeMimeOverride) {
    var cw = state.canvasWidth;
    var ch = state.canvasHeight;
    if (cw * ch > MAX_CANVAS_AREA) {
      throw new Error('출력 이미지 해상도가 브라우저 메모리 안전 한계를 초과했습니다.');
    }
    var exportCanvas = document.createElement('canvas');
    renderSceneToCanvas(exportCanvas, getEffectiveBgColor(format));
    var mime = encodeMimeOverride || getFormatMime(format);
    var quality = mime === 'image/png' ? undefined : 1.0;
    var blob = await canvasToBlobAsync(exportCanvas, mime, quality);
    exportCanvas.width = 0;
    exportCanvas.height = 0;
    return blob;
  }

  async function handleDownload(overrideFormat) {
    if (state.downloading) return;
    var targetFormat = overrideFormat || state.exportFormat;
    state.downloading = true;
    syncExportActionsUI();

    try {
      var blob = await buildExportBlob(targetFormat);
      var ext = targetFormat === 'jpeg' ? 'jpg' : targetFormat;
      var nowStamp = formatTimestampFileName(new Date());
      var rawCustom = state.fileName.trim();
      var cleanBase =
        rawCustom.replace(/[\\/:*?"<>|]+/g, '_').replace(/\.(png|jpe?g|webp)$/i, '') || nowStamp;
      var downloadName = cleanBase + '.' + ext;

      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 10000);

      pushToast(
        downloadName +
          ' 저장 완료 · ' +
          state.canvasWidth.toLocaleString() +
          '×' +
          state.canvasHeight.toLocaleString() +
          ' (' +
          formatBytes(blob.size) +
          ')',
        'success'
      );
    } catch (err) {
      pushToast((err && err.message) || '다운로드 중 오류가 발생했습니다.', 'error');
    } finally {
      state.downloading = false;
      syncExportActionsUI();
    }
  }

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

  async function handleCopyClipboard(overrideFormat) {
    if (state.copying) return;
    if (
      typeof ClipboardItem === 'undefined' ||
      !navigator.clipboard ||
      !navigator.clipboard.write
    ) {
      pushToast('현재 브라우저 환경에서는 이미지 클립보드 복사를 지원하지 않습니다.', 'error');
      return;
    }

    var targetFormat = overrideFormat || state.exportFormat;
    var targetMime = getFormatMime(targetFormat);
    var fmtLabel = getFormatLabel(targetFormat);
    var canWriteMime =
      targetMime === 'image/png' ||
      (typeof ClipboardItem.supports === 'function' ? ClipboardItem.supports(targetMime) : true);

    state.copying = true;
    syncExportActionsUI();

    try {
      if (canWriteMime) {
        try {
          await writeBlobToClipboard(targetMime, buildExportBlob(targetFormat));
        } catch (e1) {
          if (targetMime === 'image/png') throw e1;
          await writeBlobToClipboard('image/png', buildExportBlob(targetFormat, 'image/png'));
        }
      } else {
        await writeBlobToClipboard('image/png', buildExportBlob(targetFormat, 'image/png'));
      }

      state.copiedRecently = true;
      if (copiedTimerId) window.clearTimeout(copiedTimerId);
      copiedTimerId = window.setTimeout(function () {
        state.copiedRecently = false;
        syncExportActionsUI();
      }, 2000);

      pushToast(fmtLabel + ' 클리핑 이미지가 클립보드에 복사되었습니다.', 'success');
    } catch (err) {
      pushToast((err && err.message) || '클립보드 복사에 실패했습니다.', 'error');
    } finally {
      state.copying = false;
      syncExportActionsUI();
    }
  }

  // ==================== 컨트롤 이벤트 바인딩 ====================
  el.wideToggleBtn.addEventListener('click', function () {
    state.wideMode = !state.wideMode;
    syncWideUI();
  });

  el.themeToggleBtn.addEventListener('click', function () {
    state.darkMode = !state.darkMode;
    syncThemeUI();
  });

  el.undoBtn.addEventListener('click', handleUndo);
  el.redoBtn.addEventListener('click', handleRedo);

  // 모든 슬라이더·컬러피커 조작 완료(change) 시 1단계 실행 취소 히스토리 자동 커밋
  el.appRoot.addEventListener('change', function (e) {
    var t = e.target;
    if (!(t instanceof HTMLInputElement)) return;
    if (t === el.imageFileInput || t === el.fontFileInput || t === el.fileNameInput) return;
    var type = (t.type || '').toLowerCase();
    if (type === 'range' || type === 'color' || type === 'number') {
      commitHistory();
    }
  });

  el.textInput.addEventListener('input', function (e) {
    state.text = e.target.value;
    scheduleHistoryCommit(400);
    scheduleRender();
  });

  el.textInput.addEventListener('blur', flushPendingHistory);

  el.centerTextBtn.addEventListener('click', function () {
    flushPendingHistory();
    var dx = Math.round(state.canvasWidth / 2) - state.textX;
    var dy = Math.round(state.canvasHeight / 2) - state.textY;
    state.textX = Math.round(state.canvasWidth / 2);
    state.textY = Math.round(state.canvasHeight / 2);
    if (state.clipImage && (dx !== 0 || dy !== 0)) {
      state.imgX += dx;
      state.imgY += dy;
    }
    commitHistory();
    scheduleRender();
    pushToast('텍스트를 캔버스 정중앙에 배치했습니다.', 'info');
  });

  el.uploadFontBtn.addEventListener('click', function () {
    el.fontFileInput.value = '';
    el.fontFileInput.click();
  });

  el.fontFileInput.addEventListener('change', function (e) {
    if (e.target.files && e.target.files[0]) {
      loadCustomFontFile(e.target.files[0]);
    }
  });

  el.fontCategoryBar.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-font-cat]');
    if (!btn) return;
    var cat = btn.getAttribute('data-font-cat');
    if (cat && cat !== state.fontCategory) {
      state.fontCategory = cat;
      renderFontGrid();
    }
  });

  el.fontGrid.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-font-family]');
    if (!chip) return;
    selectFontFamily(chip.getAttribute('data-font-family'));
  });

  el.fontSizeSlider.addEventListener('input', function (e) {
    state.fontSize = Number(e.target.value) || 148;
    scheduleRender();
  });

  el.fontSizeInput.addEventListener('input', function (e) {
    var v = Math.max(8, Math.min(2000, Number(e.target.value) || 8));
    state.fontSize = v;
    scheduleHistoryCommit(400);
    scheduleRender();
  });

  el.fontSizeInput.addEventListener('blur', function () {
    el.fontSizeInput.value = String(Math.round(state.fontSize));
  });

  el.fontWeightGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-weight]');
    if (!btn) return;
    state.fontWeight = btn.getAttribute('data-weight') || '900';
    selectFontFamily(state.fontFamily);
  });

  el.italicToggleBtn.addEventListener('click', function () {
    state.fontItalic = !state.fontItalic;
    selectFontFamily(state.fontFamily);
  });

  el.textAlignGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-align]');
    if (!btn) return;
    flushPendingHistory();
    state.textAlign = btn.getAttribute('data-align') || 'center';
    commitHistory();
    scheduleRender();
  });

  el.letterSpacingSlider.addEventListener('input', function (e) {
    state.letterSpacing = Number(e.target.value) || 0;
    scheduleRender();
  });

  el.lineHeightSlider.addEventListener('input', function (e) {
    state.lineHeight = Number(e.target.value) || 1.15;
    scheduleRender();
  });

  el.textRotationSlider.addEventListener('input', function (e) {
    state.textRotation = Number(e.target.value) || 0;
    scheduleRender();
  });

  document.addEventListener('click', function (e) {
    var typoReset = e.target.closest('button[data-typo-reset]');
    if (typoReset) {
      flushPendingHistory();
      var key = typoReset.getAttribute('data-typo-reset');
      if (key === 'letterSpacing') state.letterSpacing = 0;
      else if (key === 'lineHeight') state.lineHeight = 1.15;
      else if (key === 'textRotation') state.textRotation = 0;
      commitHistory();
      scheduleRender();
    }
  });

  document.addEventListener('dblclick', function (e) {
    var typoLabel = e.target.closest('.adj-label[data-typo-reset]');
    if (typoLabel) {
      flushPendingHistory();
      var key = typoLabel.getAttribute('data-typo-reset');
      if (key === 'fontSize') state.fontSize = 148;
      else if (key === 'letterSpacing') state.letterSpacing = 0;
      else if (key === 'lineHeight') state.lineHeight = 1.15;
      else if (key === 'textRotation') state.textRotation = 0;
      commitHistory();
      scheduleRender();
    }
  });

  // 채우기 모드 전환
  el.fillModeTabs.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-fill-mode]');
    if (!btn) return;
    var mode = btn.getAttribute('data-fill-mode');
    if (mode && mode !== state.fillMode) {
      flushPendingHistory();
      state.fillMode = mode;
      if (mode === 'image' && state.clipImage) {
        state.activeTarget = 'image';
      } else {
        state.activeTarget = 'text';
      }
      commitHistory();
      scheduleRender();
    }
  });

  function openImagePicker() {
    el.imageFileInput.value = '';
    el.imageFileInput.click();
  }

  el.addZoneBtn.addEventListener('click', openImagePicker);
  el.replaceImgBtn.addEventListener('click', openImagePicker);
  el.removeImgBtn.addEventListener('click', handleRemoveClipImage);
  el.loadSampleImgBtn.addEventListener('click', loadGeneratedSampleImage);

  el.imageFileInput.addEventListener('change', function (e) {
    if (e.target.files && e.target.files.length > 0) {
      handleIncomingFiles(e.target.files);
    }
  });

  // 이미지 회전·반전·배율·보정
  function normalizeImgTransform(img) {
    img.rotation = ((img.rotation % 360) + 360) % 360;
    if (img.flipX && img.flipY) {
      img.flipX = false;
      img.flipY = false;
      img.rotation = (img.rotation + 180) % 360;
    }
  }

  el.imgFlipXBtn.addEventListener('click', function () {
    if (!state.clipImage) return;
    flushPendingHistory();
    state.clipImage.flipX = !state.clipImage.flipX;
    normalizeImgTransform(state.clipImage);
    commitHistory();
    scheduleRender();
  });

  el.imgFlipYBtn.addEventListener('click', function () {
    if (!state.clipImage) return;
    flushPendingHistory();
    state.clipImage.flipY = !state.clipImage.flipY;
    normalizeImgTransform(state.clipImage);
    commitHistory();
    scheduleRender();
  });

  el.imgRotateBtn.addEventListener('click', function () {
    var img = state.clipImage;
    if (!img) return;
    flushPendingHistory();
    var prevFlipX = img.flipX;
    img.rotation = (img.rotation + 90) % 360;
    img.flipX = img.flipY;
    img.flipY = prevFlipX;
    normalizeImgTransform(img);

    // 중심을 유지하면서 가로·세로 박스 크기 스왑
    var cx = state.imgX + state.imgW / 2;
    var cy = state.imgY + state.imgH / 2;
    var oldW = state.imgW;
    state.imgW = state.imgH;
    state.imgH = oldW;
    state.imgX = Math.round(cx - state.imgW / 2);
    state.imgY = Math.round(cy - state.imgH / 2);
    commitHistory();
    scheduleRender();
  });

  el.toggleAdjustPanelBtn.addEventListener('click', function () {
    state.adjustPanelOpen = !state.adjustPanelOpen;
    syncControlsUI();
  });

  el.lockImgRatioBtn.addEventListener('click', function () {
    state.lockImgRatio = !state.lockImgRatio;
    syncControlsUI();
  });

  el.fitImgToTextBtn.addEventListener('click', function () {
    flushPendingHistory();
    fitImageToTextBounds();
    state.activeTarget = 'image';
    commitHistory();
    scheduleRender();
  });

  el.fitImgToCanvasBtn.addEventListener('click', function () {
    flushPendingHistory();
    fitImageToCanvasBounds();
    state.activeTarget = 'image';
    commitHistory();
    scheduleRender();
  });

  el.resetImgOriginalBtn.addEventListener('click', function () {
    flushPendingHistory();
    resetImageOriginalSize();
    state.activeTarget = 'image';
    commitHistory();
    scheduleRender();
  });

  function setImgScalePercent(pct) {
    if (!state.clipImage) return;
    var orient = getOrientedImageDims(state.clipImage);
    var cx = state.imgX + state.imgW / 2;
    var cy = state.imgY + state.imgH / 2;
    var ratio = Math.max(0.05, pct / 100);
    state.imgW = Math.max(20, Math.round(orient.width * ratio));
    state.imgH = Math.max(20, Math.round(orient.height * ratio));
    state.imgX = Math.round(cx - state.imgW / 2);
    state.imgY = Math.round(cy - state.imgH / 2);
    scheduleRender();
  }

  el.imgScaleSlider.addEventListener('input', function (e) {
    setImgScalePercent(Number(e.target.value) || 100);
  });

  el.imgScaleValBtn.addEventListener('click', function () {
    flushPendingHistory();
    setImgScalePercent(100);
    commitHistory();
  });

  el.imgScaleResetLabel.addEventListener('dblclick', function () {
    flushPendingHistory();
    fitImageToTextBounds();
    commitHistory();
    scheduleRender();
  });

  el.imgOverlayAlphaSlider.addEventListener('input', function (e) {
    state.imgOverlayAlpha = Number(e.target.value) || 0;
    scheduleRender();
  });

  el.imgOverlayColorPicker.addEventListener('input', function (e) {
    state.imgOverlayColor = normalizeHexColor(e.target.value, '#3B82F6');
    if (state.imgOverlayAlpha === 0) state.imgOverlayAlpha = 35;
    scheduleRender();
  });

  el.imgOverlayResetLabel.addEventListener('dblclick', function () {
    flushPendingHistory();
    state.imgOverlayAlpha = 0;
    commitHistory();
    scheduleRender();
  });

  el.imgBaseFillToggleBtn.addEventListener('click', function () {
    flushPendingHistory();
    state.imgBaseFillEnabled = !state.imgBaseFillEnabled;
    commitHistory();
    scheduleRender();
  });

  el.imgBaseColorPicker.addEventListener('input', function (e) {
    state.imgBaseColor = normalizeHexColor(e.target.value, '#18181B');
    scheduleRender();
  });

  // 이미지 보정 컨트롤 이벤트
  el.filterToggleGrid.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-filter-key]');
    if (!btn || !state.clipImage) return;
    flushPendingHistory();
    var key = btn.getAttribute('data-filter-key');
    state.clipImage.adjustments[key] = !state.clipImage.adjustments[key];
    commitHistory();
    scheduleRender();
  });

  el.adjSlidersContainer.addEventListener('input', function (e) {
    var slider = e.target.closest('input[data-adj-key]');
    if (!slider || !state.clipImage) return;
    var key = slider.getAttribute('data-adj-key');
    state.clipImage.adjustments[key] = Number(slider.value) || 0;
    scheduleRender();
  });

  el.adjSlidersContainer.addEventListener('click', function (e) {
    var valBtn = e.target.closest('button[data-adj-reset]');
    if (!valBtn || !state.clipImage) return;
    var key = valBtn.getAttribute('data-adj-reset');
    if (state.clipImage.adjustments[key] !== 0) {
      flushPendingHistory();
      state.clipImage.adjustments[key] = 0;
      commitHistory();
      scheduleRender();
    }
  });

  el.adjSlidersContainer.addEventListener('dblclick', function (e) {
    var lbl = e.target.closest('.adj-label[data-adj-reset]');
    if (!lbl || !state.clipImage) return;
    flushPendingHistory();
    var key = lbl.getAttribute('data-adj-reset');
    state.clipImage.adjustments[key] = 0;
    commitHistory();
    scheduleRender();
  });

  el.resetAdjustBtn.addEventListener('click', function () {
    if (!state.clipImage) return;
    flushPendingHistory();
    state.clipImage.adjustments = createDefaultAdjustments();
    commitHistory();
    scheduleRender();
    pushToast('이미지 보정값을 초기화했습니다.', 'info');
  });

  // 단색 & 그라데이션 컨트롤
  el.solidColorPicker.addEventListener('input', function (e) {
    state.solidColor = normalizeHexColor(e.target.value, state.solidColor);
    scheduleRender();
  });

  el.solidColorText.addEventListener('input', function (e) {
    if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
      state.solidColor = normalizeHexColor(e.target.value, state.solidColor);
      scheduleRender();
    }
  });

  el.solidColorText.addEventListener('blur', function (e) {
    state.solidColor = normalizeHexColor(e.target.value, state.solidColor);
    commitHistory();
    scheduleRender();
  });

  el.solidSwatchGrid.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-solid-swatch]');
    if (!chip) return;
    flushPendingHistory();
    state.solidColor = chip.getAttribute('data-solid-swatch');
    commitHistory();
    scheduleRender();
  });

  el.gradTypeGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-grad-type]');
    if (!btn) return;
    flushPendingHistory();
    state.gradType = btn.getAttribute('data-grad-type');
    commitHistory();
    scheduleRender();
  });

  el.swapGradColorsBtn.addEventListener('click', function () {
    flushPendingHistory();
    var tmp = state.gradColor1;
    state.gradColor1 = state.gradColor2;
    state.gradColor2 = tmp;
    commitHistory();
    scheduleRender();
  });

  el.gradColor1Picker.addEventListener('input', function (e) {
    state.gradColor1 = normalizeHexColor(e.target.value, state.gradColor1);
    scheduleRender();
  });
  el.gradColor1Text.addEventListener('input', function (e) {
    if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
      state.gradColor1 = normalizeHexColor(e.target.value, state.gradColor1);
      scheduleRender();
    }
  });
  el.gradColor1Text.addEventListener('blur', function (e) {
    state.gradColor1 = normalizeHexColor(e.target.value, state.gradColor1);
    commitHistory();
    scheduleRender();
  });

  el.gradColor2Picker.addEventListener('input', function (e) {
    state.gradColor2 = normalizeHexColor(e.target.value, state.gradColor2);
    scheduleRender();
  });
  el.gradColor2Text.addEventListener('input', function (e) {
    if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
      state.gradColor2 = normalizeHexColor(e.target.value, state.gradColor2);
      scheduleRender();
    }
  });
  el.gradColor2Text.addEventListener('blur', function (e) {
    state.gradColor2 = normalizeHexColor(e.target.value, state.gradColor2);
    commitHistory();
    scheduleRender();
  });

  el.gradAngleSlider.addEventListener('input', function (e) {
    state.gradAngle = Number(e.target.value) || 0;
    scheduleRender();
  });
  el.gradAngleValBtn.addEventListener('click', function () {
    flushPendingHistory();
    state.gradAngle = 135;
    commitHistory();
    scheduleRender();
  });
  el.gradAngleReset.addEventListener('dblclick', function () {
    flushPendingHistory();
    state.gradAngle = 135;
    commitHistory();
    scheduleRender();
  });

  el.gradSwatchGrid.addEventListener('click', function (e) {
    var chip = e.target.closest('[data-grad-idx]');
    if (!chip) return;
    var gp = GRADIENT_PRESETS[Number(chip.getAttribute('data-grad-idx'))];
    if (gp) {
      flushPendingHistory();
      state.gradColor1 = gp.c1;
      state.gradColor2 = gp.c2;
      state.gradAngle = gp.angle;
      commitHistory();
      scheduleRender();
    }
  });

  // 반전 · 외곽선 · 그림자 이벤트
  el.invertClipGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-invert-clip]');
    if (!btn) return;
    var nextInvert = btn.getAttribute('data-invert-clip') === '1';
    if (nextInvert !== state.invertClip) {
      flushPendingHistory();
      state.invertClip = nextInvert;
      commitHistory();
      scheduleRender();
    }
  });

  el.strokeToggleBtn.addEventListener('click', function () {
    flushPendingHistory();
    state.strokeEnabled = !state.strokeEnabled;
    commitHistory();
    scheduleRender();
  });

  el.strokeModeGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-stroke-mode]');
    if (!btn) return;
    flushPendingHistory();
    state.strokeMode = btn.getAttribute('data-stroke-mode');
    commitHistory();
    scheduleRender();
  });

  el.strokeWidthSlider.addEventListener('input', function (e) {
    state.strokeWidth = Number(e.target.value) || 1;
    scheduleRender();
  });

  el.strokeJoinGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-join]');
    if (!btn) return;
    flushPendingHistory();
    state.strokeJoin = btn.getAttribute('data-join');
    commitHistory();
    scheduleRender();
  });

  el.strokeColorPicker.addEventListener('input', function (e) {
    state.strokeColor = normalizeHexColor(e.target.value, state.strokeColor);
    scheduleRender();
  });
  el.strokeColorText.addEventListener('input', function (e) {
    if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
      state.strokeColor = normalizeHexColor(e.target.value, state.strokeColor);
      scheduleRender();
    }
  });
  el.strokeColorText.addEventListener('blur', function (e) {
    state.strokeColor = normalizeHexColor(e.target.value, state.strokeColor);
    commitHistory();
    scheduleRender();
  });

  el.shadowToggleBtn.addEventListener('click', function () {
    flushPendingHistory();
    state.shadowEnabled = !state.shadowEnabled;
    commitHistory();
    scheduleRender();
  });

  el.shadowPresetGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-sh-preset]');
    if (!btn) return;
    flushPendingHistory();
    var p = btn.getAttribute('data-sh-preset');
    if (p === 'soft') {
      state.shadowColor = '#000000';
      state.shadowOpacity = 35;
      state.shadowBlur = 22;
      state.shadowX = 0;
      state.shadowY = 12;
    } else if (p === 'hard') {
      state.shadowColor = '#18181B';
      state.shadowOpacity = 90;
      state.shadowBlur = 0;
      state.shadowX = 10;
      state.shadowY = 10;
    } else if (p === 'glow') {
      state.shadowColor = '#3B82F6';
      state.shadowOpacity = 85;
      state.shadowBlur = 36;
      state.shadowX = 0;
      state.shadowY = 0;
    }
    commitHistory();
    scheduleRender();
  });

  el.shadowColorPicker.addEventListener('input', function (e) {
    state.shadowColor = normalizeHexColor(e.target.value, state.shadowColor);
    scheduleRender();
  });
  el.shadowColorText.addEventListener('input', function (e) {
    if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
      state.shadowColor = normalizeHexColor(e.target.value, state.shadowColor);
      scheduleRender();
    }
  });
  el.shadowColorText.addEventListener('blur', function (e) {
    state.shadowColor = normalizeHexColor(e.target.value, state.shadowColor);
    commitHistory();
    scheduleRender();
  });

  el.shadowOpacitySlider.addEventListener('input', function (e) {
    state.shadowOpacity = Number(e.target.value) || 0;
    scheduleRender();
  });
  el.shadowBlurSlider.addEventListener('input', function (e) {
    state.shadowBlur = Number(e.target.value) || 0;
    scheduleRender();
  });
  el.shadowXSlider.addEventListener('input', function (e) {
    state.shadowX = Number(e.target.value) || 0;
    scheduleRender();
  });
  el.shadowYSlider.addEventListener('input', function (e) {
    state.shadowY = Number(e.target.value) || 0;
    scheduleRender();
  });

  el.shadowBody.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-sh-reset]');
    if (!btn) return;
    flushPendingHistory();
    var key = btn.getAttribute('data-sh-reset');
    state[key] = 0;
    commitHistory();
    scheduleRender();
  });

  el.shadowBody.addEventListener('dblclick', function (e) {
    var lbl = e.target.closest('.adj-label[data-sh-reset]');
    if (!lbl) return;
    flushPendingHistory();
    var key = lbl.getAttribute('data-sh-reset');
    state[key] = 0;
    commitHistory();
    scheduleRender();
  });

  // 캔버스 해상도 직접 변경 (텍스트·이미지 상대 중심 위치 보존)
  function updateCanvasDimensions(nextW, nextH) {
    var w = Math.max(32, Math.min(MAX_CANVAS_SIDE, Math.round(nextW || state.canvasWidth)));
    var h = Math.max(32, Math.min(MAX_CANVAS_SIDE, Math.round(nextH || state.canvasHeight)));
    if (w === state.canvasWidth && h === state.canvasHeight) return;

    var oldCenterX = state.canvasWidth / 2;
    var oldCenterY = state.canvasHeight / 2;
    var newCenterX = w / 2;
    var newCenterY = h / 2;
    var shiftX = Math.round(newCenterX - oldCenterX);
    var shiftY = Math.round(newCenterY - oldCenterY);

    state.canvasWidth = w;
    state.canvasHeight = h;
    state.textX += shiftX;
    state.textY += shiftY;
    if (state.clipImage) {
      state.imgX += shiftX;
      state.imgY += shiftY;
    }
    scheduleRender();
  }

  el.lockCanvasRatioBtn.addEventListener('click', function () {
    state.lockCanvasRatio = !state.lockCanvasRatio;
    if (state.lockCanvasRatio) {
      state.canvasAspect = state.canvasWidth / Math.max(1, state.canvasHeight);
    }
    syncControlsUI();
  });

  el.canvasWidthInput.addEventListener('change', function (e) {
    var nw = Math.max(32, Math.min(MAX_CANVAS_SIDE, Number(e.target.value) || 1200));
    var nh = state.lockCanvasRatio
      ? Math.max(32, Math.min(MAX_CANVAS_SIDE, Math.round(nw / state.canvasAspect)))
      : state.canvasHeight;
    updateCanvasDimensions(nw, nh);
  });

  el.canvasHeightInput.addEventListener('change', function (e) {
    var nh = Math.max(32, Math.min(MAX_CANVAS_SIDE, Number(e.target.value) || 720));
    var nw = state.lockCanvasRatio
      ? Math.max(32, Math.min(MAX_CANVAS_SIDE, Math.round(nh * state.canvasAspect)))
      : state.canvasWidth;
    updateCanvasDimensions(nw, nh);
  });

  el.canvasSizePresets.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-size-preset]');
    if (!btn) return;
    flushPendingHistory();
    var preset = btn.getAttribute('data-size-preset');

    if (preset === 'fit-text') {
      var layout = computeTextLayout(measureCtx);
      var rad = (Math.abs(state.textRotation) * Math.PI) / 180;
      var rotW = Math.abs(layout.w * Math.cos(rad)) + Math.abs(layout.h * Math.sin(rad));
      var rotH = Math.abs(layout.w * Math.sin(rad)) + Math.abs(layout.h * Math.cos(rad));
      var strokePad = state.strokeEnabled ? state.strokeWidth * 2 : 0;
      var shadowPadX = state.shadowEnabled ? Math.abs(state.shadowX) + state.shadowBlur * 1.5 : 0;
      var shadowPadY = state.shadowEnabled ? Math.abs(state.shadowY) + state.shadowBlur * 1.5 : 0;
      var margin = 80;

      var targetW = Math.max(120, Math.round(rotW + strokePad + shadowPadX * 2 + margin));
      var targetH = Math.max(120, Math.round(rotH + strokePad + shadowPadY * 2 + margin));

      var relImgDx = state.imgX - state.textX;
      var relImgDy = state.imgY - state.textY;
      state.canvasWidth = Math.min(MAX_CANVAS_SIDE, targetW);
      state.canvasHeight = Math.min(MAX_CANVAS_SIDE, targetH);
      state.textX = Math.round(state.canvasWidth / 2);
      state.textY = Math.round(state.canvasHeight / 2);
      if (state.clipImage) {
        state.imgX = state.textX + relImgDx;
        state.imgY = state.textY + relImgDy;
      }
      state.canvasAspect = state.canvasWidth / state.canvasHeight;
      commitHistory();
      scheduleRender();
      pushToast('텍스트 크기에 맞춰 이미지 해상도를 조절했습니다.', 'info');
      return;
    }

    if (preset === 'fit-image' && state.clipImage) {
      var orient = getOrientedImageDims(state.clipImage);
      state.canvasWidth = Math.min(MAX_CANVAS_SIDE, orient.width);
      state.canvasHeight = Math.min(MAX_CANVAS_SIDE, orient.height);
      state.textX = Math.round(state.canvasWidth / 2);
      state.textY = Math.round(state.canvasHeight / 2);
      state.imgX = 0;
      state.imgY = 0;
      state.imgW = state.canvasWidth;
      state.imgH = state.canvasHeight;
      state.canvasAspect = state.canvasWidth / state.canvasHeight;
      commitHistory();
      scheduleRender();
      pushToast('업로드한 이미지 원본 해상도로 맞췄습니다.', 'info');
      return;
    }

    var parts = preset.split('x');
    if (parts.length === 2) {
      var pw = Number(parts[0]);
      var ph = Number(parts[1]);
      if (pw > 0 && ph > 0) {
        state.canvasAspect = pw / ph;
        updateCanvasDimensions(pw, ph);
        commitHistory();
      }
    }
  });

  // 배경 및 저장 포맷
  el.bgModeGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-bg]');
    if (!btn) return;
    flushPendingHistory();
    state.bgMode = btn.getAttribute('data-bg');
    commitHistory();
    scheduleRender();
  });

  el.customBgColorPicker.addEventListener('input', function (e) {
    state.customBgColor = normalizeHexColor(e.target.value, state.customBgColor);
    scheduleRender();
  });
  el.customBgColorText.addEventListener('input', function (e) {
    if (/^#?[0-9a-fA-F]{6}$/.test(e.target.value.trim())) {
      state.customBgColor = normalizeHexColor(e.target.value, state.customBgColor);
      scheduleRender();
    }
  });
  el.customBgColorText.addEventListener('blur', function (e) {
    state.customBgColor = normalizeHexColor(e.target.value, state.customBgColor);
    commitHistory();
    scheduleRender();
  });

  el.formatGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-format]');
    if (!btn) return;
    state.exportFormat = btn.getAttribute('data-format');
    scheduleRender();
  });

  el.fileNameInput.addEventListener('input', function (e) {
    state.fileName = e.target.value;
    var fnHintEl = document.getElementById('fileNameAccHint');
    if (fnHintEl) {
      var fnTrim = state.fileName.trim();
      fnHintEl.textContent = fnTrim ? fnTrim + '.' + (state.exportFormat === 'jpeg' ? 'jpg' : state.exportFormat) : '자동 (날짜·시간)';
    }
  });

  el.downloadBtn.addEventListener('click', function () {
    handleDownload();
  });

  el.copyBtn.addEventListener('click', function () {
    handleCopyClipboard();
  });

  // 미리보기 상단 툴바 이벤트
  el.targetSwitchGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-target-mode]');
    if (!btn || btn.disabled) return;
    state.activeTarget = btn.getAttribute('data-target-mode');
    state.showGuides = true;
    scheduleRender();
  });

  el.toggleGuidesBtn.addEventListener('click', function () {
    state.showGuides = !state.showGuides;
    scheduleRender();
  });

  el.backdropGroup.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-backdrop]');
    if (!btn) return;
    state.previewBackdrop = btn.getAttribute('data-backdrop');
    syncPreviewSurfaceUI();
  });

  el.zoomFitBtn.addEventListener('click', function () {
    state.zoomMode = 'fit';
    syncPreviewLayoutAndOverlays();
  });

  el.zoom100Btn.addEventListener('click', function () {
    state.zoomMode = 1;
    syncPreviewLayoutAndOverlays();
  });

  el.zoomOutBtn.addEventListener('click', function () {
    var steps = [0.25, 0.5, 0.75, 1, 1.5, 2];
    var cur = getDisplayScale();
    var prev = 0.25;
    for (var i = steps.length - 1; i >= 0; i -= 1) {
      if (steps[i] < cur - 0.01) {
        prev = steps[i];
        break;
      }
    }
    state.zoomMode = prev;
    syncPreviewLayoutAndOverlays();
  });

  el.zoomInBtn.addEventListener('click', function () {
    var steps = [0.25, 0.5, 0.75, 1, 1.5, 2];
    var cur = getDisplayScale();
    var next = 2;
    for (var i = 0; i < steps.length; i += 1) {
      if (steps[i] > cur + 0.01) {
        next = steps[i];
        break;
      }
    }
    state.zoomMode = next;
    syncPreviewLayoutAndOverlays();
  });

  // ==================== 드래그 앤 드롭 & Ctrl+V 붙여넣기 & 단축키 ====================
  function syncDropOverlayUI() {
    var showWin = state.isWindowDragging && !state.isAddZoneDragOver;
    el.windowDropOverlay.classList.toggle('hidden', !showWin);
    el.addZoneBtn.classList.toggle('drag-over', state.isAddZoneDragOver);
  }

  el.addZoneBtn.addEventListener('dragover', function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    e.stopPropagation();
    if (!state.isAddZoneDragOver) {
      state.isAddZoneDragOver = true;
      syncDropOverlayUI();
    }
  });

  el.addZoneBtn.addEventListener('dragleave', function (e) {
    e.stopPropagation();
    if (e.relatedTarget && el.addZoneBtn.contains(e.relatedTarget)) return;
    state.isAddZoneDragOver = false;
    syncDropOverlayUI();
  });

  el.addZoneBtn.addEventListener('drop', function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    e.stopPropagation();
    dragDepth = 0;
    state.isWindowDragging = false;
    state.isAddZoneDragOver = false;
    syncDropOverlayUI();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleIncomingFiles(e.dataTransfer.files);
    }
  });

  el.appRoot.addEventListener('dragenter', function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth += 1;
    state.isWindowDragging = true;
    syncDropOverlayUI();
  });

  el.appRoot.addEventListener('dragover', function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  });

  el.appRoot.addEventListener('dragleave', function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) {
      state.isWindowDragging = false;
      state.isAddZoneDragOver = false;
      syncDropOverlayUI();
    }
  });

  el.appRoot.addEventListener('drop', function (e) {
    if (!hasFilePayload(e)) return;
    e.preventDefault();
    dragDepth = 0;
    state.isWindowDragging = false;
    state.isAddZoneDragOver = false;
    syncDropOverlayUI();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleIncomingFiles(e.dataTransfer.files);
    }
  });

  // Ctrl+V 클립보드 이미지 붙여넣기
  window.addEventListener('paste', function (e) {
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;

    for (var i = 0; i < items.length; i += 1) {
      var item = items[i];
      if (item.kind === 'file' && item.type && item.type.indexOf('image/') === 0) {
        var file = item.getAsFile();
        if (file) {
          e.preventDefault();
          applyUploadedImageFile(file).then(function () {
            pushToast('클립보드 이미지를 텍스트에 클리핑했습니다!', 'success');
          });
          return;
        }
      }
    }
  });

  function setSpacePreviewHold(held) {
    if (isSpacePressed === held) return;
    isSpacePressed = held;
    if (state.clipImage) {
      renderGhostOverlayCanvas();
    }
    syncControlsUI();
    syncPreviewLayoutAndOverlays();
  }

  window.addEventListener('keydown', function (e) {
    if (e.isComposing) return;
    if (!el.navConfirmModal.classList.contains('hidden')) return;

    var activeEl = document.activeElement;
    var inInput = isTextEditableElement(activeEl) || isTextEditableElement(e.target);

    if (
      (e.code === 'Space' || e.key === ' ') &&
      !inInput &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      e.preventDefault();
      setSpacePreviewHold(true);
      return;
    }

    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      var keyLower = (e.key || '').toLowerCase();
      var isKeyZ = e.code === 'KeyZ' || keyLower === 'z' || e.key === 'ㅋ';
      var isKeyY = e.code === 'KeyY' || keyLower === 'y' || e.key === 'ㅛ';
      var isKeyS = !e.shiftKey && (e.code === 'KeyS' || keyLower === 's' || e.key === 'ㄴ');
      var isKeyC = !e.shiftKey && (e.code === 'KeyC' || keyLower === 'c' || e.key === 'ㅊ');

      if (isKeyZ) {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
        return;
      }

      if (isKeyY && !e.shiftKey) {
        e.preventDefault();
        handleRedo();
        return;
      }

      if (isKeyS) {
        e.preventDefault();
        if (!e.repeat) handleDownload();
        return;
      }

      if (isKeyC) {
        if (inInput && (activeEl instanceof HTMLInputElement || activeEl instanceof HTMLTextAreaElement)) {
          var hasSel =
            typeof activeEl.selectionStart === 'number' &&
            typeof activeEl.selectionEnd === 'number' &&
            activeEl.selectionStart !== activeEl.selectionEnd;
          if (hasSel) return;
        }
        var pageSel = (window.getSelection && window.getSelection().toString()) || '';
        if (pageSel.length > 0) return;

        e.preventDefault();
        if (!e.repeat) handleCopyClipboard();
        return;
      }
    }

    if (inInput) return;

    if (e.key === 'Escape' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      state.showGuides = !state.showGuides;
      scheduleRender();
      return;
    }

    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (state.fillMode === 'image' && state.clipImage) {
        e.preventDefault();
        state.activeTarget = state.activeTarget === 'image' ? 'text' : 'image';
        state.showGuides = true;
        scheduleRender();
      }
      return;
    }

    if (
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !e.shiftKey &&
      (e.key === 'Delete' || e.key === 'Del' || e.code === 'Delete')
    ) {
      if (state.clipImage) {
        e.preventDefault();
        if (!e.repeat) handleRemoveClipImage();
      }
      return;
    }

    // 방향키로 현재 선택된 대상(텍스트 또는 이미지) 1px / 10px 미세 이동
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      var step = e.shiftKey ? 10 : 1;
      var mdx = 0;
      var mdy = 0;
      if (e.key === 'ArrowLeft') mdx = -step;
      else if (e.key === 'ArrowRight') mdx = step;
      else if (e.key === 'ArrowUp') mdy = -step;
      else if (e.key === 'ArrowDown') mdy = step;

      if (mdx !== 0 || mdy !== 0) {
        e.preventDefault();
        if (state.activeTarget === 'image' && state.fillMode === 'image' && state.clipImage) {
          state.imgX += mdx;
          state.imgY += mdy;
        } else {
          state.textX += mdx;
          state.textY += mdy;
        }
        scheduleHistoryCommit(350);
        scheduleRender();
      }
    }
  });

  window.addEventListener('keyup', function (e) {
    if (e.code === 'Space' || e.key === ' ') {
      if (isSpacePressed) {
        e.preventDefault();
        setSpacePreviewHold(false);
      }
    }
  });
  window.addEventListener('blur', function () {
    setSpacePreviewHold(false);
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      setSpacePreviewHold(false);
    }
  });

  // ==================== 초기화 및 리사이즈 관찰 ====================
  function updateViewportSize() {
    state.viewportWidth = el.previewViewport.clientWidth || 800;
    state.viewportHeight = el.previewViewport.clientHeight || 600;
    syncPreviewLayoutAndOverlays();
  }

  if (typeof ResizeObserver !== 'undefined') {
    var ro = new ResizeObserver(updateViewportSize);
    ro.observe(el.previewViewport);
  } else {
    window.addEventListener('resize', updateViewportSize);
  }

  C.initSuiteNavigation({
    modalEl: el.navConfirmModal,
    cancelBtn: el.navCancelBtn,
    proceedBtn: el.navProceedBtn,
    hasUnsavedWork: function () {
      if (!initialSnapshot) return false;
      if (state.fileName.trim() !== "" || state.exportFormat !== "png") return true;
      return !snapshotsEqual(initialSnapshot, captureSnapshot());
    },
  });

  window.addEventListener('pagehide', function () {
    for (var i = 0; i < knownImagePool.length; i += 1) {
      disposeImageResources(knownImagePool[i]);
    }
    knownImagePool = [];
  });

  C.bindAccordion(document.getElementById("controlsAside"));

  buildStaticSwatchesAndSliders();
  renderFontGrid();
  syncThemeUI();
  syncWideUI();
  updateViewportSize();
  initialSnapshot = captureSnapshot();
  lastCommittedSnap = captureSnapshot();
  syncHistoryButtonsUI();
  sweepNativeTitles(document);
  scheduleRender();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      scheduleRender();
    });
  }
})();
