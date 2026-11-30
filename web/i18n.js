const messages = {
  'zh-CN': {
    language:'语言', home:'KPM 首页', navigation:'页面导航', guide:'添加指引', source:'模板与源码', theme:'切换亮暗主题',
    loading:'正在读取插件源', loadingList:'正在加载插件列表', loadingAddress:'正在读取地址…',
    addLabel:'添加插件源', addHeading:'添加这个插件源', add:'添加到 KPM', copy:'复制源地址', scan:'手机扫码添加这个插件源',
    desktop:'电脑上浏览？', scanAdd:'手机扫码添加', manual:'手动添加指引', noApp:'还没有 KIGTTS？', download:'下载 KIGTTS',
    catalog:'插件列表', search:'搜索插件', categories:'插件分类', intro:'插件源介绍', create:'创建自己的插件源 ↗',
    closeGuide:'关闭指引', guide1:'安装 KIGTTS', guide1Body:'先在手机上安装 KIGTTS，拓展市场已内置。',
    guide2:'点击“添加到 KPM”', guide2Body:'打开 KIGTTS 后确认添加。在电脑上浏览时，可用手机扫描二维码。',
    guide3:'选择你喜欢的插件', guide3Body:'打开拓展市场，浏览并安装需要的插件。',
    manualTitle:'浏览器没有打开软件？', manualBody:'复制源地址，在「拓展市场 → 来源」选择添加，然后粘贴地址。',
    closeDetail:'关闭插件详情', detail:'插件详细信息', openApp:'在 KIGTTS 中查看', updated:'更新于 {date}', copied:'源地址已复制',
    copyManual:'请复制已选中的源地址', all:'全部', view:'查看 {name}', extensions:'扩展', noMatches:'没有匹配的内容，试试其它关键词。',
    noContent:'这个源还没有内容，稍后再来看看。', error:'暂时无法读取插件源', retry:'请检查网络连接，然后刷新页面重试。',
    errorBody:'暂时无法加载插件目录。', more:'更多信息', versions:'版本与更新', android:'Android {version} 及以上',
    native:'原生插件', lua:'Lua 插件', resource:'资源包', compatibility:'兼容性', noNotes:'暂无更新说明。',
    dependencies:'所需插件', homepage:'项目主页 ↗', preview:'图片预览', viewImage:'查看图片', imageUnavailable:'图片暂时无法加载', gallery:'{name}图片预览', scrollImages:'滚动查看图片',
    enlarge:'放大预览：{name}', previous:'上一张图片', next:'下一张图片', closePreview:'关闭图片预览', swipeImages:'左右滑动查看图片',
    resourceCatalog:'资源列表', resourceSearch:'搜索资源', resourceCategories:'资源分类', resourceAdd:'添加资源来源', resourceHeading:'添加这个源',
    resourceScan:'手机扫码添加这个源', resourceGuide:'选择喜欢的内容', resourceGuideBody:'在拓展市场的资源页面浏览并添加。'
  },
  'zh-TW': {
    language:'語言', home:'KPM 首頁', navigation:'頁面導覽', guide:'新增指南', source:'範本與原始碼', theme:'切換淺色或深色主題',
    loading:'正在讀取外掛來源', loadingList:'正在載入外掛清單', loadingAddress:'正在讀取來源網址…',
    addLabel:'新增外掛來源', addHeading:'新增此外掛來源', add:'新增到 KPM', copy:'複製來源網址', scan:'用手機掃描以新增此外掛來源',
    desktop:'正在使用電腦？', scanAdd:'用手機掃描', manual:'手動新增指南', noApp:'還沒有 KIGTTS？', download:'下載 KIGTTS',
    catalog:'外掛清單', search:'搜尋外掛', categories:'外掛分類', intro:'外掛來源介紹', create:'建立自己的外掛來源 ↗',
    closeGuide:'關閉指南', guide1:'安裝 KIGTTS', guide1Body:'先在手機上安裝 KIGTTS，擴充市集已內建。',
    guide2:'點選「新增到 KPM」', guide2Body:'開啟 KIGTTS 後確認新增。使用電腦時，可用手機掃描 QR Code。',
    guide3:'選擇喜歡的外掛', guide3Body:'開啟擴充市集，瀏覽並安裝需要的外掛。',
    manualTitle:'瀏覽器沒有開啟 KIGTTS？', manualBody:'複製來源網址，在「擴充市集 → 來源」選擇新增，再貼上網址。',
    closeDetail:'關閉外掛詳細資料', detail:'外掛詳細資料', openApp:'在 KIGTTS 中查看', updated:'更新於 {date}', copied:'已複製來源網址',
    copyManual:'請複製選取的來源網址', all:'全部', view:'查看 {name}', extensions:'擴充', noMatches:'沒有符合的項目，試試其他關鍵字。',
    noContent:'這個來源目前沒有內容。', error:'暫時無法讀取外掛來源', retry:'請檢查網路連線，再重新整理頁面。',
    errorBody:'暫時無法載入外掛目錄。', more:'更多資訊', versions:'版本與更新', android:'Android {version} 以上',
    native:'原生外掛', lua:'Lua 外掛', resource:'資源套件', compatibility:'相容性', noNotes:'目前沒有更新說明。',
    dependencies:'所需外掛', homepage:'專案首頁 ↗', preview:'圖片預覽', viewImage:'查看圖片', imageUnavailable:'暫時無法載入圖片', gallery:'{name}的圖片預覽', scrollImages:'捲動以瀏覽圖片',
    enlarge:'放大預覽：{name}', previous:'上一張圖片', next:'下一張圖片', closePreview:'關閉圖片預覽', swipeImages:'左右滑動以瀏覽圖片',
    resourceCatalog:'資源清單', resourceSearch:'搜尋資源', resourceCategories:'資源分類', resourceAdd:'新增資源來源', resourceHeading:'新增此來源',
    resourceScan:'用手機掃描以新增此來源', resourceGuide:'選擇喜歡的內容', resourceGuideBody:'在擴充市集的資源頁面瀏覽並新增。'
  },
  en: {
    language:'Language', home:'KPM home', navigation:'Site navigation', guide:'Add a source', source:'Template and source code', theme:'Toggle light or dark theme',
    loading:'Loading the plugin source', loadingList:'Loading plugins', loadingAddress:'Loading the source address…',
    addLabel:'Add plugin source', addHeading:'Add this plugin source', add:'Add to KPM', copy:'Copy source address', scan:'Scan with your phone to add this plugin source',
    desktop:'On a computer?', scanAdd:'Scan with your phone', manual:'Add manually', noApp:'New to KIGTTS?', download:'Download KIGTTS',
    catalog:'Plugins', search:'Search plugins', categories:'Plugin categories', intro:'About this plugin source', create:'Create your own plugin source ↗',
    closeGuide:'Close instructions', guide1:'Install KIGTTS', guide1Body:'Install KIGTTS on your phone. The Extension Market is built in.',
    guide2:'Select “Add to KPM”', guide2Body:'Confirm after KIGTTS opens. On a computer, scan the QR code with your phone.',
    guide3:'Choose your plugins', guide3Body:'Browse and install plugins in the Extension Market.',
    manualTitle:'Did the browser fail to open KIGTTS?', manualBody:'Copy the address, then open Extension Market → Sources, choose Add, and paste it.',
    closeDetail:'Close plugin details', detail:'Plugin details', openApp:'View in KIGTTS', updated:'Updated {date}', copied:'Source address copied',
    copyManual:'Copy the selected source address', all:'All', view:'View {name}', extensions:'Extensions', noMatches:'No matches. Try different search terms.',
    noContent:'This source has no items yet.', error:'Unable to load this plugin source', retry:'Check your connection and refresh to retry.',
    errorBody:'The plugin catalog could not be loaded.', more:'More information', versions:'Versions and updates', android:'Android {version} or later',
    native:'Native plugin', lua:'Lua plugin', resource:'Resource pack', compatibility:'Compatibility', noNotes:'No release notes yet.',
    dependencies:'Required plugins', homepage:'Project website ↗', preview:'Image preview', viewImage:'View image', imageUnavailable:'Image unavailable', gallery:'{name} image previews', scrollImages:'Scroll through images',
    enlarge:'Enlarge preview: {name}', previous:'Previous image', next:'Next image', closePreview:'Close image preview', swipeImages:'Swipe left or right to view images',
    resourceCatalog:'Resources', resourceSearch:'Search resources', resourceCategories:'Resource categories', resourceAdd:'Add resource source', resourceHeading:'Add this source',
    resourceScan:'Scan with your phone to add this source', resourceGuide:'Choose your resources', resourceGuideBody:'Browse and add items in the Extension Market’s Resources section.'
  },
  ja: {
    language:'言語', home:'KPM ホーム', navigation:'ページのナビゲーション', guide:'追加ガイド', source:'テンプレートとコード', theme:'ライト・ダークテーマ切り替え',
    loading:'プラグインソースを読み込み中', loadingList:'プラグイン一覧を読み込み中', loadingAddress:'ソースのアドレスを読み込み中…',
    addLabel:'プラグインソースを追加', addHeading:'このプラグインソースを追加', add:'KPM に追加', copy:'ソースのアドレスをコピー', scan:'スマホで読み取ってソースを追加',
    desktop:'パソコンで見ていますか？', scanAdd:'スマホで読み取る', manual:'手動で追加する', noApp:'KIGTTS をお持ちでない方', download:'KIGTTS をダウンロード',
    catalog:'プラグイン一覧', search:'プラグインを検索', categories:'プラグインのカテゴリ', intro:'プラグインソースについて', create:'自分のプラグインソースを作成 ↗',
    closeGuide:'ガイドを閉じる', guide1:'KIGTTS をインストール', guide1Body:'スマホに KIGTTS をインストールします。拡張マーケットは内蔵されています。',
    guide2:'「KPM に追加」を選択', guide2Body:'KIGTTS が開いたら追加を確認します。パソコンではスマホで QR コードを読み取ります。',
    guide3:'好きなプラグインを選ぶ', guide3Body:'拡張マーケットで必要なプラグインを探してインストールできます。',
    manualTitle:'ブラウザーから KIGTTS が開かない場合', manualBody:'アドレスをコピーし、「拡張マーケット → ソース」で追加を選んで貼り付けます。',
    closeDetail:'プラグイン詳細を閉じる', detail:'プラグインの詳細', openApp:'KIGTTS で見る', updated:'更新日 {date}', copied:'ソースのアドレスをコピーしました',
    copyManual:'選択したソースのアドレスをコピーしてください', all:'すべて', view:'{name}を見る', extensions:'拡張機能', noMatches:'一致する項目がありません。別の言葉で検索してください。',
    noContent:'このソースに項目はまだありません。', error:'プラグインソースを読み込めません', retry:'接続を確認してページを再読み込みしてください。',
    errorBody:'プラグイン一覧を読み込めませんでした。', more:'詳しい情報', versions:'バージョンと更新', android:'Android {version} 以降',
    native:'ネイティブプラグイン', lua:'Lua プラグイン', resource:'素材パック', compatibility:'互換性', noNotes:'更新情報はありません。',
    dependencies:'必要なプラグイン', homepage:'プロジェクトサイト ↗', preview:'画像プレビュー', viewImage:'画像を表示', imageUnavailable:'画像を読み込めません', gallery:'{name}の画像プレビュー', scrollImages:'スクロールして画像を表示',
    enlarge:'プレビューを拡大：{name}', previous:'前の画像', next:'次の画像', closePreview:'画像プレビューを閉じる', swipeImages:'左右にスワイプして画像を表示',
    resourceCatalog:'素材一覧', resourceSearch:'素材を検索', resourceCategories:'素材のカテゴリ', resourceAdd:'素材ソースを追加', resourceHeading:'このソースを追加',
    resourceScan:'スマホで読み取ってソースを追加', resourceGuide:'好きな素材を選ぶ', resourceGuideBody:'拡張マーケットの素材ページから探して追加できます。'
  },
  ko: {
    language:'언어', home:'KPM 홈', navigation:'페이지 탐색', guide:'소스 추가 안내', source:'템플릿 및 소스 코드', theme:'라이트·다크 테마 전환',
    loading:'플러그인 소스 불러오는 중', loadingList:'플러그인 목록 불러오는 중', loadingAddress:'소스 주소 불러오는 중…',
    addLabel:'플러그인 소스 추가', addHeading:'이 플러그인 소스 추가', add:'KPM에 추가', copy:'소스 주소 복사', scan:'휴대전화로 스캔하여 플러그인 소스 추가',
    desktop:'컴퓨터에서 보고 있나요?', scanAdd:'휴대전화로 스캔해 추가', manual:'직접 추가하기', noApp:'KIGTTS가 없나요?', download:'KIGTTS 다운로드',
    catalog:'플러그인 목록', search:'플러그인 검색', categories:'플러그인 카테고리', intro:'플러그인 소스 소개', create:'나만의 플러그인 소스 만들기 ↗',
    closeGuide:'안내 닫기', guide1:'KIGTTS 설치', guide1Body:'휴대전화에 KIGTTS를 설치하세요. 확장 마켓은 앱에 포함되어 있어요.',
    guide2:'‘KPM에 추가’ 선택', guide2Body:'KIGTTS가 열리면 소스 추가를 확인하세요. 컴퓨터에서는 휴대전화로 QR 코드를 스캔하세요.',
    guide3:'원하는 플러그인 선택', guide3Body:'확장 마켓에서 필요한 플러그인을 찾아 설치하세요.',
    manualTitle:'브라우저에서 KIGTTS가 열리지 않나요?', manualBody:'소스 주소를 복사하고 ‘확장 마켓 → 소스’에서 추가를 선택해 붙여넣으세요.',
    closeDetail:'플러그인 상세 닫기', detail:'플러그인 상세 정보', openApp:'KIGTTS에서 보기', updated:'업데이트: {date}', copied:'소스 주소를 복사했습니다',
    copyManual:'선택한 소스 주소를 복사하세요', all:'전체', view:'{name} 보기', extensions:'확장 기능', noMatches:'검색 결과가 없습니다. 다른 검색어로 시도하세요.',
    noContent:'이 소스에는 아직 항목이 없습니다.', error:'플러그인 소스를 불러올 수 없습니다', retry:'네트워크를 확인한 뒤 페이지를 새로고침하세요.',
    errorBody:'플러그인 카탈로그를 불러오지 못했습니다.', more:'추가 정보', versions:'버전 및 업데이트', android:'Android {version} 이상',
    native:'네이티브 플러그인', lua:'Lua 플러그인', resource:'리소스 팩', compatibility:'호환성', noNotes:'업데이트 안내가 없습니다.',
    dependencies:'필수 플러그인', homepage:'프로젝트 홈페이지 ↗', preview:'이미지 미리보기', viewImage:'이미지 보기', imageUnavailable:'이미지를 불러올 수 없습니다', gallery:'{name} 이미지 미리보기', scrollImages:'스크롤하여 이미지 보기',
    enlarge:'미리보기 확대: {name}', previous:'이전 이미지', next:'다음 이미지', closePreview:'이미지 미리보기 닫기', swipeImages:'좌우로 밀어 이미지 보기',
    resourceCatalog:'리소스 목록', resourceSearch:'리소스 검색', resourceCategories:'리소스 카테고리', resourceAdd:'리소스 소스 추가', resourceHeading:'이 소스 추가',
    resourceScan:'휴대전화로 스캔하여 이 소스 추가', resourceGuide:'원하는 리소스 선택', resourceGuideBody:'확장 마켓의 리소스 화면에서 항목을 찾아 추가하세요.'
  }
};

const categoryNames = {
  '音频':['Audio','오디오','オーディオ','音訊'], '工具':['Tools','도구','ツール','工具'], '界面':['Interface','인터페이스','画面','介面'],
  '外观':['Appearance','모양','外観','外觀'], '输入':['Input','입력','入力','輸入'],
  '内容':['Content','콘텐츠','コンテンツ','內容'], '资源':['Resources','리소스','素材','資源'], '扩展':['Extensions','확장 기능','拡張機能','擴充'],
  '快捷文本':['Quick phrases','빠른 문구','クイックテキスト','快捷文字'], '照片集':['Photo collections','사진 모음','写真集','照片集'],
  '滤镜':['Filters','필터','フィルター','濾鏡'], '语音包':['Voice packs','음성 팩','音声パック','語音套件'], '照片边框':['Photo frames','사진 프레임','写真フレーム','照片邊框'],
  '名片边框':['Profile frames','프로필 프레임','名刺フレーム','名片邊框'], '字体':['Fonts','글꼴','フォント','字型'], '贴纸包':['Stickers','스티커','ステッカー','貼紙套件'],
  '字幕':['Captions','자막','字幕','字幕'], '兼容':['Compatibility','호환성','互換性','相容性'], '开发':['Development','개발','開発','開發'],
  '备份':['Backups','백업','バックアップ','備份'], '辅助':['Accessibility','접근성','アクセシビリティ','輔助'],
  '语音合成':['Speech synthesis','음성 합성','音声合成','語音合成'], '语音识别':['Speech recognition','음성 인식','音声認識','語音辨識'],
  '面部贴纸':['Face stickers','얼굴 스티커','フェイスステッカー','臉部貼紙']
};

function normalize(raw) {
  const [language, ...subtags] = raw?.toLowerCase().split('-') || [];
  if (language === 'zh') {
    if (subtags.includes('hant')) return 'zh-TW';
    if (subtags.includes('hans')) return 'zh-CN';
    return ['tw','hk','mo'].some(region => subtags.includes(region)) ? 'zh-TW' : 'zh-CN';
  }
  return ['en','ja','ko'].includes(language) ? language : null;
}
let saved;
try { saved = localStorage.getItem('kpm-language'); } catch {}
export let locale = normalize(new URLSearchParams(location.search).get('lang')) || normalize(saved) ||
  navigator.languages.map(normalize).find(Boolean) || 'zh-CN';
export const t = (key, args = {}) => (messages[locale][key] || messages['zh-CN'][key] || key)
  .replace(/\{(\w+)\}/g, (match, name) => String(args[name] ?? match));
function localVariant(variants = {}) {
  const candidates = Object.keys(variants);
  const key = candidates.find(tag => tag.toLowerCase() === locale.toLowerCase()) ||
    candidates.find(tag => normalize(tag) === locale);
  return variants[key];
}

export function categoryName(category) {
  const name = category?.name;
  const index = ['en', 'ko', 'ja', 'zh-TW'].indexOf(locale);
  return localVariant(category?.localizations) || categoryNames[name]?.[index] || name || t('extensions');
}

export function localized(record) {
  const variant = localVariant(record.localizations);
  return variant ? {...record, ...variant} : record;
}

export function setupLanguage(onChange = () => {}) {
  const trigger = document.getElementById('language');
  const menu = document.getElementById('language-menu');
  const value = document.getElementById('language-value');
  const options = [...menu.querySelectorAll('[data-language]')];
  const current = () => options.find(option => option.dataset.language === locale);
  function update() {
    const selected = current();
    document.documentElement.lang = locale;
    value.textContent = selected.textContent;
    value.lang = locale;
    for (const option of options) option.setAttribute('aria-checked', option === selected);
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    for (const attr of ['aria-label', 'title', 'alt', 'placeholder']) {
      const key = 'data-i18n-' + attr;
      document.querySelectorAll('[' + key + ']').forEach(el => el.setAttribute(attr,t(el.getAttribute(key))));
    }
  }
  function close(restoreFocus = false) {
    menu.hidden = true;
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus();
  }
  function open(option = current()) {
    menu.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    option.focus();
  }
  function choose(option) {
    close(true);
    if (option.dataset.language === locale) return;
    locale = option.dataset.language;
    try { localStorage.setItem('kpm-language', locale); } catch {}
    const url = new URL(location.href);
    url.searchParams.set('lang', locale);
    history.replaceState(null, '', url);
    update();
    onChange();
  }
  update();
  trigger.addEventListener('click', () => menu.hidden ? open() : close());
  trigger.addEventListener('keydown', event => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    open(event.key === 'ArrowDown' ? options[0] : options.at(-1));
  });
  for (const option of options) option.addEventListener('click', () => choose(option));
  menu.addEventListener('keydown', event => {
    if (event.key === 'Tab') {
      close(true);
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
      return;
    }
    const index = options.indexOf(document.activeElement);
    const keys = {Home: 0, End: options.length - 1, ArrowUp: index - 1, ArrowDown: index + 1};
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    options[(keys[event.key] + options.length) % options.length].focus();
  });
  document.addEventListener('pointerdown', event => {
    if (!menu.hidden && !trigger.parentElement.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (!menu.hidden && !trigger.parentElement.contains(event.target)) close();
  });
}
