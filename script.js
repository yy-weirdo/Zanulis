(function(){
"use strict";
const L = {
ja: {
  flowH:'最初から最後まで、ブラウザの中。', flowL:'動画を預かるサーバーはありません。処理はすべて、いま使っている端末で行います。',
  free:'無料、登録もインストールも不要', navSpec:'仕様', specH:'仕様', fPrev:'1コマ戻る', fNext:'1コマ進む', toEnd:'最後に移動', allNews:'トップページに戻る', fxNote:'Android版Firefoxでは、画像が黒く表示されることがあります。', fxLink:'解消法を見る',
  d_cut:['切る','バーの端を動かして長さを決めます。再生位置で2つに分割することもできます。'], d_speed:['速度','0.25倍から3倍まで。速度を変えても、声の高さは変わりません。'], d_rev:['逆再生','選んだクリップを、映像も音声もまとめて逆向きにします。'], d_text:['テロップ','書体、色、ふち、背景を選び、映像の上で直接動かして位置を決めます。'], d_layer:['重ねる','画像、音声、テロップのトラックは必要な数だけ増やせます。'], d_out:['書き出す','MP4、WebM、MP3に対応。1コマを画像として保存することもできます。'],
  title:'Zanulis｜動画編集を、タブひとつで。',
  lead:'読み込みから書き出しまで、ブラウザの中だけで完結。ファイルはどこにも送信されません。',
  h1a:'動画編集を、', h1b:'タブひとつで。',
  start:'編集を始める', resume:'編集に戻る',
  
  
  
  
  
  
  
  
  
  
  
  
  newsH:'お知らせ',
  m_overview:'サービス概要', m_faq:'よくある質問', m_terms:'利用規約', m_disclaimer:'免責事項', m_privacy:'プライバシーポリシー', m_credits:'クレジット', m_keys:'ショートカットキー',
  close:'閉じる', cancel:'キャンセル', ok:'OK', del:'削除', menu:'メニュー', lang:'言語', theme:'明るさを切り替え',
  projects:'プロジェクト', save:'保存', exportBtn:'書き出す',
  projName:'プロジェクト名', projPh:'名前のないプロジェクト',
  st_dirty:'未保存の変更があります', st_saved:'{t} に保存しました', st_auto:'{t} に自動保存しました', st_new:'まだ保存していません',
  emptyT:'動画・画像・音声をここにドロップ', emptyP:'スマホやタブレットでは、下のボタンから選んでください。', pick:'ファイルを選ぶ',
  aspect:'縦横比', as_auto:'自動', as_169:'16:9 横長', as_916:'9:16 縦長', as_11:'1:1 正方形', as_45:'4:5 縦',
  toStart:'先頭に戻る', play:'再生', pause:'一時停止', addTelop:'テロップを追加',
  undo:'元に戻す', redo:'やり直す', split:'分割', dup:'複製', snap:'吸着', gaps:'すき間を詰める', zoomIn:'拡大', zoomOut:'縮小', zoomFit:'全体を表示',
  k_video:'動画', k_image:'画像', k_audio:'音声', k_telop:'テロップ',
  h_video:'動画がここに並びます', h_image:'画像', h_audio:'音声・BGM', h_telop:'テロップ',
  addTrack:'トラックを追加', rmTrack:'この空のトラックを削除',
  tab1:'素材', tab2:'編集', tab3:'書き出し',
  drop:'ここにドロップするか、', dropOr:'ファイルを選んで追加',
  libEmpty:'追加した動画・画像・音声がここに並びます。',
  libAdd:'再生位置に追加', libUsed:'使用中', libDel:'素材を削除', libDelQ:'「{n}」を削除しますか？', libDelP:'タイムラインで使っている部分も一緒に消えます。あとから「元に戻す」で戻せます。',
  noSel:'タイムラインのバーか、プレビュー上の文字や画像を選ぶと、ここで調整できます。',
  p_start:'開始（秒）', p_end:'終了（秒）', p_len:'長さ（秒）', p_time:'タイミング',
  p_speed:'速度', p_volume:'音量', p_mute:'ミュート', p_fade:'フェード', p_fi:'はじめ', p_fo:'おわり', sec:'{n}秒',
  p_rev:'逆再生', p_revP:'映像と音声を逆向きにします', p_size:'大きさ', p_fit:'収め方', fit_contain:'全体を見せる', fit_cover:'画面を埋める', p_reset:'位置と大きさを戻す',
  p_layer:'重なり順', l_front:'動画の手前', l_back:'動画の奥', p_fitlen:'動画の終わりに長さを合わせる',
  p_text:'文字', p_font:'書体', fj:'日本語', fe:'英数字', fk:'韓国語', p_color:'文字色', p_stroke:'ふち', p_bg:'背景', p_style:'見た目', telopDef:'テロップ',
  p_textP:'改行もできます。プレビュー上の文字をダブルクリックしても編集できます。',
  c_edit:'文字を編集', c_rev:'逆再生にする', c_unrev:'逆再生を解除', c_mute:'ミュートする', c_unmute:'ミュートを解除', c_front:'動画の手前に出す', c_back:'動画の奥に回す', c_ripple:'削除して詰める', c_gap:'前のすき間を詰める',
  more:'その他の操作',
  e_format:'形式', e_res:'解像度', r_src:'素材のまま', e_out:'仕上がり', e_len:'長さ {t}', e_audioOnly:'音声のみ', e_still:'今の画面を画像で保存',
  e_noMp4:'このブラウザはMP4の書き出しに対応していません。WebMを選んでください。', e_noWebm:'このブラウザはWebMの書き出しに対応していません。MP4を選んでください。',
  e_opus:'このブラウザで作るMP4は、iPhoneや一部のアプリで音が出ないことがあります。気になる場合は、Windows・MacのChromeかEdge、またはSafariで書き出してください。',
  e_real:'動画の長さと同じくらいの時間がかかります。書き出し中は、このタブを開いたままにしてください。', e_mp3:'映像とテロップは含まれません。再生を待たずに変換するので、短い時間で終わります。',
  x_prep:'準備しています', x_run:'書き出しています {p}%', x_left:'残り約 {t}', x_hold:'タブが隠れたため一時停止中です。戻ると再開します。', x_stop:'中止しています', x_dec:'音声を読み取っています {a}/{b}', x_mix:'音をまとめています', x_mp3:'MP3に変換しています {p}%',
  x_done:'書き出しが完了しました', x_doneP:'ダウンロードが始まらないときは、下のボタンから保存してください。', x_again:'もう一度ダウンロード', x_share:'共有・写真に保存',
  x_cancel:'書き出しを中止しました', x_fail:'書き出せませんでした', x_failP:'編集内容はそのまま残っています。別の形式か、小さい解像度でもう一度試してください。',
  x_nothing:'先に動画・画像・音声を追加してください', x_noAudio:'音声の入った素材がありません', x_noRec:'このブラウザは動画の書き出しに対応していません。Chrome、Edge、Safariの最新版でお試しください。', x_lame:'MP3の変換プログラムを読み込めませんでした。インターネット接続を確認してください。', x_empty:'録画データが空でした。',
  x_onlyAudio:'映像がありません', x_onlyAudioP:'黒い画面の動画として書き出します。音声だけでよければ、形式でMP3を選んでください。', x_go:'このまま書き出す',
  ld:'読み込んでいます {a}/{b}', ld_rev:'逆再生を準備しています {p}%', ld_save:'保存しています', ld_open:'プロジェクトを開いています',
  er_load:'読み込めなかったファイルがあります', er_type:'対応していない形式です', er_broken:'開けませんでした。形式に対応していないか、壊れている可能性があります', er_time:'読み込みに時間がかかりすぎたため中断しました', er_rev:'逆再生にできませんでした',
  w_novideo:'「{n}」は映像を読み取れなかったため、音声として追加しました。', w_big:'大きなファイルです。端末によっては動作が重くなることがあります。',
  s_none:'保存する内容がありません', s_ok:'保存しました', s_fail:'保存できませんでした', s_quota:'ブラウザの保存容量が足りません。必要 {a}、空き 約{b}。使っていない素材や古いプロジェクトを削除してください。', s_unavail:'このブラウザ、またはプライベートモードでは保存機能を使えません。', s_lost:'保存した素材の一部が見つかりませんでした',
  pj_t:'動画を追加して始める', pj_p:'動画・画像・音声ファイルを選んでください。あとから追加もできます。', pj_later:'空のまま始める', pj_saved:'保存したプロジェクト', pj_none:'保存したプロジェクトはまだありません。', pj_new:'新しく作る', pj_open:'開く', pj_del:'「{n}」を削除しますか？', pj_delP:'保存した素材と編集内容がこのブラウザから消えます。元には戻せません。',
  pj_unsaved:'保存していない変更があります', pj_unsavedP:'このまま進むと、今の編集内容は失われます。', pj_discard:'保存せずに進む', pj_now:'編集中',
  t_undo:'元に戻しました', t_split:'バーの途中に再生位置（赤い線）を合わせてください', t_still:'画像を保存しました', t_del:'削除しました', t_rmTrack:'トラックを削除しました', t_nogap:'すき間はありません',
  badge_back:'奥', roleDev:'開発者', roleLogo:'ロゴ製作者', creditsP:'開発に協力してくれた方、フィードバックを送ってくれた方です。'
},
en: {
  flowH:'In your browser, start to finish.', flowL:'There is no server holding your video. All the work is done on the device in front of you.',
  free:'Free. No sign-up, nothing to install', navSpec:'Specs', specH:'Specs', fPrev:'Back one frame', fNext:'Forward one frame', toEnd:'Go to end', allNews:'Back to the home page', fxNote:'In Firefox for Android, images may show up black.', fxLink:'See how to fix it',
  d_cut:['Cut','Move either end of a clip to set its length, or split it in two at the playhead.'], d_speed:['Speed','From 0.25x to 3x. Voices keep their pitch at any speed.'], d_rev:['Reverse','Turns the selected clip around, picture and sound together.'], d_text:['Text','Choose a font, color, outline and background, then place it right on the picture.'], d_layer:['Layer','Add as many image, audio and text tracks as the edit needs.'], d_out:['Export','MP4, WebM and MP3. You can also save a single frame as an image.'],
  title:'Zanulis: video editing in a single tab',
  lead:'From import to export, everything happens inside your browser. Your files are never sent anywhere.',
  h1a:'Video editing ', h1b:'in a single tab.',
  start:'Start editing', resume:'Back to editing',
  
  
  
  
  
  
  
  
  
  
  
  
  newsH:'News',
  m_overview:'About', m_faq:'FAQ', m_terms:'Terms of use', m_disclaimer:'Disclaimer', m_privacy:'Privacy policy', m_credits:'Credits', m_keys:'Keyboard shortcuts',
  close:'Close', cancel:'Cancel', ok:'OK', del:'Delete', menu:'Menu', lang:'Language', theme:'Switch light or dark',
  projects:'Projects', save:'Save', exportBtn:'Export',
  projName:'Project name', projPh:'Untitled project',
  st_dirty:'Unsaved changes', st_saved:'Saved {t}', st_auto:'Autosaved {t}', st_new:'Not saved yet',
  emptyT:'Drop video, images or audio here', emptyP:'On a phone or tablet, use the button below.', pick:'Choose files',
  aspect:'Shape', as_auto:'Auto', as_169:'16:9 wide', as_916:'9:16 tall', as_11:'1:1 square', as_45:'4:5 portrait',
  toStart:'Back to start', play:'Play', pause:'Pause', addTelop:'Add text',
  undo:'Undo', redo:'Redo', split:'Split', dup:'Duplicate', snap:'Snap', gaps:'Close gaps', zoomIn:'Zoom in', zoomOut:'Zoom out', zoomFit:'Show all',
  k_video:'Video', k_image:'Image', k_audio:'Audio', k_telop:'Text',
  h_video:'Your video goes here', h_image:'Images', h_audio:'Audio and music', h_telop:'Text',
  addTrack:'Add a track', rmTrack:'Delete this empty track',
  tab1:'Media', tab2:'Edit', tab3:'Export',
  drop:'Drop files here, or', dropOr:'choose files to add',
  libEmpty:'Video, images and audio you add will show up here.',
  libAdd:'Add at playhead', libUsed:'In use', libDel:'Delete media', libDelQ:'Delete “{n}”?', libDelP:'Any parts used on the timeline go too. You can bring it back with Undo.',
  noSel:'Select a bar on the timeline, or text or an image in the preview, to adjust it here.',
  p_start:'Start (s)', p_end:'End (s)', p_len:'Length (s)', p_time:'Timing',
  p_speed:'Speed', p_volume:'Volume', p_mute:'Mute', p_fade:'Fade', p_fi:'In', p_fo:'Out', sec:'{n} s',
  p_rev:'Reverse', p_revP:'Plays picture and sound backwards', p_size:'Size', p_fit:'Fit', fit_contain:'Show all of it', fit_cover:'Fill the frame', p_reset:'Reset position and size',
  p_layer:'Stacking', l_front:'In front of video', l_back:'Behind video', p_fitlen:'End together with the video',
  p_text:'Text', p_font:'Font', fj:'Japanese', fe:'Latin', fk:'Korean', p_color:'Text color', p_stroke:'Outline', p_bg:'Background', p_style:'Look', telopDef:'Your text',
  p_textP:'Line breaks are fine. You can also double-click the text in the preview.',
  c_edit:'Edit text', c_rev:'Reverse', c_unrev:'Stop reversing', c_mute:'Mute', c_unmute:'Unmute', c_front:'Bring in front of video', c_back:'Send behind video', c_ripple:'Delete and close gap', c_gap:'Close gap before this',
  more:'More actions',
  e_format:'Format', e_res:'Resolution', r_src:'Same as footage', e_out:'Result', e_len:'Length {t}', e_audioOnly:'Audio only', e_still:'Save this frame as an image',
  e_noMp4:'This browser cannot export MP4. Choose WebM instead.', e_noWebm:'This browser cannot export WebM. Choose MP4 instead.',
  e_opus:'MP4 files made in this browser may play without sound on iPhone and in some apps. If that matters, export from Chrome or Edge on Windows or Mac, or from Safari.',
  e_real:'This takes about as long as the video itself. Keep this tab open while it runs.', e_mp3:'Picture and text are left out. It converts without playing through, so it finishes quickly.',
  x_prep:'Getting ready', x_run:'Exporting {p}%', x_left:'About {t} left', x_hold:'Paused because the tab is hidden. It continues when you come back.', x_stop:'Stopping', x_dec:'Reading audio {a}/{b}', x_mix:'Mixing sound', x_mp3:'Converting to MP3 {p}%',
  x_done:'Export finished', x_doneP:'If the download did not start, save it with the button below.', x_again:'Download again', x_share:'Share or save to Photos',
  x_cancel:'Export stopped', x_fail:'Export did not work', x_failP:'Your edit is untouched. Try another format or a smaller resolution.',
  x_nothing:'Add video, images or audio first', x_noAudio:'None of your media has sound', x_noRec:'This browser cannot export video. Try the latest Chrome, Edge or Safari.', x_lame:'The MP3 converter could not be loaded. Check your internet connection.', x_empty:'The recording came out empty.',
  x_onlyAudio:'There is no picture', x_onlyAudioP:'This will export a video with a black screen. If you only need the sound, choose MP3 as the format.', x_go:'Export anyway',
  ld:'Loading {a}/{b}', ld_rev:'Preparing reverse {p}%', ld_save:'Saving', ld_open:'Opening project',
  er_load:'Some files could not be loaded', er_type:'This file type is not supported', er_broken:'Could not be opened. The format may be unsupported or the file damaged', er_time:'Took too long to load, so it was stopped', er_rev:'Could not reverse this clip',
  w_novideo:'The picture in “{n}” could not be read, so it was added as audio.', w_big:'This is a large file. Editing may be slow on some devices.',
  s_none:'There is nothing to save yet', s_ok:'Saved', s_fail:'Could not save', s_quota:'Not enough browser storage. Needs {a}, about {b} free. Delete unused media or old projects.', s_unavail:'Saving is not available in this browser or in private mode.', s_lost:'Some saved media could not be found',
  pj_t:'Add something to start', pj_p:'Choose video, image or audio files. You can add more later.', pj_later:'Start empty', pj_saved:'Saved projects', pj_none:'You have no saved projects yet.', pj_new:'New project', pj_open:'Open', pj_del:'Delete “{n}”?', pj_delP:'The saved media and edits will be removed from this browser. This cannot be undone.',
  pj_unsaved:'You have unsaved changes', pj_unsavedP:'If you go on, your current edit will be lost.', pj_discard:'Go on without saving', pj_now:'Open now',
  t_undo:'Undone', t_split:'Put the playhead (red line) inside a bar first', t_still:'Image saved', t_del:'Deleted', t_rmTrack:'Track deleted', t_nogap:'There are no gaps',
  badge_back:'Behind', roleDev:'Developer', roleLogo:'Logo design', creditsP:'People who helped build Zanulis or sent feedback.'
},
ko: {
  flowH:'처음부터 끝까지, 브라우저 안에서.', flowL:'영상을 맡아 두는 서버가 없습니다. 모든 처리는 지금 쓰는 기기에서 이루어집니다.',
  free:'무료, 가입도 설치도 불필요', navSpec:'사양', specH:'사양', fPrev:'한 프레임 뒤로', fNext:'한 프레임 앞으로', toEnd:'끝으로 이동', allNews:'첫 화면으로 돌아가기', fxNote:'Android용 Firefox에서는 이미지가 검게 표시될 수 있습니다.', fxLink:'해결 방법 보기',
  d_cut:['자르기','클립 끝을 움직여 길이를 정합니다. 재생 위치에서 둘로 나눌 수도 있습니다.'], d_speed:['속도','0.25배에서 3배까지. 속도를 바꿔도 목소리 높이는 그대로입니다.'], d_rev:['역재생','선택한 클립의 영상과 소리를 함께 거꾸로 돌립니다.'], d_text:['자막','글꼴, 색, 테두리, 배경을 고르고 화면 위에서 바로 위치를 정합니다.'], d_layer:['겹치기','이미지, 음성, 자막 트랙은 필요한 만큼 늘릴 수 있습니다.'], d_out:['내보내기','MP4, WebM, MP3를 지원합니다. 한 장면을 이미지로 저장할 수도 있습니다.'],
  title:'Zanulis | 영상 편집, 탭 하나로.',
  lead:'불러오기부터 내보내기까지 브라우저 안에서 끝납니다. 파일은 어디로도 전송되지 않습니다.',
  h1a:'영상 편집, ', h1b:'탭 하나로.',
  start:'편집 시작하기', resume:'편집으로 돌아가기',
  
  
  
  
  
  
  
  
  
  
  
  
  newsH:'공지사항',
  m_overview:'서비스 소개', m_faq:'자주 묻는 질문', m_terms:'이용약관', m_disclaimer:'면책사항', m_privacy:'개인정보처리방침', m_credits:'크레딧', m_keys:'단축키',
  close:'닫기', cancel:'취소', ok:'확인', del:'삭제', menu:'메뉴', lang:'언어', theme:'밝기 전환',
  projects:'프로젝트', save:'저장', exportBtn:'내보내기',
  projName:'프로젝트 이름', projPh:'이름 없는 프로젝트',
  st_dirty:'저장하지 않은 변경 사항이 있습니다', st_saved:'{t}에 저장함', st_auto:'{t}에 자동 저장함', st_new:'아직 저장하지 않음',
  emptyT:'영상·이미지·음성을 여기에 놓으세요', emptyP:'휴대폰이나 태블릿에서는 아래 버튼으로 선택하세요.', pick:'파일 선택',
  aspect:'화면 비율', as_auto:'자동', as_169:'16:9 가로', as_916:'9:16 세로', as_11:'1:1 정사각형', as_45:'4:5 세로',
  toStart:'처음으로', play:'재생', pause:'일시정지', addTelop:'자막 추가',
  undo:'실행 취소', redo:'다시 실행', split:'나누기', dup:'복제', snap:'자석', gaps:'빈틈 없애기', zoomIn:'확대', zoomOut:'축소', zoomFit:'전체 보기',
  k_video:'영상', k_image:'이미지', k_audio:'음성', k_telop:'자막',
  h_video:'영상이 여기에 놓입니다', h_image:'이미지', h_audio:'음성·배경음악', h_telop:'자막',
  addTrack:'트랙 추가', rmTrack:'이 빈 트랙 삭제',
  tab1:'소재', tab2:'편집', tab3:'내보내기',
  drop:'여기에 놓거나', dropOr:'파일을 선택해 추가',
  libEmpty:'추가한 영상·이미지·음성이 여기에 표시됩니다.',
  libAdd:'재생 위치에 추가', libUsed:'사용 중', libDel:'소재 삭제', libDelQ:'“{n}”을(를) 삭제할까요?', libDelP:'타임라인에서 쓰고 있는 부분도 함께 사라집니다. ‘실행 취소’로 되돌릴 수 있습니다.',
  noSel:'타임라인의 막대나 미리보기의 글자·이미지를 선택하면 여기에서 조절할 수 있습니다.',
  p_start:'시작(초)', p_end:'끝(초)', p_len:'길이(초)', p_time:'시간',
  p_speed:'속도', p_volume:'볼륨', p_mute:'음소거', p_fade:'페이드', p_fi:'시작', p_fo:'끝', sec:'{n}초',
  p_rev:'거꾸로 재생', p_revP:'영상과 소리를 거꾸로 재생합니다', p_size:'크기', p_fit:'맞춤 방식', fit_contain:'전체 보이기', fit_cover:'화면 채우기', p_reset:'위치와 크기 되돌리기',
  p_layer:'겹침 순서', l_front:'영상 앞', l_back:'영상 뒤', p_fitlen:'영상이 끝나는 시점에 길이 맞추기',
  p_text:'글자', p_font:'글꼴', fj:'일본어', fe:'영문·숫자', fk:'한국어', p_color:'글자 색', p_stroke:'테두리', p_bg:'배경', p_style:'모양', telopDef:'자막',
  p_textP:'줄바꿈도 됩니다. 미리보기의 글자를 더블클릭해도 편집할 수 있습니다.',
  c_edit:'글자 편집', c_rev:'거꾸로 재생하기', c_unrev:'거꾸로 재생 해제', c_mute:'음소거', c_unmute:'음소거 해제', c_front:'영상 앞으로', c_back:'영상 뒤로', c_ripple:'삭제하고 당기기', c_gap:'앞쪽 빈틈 없애기',
  more:'더 보기',
  e_format:'형식', e_res:'해상도', r_src:'소재 그대로', e_out:'결과', e_len:'길이 {t}', e_audioOnly:'소리만', e_still:'지금 화면을 이미지로 저장',
  e_noMp4:'이 브라우저는 MP4 내보내기를 지원하지 않습니다. WebM을 선택하세요.', e_noWebm:'이 브라우저는 WebM 내보내기를 지원하지 않습니다. MP4를 선택하세요.',
  e_opus:'이 브라우저에서 만든 MP4는 iPhone이나 일부 앱에서 소리가 나지 않을 수 있습니다. 문제가 되면 Windows·Mac의 Chrome이나 Edge, 또는 Safari에서 내보내세요.',
  e_real:'영상 길이와 비슷한 시간이 걸립니다. 내보내는 동안 이 탭을 열어 두세요.', e_mp3:'영상과 자막은 포함되지 않습니다. 재생을 기다리지 않고 변환하므로 금방 끝납니다.',
  x_prep:'준비하는 중', x_run:'내보내는 중 {p}%', x_left:'약 {t} 남음', x_hold:'탭이 가려져 일시정지했습니다. 돌아오면 다시 시작합니다.', x_stop:'중지하는 중', x_dec:'소리를 읽는 중 {a}/{b}', x_mix:'소리를 합치는 중', x_mp3:'MP3로 변환하는 중 {p}%',
  x_done:'내보내기를 마쳤습니다', x_doneP:'다운로드가 시작되지 않으면 아래 버튼으로 저장하세요.', x_again:'다시 다운로드', x_share:'공유·사진에 저장',
  x_cancel:'내보내기를 중지했습니다', x_fail:'내보내지 못했습니다', x_failP:'편집 내용은 그대로 있습니다. 다른 형식이나 더 작은 해상도로 다시 시도하세요.',
  x_nothing:'먼저 영상·이미지·음성을 추가하세요', x_noAudio:'소리가 있는 소재가 없습니다', x_noRec:'이 브라우저는 영상 내보내기를 지원하지 않습니다. 최신 Chrome, Edge, Safari에서 시도하세요.', x_lame:'MP3 변환 프로그램을 불러오지 못했습니다. 인터넷 연결을 확인하세요.', x_empty:'녹화 데이터가 비어 있습니다.',
  x_onlyAudio:'영상이 없습니다', x_onlyAudioP:'검은 화면의 영상으로 내보냅니다. 소리만 필요하면 형식에서 MP3를 선택하세요.', x_go:'그대로 내보내기',
  ld:'불러오는 중 {a}/{b}', ld_rev:'거꾸로 재생을 준비하는 중 {p}%', ld_save:'저장하는 중', ld_open:'프로젝트를 여는 중',
  er_load:'불러오지 못한 파일이 있습니다', er_type:'지원하지 않는 형식입니다', er_broken:'열 수 없습니다. 지원하지 않는 형식이거나 손상된 파일일 수 있습니다', er_time:'불러오는 데 너무 오래 걸려 중단했습니다', er_rev:'거꾸로 재생할 수 없습니다',
  w_novideo:'“{n}”의 영상을 읽을 수 없어 음성으로 추가했습니다.', w_big:'큰 파일입니다. 기기에 따라 느려질 수 있습니다.',
  s_none:'저장할 내용이 없습니다', s_ok:'저장했습니다', s_fail:'저장하지 못했습니다', s_quota:'브라우저 저장 공간이 부족합니다. 필요 {a}, 남은 공간 약 {b}. 쓰지 않는 소재나 오래된 프로젝트를 삭제하세요.', s_unavail:'이 브라우저 또는 비공개 모드에서는 저장 기능을 쓸 수 없습니다.', s_lost:'저장된 소재 일부를 찾을 수 없습니다',
  pj_t:'파일을 추가해 시작하기', pj_p:'영상·이미지·음성 파일을 선택하세요. 나중에 더 추가할 수 있습니다.', pj_later:'빈 상태로 시작', pj_saved:'저장한 프로젝트', pj_none:'저장한 프로젝트가 아직 없습니다.', pj_new:'새로 만들기', pj_open:'열기', pj_del:'“{n}”을(를) 삭제할까요?', pj_delP:'저장된 소재와 편집 내용이 이 브라우저에서 사라집니다. 되돌릴 수 없습니다.',
  pj_unsaved:'저장하지 않은 변경 사항이 있습니다', pj_unsavedP:'계속하면 지금 편집한 내용이 사라집니다.', pj_discard:'저장하지 않고 계속', pj_now:'편집 중',
  t_undo:'되돌렸습니다', t_split:'먼저 재생 위치(빨간 선)를 막대 안에 맞추세요', t_still:'이미지를 저장했습니다', t_del:'삭제했습니다', t_rmTrack:'트랙을 삭제했습니다', t_nogap:'빈틈이 없습니다',
  badge_back:'뒤', roleDev:'개발자', roleLogo:'로고 제작', creditsP:'개발을 도와주시거나 의견을 보내주신 분들입니다.'
}};

const DOCS = {
ja: {
  overview:`<p>Zanulisは、読み込みから書き出しまでがブラウザの中だけで完結する動画編集ツールです。インストールもアカウント登録も必要なく、ファイルを選んだその場で使い始められます。編集する動画が外部に送信されることはありません。</p>
<p>タイムラインは動画・画像・音声・テロップのトラックに分かれています。バーをドラッグして位置を決め、端をつまんで長さを調整します。速度、音量、フェード、逆再生、テロップの見た目は、選んだバーごとに設定できます。</p>
<p>本格的な色調補正や凝ったトランジションには、あえて対応していません。</p>`,
  terms:`<p>本規約は、Zanulis（以下「本サービス」）の利用条件を定めるものです。利用者は本サービスを利用した時点で、本規約に同意したものとみなされます。</p>
<ul><li>本サービスは動画・音声編集を目的とした個人利用を想定しています。</li><li>著作権を侵害するコンテンツの編集・作成、法令に違反する目的での利用は禁止します。</li><li>本サービスの全部または一部は、予告なく変更・停止する場合があります。</li><li>本規約は必要に応じて改定されることがあります。</li></ul>`,
  disclaimer:`<p>本サービスの利用によって生じたいかなる損害についても、運営者は責任を負いません。</p>
<p>編集データはお使いの端末（ブラウザ）内にのみ保存されるため、ブラウザの設定変更やキャッシュ削除、端末の不具合などにより、データが失われる場合があります。重要な素材は編集前に必ずバックアップを取ってください。</p>
<p>また、ご利用のブラウザやデバイスによっては、一部機能が正常に動作しない場合があります。</p>`,
  privacy:`<p><b>当サイトでは、広告を一切掲載していません。</b></p>
<p><b>アップロードした動画・画像・音声ファイルはサーバーに送信されません。すべての処理はあなたのブラウザの中だけで行われます。</b></p>
<p>「保存」機能を使った場合、編集データはお使いの端末のブラウザ内（IndexedDB）にのみ保存され、外部に送信されることはありません。保存したデータは「プロジェクト」画面から削除できます。ブラウザの設定からサイトデータを削除しても消えます。</p>
<p>文字の書体はGoogle Fontsから、MP3の変換プログラムはcdnjsから読み込みます。このとき、IPアドレスなど通信に必要な情報が各サービスに送られますが、編集中のファイルや文章は送られません。</p>`,
  faq:[
['ログインやアカウント登録は必要ですか？','必要ありません。ページを開いてファイルを選ぶだけで使い始められます。'],
['動画や画像は外部に送信されますか？','送信されません。読み込んだファイルの処理は、すべてお使いのブラウザの中だけで行われます。'],
['「保存」と「書き出す」はどう違いますか？','<b>保存</b>は、編集の続きをあとで再開するための機能です。素材と編集内容をこのブラウザの中に残し、「プロジェクト」から開けます。別の端末や別のブラウザでは開けません。一度保存すると、その後の変更は自動で保存されます。<br><br><b>書き出す</b>は、完成したファイル（MP4・WebM・MP3）をダウンロードする機能です。SNSへの投稿などに使えますが、そのファイルから編集を再開することはできません。'],
['どの形式を選べばいいですか？','迷ったらMP4です。スマホやSNSでそのまま使えます。ブラウザがMP4に対応していない場合はWebMを選んでください。音声だけ欲しいときはMP3です。'],
['書き出しに時間がかかります。','動画は、編集内容を実際の再生と同じ速さで記録するため、動画の長さとほぼ同じ時間がかかります。書き出し中は別のタブに切り替えないでください。切り替えると一時停止し、戻ると再開します。MP3は再生を待たずに変換するので、短い時間で終わります。'],
['文字や画像の位置を変えるには？','プレビュー上の文字や画像を直接ドラッグします。角の丸をドラッグするか、ホイール、ピンチで大きさを変えられます。中央に近づけると吸い付きます。'],
['トラックはどう使い分けますか？','同じ時間に文字や画像、音を重ねたいときにトラックを増やします。テロップと画像は、上にあるトラックほど手前に表示されます。空のトラックは、名前の横の「×」で削除できます。'],
['スマホで操作しづらいです。','バーは、1回タップして選んでからドラッグすると動きます。選んでいないバーの上では、そのまま横にスクロールできます。長押しするとメニューが開きます。'],
['BGMが動画より長くて、最後が黒い画面になります。','BGMのバーを選び、「動画の終わりに長さを合わせる」を押してください。']]
},
en: {
  overview:`<p>Zanulis is a video editor where everything, from import to export, happens inside your browser. There is nothing to install and no account to create, and the video you edit is never sent anywhere. Pick a file and start.</p>
<p>The timeline has tracks for video, images, audio and text. Drag a bar to place it and pull its ends to change its length. Speed, volume, fades, reverse and text styling are set per bar.</p>
<p>Advanced color grading and elaborate transitions are left out on purpose.</p>`,
  terms:`<p>These terms set out the conditions for using Zanulis (“the service”). By using the service you are deemed to have agreed to them.</p>
<ul><li>The service is intended for personal use in editing video and audio.</li><li>Editing or creating content that infringes copyright, and any use for unlawful purposes, is prohibited.</li><li>All or part of the service may be changed or stopped without notice.</li><li>These terms may be revised as needed.</li></ul><p class="note">This is a translation of the Japanese text.</p>`,
  disclaimer:`<p>The operator accepts no liability for any damage arising from use of the service.</p>
<p>Your edits are stored only on your device, in the browser. They may be lost if browser settings change, site data is cleared, or the device fails. Always back up important media before editing.</p>
<p>Some features may not work properly on some browsers or devices.</p><p class="note">This is a translation of the Japanese text.</p>`,
  privacy:`<p><b>This site carries no advertising at all.</b></p>
<p><b>The video, images and audio you load are never sent to a server. Everything is processed inside your browser.</b></p>
<p>When you use Save, your edit is stored only in this browser (IndexedDB) and is not sent anywhere. You can delete saved data from Projects, or by clearing site data in your browser settings.</p>
<p>Fonts are loaded from Google Fonts and the MP3 converter from cdnjs. Those services receive the information needed for the connection, such as your IP address, but not your files or text.</p><p class="note">This is a translation of the Japanese text.</p>`,
  faq:[
['Do I need to log in or register?','No. Open the page, choose a file and start.'],
['Are my videos or images sent anywhere?','No. Files are processed entirely inside your browser.'],
['What is the difference between Save and Export?','<b>Save</b> lets you pick up the edit later. Your media and edit are kept in this browser and open from Projects. They cannot be opened on another device or browser. After the first save, further changes are saved automatically.<br><br><b>Export</b> downloads a finished file (MP4, WebM or MP3) you can post or share. You cannot resume editing from that file.'],
['Which format should I choose?','If unsure, MP4. It works on phones and social apps as is. If your browser cannot export MP4, choose WebM. For sound only, choose MP3.'],
['Why does exporting take so long?','Video is recorded at playback speed, so it takes about as long as the video itself. Avoid switching tabs: the export pauses and continues when you return. MP3 converts without playing through, so it is quick.'],
['How do I move text or images?','Drag them right in the preview. Drag a round corner, use the wheel, or pinch to resize. They snap when close to the center.'],
['When do I need more tracks?','When you want text, images or sounds to overlap in time. For text and images, higher tracks appear in front. Delete an empty track with the × next to its name.'],
['It is hard to use on my phone.','Tap a bar once to select it, then drag to move it. Swiping over bars you have not selected scrolls the timeline. Press and hold for a menu.'],
['My music is longer than the video and the ending is black.','Select the music bar and press “End together with the video”.']]
},
ko: {
  overview:`<p>Zanulis는 불러오기부터 내보내기까지 브라우저 안에서 모두 끝나는 영상 편집 도구입니다. 편집하는 영상은 외부로 전송되지 않습니다. 설치나 회원가입 없이 파일을 고르면 바로 시작할 수 있습니다.</p>
<p>타임라인은 영상·이미지·음성·자막 트랙으로 나뉩니다. 막대를 드래그해 위치를 정하고 끝을 잡아 길이를 조절합니다. 속도, 볼륨, 페이드, 거꾸로 재생, 자막 모양은 막대마다 설정할 수 있습니다.</p>
<p>본격적인 색 보정이나 화려한 전환 효과는 일부러 지원하지 않습니다.</p>`,
  terms:`<p>본 약관은 Zanulis(이하 ‘본 서비스’)의 이용 조건을 정합니다. 본 서비스를 이용한 시점에 본 약관에 동의한 것으로 간주합니다.</p>
<ul><li>본 서비스는 영상·음성 편집을 위한 개인 이용을 전제로 합니다.</li><li>저작권을 침해하는 콘텐츠의 편집·제작, 법령에 위반되는 목적의 이용은 금지합니다.</li><li>본 서비스의 전부 또는 일부는 예고 없이 변경·중단될 수 있습니다.</li><li>본 약관은 필요에 따라 개정될 수 있습니다.</li></ul><p class="note">일본어 원문을 번역한 것입니다.</p>`,
  disclaimer:`<p>본 서비스 이용으로 발생한 어떠한 손해에 대해서도 운영자는 책임을 지지 않습니다.</p>
<p>편집 데이터는 사용 중인 기기(브라우저) 안에만 저장되므로 브라우저 설정 변경, 캐시 삭제, 기기 고장 등으로 사라질 수 있습니다. 중요한 소재는 편집 전에 반드시 백업하세요.</p>
<p>브라우저나 기기에 따라 일부 기능이 정상적으로 동작하지 않을 수 있습니다.</p><p class="note">일본어 원문을 번역한 것입니다.</p>`,
  privacy:`<p><b>이 사이트에는 광고가 전혀 없습니다.</b></p>
<p><b>불러온 영상·이미지·음성 파일은 서버로 전송되지 않습니다. 모든 처리는 사용자의 브라우저 안에서만 이루어집니다.</b></p>
<p>‘저장’ 기능을 쓰면 편집 데이터는 이 브라우저 안(IndexedDB)에만 저장되며 외부로 전송되지 않습니다. 저장한 데이터는 ‘프로젝트’ 화면에서 삭제하거나 브라우저 설정에서 사이트 데이터를 지워 삭제할 수 있습니다.</p>
<p>글꼴은 Google Fonts에서, MP3 변환 프로그램은 cdnjs에서 불러옵니다. 이때 IP 주소 등 통신에 필요한 정보가 각 서비스로 전달되지만, 편집 중인 파일이나 글은 전달되지 않습니다.</p><p class="note">일본어 원문을 번역한 것입니다.</p>`,
  faq:[
['로그인이나 회원가입이 필요한가요?','필요 없습니다. 페이지를 열고 파일을 고르면 바로 시작할 수 있습니다.'],
['영상이나 이미지가 외부로 전송되나요?','전송되지 않습니다. 모든 처리는 브라우저 안에서만 이루어집니다.'],
['‘저장’과 ‘내보내기’는 어떻게 다른가요?','<b>저장</b>은 나중에 이어서 편집하기 위한 기능입니다. 소재와 편집 내용을 이 브라우저에 보관하며 ‘프로젝트’에서 열 수 있습니다. 다른 기기나 브라우저에서는 열 수 없습니다. 한 번 저장하면 이후 변경은 자동으로 저장됩니다.<br><br><b>내보내기</b>는 완성된 파일(MP4·WebM·MP3)을 다운로드하는 기능입니다. 그 파일로 편집을 이어갈 수는 없습니다.'],
['어떤 형식을 고르면 되나요?','고민되면 MP4를 고르세요. 휴대폰과 SNS에서 그대로 쓸 수 있습니다. 브라우저가 MP4를 지원하지 않으면 WebM을, 소리만 필요하면 MP3를 고르세요.'],
['내보내기가 오래 걸립니다.','영상은 재생 속도 그대로 기록하므로 영상 길이와 비슷한 시간이 걸립니다. 다른 탭으로 바꾸면 일시정지하고 돌아오면 다시 시작합니다. MP3는 재생을 기다리지 않으므로 금방 끝납니다.'],
['글자나 이미지 위치를 바꾸려면?','미리보기에서 직접 드래그하세요. 모서리의 동그라미를 드래그하거나 휠, 두 손가락으로 크기를 바꿀 수 있습니다. 가운데에 가까워지면 딱 붙습니다.'],
['트랙은 언제 늘리나요?','같은 시간에 글자, 이미지, 소리를 겹치고 싶을 때 늘립니다. 자막과 이미지는 위에 있는 트랙일수록 앞에 보입니다. 빈 트랙은 이름 옆의 ×로 삭제합니다.'],
['휴대폰에서 조작하기 어렵습니다.','막대를 한 번 눌러 선택한 뒤 드래그하면 움직입니다. 선택하지 않은 막대 위에서는 그대로 옆으로 스크롤됩니다. 길게 누르면 메뉴가 열립니다.'],
['배경음악이 영상보다 길어 끝이 검은 화면이 됩니다.','배경음악 막대를 선택하고 ‘영상이 끝나는 시점에 길이 맞추기’를 누르세요.']]
}};
const KEYS = [['Space','play'],['← / →',{ja:'1コマ移動（Shiftで1秒）',en:'Move one frame (Shift: 1 second)',ko:'한 프레임 이동 (Shift: 1초)'}],['Home / End',{ja:'先頭・終わりへ',en:'Go to start or end',ko:'처음·끝으로'}],['S','split'],['T','addTelop'],['Delete','del'],['Ctrl + D','dup'],['Ctrl + Z','undo'],['Ctrl + Shift + Z','redo'],['Ctrl + S','save'],['+ / −',{ja:'タイムラインの拡大・縮小',en:'Zoom the timeline',ko:'타임라인 확대·축소'}]];
const CREDITS = [
  { role:'roleDev',  name:'y.y',            href:'https://x.com/yy_dev1633',     img:'unnamed.jpg' },
  { role:'roleLogo', name:'めっちゃ初心者', href:'https://x.com/gkuikni',        img:'SDmQ4pRm_400x400.jpg' },
  { role:'',         name:'ActiveTK.',      href:'https://x.com/ActiveTK5929',   img:'avatar.png' },
];

const FLOW = {
ja:[['読み込む','端末のファイルを直接開きます。アップロードが終わるのを待つ必要はありません。'],['編集する','カット、テロップ、逆再生まで、端末の中で処理します。'],['保存する','編集の続きは、このブラウザの中に残ります。'],['書き出す','端末の中で動画にして、そのままダウンロードします。'],['通信を切っても','編集画面を開いたあとなら、機内モードでも編集とMP4・WebMの書き出しを続けられます。MP3への変換と、まだ読み込んでいない書体には通信が必要です。']],
en:[['Import','Opens files straight from your device. There is no upload to wait for.'],['Edit','Cuts, text and even reverse are processed on your device.'],['Save','Your work in progress stays in this browser.'],['Export','The video is made on your device and downloads right away.'],['Offline too','Once the editor is open, you can keep editing and exporting MP4 and WebM in airplane mode. MP3 conversion and fonts that have not loaded yet need a connection.']],
ko:[['불러오기','기기의 파일을 바로 엽니다. 업로드가 끝나기를 기다릴 필요가 없습니다.'],['편집','자르기, 자막, 역재생까지 기기 안에서 처리합니다.'],['저장','편집하던 내용은 이 브라우저 안에 남습니다.'],['내보내기','기기 안에서 영상을 만들어 바로 다운로드합니다.'],['연결이 끊겨도','편집 화면을 연 뒤에는 비행기 모드에서도 편집과 MP4·WebM 내보내기를 계속할 수 있습니다. MP3 변환과 아직 불러오지 않은 글꼴에는 연결이 필요합니다.']]
};

const SPECS = {
ja:[['読み込み','MP4、MOV、WebMなどの動画。JPEG、PNG、WebPなどの画像。MP3、WAV、M4Aなどの音声。対応する形式はブラウザによって変わります。'],['トラック','動画は1本。画像、音声、テロップは必要な数だけ追加できます。'],['速度','0.25倍から3倍。声の高さは変わりません。'],['音量','0〜200%、ミュート、フェードイン、フェードアウト。'],['逆再生','映像と音声に対応。'],['テロップ','15書体。文字色、ふち、背景、位置、大きさを変更できます。'],['縦横比','素材に合わせる、16:9、9:16、1:1、4:5。'],['書き出し','MP4とWebMは最大4K。音声だけのMP3、1コマのPNG画像にも対応。'],['保存','ブラウザの中に複数のプロジェクトを保存できます。一度保存すると、その後は自動保存されます。'],['ファイルの扱い','読み込んだファイルは外部に送信されません。処理はすべてブラウザの中で行います。'],['動作環境','Chrome、Edge、Safari、Firefoxの最新版。スマホとタブレットにも対応。<a href="#news/firefox-android">Android版Firefoxには既知の問題があります</a>。']],
en:[['Import','Video such as MP4, MOV and WebM. Images such as JPEG, PNG and WebP. Audio such as MP3, WAV and M4A. Exact formats depend on your browser.'],['Tracks','One video track. Add as many image, audio and text tracks as you need.'],['Speed','0.25x to 3x, with pitch kept.'],['Volume','0 to 200%, mute, fade in and fade out.'],['Reverse','Picture and sound.'],['Text','15 fonts. Set color, outline, background, position and size.'],['Shape','Match footage, 16:9, 9:16, 1:1 or 4:5.'],['Export','MP4 and WebM up to 4K, audio-only MP3, and single frames as PNG.'],['Saving','Keep several projects in your browser. After the first save, changes are saved automatically.'],['Your files','Files are never sent anywhere. All processing happens inside your browser.'],['Works on','Latest Chrome, Edge, Safari and Firefox, including phones and tablets. <a href="#news/firefox-android">Firefox for Android has a known issue</a>.']],
ko:[['불러오기','MP4, MOV, WebM 등의 영상. JPEG, PNG, WebP 등의 이미지. MP3, WAV, M4A 등의 음성. 지원 형식은 브라우저에 따라 다릅니다.'],['트랙','영상은 1개. 이미지, 음성, 자막은 필요한 만큼 추가할 수 있습니다.'],['속도','0.25배에서 3배. 목소리 높이는 그대로입니다.'],['볼륨','0~200%, 음소거, 페이드 인, 페이드 아웃.'],['역재생','영상과 소리를 지원합니다.'],['자막','글꼴 15종. 글자 색, 테두리, 배경, 위치, 크기를 바꿀 수 있습니다.'],['화면 비율','소재에 맞춤, 16:9, 9:16, 1:1, 4:5.'],['내보내기','MP4와 WebM은 최대 4K. 소리만 담은 MP3와 PNG 이미지도 지원합니다.'],['저장','브라우저 안에 여러 프로젝트를 저장할 수 있습니다. 한 번 저장하면 이후에는 자동 저장됩니다.'],['파일 처리','불러온 파일은 외부로 전송되지 않습니다. 모든 처리는 브라우저 안에서 이루어집니다.'],['사용 환경','Chrome, Edge, Safari, Firefox 최신 버전. 휴대폰과 태블릿도 지원합니다. <a href="#news/firefox-android">Android용 Firefox에는 알려진 문제가 있습니다</a>.']]
};

const NEWS = [
{ id:'firefox-android', date:'2026-12-26',
ja:{ title:'Android版Firefoxについて', body:`<p>Android版のFirefoxでZanulisに画像を追加すると、プレビューが黒いままになり、正常に編集できないことがあります。お急ぎの場合は、ChromeかEdgeをお使いください。</p>
<h2>起きること</h2><p>画像を追加しても表示されず、プレビューが黒いままになります。この状態で書き出すと、できあがった動画でも画像の部分が黒くなることがあります。</p>
<h2>解消法</h2><p>上から順に試してください。</p>
<ol><li><b>ChromeかEdgeで開く</b>同じページをAndroidのChromeかEdgeで開き、画像を追加してください。Firefoxで保存したプロジェクトは引き継がれないため、素材は追加し直す必要があります。</li>
<li><b>Firefoxを最新版にする</b>Google PlayでFirefoxを更新し、いったん完全に終了してから開き直してください。</li>
<li><b>画像を追加し直す</b>編集中の内容を保存してからページを再読み込みし、黒くなった画像を削除して、もう一度追加してください。</li>
<li><b>画像を小さくする</b>カメラで撮った写真のような大きい画像は、長い辺を2000ピクセル以下に縮小し、JPEGかPNGで保存してから追加してください。</li></ol>
<h2>Zanulis側の対応</h2><p>2026年12月26日の更新で、Android版Firefoxでは画像を縮小して読み込み、描画の方法も切り替えるようにしました。ただし、原因はまだ特定できておらず、すべての端末で直ることは確認できていません。</p>
<h2>直らないとき</h2><p>機種名、AndroidとFirefoxのバージョン、画像の形式を添えて、<a href="https://x.com/yy_dev1633" target="_blank" rel="noopener noreferrer">開発者のX</a>までお知らせください。</p>` },
en:{ title:'About Firefox for Android', body:`<p>When you add an image to Zanulis in Firefox for Android, the preview may stay black and editing may not work properly. If you are in a hurry, use Chrome or Edge.</p>
<h2>What happens</h2><p>The image you add does not appear and the preview stays black. If you export in this state, the image may be black in the finished video too.</p>
<h2>How to fix it</h2><p>Try these in order.</p>
<ol><li><b>Open it in Chrome or Edge</b>Open this same page in Chrome or Edge on Android and add your image there. Projects saved in Firefox do not carry over, so you will need to add your media again.</li>
<li><b>Update Firefox</b>Update Firefox in Google Play, close it completely, then open it again.</li>
<li><b>Add the image again</b>Save your edit, reload the page, delete the black image and add it once more.</li>
<li><b>Make the image smaller</b>For large images such as camera photos, shrink the long side to 2000 pixels or less, save as JPEG or PNG, then add it.</li></ol>
<h2>What we changed</h2><p>Since the update on December 26, 2026, Zanulis loads images at a reduced size in Firefox for Android and uses a different drawing method. The cause has not been identified yet, and we have not confirmed that this fixes it on every device.</p>
<h2>If it still does not work</h2><p>Tell the <a href="https://x.com/yy_dev1633" target="_blank" rel="noopener noreferrer">developer on X</a> your phone model, Android and Firefox versions, and the image format.</p>` },
ko:{ title:'Android용 Firefox 안내', body:`<p>Android용 Firefox에서 Zanulis에 이미지를 추가하면 미리보기가 검은 상태로 남아 정상적으로 편집할 수 없는 경우가 있습니다. 급하시면 Chrome이나 Edge를 사용하세요.</p>
<h2>증상</h2><p>이미지를 추가해도 표시되지 않고 미리보기가 검은 상태로 남습니다. 이 상태로 내보내면 완성된 영상에서도 이미지 부분이 검게 나올 수 있습니다.</p>
<h2>해결 방법</h2><p>위에서부터 차례로 시도하세요.</p>
<ol><li><b>Chrome이나 Edge로 열기</b>같은 페이지를 Android의 Chrome이나 Edge에서 열고 이미지를 추가하세요. Firefox에 저장한 프로젝트는 옮겨지지 않으므로 소재를 다시 추가해야 합니다.</li>
<li><b>Firefox 업데이트하기</b>Google Play에서 Firefox를 업데이트하고 완전히 종료한 뒤 다시 여세요.</li>
<li><b>이미지 다시 추가하기</b>편집 내용을 저장하고 페이지를 새로고침한 뒤, 검게 된 이미지를 삭제하고 다시 추가하세요.</li>
<li><b>이미지 크기 줄이기</b>카메라로 찍은 사진처럼 큰 이미지는 긴 변을 2000픽셀 이하로 줄이고 JPEG나 PNG로 저장한 뒤 추가하세요.</li></ol>
<h2>Zanulis의 대응</h2><p>2026년 12월 26일 업데이트부터 Android용 Firefox에서는 이미지를 줄여서 불러오고 그리는 방식도 바꿉니다. 다만 원인은 아직 밝혀지지 않았으며, 모든 기기에서 해결되는지는 확인하지 못했습니다.</p>
<h2>해결되지 않을 때</h2><p>기종, Android와 Firefox 버전, 이미지 형식을 적어 <a href="https://x.com/yy_dev1633" target="_blank" rel="noopener noreferrer">개발자의 X</a>로 알려 주세요.</p>` } }
];

const $ = id => document.getElementById(id);
const clamp = (v,a,b) => Math.min(b, Math.max(a, v));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let uidN = 0;
const uid = p => p + Date.now().toString(36) + (++uidN) + Math.random().toString(36).slice(2,5);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {   // プライベートモードなどで localStorage が使えなくても止まらないようにする
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
};
const isFxAndroid = /Android/.test(navigator.userAgent) && /Firefox\//.test(navigator.userAgent);
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const coarse = () => matchMedia('(pointer:coarse)').matches;
const narrow = () => matchMedia('(max-width:860px)').matches;
const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
function fmt(t){ if(!isFinite(t)||t<0) t=0; const d=Math.round(t*10), m=Math.floor(d/600), s=(d-m*600)/10; return m+':'+(s<10?'0':'')+s.toFixed(1); }
const TC_FPS=30;
function tc(t){ const f=Math.max(0,Math.floor((isFinite(t)?t:0)*TC_FPS+1e-3)), p=n=>(n<10?'0':'')+n; return p(Math.floor(f/108000))+':'+p(Math.floor(f/1800)%60)+':'+p(Math.floor(f/30)%60)+':'+p(f%30); }   // 時:分:秒:コマ
function fmtBytes(n){ return n>=1073741824 ? (n/1073741824).toFixed(2)+'GB' : n>=1048576 ? (n/1048576).toFixed(1)+'MB' : Math.max(1,Math.round(n/1024))+'KB'; }
function fmtClock(ts){ return new Date(ts).toLocaleTimeString(lang,{hour:'2-digit',minute:'2-digit'}); }
function fmtDate(ts){ return new Date(ts).toLocaleString(lang,{year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}); }

const IC = (d,o)=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="'+(o?'currentColor':'none')+'" stroke="'+(o?'none':'currentColor')+'" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const ICON = {
  prev:IC('<path d="M15 6l-7 6 7 6z"/>'), next:IC('<path d="M9 6l7 6-7 6z"/>'), end:IC('<path d="M18 5v14M5 5l10 7-10 7z"/>'),
  play:IC('<path d="M7 4.5v15l12.5-7.5z"/>',1), pause:IC('<path d="M6 4.5h4.2v15H6zM13.8 4.5H18v15h-4.2z"/>',1),
  start:IC('<path d="M6 5v14M19 5L9 12l10 7z"/>'), undo:IC('<path d="M8 5L4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3"/>'), redo:IC('<path d="M16 5l4 4-4 4M20 9H10a6 6 0 0 0 0 12h3"/>'),
  split:IC('<path d="M12 3v18M8 7H4v10h4M16 7h4v10h-4"/>'), dup:IC('<path d="M9 9h11v11H9zM15 9V4H4v11h5"/>'), del:IC('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  more:IC('<circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/>',1),
  gaps:IC('<path d="M3 5v14M21 5v14M7 12h4M9 9.5l2.5 2.5L9 14.5M17 12h-4M15 9.5L12.500 12l2.500 2.500"/>'), snap:IC('<path d="M6 4v8a6 6 0 0 0 12 0V4h-4v8a2 2 0 0 1-4 0V4zM6 8h4M14 8h4"/>'),
  zoomIn:IC('<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11h6M11 8v6"/>'), zoomOut:IC('<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11h6"/>'), zoomFit:IC('<path d="M3 5v14M21 5v14M6 12h12M9 9l-3 3 3 3M15 9l3 3-3 3"/>'),
  text:IC('<path d="M5 7V5h14v2M12 5v14M9 19h6"/>'), up:IC('<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>'), plus:IC('<path d="M12 5v14M5 12h14"/>'), x:IC('<path d="M6 6l12 12M18 6L6 18"/>'),
  note:IC('<path d="M9 18V5l10-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>'), menu:IC('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  sun:IC('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'), moon:IC('<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>'), folder:IC('<path d="M3 6h6l2 2h10v11H3z"/>')
};

// ---------- 言語 ----------
let lang = store.get('zanulis_lang');
if(!L[lang]){ const n=(navigator.language||'ja').slice(0,2).toLowerCase(); lang = L[n] ? n : (n==='ja'?'ja':'en'); }
const T = (k,v) => { let s = (L[lang][k]!==undefined ? L[lang][k] : L.ja[k]); if(s===undefined) return k; if(v) for(const n in v) s = s.split('{'+n+'}').join(v[n]); return s; };
function applyLang(){
  document.documentElement.lang = lang; document.title = T('title');
  document.querySelectorAll('[data-i18n]').forEach(e=>{ e.textContent = T(e.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(e=>{ e.placeholder = T(e.dataset.i18nPh); });
  document.querySelectorAll('[data-i18n-aria]').forEach(e=>{ e.setAttribute('aria-label', T(e.dataset.i18nAria)); });
  document.querySelectorAll('[data-i18n-title]').forEach(e=>{ e.title = T(e.dataset.i18nTitle); });
  $('langSel').value = lang;
}
function setLang(l){ $('toasts').replaceChildren(); lang=l; store.set('zanulis_lang',l); applyLang(); renderStatic(); refresh(); updateSaveState(); }

// ---------- 明るさ ----------
let theme = store.get('zanulis_theme') || 'dark';
function applyTheme(){ document.documentElement.dataset.theme = theme; $('themeBtn').innerHTML = theme==='dark' ? ICON.sun : ICON.moon; }
function toggleTheme(){ theme = theme==='dark'?'light':'dark'; store.set('zanulis_theme',theme); applyTheme(); }

// ---------- ダイアログ・通知・メニュー ----------
function openDlg(title, body, buttons, opt){
  opt = opt||{};
  const d = document.createElement('dialog');
  d.innerHTML = '<div class="dh"><span></span>'+(opt.locked?'':'<button class="btn icon ghost" data-x aria-label="'+esc(T('close'))+'">'+ICON.x+'</button>')+'</div><div class="db"></div><div class="df"></div>';
  d.querySelector('.dh span').textContent = title;
  const b = d.querySelector('.db'); if(typeof body==='string') b.innerHTML = body; else if(body) b.append(body);
  d.result = undefined;
  (buttons||[]).forEach(x=>{ const el=document.createElement('button'); el.className='btn '+(x.cls||''); el.textContent=x.label; el.type='button';
    el.onclick=()=>{ if(x.on){ x.on(d); return; } d.result=x.val; d.close(); }; d.querySelector('.df').append(el); });
  const X = d.querySelector('[data-x]'); if(X) X.onclick=()=>d.close();
  d.addEventListener('cancel', e=>{ if(opt.locked) e.preventDefault(); });
  if(!opt.locked) d.addEventListener('pointerdown', e=>{ if(e.target===d){ const r=d.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) d.close(); } });
  d.closed = new Promise(r=> d.addEventListener('close', ()=>{ d.remove(); r(d.result); }));
  document.body.append(d); d.showModal();
  return d;
}
const say = (title,msg) => openDlg(title, '<p style="white-space:pre-line">'+esc(msg||'')+'</p>', [{label:T('ok'),cls:'primary'}]).closed;
const ask = (title,msg,okLabel,danger) => openDlg(title, '<p>'+esc(msg)+'</p>', [{label:T('cancel')},{label:okLabel,cls:danger?'danger':'primary',val:true}]).closed.then(v=>v===true);
let toastTimer=null;
function toast(msg, act){
  const t=document.createElement('div'); t.className='toast'; t.textContent=msg;
  if(act){ const b=document.createElement('button'); b.textContent=act.label; b.onclick=()=>{ t.remove(); act.on(); }; t.append(b); }
  $('toasts').replaceChildren(t); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.remove(), act?6000:3200);
}
// 進行状況の表示
const load = {
  d:null, onCancel:null,
  show(msg,onCancel){ this.hide(); this.onCancel=onCancel||null;
    this.d = openDlg(msg, '<div class="prog ind"><div></div></div><p></p>', onCancel?[{label:T('cancel'),on:()=>{ const f=this.onCancel; if(f){ this.onCancel=null; f(); } }}]:[], {locked:true}); },
  set(msg,p,note){ if(!this.d) return; this.d.querySelector('.dh span').textContent=msg;
    const g=this.d.querySelector('.prog'); g.classList.toggle('ind',p==null); if(p!=null) g.firstChild.style.width=p+'%'; else g.firstChild.style.width='';
    if(note!==undefined) this.d.querySelector('.db p').textContent=note; },
  hide(){ if(this.d){ this.d.close(); this.d=null; } }
};
let ctxEl=null, ctxAway=null;
function closeCtx(){ if(ctxEl){ ctxEl.remove(); ctxEl=null; removeEventListener('pointerdown',ctxAway,true); } }
function openCtx(x,y,items){
  closeCtx();
  const m=document.createElement('div'); m.className='ctx'; m.setAttribute('role','menu');
  items.forEach(i=>{ if(!i){ m.append(document.createElement('hr')); return; }
    const b=document.createElement('button'); b.type='button'; b.setAttribute('role','menuitem'); b.textContent=i.label; b.disabled=!!i.off; if(i.danger) b.className='danger';
    b.onclick=()=>{ closeCtx(); i.on(); }; m.append(b); });
  document.body.append(m);
  m.style.left=clamp(x,6,innerWidth-m.offsetWidth-6)+'px'; m.style.top=clamp(y,6,innerHeight-m.offsetHeight-6)+'px';
  ctxEl=m; ctxAway=e=>{ if(!m.contains(e.target)) closeCtx(); };
  setTimeout(()=>{ if(ctxEl===m) addEventListener('pointerdown',ctxAway,true); },0);
}

// ============================================================
//  2. 編集データ
//     S … 元に戻す／やり直しの対象になる編集内容（JSONだけで表せる）
//     media … 読み込んだ素材。クリップは素材のIDを参照するだけなので、分割・複製が一瞬で終わる
// ============================================================
const KINDS=['telop','image','video','audio'];
const blank = () => ({ items:[], tracks:{telop:1,image:1,video:1,audio:1}, aspect:'auto', res:'src', lib:[] });
let S = blank();
const media = new Map();
const ui = { sel:null, t:0, playing:false, exporting:false, cancel:false, pps:60, autoFit:true, snap:true, active:{telop:0,image:0,video:0,audio:0},
             format:null, tab:1, editing:null, projectId:null, savedAt:0, savedAuto:false };
const REV_FPS=24, MIN_DUR=0.1, IMG_DUR=4, TELOP_DUR=2.5;

const FONTS = {
  gothic:{g:'ja',n:{ja:'ゴシック',en:'Gothic',ko:'고딕'},f:'"Noto Sans JP","Noto Sans KR","Hiragino Sans","Yu Gothic","Meiryo",sans-serif',w:700},
  mincho:{g:'ja',n:{ja:'明朝',en:'Mincho',ko:'명조'},f:'"Shippori Mincho","Hiragino Mincho ProN","Yu Mincho",serif',w:700},
  round:{g:'ja',n:{ja:'丸ゴシック',en:'Rounded',ko:'둥근 고딕'},f:'"M PLUS Rounded 1c","Hiragino Maru Gothic ProN",sans-serif',w:800},
  pop:{g:'ja',n:{ja:'極太',en:'Heavy',ko:'아주 굵게'},f:'"Dela Gothic One","Yu Gothic",sans-serif',w:400},
  mono:{g:'ja',n:{ja:'等幅',en:'Mono',ko:'고정폭'},f:'"M PLUS 1 Code",Consolas,"MS Gothic",monospace',w:700},
  hand:{g:'ja',n:{ja:'手書き風',en:'Handwritten',ko:'손글씨'},f:'"Yomogi","Yu Kyokasho",cursive',w:400},
  bebas:{g:'en',n:'Bebas Neue',f:'"Bebas Neue","Noto Sans JP",sans-serif',w:400}, anton:{g:'en',n:'Anton',f:'"Anton","Noto Sans JP",sans-serif',w:400},
  playfair:{g:'en',n:'Playfair',f:'"Playfair Display","Shippori Mincho",serif',w:800}, pacifico:{g:'en',n:'Pacifico',f:'"Pacifico","Yomogi",cursive',w:400},
  marker:{g:'en',n:'Marker',f:'"Permanent Marker","Yomogi",cursive',w:400}, pixel:{g:'en',n:'Pixel',f:'"Press Start 2P","M PLUS 1 Code",monospace',w:400},
  kgothic:{g:'ko',n:'고딕',f:'"Noto Sans KR","Malgun Gothic",sans-serif',w:700}, khan:{g:'ko',n:'블랙한산스',f:'"Black Han Sans","Noto Sans KR",sans-serif',w:400}, kpen:{g:'ko',n:'나눔펜',f:'"Nanum Pen Script","Noto Sans KR",cursive',w:400}
};
const fontName = f => typeof f.n==='string' ? f.n : f.n[lang];
const LOOKS = [
  {color:'#FFFFFF',strokeOn:true,stroke:'#000000',bgOn:false}, {color:'#111111',strokeOn:true,stroke:'#FFFFFF',bgOn:false},
  {color:'#FFE14A',strokeOn:true,stroke:'#1B1B1B',bgOn:false}, {color:'#FFFFFF',strokeOn:true,stroke:'#D8343F',bgOn:false},
  {color:'#FFFFFF',strokeOn:false,bgOn:true,bg:'#111111'}, {color:'#111111',strokeOn:false,bgOn:true,bg:'#FFFFFF'}
];

const byId = id => S.items.find(i=>i.id===id);
const selItem = () => ui.sel ? byId(ui.sel) : null;
const isMedia = i => i.kind==='video'||i.kind==='audio';
const isVisual = i => i.kind!=='audio';
const durOf = i => isMedia(i) ? Math.max(0.02,(i.out-i.in)/i.speed) : i.dur;
const endOf = i => i.start+durOf(i);
const endAll = () => S.items.reduce((m,i)=>Math.max(m,endOf(i)),0);          // 実際に中身がある長さ（再生・書き出しはここまで）
const activeAt = (i,t) => t>=i.start-1e-6 && t<endOf(i)-1e-6;
const srcAt = (i,t) => i.reverse ? i.out-(t-i.start)*i.speed : i.in+(t-i.start)*i.speed;
const nameOf = i => i.kind==='telop' ? (i.text.replace(/\n/g,' ')||T('telopDef')) : (media.get(i.media)||{}).name||'';
const onTrack = (kind,track,except) => S.items.filter(i=>i.kind===kind&&i.track===track&&i!==except).sort((a,b)=>a.start-b.start);
function envAt(i,t){ let e=1; if(i.fadeIn>0) e=Math.min(e,(t-i.start)/i.fadeIn); if(i.fadeOut>0) e=Math.min(e,(endOf(i)-t)/i.fadeOut); return clamp(e,0,1); }

function findFree(kind,track,start,dur){ let s=start; for(const o of onTrack(kind,track)) if(s<endOf(o)-.001 && s+dur>o.start+.001) s=endOf(o); return s; }
// 同じトラックで重なったら、前半に落とせば「その前に割り込み」、後半なら「その後ろ」に置いて、後続を押し出す
function settle(it){
  const others=onTrack(it.kind,it.track,it), d=durOf(it), s=it.start;
  const hit=others.find(o=>s<endOf(o)-.001 && s+d>o.start+.001);
  if(!hit) return;
  it.start = s < hit.start+durOf(hit)/2 ? Math.min(s,hit.start) : endOf(hit);
  const prev=others.filter(o=>o!==hit && o.start<hit.start && endOf(o)>it.start+.001).pop(); if(prev && it.start<endOf(prev)) it.start=endOf(prev);
  let cur=endOf(it);
  for(const o of others){ if(endOf(o)<=it.start+.001) continue; if(o.start<cur-.001) o.start=cur; cur=Math.max(cur,endOf(o)); }
}
function closeGaps(kind,track){ let cur=0, n=0; onTrack(kind,track).forEach(i=>{ if(i.start>cur+.001){ i.start=cur; n++; } cur=endOf(i); }); return n; }

// ---------- 元に戻す／やり直し ----------
let hist=[], hi=-1, savedSnap=null;
const snapStr = () => JSON.stringify(S);
function commit(){ const s=snapStr(); if(hist[hi]===s) return false; hist=hist.slice(0,hi+1); hist.push(s); if(hist.length>120) hist.shift(); hi=hist.length-1; onEdited(); return true; }
function resetHistory(){ hist=[snapStr()]; hi=0; }
async function travel(d){
  if(ui.exporting||ui.editing) return; const n=hi+d; if(n<0||n>=hist.length) return;
  stop(); hi=n; S=JSON.parse(hist[hi]); if(!byId(ui.sel)) ui.sel=null;
  KINDS.forEach(k=>{ ui.active[k]=Math.min(ui.active[k],S.tracks[k]-1); });
  onEdited(); refresh(); await ensureAllReverse();
}
function onEdited(){ updateSaveState(); scheduleAutosave(); }
const signature = () => snapStr()+'|'+$('projectName').value.trim();
const isDirty = () => (S.items.length>0||S.lib.length>0) && signature()!==savedSnap;

// ============================================================
//  3. 素材の読み込み
// ============================================================
const EXT={video:/\.(mp4|m4v|mov|webm|mkv|ogv|avi|3gp|ts|mts)$/i,audio:/\.(mp3|m4a|aac|wav|ogg|oga|opus|flac|weba)$/i,image:/\.(png|jpe?g|gif|webp|avif|bmp|svg|heic|heif)$/i};
function kindOfFile(f,name){ const t=f.type||''; for(const k of ['video','audio','image']) if(t.startsWith(k+'/')) return k; for(const k in EXT) if(EXT[k].test(name||f.name||'')) return k; return null; }
function once(el,ok,ng,ms){ return new Promise((res,rej)=>{ let tm; const done=f=>e=>{ clearTimeout(tm); el.removeEventListener(ok,a); el.removeEventListener(ng,b); f(e); };
  const a=done(res), b=done(()=>rej(new Error(T('er_broken')))); el.addEventListener(ok,a); el.addEventListener(ng,b); tm=setTimeout(done(()=>rej(new Error(T('er_time')))),ms||30000); }); }
function seekEl(el,t,ms){
  return new Promise(res=>{
    if(Math.abs(el.currentTime-t)<.004 && el.readyState>=2 && !el.seeking) return res();
    let tm; const fin=()=>{ clearTimeout(tm); el.removeEventListener('seeked',fin); res(); };
    el.addEventListener('seeked',fin); tm=setTimeout(fin,ms||2500);
    try{ el.currentTime=t; }catch(e){ fin(); }
  });
}
function thumbOf(src,w,h){ const c=document.createElement('canvas'); c.width=160; c.height=100; const x=c.getContext('2d'); x.fillStyle='#000'; x.fillRect(0,0,160,100); const s=Math.max(160/w,100/h); x.drawImage(src,(160-w*s)/2,(100-h*s)/2,w*s,h*s); return c.toDataURL('image/jpeg',.72); }
async function loadImage(m){
  const im=new Image(); im.src=m.url; await once(im,'load','error').catch(e=>{ if(!im.complete||!im.naturalWidth) throw e; });
  try{ await im.decode(); }catch(e){}   // 展開が終わる前に描くと、黒いままになるブラウザがある
  m.img=im; const w=im.naturalWidth, h=im.naturalHeight, lim=isFxAndroid?2048:coarse()?4096:8192, k=Math.min(1,lim/Math.max(w,h));
  // Android版Firefoxと、大きすぎる画像では、縮小した複製のほうを描画に使う
  if(w&&(isFxAndroid||k<1)){ const W=Math.max(1,Math.round(w*k)), H=Math.max(1,Math.round(h*k)); let b=null; try{ b=await createImageBitmap(im,{resizeWidth:W,resizeHeight:H,resizeQuality:'high'}); }catch(e){}
    if(!b||b.width!==W){ b=document.createElement('canvas'); b.width=W; b.height=H; b.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0,W,H); } m.img=b; }
  return im;
}

// ファイルを調べて素材として登録する（長さ・大きさ・サムネイル）
async function probe(file,name,id){
  name=name||file.name||'file';
  let kind=kindOfFile(file,name); if(!kind) throw new Error(T('er_type'));
  const m={ id:id||uid('m'), name, kind, file, url:URL.createObjectURL(file), size:file.size, dur:0, w:0, h:0, thumb:null, rev:new Map(), bmp:new Map(), revAudio:new Map() };
  try{
    if(kind==='image'){
      const im=await loadImage(m); m.w=im.naturalWidth||800; m.h=im.naturalHeight||600; m.thumb=thumbOf(im,m.w,m.h);
    } else {
      const el=document.createElement(kind==='audio'?'audio':'video'); el.preload='auto'; el.muted=true; el.playsInline=true; el.setAttribute('playsinline','');
      const p=once(el,'loadedmetadata','error'); el.src=m.url; el.load(); await p;
      if(!isFinite(el.duration)){   // 画面録画などで長さが書かれていないファイルは、末尾まで飛ばして測る
        const q=new Promise(r=>{ const f=()=>{ if(isFinite(el.duration)){ el.removeEventListener('durationchange',f); r(); } }; el.addEventListener('durationchange',f); setTimeout(r,8000); });
        el.currentTime=1e7; await q; if(!isFinite(el.duration)) throw new Error(T('er_broken'));
      }
      m.dur=el.duration; if(!(m.dur>0)) throw new Error(T('er_broken'));
      if(kind==='video' && !el.videoWidth){ m.kind='audio'; m.warn='w_novideo'; }
      if(m.kind==='video'){ m.w=el.videoWidth; m.h=el.videoHeight; await seekEl(el,Math.min(.2,m.dur/2)); try{ m.thumb=thumbOf(el,m.w,m.h); }catch(e){} }
      el.removeAttribute('src'); el.load();
    }
  }catch(e){ URL.revokeObjectURL(m.url); throw e; }
  media.set(m.id,m);
  if(m.kind==='audio') makePeaks(m); else queueStrip(m);
  return m;
}
// 音声バーに出す波形（小さいサンプルレートで読むのでメモリをあまり使わない）
async function makePeaks(m){
  if(m.size>120e6) return;
  try{
    let oc; try{ oc=new OfflineAudioContext(1,1,8000); }catch(e){ oc=new OfflineAudioContext(1,1,44100); }
    const b=await oc.decodeAudioData(await m.file.arrayBuffer()), d=b.getChannelData(0), n=Math.ceil(b.duration*40), st=d.length/n, p=new Float32Array(n);
    let mx=.001; for(let i=0;i<n;i++){ let v=0; for(let j=Math.floor(i*st),e=Math.min(d.length,Math.floor((i+1)*st));j<e;j+=3){ const a=Math.abs(d[j]); if(a>v) v=a; } p[i]=v; if(v>mx) mx=v; }
    for(let i=0;i<n;i++) p[i]/=mx; m.peaks=p; renderTimeline();
  }catch(e){}
}

// 動画バーに並べるコマ。再生や書き出しの邪魔をしないよう、1本ずつ裏で作る
let stripQ=Promise.resolve();
function queueStrip(m){
  if(m.kind==='image'){ const c=document.createElement('canvas'); c.width=Math.min(160,Math.max(20,Math.round(48*m.w/m.h))); c.height=48; try{ c.getContext('2d').drawImage(m.img,0,0,c.width,48); }catch(e){} m.strip={n:1,of:1,tw:c.width,c}; return; }
  stripQ=stripQ.then(()=>makeStrip(m)).catch(()=>{});
}
async function makeStrip(m){
  if(!media.has(m.id)||m.kind!=='video') return; const el=document.createElement('video'); el.muted=true; el.preload='auto'; el.playsInline=true; const p=once(el,'loadeddata','error',15000); el.src=m.url; el.load(); await p;
  const n=clamp(Math.round(m.dur/1.5),4,48), tw=Math.min(160,Math.max(18,Math.round(48*m.w/m.h))), c=document.createElement('canvas'); c.width=n*tw; c.height=48; const x=c.getContext('2d');
  const show=k=>{ m.strip={n:k,of:n,tw,c}; tlIn.querySelectorAll('.bar.k-video').forEach(b=>{ const i=byId(b.dataset.id); if(i&&i.media===m.id) film(b,i,m); }); };
  for(let k=0;k<n;k++){ while(ui.playing||ui.exporting||load.d) await sleep(400); if(!media.has(m.id)) break; await seekEl(el,(k+.5)/n*m.dur,1500); x.drawImage(el,k*tw,0,tw,48); if(k===3||k%12===11) show(k+1); }
  show(n); el.removeAttribute('src'); el.load();
}

function makeItem(m,start,track){
  const b={ id:uid('i'), kind:m.kind, media:m.id, start:start, track:track||0, fadeIn:0, fadeOut:0 };
  if(m.kind!=='image') Object.assign(b,{in:0,out:m.dur,speed:1,volume:1,reverse:false});
  else b.dur=IMG_DUR;
  if(m.kind!=='audio') Object.assign(b,{fit:'contain',scale:1,x:.5,y:.5});
  if(m.kind==='image') b.layer='front';
  return b;
}
function placeMedia(m,at){
  const k=m.kind, tr=ui.active[k]||0, d=k==='image'?IMG_DUR:m.dur; let s;
  if(k==='video' && at==null) s=onTrack('video',0).reduce((x,i)=>Math.max(x,endOf(i)),0);   // 動画は最後の動画の後ろ
  else s=findFree(k,tr,at==null?Math.min(ui.t,endAll()):at,d);                                // 画像・音声は再生位置（BGMが動画の後ろに回らない）
  const it=makeItem(m,s,tr); S.items.push(it); return it;
}
async function addFiles(list,at){
  const files=Array.from(list||[]); if(!files.length||ui.exporting) return;
  stop(); showEditor(); load.show(T('ld',{a:1,b:files.length}));
  const bad=[]; let first=null, n=0;
  for(const f of files){
    load.set(T('ld',{a:++n,b:files.length}),Math.round((n-1)/files.length*100),f.size>1e9?T('w_big'):f.name);
    try{ const m=await probe(f); S.lib.push(m.id); const it=placeMedia(m,at); if(at!=null) at=endOf(it); if(!first) first=it; if(m.warn) toast(T(m.warn,{n:m.name})); }
    catch(e){ bad.push(f.name+'\n  '+e.message); }
  }
  load.hide(); $('fileInput').value='';
  if(first){ ui.sel=first.id; if(ui.t<first.start||ui.t>=endOf(first)) ui.t=first.start; if(ui.autoFit) fitZoom(); setTab(1); commit(); }
  refresh();
  if(bad.length) say(T('er_load'),bad.join('\n'));
}

// ============================================================
//  4. 音の通り道と、クリップごとの再生用メディア
//     クリップ → gain → bus → speaker（書き出し中は無音）／録音用の出口
// ============================================================
// 音量メーター（左右、-48〜0dB）
const meter={an:null,lv:[-60,-60],buf:new Float32Array(1024)};
function drawMeter(on){
  const c=$('meter'), w=c.clientWidth, h=c.clientHeight; if(!w||!h) return; const d=devicePixelRatio||1; if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){ c.width=Math.round(w*d); c.height=Math.round(h*d); }
  const x=c.getContext('2d'), st=getComputedStyle(document.documentElement), y=v=>10+(h-20)*clamp(-v/48,0,1); x.setTransform(d,0,0,d,0,0); x.clearRect(0,0,w,h);
  for(let k=0;k<2;k++){
    let p=-60; if(on&&meter.an){ meter.an[k].getFloatTimeDomainData(meter.buf); let m=0; for(const v of meter.buf){ const a=Math.abs(v); if(a>m) m=a; } p=m>0?20*Math.log10(m):-60; } meter.lv[k]=on?Math.max(p,meter.lv[k]-1.6):-60;
    const X=5+k*5, v=meter.lv[k]; x.fillStyle=st.getPropertyValue('--soft'); x.fillRect(X,10,4,h-20); [[-48,-12,'#4FA673'],[-12,-3,'#D9A73C'],[-3,0,'#FF4D40']].forEach(([a,b,q])=>{ if(v>a){ x.fillStyle=q; const t=y(Math.min(v,b)); x.fillRect(X,t,4,y(a)-t); } });
  }
  x.fillStyle=st.getPropertyValue('--faint'); x.font='9px '+st.getPropertyValue('--mono'); x.textAlign='right'; x.textBaseline='middle'; [0,12,24,36,48].forEach(v=>x.fillText(v,w-3,y(-v)));
}
let actx=null, bus=null, speaker=null;
function audio(){
  if(!actx){ actx=new (window.AudioContext||window.webkitAudioContext)(); bus=actx.createGain(); speaker=actx.createGain(); bus.connect(speaker); speaker.connect(actx.destination);
    bus.channelCount=2; bus.channelCountMode='explicit'; const sp=actx.createChannelSplitter(2); bus.connect(sp); meter.an=[0,1].map(k=>{ const a=actx.createAnalyser(); a.fftSize=1024; sp.connect(a,k); return a; }); }
  if(actx.state!=='running') actx.resume().catch(()=>{});
  return actx;
}
const rts=new Map();
function rtOf(i){
  let r=rts.get(i.id); if(r) return r;
  const m=media.get(i.media); if(!m) return null;
  const el=document.createElement(m.kind==='audio'?'audio':'video'); el.preload='auto'; el.playsInline=true; el.setAttribute('playsinline',''); el.setAttribute('webkit-playsinline','');
  r={el,gain:null,rev:null,lvl:-1,since:0}; r.ready=once(el,'loadedmetadata','error').catch(()=>{ r.broken=true; });
  el.src=m.url; el.load(); rts.set(i.id,r); return r;
}
function wire(r){ if(r.gain) return; audio(); r.gain=actx.createGain(); r.gain.gain.value=0; r.lvl=0; r.gain.connect(bus); try{ actx.createMediaElementSource(r.el).connect(r.gain); }catch(e){} }
function setLevel(r,v){ if(!r.gain||Math.abs(v-r.lvl)<.002) return; r.lvl=v; r.gain.gain.setTargetAtTime(v,actx.currentTime,.012); }
function stopRev(r){ if(r.rev){ try{ r.rev.stop(); }catch(e){} r.rev=null; } }
function dropRt(id){ const r=rts.get(id); if(!r) return; rts.delete(id); stopRev(r); try{ r.el.pause(); if(r.gain) r.gain.disconnect(); r.el.removeAttribute('src'); r.el.load(); }catch(e){} }
function sweepRts(){ for(const id of [...rts.keys()]) if(!byId(id)) dropRt(id); }

// ---------- 逆再生 ----------
// 1秒24コマの画像（JPEG）を素材ごとに持つ。端を縮めても作り直さず、伸ばしたときは足りない分だけ作る
const revIdx=(m,s)=>clamp(Math.floor(s*REV_FPS+1e-4),0,Math.max(0,Math.ceil(m.dur*REV_FPS)-1));
const revKey=i=>[i.in.toFixed(3),i.out.toFixed(3),i.speed].join('|');
function revMissing(i){ const m=media.get(i.media), a=revIdx(m,i.in), b=revIdx(m,i.out-.001), o=[]; for(let k=a;k<=b;k++) if(!m.rev.has(k)) o.push(k); return o; }
async function decode(m){ return audio().decodeAudioData(await m.file.arrayBuffer()); }
async function grabByPlaying(el,m,i,w,h,total,stopped){
  if(!el.requestVideoFrameCallback||document.hidden) return;
  const mute=el.muted, pool=Array.from({length:6},()=>{ const c=document.createElement('canvas'); c.width=w; c.height=h; return c; }), jobs=[]; let got=0, last=performance.now();
  try{
    await seekEl(el,i.in); el.muted=true; el.playbackRate=1;
    const cb=(n,meta)=>{ last=performance.now(); const k=revIdx(m,meta.mediaTime+.002), c=pool.length&&!m.rev.has(k)&&pool.pop(); if(c){ c.getContext('2d').drawImage(el,0,0,w,h); jobs.push(new Promise(z=>c.toBlob(b=>{ if(b&&!m.rev.has(k)){ m.rev.set(k,b); got++; } pool.push(c); z(); },'image/jpeg',.92))); } if(!el.paused) el.requestVideoFrameCallback(cb); };
    el.requestVideoFrameCallback(cb); await el.play();
    while(!stopped()&&!el.ended&&el.currentTime<i.out&&performance.now()-last<1200){ await sleep(80); load.set(T('ld_rev',{p:Math.round(got/total*90)}),got/total*90); }
  }catch(e){} finally{ el.pause(); el.muted=mute; await Promise.all(jobs); }
}
async function ensureReverse(i){
  const m=media.get(i.media); if(!m||i.kind!=='video') return true;
  const miss=revMissing(i), key=revKey(i), needA=!m.revAudio.has(key);
  if(!miss.length && !needA) return true;
  let cancel=false; load.show(T('ld_rev',{p:0}),()=>{ cancel=true; });
  try{
    if(miss.length){
      const r=rtOf(i); await r.ready; if(r.broken) throw new Error(T('er_broken'));
      const k=Math.min(1,1920/Math.max(m.w,m.h)), c=document.createElement('canvas'); c.width=Math.round(m.w*k); c.height=Math.round(m.h*k); const x=c.getContext('2d');
      await grabByPlaying(r.el,m,i,c.width,c.height,miss.length,()=>cancel);   // まず普通に再生しながら取り込み、抜けたコマだけを頭出しで補う（コマごとの頭出しより速い）
      for(let n=0;n<miss.length;n++){
        if(cancel) return false; if(m.rev.has(miss[n])) continue;
        await seekEl(r.el,Math.min((miss[n]+.5)/REV_FPS,m.dur-.01)); x.drawImage(r.el,0,0,c.width,c.height);
        const b=await new Promise(z=>c.toBlob(z,'image/jpeg',.92)); if(!b) throw new Error(T('er_rev'));
        m.rev.set(miss[n],b); load.set(T('ld_rev',{p:Math.round((n+1)/miss.length*95)}),(n+1)/miss.length*95);
      }
    }
    if(cancel) return false;
    if(needA){
      let out=null;
      try{ const b=await decode(m), a=Math.floor(i.in*b.sampleRate), z=Math.min(b.length,Math.floor(i.out*b.sampleRate));
        if(z>a){ let ch=[]; for(let c=0;c<Math.min(2,b.numberOfChannels);c++) ch.push(b.getChannelData(c).slice(a,z).reverse()); if(i.speed!==1) ch=stretch(ch,b.sampleRate,i.speed); out=actx.createBuffer(ch.length,ch[0].length,b.sampleRate); ch.forEach((d,c)=>out.copyToChannel(d,c)); }
      }catch(e){}   // 音声の入っていない動画
      if(m.revAudio.size>6) m.revAudio.clear(); m.revAudio.set(key,out);
    }
    return true;
  } finally { load.hide(); }
}
async function ensureAllReverse(){ for(const i of S.items.filter(x=>x.reverse)){ let ok=false; try{ ok=await ensureReverse(i); }catch(e){} if(!ok){ i.reverse=false; toast(T('er_rev')); commit(); refresh(); } } requestRender(); }
async function setReverse(i,on){
  stop(); if(!on){ i.reverse=false; const r=rts.get(i.id); if(r) stopRev(r); commit(); refresh(); return; }
  let ok=false; try{ ok=await ensureReverse(i); }catch(e){ say(T('er_rev'),e.message); }
  if(ok){ i.reverse=true; commit(); } refresh();
}
const bmpMax=()=>coarse()?8:16;
function loadBmp(m,k){
  const h=m.bmp.get(k); if(h) return h.p; const b=m.rev.get(k); if(!b) return Promise.resolve(null);
  const o={b:null,p:null}; o.p=createImageBitmap(b).then(x=>{ if(m.bmp.get(k)===o) o.b=x; else x.close(); return x; }).catch(()=>null); m.bmp.set(k,o);
  while(m.bmp.size>bmpMax()){ const f=m.bmp.keys().next().value, v=m.bmp.get(f); m.bmp.delete(f); if(v.b) v.b.close(); }
  return o.p;
}
function pumpRev(i,t){ const m=media.get(i.media); for(let n=0;n<8;n++){ const tt=Math.max(i.start,t+n/REV_FPS); if(tt<endOf(i)) loadBmp(m,revIdx(m,srcAt(i,tt))); } }
function revFrame(i,t){ const m=media.get(i.media), k=revIdx(m,srcAt(i,t)); for(let d=0;d<8;d++){ const o=m.bmp.get(k+d); if(o&&o.b) return o.b; } return null; }

// 声の高さを変えずに長さを変える（逆再生＋速度、MP3書き出しで使用。WSOLA法）
function stretch(ch,sr,speed){
  const len=ch[0].length, N=Math.round(sr*.05)&~1, H=N/2, R=Math.round(sr*.011), outLen=Math.max(1,Math.ceil(len/speed)), mono=ch[0];
  const win=new Float32Array(N); for(let i=0;i<N;i++) win[i]=.5-.5*Math.cos(2*Math.PI*i/N);
  const out=ch.map(()=>new Float32Array(outLen+N)); let nat=0;
  for(let k=0,o=0;o<outLen;k++,o+=H){
    let p=Math.round(k*H*speed);
    if(k>0){ let best=-Infinity,bp=p; for(let d=-R;d<=R;d+=3){ const q=p+d; if(q<0||q+H>=len) continue; let c=0; for(let j=0;j<H;j+=6) c+=mono[q+j]*(mono[nat+j]||0); if(c>best){ best=c; bp=q; } } p=bp; }
    for(let c=0;c<ch.length;c++){ const s=ch[c], d=out[c]; for(let j=0;j<N;j++){ const w=(k===0&&j<H)?1:win[j]; d[o+j]+=(s[p+j]||0)*w; } }
    nat=p+H;
  }
  return out.map(d=>d.subarray(0,outLen).slice());
}

// ============================================================
//  5. 描画（プレビューと書き出しで同じ関数を使う）
// ============================================================
// Android版Firefoxでは、GPUを使わない描画に切り替える（画像が黒くなる問題への対策）
const cv=$('cv'), g2=cv.getContext('2d',isFxAndroid?{willReadFrequently:true}:undefined);
const even=n=>Math.max(2,Math.round(n/2)*2);
function outSize(){
  const v=S.items.find(i=>i.kind==='video')||S.items.find(i=>i.kind==='image'), m=v&&media.get(v.media);
  let w=1920,h=1080; if(m){ w=m.w; h=m.h; const cap=m.kind==='image'?1920:3840, k=Math.min(1,cap/Math.max(w,h)); w*=k; h*=k; }
  const res=S.res==='src'?0:+S.res;
  if(S.aspect!=='auto'){ const [a,b]=S.aspect.split(':').map(Number), sh=res||clamp(Math.min(w,h),720,2160); if(a>=b){ h=sh; w=sh*a/b; } else { w=sh; h=sh*b/a; } }
  else if(res){ const k=Math.min(1,res/Math.min(w,h)); w*=k; h*=k; }
  return {w:even(w),h:even(h)};   // 奇数の大きさはMP4にできない端末があるので、必ず偶数にする
}
function layoutStage(){
  const o=outSize(), r=$('stage').getBoundingClientRect(); if(!r.width||!r.height) return;
  const k=Math.min(r.width/o.w,r.height/o.h), w=o.w*k, h=o.h*k;
  for(const e of [cv,$('ov')]){ e.style.width=w+'px'; e.style.height=h+'px'; e.style.left=(r.width-w)/2+'px'; e.style.top=(r.height-h)/2+'px'; }
  if(!ui.exporting){ const d=Math.min(1,(coarse()?1024:1600)/Math.max(o.w,o.h),Math.max(.35,k*(devicePixelRatio||1))), W=even(o.w*d), H=even(o.h*d); if(cv.width!==W||cv.height!==H){ cv.width=W; cv.height=H; } }
}
const fontPend=new Set();
function needFont(f,px,text){
  if(!document.fonts) return; const spec=f.w+' '+Math.round(px)+'px '+f.f; let ok=true; try{ ok=document.fonts.check(spec,text||'あ'); }catch(e){} if(ok) return;
  const k=f.f+text; if(fontPend.has(k)) return; fontPend.add(k); document.fonts.load(spec,text||'あ').then(()=>{ requestRender(); }).catch(()=>{});
}
// テロップの大きさは画面の短い辺に対する比率で持つ → プレビューと書き出しで同じ見た目になる
function telopBox(c,i,W,H){
  const f=FONTS[i.font]||FONTS.gothic, px=i.size*Math.min(W,H); c.font=f.w+' '+px+'px '+f.f;
  const lines=(i.text||'').split('\n'); let w=px*.6; for(const l of lines) w=Math.max(w,c.measureText(l).width);
  return {f,px,lines,lh:px*1.3,w:w+px*.5,h:lines.length*px*1.3+px*.1,cx:i.x*W,cy:i.y*H};
}
function rrect(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function drawTelop(c,i,W,H){
  const b=telopBox(c,i,W,H); needFont(b.f,b.px,i.text); c.textAlign='center'; c.textBaseline='middle'; c.lineJoin='round';
  if(i.bgOn){ c.fillStyle=i.bg||'#111111'; rrect(c,b.cx-b.w/2,b.cy-b.h/2,b.w,b.h,b.px*.12); c.fill(); }
  b.lines.forEach((l,n)=>{ const y=b.cy+(n-(b.lines.length-1)/2)*b.lh;
    if(i.strokeOn){ c.lineWidth=Math.max(1.5,b.px*.13); c.strokeStyle=i.stroke||'#000000'; c.strokeText(l,b.cx,y); }
    c.fillStyle=i.color||'#FFFFFF'; c.fillText(l,b.cx,y); });
}
function mediaBox(i,W,H){ const m=media.get(i.media), s=(i.fit==='cover'?Math.max:Math.min)(W/m.w,H/m.h)*i.scale; return {w:m.w*s,h:m.h*s,cx:i.x*W,cy:i.y*H}; }
const boxOf=(i,W,H)=>i.kind==='telop'?telopBox(g2,i,W,H):mediaBox(i,W,H);
function frameSrc(i,t){ const m=media.get(i.media); if(i.kind==='image') return m.img||null; if(i.reverse) return revFrame(i,t); const r=rtOf(i); return r&&r.el.readyState>=2?r.el:null; }
// 奥から手前の順に並べた、時刻 t に見えているもの
function visibleAt(t){
  const z=i=>i.kind==='video'?2:i.layer==='back'?(i.kind==='telop'?0:1):(i.kind==='telop'?4:3);
  return S.items.filter(i=>isVisual(i)&&activeAt(i,t)).sort((a,b)=>z(a)-z(b)||a.track-b.track||a.start-b.start);
}
function paint(t,live){
  t=Math.min(t,Math.max(0,endAll()-.001));
  const W=cv.width,H=cv.height, vis=visibleAt(t), src=new Map();
  for(const i of vis) if(i.kind!=='telop'){ const s=frameSrc(i,t); if(!s && live && i.kind==='video' && !(rts.get(i.id)||{}).broken) return false; src.set(i,s); }  // クリップの切り替わりで一瞬黒くなるのを防ぐ
  g2.globalAlpha=1; g2.fillStyle='#000'; g2.fillRect(0,0,W,H); g2.imageSmoothingQuality='high';
  if(!vis.length && !ui.exporting){ const a=S.items.find(i=>i.kind==='audio'&&activeAt(i,t)); if(a) paintAudio(W,H,nameOf(a)); }
  for(const i of vis){
    if(i.id===ui.editing) continue;
    g2.globalAlpha=envAt(i,t);
    if(i.kind==='telop') drawTelop(g2,i,W,H); else { const s=src.get(i); if(s){ const b=mediaBox(i,W,H); try{ g2.drawImage(s,b.cx-b.w/2,b.cy-b.h/2,b.w,b.h); }catch(e){} } }
  }
  g2.globalAlpha=1; return true;
}
function paintAudio(W,H,name){ g2.fillStyle='#4FA673'; const n=15,bw=W*.012,gap=W*.012,x0=W/2-(n*bw+(n-1)*gap)/2; for(let i=0;i<n;i++){ const h=H*(.06+.16*Math.abs(Math.sin(i*1.7))); g2.fillRect(x0+i*(bw+gap),H/2-h/2,bw,h); } g2.fillStyle='#B0B0B5'; g2.font='700 '+Math.round(H*.04)+'px sans-serif'; g2.textAlign='center'; g2.textBaseline='middle'; g2.fillText(name,W/2,H*.68,W*.9); }

// 停止中の描画。続けて呼ばれたら最後の1回だけを描く（つまみを素早く動かしても古い絵が残らない）
let rBusy=null, rAgain=false, rPeek=null;
function requestRender(peek){
  rPeek = peek==null?null:peek; if(ui.playing||ui.exporting) return Promise.resolve();
  if(rBusy){ rAgain=true; return rBusy; }
  rBusy=(async()=>{ do{ rAgain=false; await prepare(rPeek==null?ui.t:rPeek); if(ui.playing||ui.exporting) break; layoutStage(); paint(rPeek==null?ui.t:rPeek); }while(rAgain); })().catch(()=>{}).then(()=>{ rBusy=null; renderOverlay(); });
  return rBusy;
}
async function prepare(t){
  t=Math.min(t,Math.max(0,endAll()-.001));
  await Promise.all(S.items.filter(i=>i.kind==='video'&&activeAt(i,t)).map(async i=>{
    if(i.reverse){ const m=media.get(i.media); await loadBmp(m,revIdx(m,srcAt(i,t))); return; }
    const r=rtOf(i); if(!r) return; await r.ready; if(r.broken) return; await seekEl(r.el,clamp(srcAt(i,t),i.in,Math.max(i.in,Math.min(i.out,media.get(i.media).dur)-.02)));
  }));
}

// ============================================================
//  6. 再生
// ============================================================
function sync(t){   // 時刻 t に合わせて、動画と音声の再生・停止・音量をそろえる
  let master=null, now=performance.now();
  for(const i of S.items){ if(!isMedia(i)||i.reverse||!activeAt(i,t)) continue; const r=rts.get(i.id); if(r&&!r.el.paused&&(!master||r.since<master.since)) master=r; }
  for(const i of S.items){
    if(!isMedia(i)) continue; const act=activeAt(i,t);
    if(!act){
      const r=rts.get(i.id), soon=i.start-t;
      if(r){ if(!r.el.paused) r.el.pause(); stopRev(r); setLevel(r,0); }
      if(soon>0&&soon<1.5){ if(i.reverse) pumpRev(i,i.start); else { const q=rtOf(i); if(q&&q.pre!==i.in&&q.el.readyState>=1){ q.pre=i.in; wire(q); q.el.playbackRate=i.speed; if(Math.abs(q.el.currentTime-i.in)>.01) q.el.currentTime=i.in; } } }   // 次のクリップを先に準備しておく
      continue;
    }
    const r=rtOf(i); if(!r||r.broken) continue; wire(r); setLevel(r,i.volume*envAt(i,t));
    if(i.reverse){
      if(!r.el.paused) r.el.pause(); pumpRev(i,t);
      if(!r.rev){ const b=media.get(i.media).revAudio.get(revKey(i)); if(b){ const s=actx.createBufferSource(); s.buffer=b; s.connect(r.gain); s.onended=()=>{ if(r.rev===s) r.rev=null; }; const off=t-i.start; if(off<b.duration-.03){ s.start(0,Math.max(0,off)); r.rev=s; } } }
      continue;
    }
    const want=srcAt(i,t), el=r.el;
    if(el.paused){ if(el.ended||want>=media.get(i.media).dur-.03) continue; r.pre=null; el.playbackRate=i.speed; if(Math.abs(el.currentTime-want)>.08) el.currentTime=want; r.since=now; const p=el.play(); if(p) p.catch(()=>{}); }
    else if(!el.seeking&&el.readyState>=3&&now-r.since>250){
      const d=(want-el.currentTime)/i.speed;
      if(Math.abs(d)>.4){ if(!r.fix||now-r.fix>900){ r.fix=now; el.currentTime=want; } }
      else if(r!==master){ const k=Math.abs(d)>.035?i.speed*(1+clamp(d*.6,-.08,.08)):i.speed; if(Math.abs(el.playbackRate-k)>.004) el.playbackRate=k; }   // 小さなずれは速度をわずかに変えて吸収（音飛びしない）
      else if(el.playbackRate!==i.speed) el.playbackRate=i.speed;
    }
  }
  return master;
}
// いちばん長く鳴り続けているメディアの時刻を基準時計にする
function mediaClock(t){
  let b=null; const now=performance.now();
  for(const i of S.items){ if(!isMedia(i)||i.reverse||!activeAt(i,t)) continue; const r=rts.get(i.id); if(!r||r.el.paused||r.el.seeking||r.el.readyState<3||now-r.since<120) continue; if(!b||r.since<b.r.since) b={i,r}; }
  return b ? b.i.start+(b.r.el.currentTime-b.i.in)/b.i.speed : null;
}
function haltMedia(){ rts.forEach(r=>{ if(!r.el.paused) r.el.pause(); stopRev(r); setLevel(r,0); r.pre=null; }); }
let clockBase=0;
function step(now){   // 1コマ進めて現在時刻を返す
  let t=(now-clockBase)/1000; const m=mediaClock(t);
  if(m!==null&&Math.abs(m-t)>.05&&Math.abs(m-t)<1.5){ t=m; clockBase=now-t*1000; }
  return Math.max(0,t);
}
function unlockIOS(){ if(!isIOS) return; S.items.forEach(i=>{ if(!isMedia(i)||i.reverse) return; const r=rtOf(i); if(!r||r.un) return; r.un=true; wire(r); const p=r.el.play(); if(p) p.then(()=>{ if(!(ui.playing&&activeAt(i,ui.t))) r.el.pause(); }).catch(()=>{ r.un=false; }); }); }
function play(){
  if(ui.playing||ui.exporting||!S.items.length) return; finishInline(); audio(); layoutStage();
  if(ui.t>=endAll()-.03) ui.t=0;
  ui.playing=true; renderOverlay(); updatePlay(); unlockIOS(); clockBase=performance.now()-ui.t*1000; requestAnimationFrame(tick);
}
function tick(now){
  if(!ui.playing) return; const t=step(now), e=endAll();
  if(t>=e){ ui.t=e; stop(); updateTime(true); requestRender(); return; }
  ui.t=t; sync(t); paint(t,true); updateTime(true); drawMeter(true); requestAnimationFrame(tick);
}
function stop(){ if(ui.playing){ ui.playing=false; haltMedia(); updatePlay(); updateTime(); drawMeter(false); requestRender(); } }
const toggle=()=>ui.playing?stop():play();
function seek(t){   // 再生中に押しても、止めずにその位置から続ける
  if(ui.exporting) return; ui.t=clamp(t,0,endAll()); updateTime();
  if(ui.playing){ haltMedia(); clockBase=performance.now()-ui.t*1000; } else requestRender();
}
function updatePlay(){ const b=$('playBtn'); b.innerHTML=ui.playing?ICON.pause:ICON.play; b.disabled=!S.items.length; b.setAttribute('aria-label',T(ui.playing?'pause':'play')); b.title=T(ui.playing?'pause':'play')+' (Space)'; }

// ============================================================
//  7. プレビュー上での操作（選ぶ・動かす・大きさを変える・文字を打つ）
// ============================================================
const stage=$('stage'), ov=$('ov');
function renderOverlay(){
  const i=selItem(), show=i&&isVisual(i)&&!ui.playing&&!ui.exporting&&!ui.editing&&activeAt(i,Math.min(ui.t,Math.max(0,endAll()-.001)));
  stage.classList.toggle('sel',!!show); if(ui.editing) return; let b=ov.querySelector('.box');
  if(!show){ if(b) b.remove(); return; }
  if(!b){ b=document.createElement('div'); b.className='box'; b.innerHTML=['nw','ne','sw','se'].map(c=>'<i class="hd" data-c="'+c+'"></i>').join(''); ov.append(b); }
  const r=ov.getBoundingClientRect(), k=r.width/cv.width, q=boxOf(i,cv.width,cv.height);
  b.style.left=(q.cx-q.w/2)*k+'px'; b.style.top=(q.cy-q.h/2)*k+'px'; b.style.width=q.w*k+'px'; b.style.height=q.h*k+'px';
  // 画面からはみ出す大きさのときも、角の丸が画面内に残るようにする
  b.querySelectorAll('.hd').forEach(h=>{ const L_=h.dataset.c[1]==='w', U=h.dataset.c[0]==='n', x=clamp((L_?q.cx-q.w/2:q.cx+q.w/2)*k,8,r.width-8)-(q.cx-q.w/2)*k, y=clamp((U?q.cy-q.h/2:q.cy+q.h/2)*k,8,r.height-8)-(q.cy-q.h/2)*k; h.style.left=x+'px'; h.style.top=y+'px'; });
}
const cvPos=e=>{ const r=cv.getBoundingClientRect(); return {x:(e.clientX-r.left)/r.width*cv.width,y:(e.clientY-r.top)/r.height*cv.height}; };
function hitVisual(p){ const v=visibleAt(Math.min(ui.t,Math.max(0,endAll()-.001))).reverse(); return v.find(i=>{ const b=boxOf(i,cv.width,cv.height); return Math.abs(p.x-b.cx)<=b.w/2&&Math.abs(p.y-b.cy)<=b.h/2; }); }
const sizeOf=i=>i.kind==='telop'?i.size:i.scale;
function setSize(i,v){ if(i.kind==='telop') i.size=clamp(v,.02,.6); else i.scale=clamp(v,.05,4); }
function guides(x,y){ ov.querySelectorAll('.guide').forEach(g=>g.remove()); if(x) ov.insertAdjacentHTML('beforeend','<i class="guide gx"></i>'); if(y) ov.insertAdjacentHTML('beforeend','<i class="guide gy"></i>'); }
const ptrs=new Map(); let gest=null;
function liveTransform(i){ paint(ui.t); renderOverlay(); const s=$('szR'); if(s){ s.value=sizeOf(i); $('szO').textContent=Math.round(sizeOf(i)*100)+'%'; } }
stage.addEventListener('pointerdown',e=>{
  if(e.button||ui.exporting||!S.items.length||e.target.closest('.inline,.btn')) return;
  if(ui.editing) finishInline();
  if(ui.playing) return;
  ptrs.set(e.pointerId,e); const p=cvPos(e), i0=selItem();
  if(ptrs.size===2&&i0&&isVisual(i0)){ const [a,b]=[...ptrs.values()]; gest={m:'pinch',i:i0,d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1,s:sizeOf(i0)}; return; }
  if(e.target.closest('.hd')&&i0){ const b=boxOf(i0,cv.width,cv.height); gest={m:'size',i:i0,cx:b.cx,cy:b.cy,d:Math.hypot(p.x-b.cx,p.y-b.cy)||1,s:sizeOf(i0)}; e.preventDefault(); return; }
  let i=hitVisual(p); const was=i&&i.id===ui.sel; if(!i){ select(null); return; }
  if(!was) select(i.id);
  if(i.kind!=='video'||was){ gest={m:'move',i,p,x:i.x,y:i.y,moved:false}; if(e.pointerType==='mouse') e.preventDefault(); }
});
addEventListener('pointermove',e=>{
  if(!ptrs.has(e.pointerId)||!gest) return; ptrs.set(e.pointerId,e); const i=gest.i;
  if(gest.m==='pinch'){ const [a,b]=[...ptrs.values()]; if(b) setSize(i,gest.s*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/gest.d); }
  else if(gest.m==='size'){ const p=cvPos(e); setSize(i,gest.s*Math.hypot(p.x-gest.cx,p.y-gest.cy)/gest.d); }
  else { const p=cvPos(e), dx=(p.x-gest.p.x)/cv.width, dy=(p.y-gest.p.y)/cv.height; if(!gest.moved&&Math.hypot(dx*cv.width,dy*cv.height)<cv.width*.004) return; gest.moved=true;
    let x=gest.x+dx,y=gest.y+dy; const sx=Math.abs(x-.5)<.012,sy=Math.abs(y-.5)<.018; if(sx) x=.5; if(sy) y=.5; const lim=i.kind==='telop'?[0,1]:[-.5,1.5]; i.x=clamp(x,...lim); i.y=clamp(y,...lim); guides(sx,sy); }
  liveTransform(i);
});
function endPtr(e){ if(!ptrs.delete(e.pointerId)) return; if(gest){ gest=null; guides(); commit(); renderOverlay(); } }
addEventListener('pointerup',endPtr); addEventListener('pointercancel',endPtr);
let whT=null;
stage.addEventListener('wheel',e=>{ const i=selItem(); if(!stage.classList.contains('sel')||!i) return; e.preventDefault(); setSize(i,sizeOf(i)*Math.exp(-e.deltaY*(e.deltaMode?.03:.0012))); liveTransform(i); clearTimeout(whT); whT=setTimeout(commit,400); },{passive:false});
stage.addEventListener('dblclick',e=>{ if(ui.playing||ui.exporting||!S.items.length) return; const i=hitVisual(cvPos(e)); if(i&&i.kind==='telop') editInline(i.id); });

let inlineEl=null;
function editInline(id){
  stop(); const i=byId(id); if(!i||i.kind!=='telop') return; select(id,true); if(!activeAt(i,ui.t)){ ui.t=i.start; updateTime(); }
  requestRender().then(()=>{
    if(inlineEl||!byId(id)) return; ui.editing=id; paint(ui.t); ov.replaceChildren();
    const k=ov.getBoundingClientRect().width/cv.width, b=telopBox(g2,i,cv.width,cv.height), h=inlineEl=document.createElement('div');
    h.className='inline'; h.style.cssText='left:'+i.x*100+'%;top:'+i.y*100+'%;color:'+i.color+';font:'+b.f.w+' '+b.px*k+'px/1.3 '+b.f.f; h.textContent=i.text;
    try{ h.contentEditable='plaintext-only'; }catch(e){ h.contentEditable='true'; }
    ov.append(h); h.focus(); getSelection().selectAllChildren(h);
    h.oninput=()=>{ i.text=h.innerText.replace(/\r/g,'').replace(/\n$/,'').slice(0,200); const a=$('tpText'); if(a) a.value=i.text; };
    h.onkeydown=e=>{ e.stopPropagation(); if(e.isComposing||e.keyCode===229) return; if(e.key==='Escape'||(e.key==='Enter'&&!e.shiftKey)){ e.preventDefault(); finishInline(); } };
    h.onblur=finishInline;
  });
}
function finishInline(){ if(!inlineEl) return; const h=inlineEl; inlineEl=null; const i=byId(ui.editing); ui.editing=null; h.onblur=null; h.remove(); if(i&&!i.text.trim()) i.text=T('telopDef'); commit(); refresh(); }

// ============================================================
//  8. タイムライン
// ============================================================
const tl=$('tl'), tlIn=$('tlIn'); let headEl=null, gripEl=null, rulerEl=null, LAB=92;
const viewW=()=>Math.max(60,tl.clientWidth-LAB);
const tlLen=()=>Math.max(viewW()/ui.pps, endAll()+Math.max(4,viewW()*.35/ui.pps));
const fitPps=()=>clamp((viewW()-24)/Math.max(endAll()*1.04,8),.2,300);
const PMAX=320;
function setZoom(p,anchorT,anchorX){ const lo=Math.min(fitPps(),40); p=clamp(p,Math.min(lo,ui.pps<lo?ui.pps:lo),PMAX); if(anchorT==null){ anchorT=ui.t; anchorX=ui.t*ui.pps-tl.scrollLeft; if(anchorX<0||anchorX>viewW()){ anchorX=viewW()/2; anchorT=(tl.scrollLeft+anchorX)/ui.pps; } } ui.pps=p; ui.autoFit=false; renderTimeline(); tl.scrollLeft=anchorT*p-anchorX; renderRuler(); }
function fitZoom(){ ui.pps=fitPps(); ui.autoFit=true; tl.scrollLeft=0; }
function zoomSlider(){ const lo=Math.log(Math.min(fitPps(),40)), h=Math.log(PMAX); $('zoom').value=clamp((Math.log(ui.pps)-lo)/(h-lo),0,1); }

function renderTimeline(){
  if(drag) return;
  LAB=parseInt(getComputedStyle(document.documentElement).getPropertyValue('--lab'))||92;
  const sl=tl.scrollLeft, st=tl.scrollTop, W=tlLen()*ui.pps, f=document.createDocumentFragment();
  tlIn.style.width=LAB+W+'px';
  const corner=document.createElement('div'); corner.className='ruler-corner'; rulerEl=document.createElement('div'); rulerEl.className='ruler'; f.append(corner,rulerEl);
  const rows=[]; for(let n=S.tracks.telop-1;n>=0;n--) rows.push(['telop',n]); for(let n=S.tracks.image-1;n>=0;n--) rows.push(['image',n]); rows.push(['video',0]); for(let n=0;n<S.tracks.audio;n++) rows.push(['audio',n]);
  const seen={};
  for(const [k,n] of rows){
    const r=document.createElement('div'), many=S.tracks[k]>1, items=onTrack(k,n); r.className='row'+(many&&ui.active[k]===n?' act':''); r.dataset.kind=k; r.dataset.track=n;
    let h='<div class="lab"><button class="nm" type="button">'+esc(T('k_'+k))+(many?' '+(n+1):'')+'</button>';
    if(k!=='video'){ if(many&&!items.length) h+='<button class="mini" type="button" data-rm title="'+esc(T('rmTrack'))+'" aria-label="'+esc(T('rmTrack'))+'">'+ICON.x.replace(/18"/g,'13"')+'</button>'; else if(!seen[k]) h+='<button class="mini" type="button" data-add title="'+esc(T('addTrack'))+'" aria-label="'+esc(T('k_'+k)+' '+T('addTrack'))+'">'+ICON.plus.replace(/18"/g,'14"')+'</button>'; seen[k]=1; }
    r.innerHTML=h+'</div><div class="lane"></div>'; const lane=r.lastChild;
    if(!items.length){ if(!many) lane.innerHTML='<span class="hint">'+esc(T('h_'+k))+'</span>'; } else for(const i of items) lane.append(makeBar(i));
    f.append(r);
  }
  headEl=document.createElement('div'); headEl.className='head'; f.append(headEl);
  tlIn.replaceChildren(f); tl.scrollLeft=sl; tl.scrollTop=st; renderRuler(); placeHead(); zoomSlider();
}
function makeBar(i){
  const b=document.createElement('div'), m=media.get(i.media); b.className='bar k-'+i.kind+(i.id===ui.sel?' sel':''); b.dataset.id=i.id; b.tabIndex=0; b.setAttribute('role','button'); b.title=nameOf(i);
  let h='<i class="h l" data-h="l"></i><i class="h r" data-h="r"></i>'; if(i.kind==='audio') h+='<canvas class="wv"></canvas>'; else if(m) h+='<canvas class="fs"></canvas>';
  const bd=[]; if(isMedia(i)){ if(i.reverse) bd.push(T('p_rev')); if(i.speed!==1) bd.push(i.speed+'x'); if(i.volume===0) bd.push(T('p_mute')); } if(i.layer==='back') bd.push(T('badge_back'));
  b.innerHTML=h+'<span class="nm">'+esc(nameOf(i))+'</span>'+(bd.length?'<span class="bd">'+bd.map(x=>'<span>'+esc(x)+'</span>').join('')+'</span>':'');
  sizeBar(b,i); if(m) requestAnimationFrame(()=>i.kind==='audio'?wave(b,i,m):film(b,i,m)); return b;
}
function film(b,i,m){
  const c=b.querySelector('.fs'), s=m.strip; if(!c||!b.isConnected||!s) return; const cw=b.clientWidth, ch=c.clientHeight; if(!ch||!cw) return; const k=Math.min(1.5,4000/cw), W=c.width=Math.max(1,Math.round(cw*k)), H=c.height=Math.max(1,Math.round(ch*k)), x=c.getContext('2d'), tw=s.tw*H/48;
  for(let p=0;p<W;p+=tw){ let n=0; if(m.kind==='video'){ const q=Math.min(1,(p+tw/2)/W), t=i.reverse?i.out-(i.out-i.in)*q:i.in+(i.out-i.in)*q; n=clamp(Math.floor(t/m.dur*s.of),0,s.n-1); } x.drawImage(s.c,n*s.tw,0,s.tw,48,p,0,tw,H); }
}
function sizeBar(b,i){ const w=durOf(i)*ui.pps; b.style.left=i.start*ui.pps+'px'; b.style.width=Math.max(6,w)+'px'; b.classList.toggle('tight',w<110); }
function wave(b,i,m){ const c=b.querySelector('.wv'); if(!c||!b.isConnected||!m.peaks) return; const w=c.width=Math.min(3000,Math.max(10,Math.round(b.clientWidth))), h=c.height=40, x=c.getContext('2d'), v=Math.min(1,i.volume); x.fillStyle='rgba(255,255,255,.78)'; for(let p=0;p<w;p+=2){ const s=i.in+(i.out-i.in)*p/w, a=(m.peaks[Math.floor(s*40)]||0)*v*envAt(i,i.start+durOf(i)*p/w); x.fillRect(p,h/2-a*h*.44,1.3,Math.max(1,a*h*.88)); } }
function renderRuler(){
  if(!rulerEl) return; const p=ui.pps, F=1/TC_FPS, steps=[2*F,5*F,10*F,.5,1,2,5,10,15,30,60,120,300,600,1800], s=steps.find(x=>x*p>=(x<1?92:74))||3600, a=Math.floor(tl.scrollLeft/p/s)*s, z=(tl.scrollLeft+viewW())/p+s, sub=s*TC_FPS<=5?Math.round(s*TC_FPS):5; let h='';
  for(let n=Math.round(a/s);n*s<=z;n++){ const t=n*s, q=tc(t+1e-3); h+='<i class="tick" style="left:'+t*p+'px"><span>'+(s<1?q.slice(3):t>=3600?q.slice(0,8):q.slice(3,8))+'</span></i>'; for(let k=1;k<sub;k++) h+='<i class="tick s" style="left:'+(t+k*s/sub)*p+'px"></i>'; }
  rulerEl.innerHTML=h; gripEl=document.createElement('i'); gripEl.className='grip'; gripEl.style.left=ui.t*p+'px'; rulerEl.append(gripEl);
}
tl.addEventListener('scroll',()=>renderRuler(),{passive:true});
function placeHead(){ if(headEl) headEl.style.left=LAB+ui.t*ui.pps+'px'; if(gripEl) gripEl.style.left=ui.t*ui.pps+'px'; }
function updateTime(follow){ $('curT').textContent=tc(ui.t); placeHead(); if(follow){ const x=ui.t*ui.pps-tl.scrollLeft; if(x>viewW()-30||x<0) tl.scrollLeft=ui.t*ui.pps-60; } else updateTools(); }
const tAt=x=>Math.max(0,(x-tl.getBoundingClientRect().left-LAB+tl.scrollLeft)/ui.pps);
const markSel=()=>tlIn.querySelectorAll('.bar').forEach(b=>b.classList.toggle('sel',b.dataset.id===ui.sel));
function select(id,keep){ if(ui.sel===id){ return; } ui.sel=id; markSel(); if(id&&!keep) setTab(2); else renderPanel(); updateTools(); renderOverlay(); }

// ---------- 吸着 ----------
function snapPoints(except){ const a=[0,ui.t]; for(const i of S.items) if(i!==except) a.push(i.start,endOf(i)); return a; }
function snapTo(vals,pts){ if(!ui.snap) return null; let b=null; const th=9/ui.pps; for(const v of vals) for(const p of pts){ const d=p-v; if(Math.abs(d)<th&&(!b||Math.abs(d)<Math.abs(b.d))) b={d,p}; } return b; }
function snapLine(t){ let e=tlIn.querySelector('.snapline'); if(t==null){ if(e) e.remove(); return; } if(!e){ e=document.createElement('div'); e.className='snapline'; tlIn.append(e); } e.style.left=LAB+t*ui.pps+'px'; }

// ---------- つかんで動かす・伸び縮み・頭出し ----------
let drag=null, lpAt=0;
tl.addEventListener('pointerdown',e=>{
  if(e.button||ui.exporting||e.target.closest('.lab,.ruler-corner')) return; finishInline();
  const b=e.target.closest('.bar');
  if(b){ const i=byId(b.dataset.id); if(!i) return; const touch=e.pointerType!=='mouse', h=e.target.dataset.h, was=i.id===ui.sel;
    const lp=touch?setTimeout(()=>{ if(drag&&drag.moved) return; const q=drag; drag=null; if(q) q.b.classList.remove('drag'); lpAt=Date.now(); select(i.id); openCtx(e.clientX,e.clientY,itemMenu(i)); const m=ctxEl; m.classList.add('wait'); const go=()=>{ removeEventListener('pointerup',go,true); removeEventListener('pointercancel',go,true); setTimeout(()=>m.classList.remove('wait'),350); }; addEventListener('pointerup',go,true); addEventListener('pointercancel',go,true); },520):0;   // 指を離した瞬間に、下のメニュー項目を押してしまわないようにする
    if(touch&&!was){ pend={lp,x:e.clientX,y:e.clientY,id:e.pointerId}; return; }   // タッチでは、選択前のバーは動かさずスクロールさせる
    if(!was) select(i.id);
    startDrag(e,i,tlIn.querySelector('.bar[data-id="'+i.id+'"]')||b,h||'m',lp); e.preventDefault(); return; }
  if(e.target.closest('.ruler')||e.pointerType==='mouse'){ drag={m:'scrub',id:e.pointerId}; if(!e.target.closest('.ruler')) select(null); const r=e.target.closest('.row'); if(r) setActive(r.dataset.kind,+r.dataset.track); seek(tAt(e.clientX)); e.preventDefault(); }
});
let pend=null;
function startDrag(e,i,b,m,lp){
  stop(); const o=onTrack(i.kind,i.track,i), s=i.start, z=endOf(i), prev=o.filter(x=>x.start<s-.001).pop(), next=o.find(x=>x.start>s+.001);
  drag={m,i,b,lp,id:e.pointerId,x:e.clientX,y:e.clientY,sl:tl.scrollLeft,s,z,in:i.in,out:i.out,pts:snapPoints(i),lo:prev?Math.min(s,endOf(prev)):0,hi:next?Math.max(z,next.start):Infinity,moved:false};
}
function setActive(k,n){ if(ui.active[k]===n) return; ui.active[k]=n; tlIn.querySelectorAll('.row[data-kind="'+k+'"]').forEach(r=>r.classList.toggle('act',S.tracks[k]>1&&+r.dataset.track===n)); }
addEventListener('pointermove',e=>{
  if(pend&&e.pointerId===pend.id&&Math.hypot(e.clientX-pend.x,e.clientY-pend.y)>8){ clearTimeout(pend.lp); pend=null; }
  if(!drag||e.pointerId!==drag.id) return; const d=drag;
  if(d.m==='scrub'){ edgeScroll(e.clientX); seek(tAt(e.clientX)); return; }
  if(!d.moved){ if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<4) return; d.moved=true; clearTimeout(d.lp); d.b.classList.add('drag'); }
  edgeScroll(e.clientX); const i=d.i, dt=(e.clientX-d.x+tl.scrollLeft-d.sl)/ui.pps, len=d.z-d.s; let sn=null;
  if(d.m==='m'){
    let s=Math.max(0,d.s+dt); sn=snapTo([s,s+len],d.pts); if(sn) s=Math.max(0,s+sn.d); i.start=s;
    d.row=null; tlIn.querySelectorAll('.row').forEach(r=>{ const q=r.getBoundingClientRect(), on=r.dataset.kind===i.kind&&e.clientY>=q.top&&e.clientY<=q.bottom; if(on) d.row=+r.dataset.track; r.classList.toggle('over',on&&+r.dataset.track!==i.track); });
    d.b.style.transform=S.tracks[i.kind]>1?'translateY('+(e.clientY-d.y)+'px)':'';
  } else if(d.m==='l'){
    let s=d.s+dt; sn=snapTo([s],d.pts); if(sn) s+=sn.d;
    let lo=d.lo; if(isMedia(i)) lo=Math.max(lo,d.s-(i.reverse?media.get(i.media).dur-d.out:d.in)/i.speed);
    s=clamp(s,lo,d.z-MIN_DUR); const q=s-d.s; i.start=s; if(isMedia(i)){ if(i.reverse) i.out=d.out-q*i.speed; else i.in=d.in+q*i.speed; } else i.dur=d.z-s;
    if(sn&&Math.abs(sn.p-s)>.001) sn=null; if(isVisual(i)&&!i.reverse) requestRender(s);
  } else {
    let z=d.z+dt; sn=snapTo([z],d.pts); if(sn) z+=sn.d;
    let up=d.hi; if(isMedia(i)) up=Math.min(up,d.z+(i.reverse?d.in:media.get(i.media).dur-d.out)/i.speed);
    z=clamp(z,d.s+MIN_DUR,up); const q=z-d.z; if(isMedia(i)){ if(i.reverse) i.in=d.in-q*i.speed; else i.out=d.out+q*i.speed; } else i.dur=z-d.s;
    if(sn&&Math.abs(sn.p-z)>.001) sn=null; if(isVisual(i)&&!i.reverse) requestRender(z-.03);
  }
  sizeBar(d.b,i); d.b.querySelector('.nm').textContent=(d.m==='m'?tc(i.start):tc(durOf(i)))+'  '+nameOf(i); snapLine(sn?sn.p:null);
});
function edgeScroll(x){ const r=tl.getBoundingClientRect(); if(x>r.right-24) tl.scrollLeft+=12; else if(x<r.left+LAB+16&&x>r.left+LAB-60) tl.scrollLeft-=12; }
async function endDrag(e){
  if(pend&&e.pointerId===pend.id){ clearTimeout(pend.lp); pend=null; }
  if(!drag||e.pointerId!==drag.id) return; const d=drag; drag=null; clearTimeout(d.lp); if(d.m==='scrub'){ updateTools(); return; } snapLine(null);
  const i=d.i; if(!d.moved){ if(d.m==='m'&&!activeAt(i,ui.t)) seek(Math.min(tAt(e.clientX),endOf(i)-.05)); return; }
  if(d.m==='m'){ if(d.row!=null&&d.row!==i.track){ i.track=d.row; ui.active[i.kind]=d.row; } settle(i); }
  if(ui.t>endAll()) ui.t=endAll();
  if(i.reverse&&d.m!=='m'){ let ok=false; try{ ok=await ensureReverse(i); }catch(x){} if(!ok){ i.start=d.s; i.in=d.in; i.out=d.out; } }
  commit(); refresh();
}
addEventListener('pointerup',endDrag); addEventListener('pointercancel',endDrag);
tl.addEventListener('click',e=>{
  const add=e.target.closest('[data-add]'), rm=e.target.closest('[data-rm]'), row=e.target.closest('.row'), k=row&&row.dataset.kind;
  if(add){ S.tracks[k]++; ui.active[k]=S.tracks[k]-1; commit(); renderTimeline(); return; }
  if(rm){ const n=+row.dataset.track; S.items.forEach(i=>{ if(i.kind===k&&i.track>n) i.track--; }); S.tracks[k]--; ui.active[k]=Math.min(ui.active[k],S.tracks[k]-1); commit(); renderTimeline(); toast(T('t_rmTrack')); return; }
  if(e.target.closest('.lab')){ if(row) setActive(k,+row.dataset.track); return; }
  if(Date.now()-lpAt<700) return;
  const b=e.target.closest('.bar'); if(b){ const i=byId(b.dataset.id); if(i&&ui.sel!==i.id){ select(i.id); if(!activeAt(i,ui.t)) seek(Math.min(tAt(e.clientX||0),endOf(i)-.05)); } return; }
  if(row&&e.pointerType&&e.pointerType!=='mouse'){ select(null); setActive(k,+row.dataset.track); seek(tAt(e.clientX)); }
});
tl.addEventListener('dblclick',e=>{ const b=e.target.closest('.bar'), i=b&&byId(b.dataset.id); if(i&&i.kind==='telop') editInline(i.id); });
tl.addEventListener('contextmenu',e=>{ const b=e.target.closest('.bar'); if(!b) return; e.preventDefault(); if(ctxEl||Date.now()-lpAt<700) return; if(pend){ clearTimeout(pend.lp); pend=null; } if(drag){ clearTimeout(drag.lp); drag=null; } lpAt=Date.now(); select(b.dataset.id); openCtx(e.clientX,e.clientY,itemMenu(byId(b.dataset.id))); });
tl.addEventListener('keydown',e=>{ const b=e.target.closest('.bar'); if(b&&e.key==='Enter'){ e.preventDefault(); const id=b.dataset.id; select(id); } });
tl.addEventListener('wheel',e=>{ if(!e.ctrlKey&&!e.metaKey) return; e.preventDefault(); const t=tAt(e.clientX); setZoom(ui.pps*Math.exp(-e.deltaY*.004),t,e.clientX-tl.getBoundingClientRect().left-LAB); },{passive:false});

// ============================================================
//  9. 編集操作
// ============================================================
function split(){
  const s=selItem(), t=ui.t, ok=i=>t>i.start+.05&&t<endOf(i)-.05; let i=s&&ok(s)?s:S.items.find(x=>x.kind==='video'&&ok(x)); if(!i){ toast(T('t_split')); return; }
  const n=JSON.parse(JSON.stringify(i)); n.id=uid('i'); const cut=srcAt(i,t), z=endOf(i);
  if(isMedia(i)){ if(i.reverse){ i.in=cut; n.out=cut; } else { i.out=cut; n.in=cut; } } else { i.dur=t-i.start; n.dur=z-t; }
  n.start=t; n.fadeIn=0; i.fadeOut=0; S.items.splice(S.items.indexOf(i)+1,0,n); ui.sel=n.id; commit(); refresh(); if(n.reverse) ensureAllReverse();
}
function duplicate(){ const i=selItem(); if(!i) return; stop(); const n=JSON.parse(JSON.stringify(i)); n.id=uid('i'); n.start=endOf(i); S.items.splice(S.items.indexOf(i)+1,0,n);
  let c=endOf(n); for(const o of onTrack(n.kind,n.track,n)) if(o!==i&&o.start>=n.start-.001){ if(o.start<c) o.start=c; c=endOf(o); } ui.sel=n.id; commit(); refresh(); }
function remove(id,ripple){ const i=byId(id); if(!i) return; stop(); const d=durOf(i), s=i.start; S.items=S.items.filter(x=>x!==i); if(ripple) onTrack(i.kind,i.track).forEach(o=>{ if(o.start>=s) o.start=Math.max(0,o.start-d); }); if(ui.sel===id) ui.sel=null; ui.t=Math.min(ui.t,endAll()); commit(); refresh(); toast(T('t_del'),{label:T('undo'),on:()=>travel(-1)}); }
function addTelop(){
  if(ui.exporting) return; stop(); const tr=ui.active.telop, last=S.items.filter(i=>i.kind==='telop').pop();   // 見た目は直前のテロップを引き継ぐ
  const i=Object.assign({color:'#FFFFFF',strokeOn:true,stroke:'#000000',bgOn:false,bg:'#111111',font:lang==='ko'?'kgothic':'gothic',size:.09,x:.5,y:.85},last?{color:last.color,strokeOn:last.strokeOn,stroke:last.stroke,bgOn:last.bgOn,bg:last.bg,font:last.font,size:last.size,x:last.x,y:last.y}:{},
    {id:uid('i'),kind:'telop',text:T('telopDef'),start:findFree('telop',tr,ui.t>=endAll()-.01&&S.items.length?Math.max(0,endAll()-TELOP_DUR):ui.t,TELOP_DUR),dur:TELOP_DUR,track:tr,layer:'front',fadeIn:0,fadeOut:0});
  S.items.push(i); ui.sel=i.id; ui.t=Math.max(ui.t,i.start); if(!activeAt(i,ui.t)) ui.t=i.start; if(ui.autoFit) fitZoom(); setTab(2); commit(); refresh();
  if(!coarse()) editInline(i.id);
}
const setVol=(i,v)=>{ if(v===0&&i.volume>0) i.pv=i.volume; i.volume=v; };
function setSpeed(i,v){ if(v===i.speed) return; stop(); i.speed=v; settle(i); (async()=>{ if(i.reverse){ let ok=false; try{ ok=await ensureReverse(i); }catch(e){} if(!ok) i.reverse=false; } commit(); refresh(); })(); }
function setStart(i,v){ i.start=Math.max(0,v||0); settle(i); commit(); refresh(); }
function setLen(i,v){ if(!(v>0)) return refresh(); v=Math.max(MIN_DUR,v); if(isMedia(i)){ const m=media.get(i.media); if(i.reverse) i.in=Math.max(0,i.out-v*i.speed); else i.out=Math.min(m.dur,i.in+v*i.speed); } else i.dur=v; settle(i); (async()=>{ if(i.reverse) await ensureReverse(i).catch(()=>{}); commit(); refresh(); })(); }
const videoEnd=()=>S.items.filter(i=>i.kind==='video').reduce((m,i)=>Math.max(m,endOf(i)),0);
function itemMenu(i){
  const m=[], inside=ui.t>i.start+.05&&ui.t<endOf(i)-.05, o=onTrack(i.kind,i.track,i), prev=o.filter(x=>x.start<i.start).pop(), gap=i.start-(prev?endOf(prev):0);
  if(i.kind==='telop') m.push({label:T('c_edit'),on:()=>editInline(i.id)});
  m.push({label:T('split'),off:!inside,on:split},{label:T('dup'),on:duplicate},{label:T('c_gap'),off:gap<.01,on:()=>{ i.start-=gap; commit(); refresh(); }});
  if(isMedia(i)) m.push(null,{label:T(i.volume===0?'c_unmute':'c_mute'),on:()=>{ setVol(i,i.volume===0?(i.pv||1):0); commit(); refresh(); }}); if(i.kind==='video') m.push({label:T(i.reverse?'c_unrev':'c_rev'),on:()=>setReverse(i,!i.reverse)});
  if(i.layer) m.push(null,{label:T(i.layer==='back'?'c_front':'c_back'),on:()=>{ i.layer=i.layer==='back'?'front':'back'; commit(); refresh(); }});
  m.push(null,{label:T('c_ripple'),danger:true,on:()=>remove(i.id,true)},{label:T('del'),danger:true,on:()=>remove(i.id)}); return m;
}
const TOOLS={ undo:()=>travel(-1), redo:()=>travel(1), split, dup:duplicate, del:()=>ui.sel&&remove(ui.sel), more:b=>{ const i=selItem(); if(i){ const r=b.getBoundingClientRect(); openCtx(r.left,r.bottom+4,itemMenu(i)); } },
  gaps:()=>{ stop(); const n=closeGaps('video',0); if(n){ commit(); refresh(); } else toast(T('t_nogap')); }, snap:()=>{ ui.snap=!ui.snap; store.set('zanulis_snap',ui.snap?'1':'0'); updateTools(); },
  zoomIn:()=>setZoom(ui.pps*1.5), zoomOut:()=>setZoom(ui.pps/1.5), zoomFit:()=>{ fitZoom(); renderTimeline(); } };
$('tools').addEventListener('click',e=>{ const b=e.target.closest('[data-tool]'); if(b){ finishInline(); TOOLS[b.dataset.tool](b); } });
$('zoom').addEventListener('input',e=>{ const lo=Math.log(Math.min(fitPps(),40)), h=Math.log(PMAX); setZoom(Math.exp(lo+(h-lo)*e.target.value)); });
function updateTools(){
  const i=selItem(), t=ui.t, can=S.items.some(x=>(x===i||x.kind==='video')&&t>x.start+.05&&t<endOf(x)-.05), q=(n,off)=>{ $('tools').querySelector('[data-tool='+n+']').disabled=off; };
  q('undo',hi<=0); q('redo',hi>=hist.length-1); q('split',!can); q('dup',!i); q('del',!i); q('more',!i); q('gaps',!S.items.some(x=>x.kind==='video')); $('tools').querySelector('[data-tool=snap]').setAttribute('aria-pressed',ui.snap);
}

// ============================================================
//  10. 右側のパネル
// ============================================================
function setTab(n){ ui.tab=n; $('tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.tab===n)); [1,2,3].forEach(k=>{ $('panel'+k).hidden=k!==n; }); if(n===2) renderPanel(); if(n===3) renderExport(); }
$('tabs').addEventListener('click',e=>{ const b=e.target.closest('[data-tab]'); if(b) setTab(+b.dataset.tab); });
function renderLib(){
  const box=$('lib'), fx=isFxAndroid?'<p class="note" style="margin-top:14px">'+esc(T('fxNote'))+' <a class="txt-link" href="#news/firefox-android" target="_blank">'+esc(T('fxLink'))+'</a></p>':'', ids=S.lib.filter(id=>media.has(id)); if(!ids.length){ box.innerHTML=fx+'<p class="lib-empty">'+esc(T('libEmpty'))+'</p>'; return; }
  box.innerHTML=fx+ids.map(id=>{ const m=media.get(id), n=S.items.filter(i=>i.media===id).length; return '<div class="li" data-id="'+id+'">'+(m.thumb?'<img alt="" src="'+m.thumb+'">':'<div class="ph k-audio">'+ICON.note+'</div>')+'<div class="in"><div class="nm" title="'+esc(m.name)+'">'+esc(m.name)+'</div><div class="mt">'+(m.kind==='image'?m.w+' × '+m.h:tc(m.dur))+(n?' <em>'+esc(T('libUsed'))+'</em>':'')+'</div></div><button class="btn icon" data-a="add" title="'+esc(T('libAdd'))+'" aria-label="'+esc(T('libAdd'))+'">'+ICON.plus+'</button><button class="btn icon ghost" data-a="del" title="'+esc(T('libDel'))+'" aria-label="'+esc(T('libDel'))+'">'+ICON.del+'</button></div>'; }).join('');
}
$('lib').addEventListener('click',async e=>{ const b=e.target.closest('[data-a]'); if(!b) return; const id=b.closest('.li').dataset.id, m=media.get(id);
  if(b.dataset.a==='add'){ stop(); const i=placeMedia(m); ui.sel=i.id; ui.t=i.start; if(ui.autoFit) fitZoom(); commit(); refresh(); return; }
  if(S.items.some(i=>i.media===id)&&!await ask(T('libDelQ',{n:m.name}),T('libDelP'),T('del'),true)) return;
  stop(); S.lib=S.lib.filter(x=>x!==id); S.items=S.items.filter(i=>i.media!==id); if(!byId(ui.sel)) ui.sel=null; ui.t=Math.min(ui.t,endAll()); commit(); refresh(); });

const chips=(name,list,cur)=>'<div class="chips" data-chips="'+name+'">'+list.map(([v,l,x])=>'<button type="button" class="chip '+((x&&x.cls)||'')+'" data-v="'+esc(v)+'" aria-pressed="'+(String(v)===String(cur))+'"'+(x&&x.st?' style="'+esc(x.st)+'"':'')+(x&&x.off?' disabled':'')+'>'+esc(l)+'</button>').join('')+'</div>';
const fld=(t,inner,out)=>'<div class="fld"><div class="t"><span>'+esc(t)+'</span>'+(out||'')+'</div>'+inner+'</div>';
const num=(id,l,v)=>'<label>'+esc(l)+'<input class="tf" type="number" inputmode="decimal" step="0.1" min="0" id="'+id+'" value="'+(+v.toFixed(2))+'"></label>';
function onChips(root,name,f){ const c=root.querySelector('[data-chips="'+name+'"]'); if(c) c.addEventListener('click',e=>{ const b=e.target.closest('[data-v]'); if(b){ c.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b)); f(b.dataset.v); } }); }
function renderPanel(){
  const P=$('panel2'), i=selItem(); if(P.hidden) return; if(!i){ P.innerHTML='<p class="note">'+esc(T('noSel'))+'</p>'; return; }
  const m=media.get(i.media); let h='<div class="ph-name k-'+i.kind+'"><span>'+esc(i.kind==='telop'?T('k_telop'):m.name)+'</span></div>';
  if(i.kind==='telop'){
    h+=fld(T('p_text'),'<textarea class="tf" id="tpText" maxlength="200" rows="2">'+esc(i.text)+'</textarea><div class="hp">'+esc(T('p_textP'))+'</div>');
    const looks=LOOKS.map((l,n)=>'<button type="button" data-look="'+n+'" aria-label="'+esc(T('p_style'))+' '+(n+1)+'"><span style="color:'+l.color+';'+(l.strokeOn?'-webkit-text-stroke:4px '+l.stroke+';':'')+(l.bgOn?'background:'+l.bg:'')+'">'+(lang==='ja'?'あ':lang==='ko'?'가':'A')+'</span></button>').join('');
    h+=fld(T('p_style'),'<div class="looks">'+looks+'</div><div class="crow"><label for="cC" class="g">'+esc(T('p_color'))+'</label><input type="color" id="cC" value="'+i.color+'"></div>'
      +'<div class="crow"><span class="g">'+esc(T('p_stroke'))+'</span><input type="color" id="cS" value="'+(i.stroke||'#000000')+'" aria-label="'+esc(T('p_stroke'))+'"><button class="sw" role="switch" id="swS" aria-label="'+esc(T('p_stroke'))+'" aria-checked="'+!!i.strokeOn+'"></button></div>'
      +'<div class="crow"><span class="g">'+esc(T('p_bg'))+'</span><input type="color" id="cB" value="'+(i.bg||'#111111')+'" aria-label="'+esc(T('p_bg'))+'"><button class="sw" role="switch" id="swB" aria-label="'+esc(T('p_bg'))+'" aria-checked="'+!!i.bgOn+'"></button></div>');
    const grp=g=>chips('font',Object.keys(FONTS).filter(k=>FONTS[k].g===g).map(k=>[k,fontName(FONTS[k]),{cls:'font',st:'font-family:'+FONTS[k].f+';font-weight:'+FONTS[k].w}]),i.font).replace('data-chips="font"','data-chips="font-'+g+'"');
    const order=lang==='ko'?['ko','en','ja']:lang==='en'?['en','ja','ko']:['ja','en','ko'], nm={ja:'fj',en:'fe',ko:'fk'};
    h+=fld(T('p_font'),order.map(g=>'<div class="sub">'+esc(T(nm[g]))+'</div>'+grp(g)).join(''));
  }
  if(isVisual(i)){ const v=sizeOf(i), tp=i.kind==='telop'; h+=fld(T('p_size'),'<input type="range" id="szR" min="'+(tp?.03:.1)+'" max="'+(tp?.4:3)+'" step="0.005" value="'+v+'" aria-label="'+esc(T('p_size'))+'">'+(tp?'':'<button type="button" class="btn" id="resetB" style="margin-top:6px">'+esc(T('p_reset'))+'</button>'),'<output id="szO">'+Math.round(v*100)+'%</output>'); }
  if(i.kind==='video'||i.kind==='image') h+=fld(T('p_fit'),chips('fit',[['contain',T('fit_contain')],['cover',T('fit_cover')]],i.fit));
  if(isMedia(i)){
    h+=fld(T('p_speed'),chips('speed',[.25,.5,1,1.25,1.5,2,3].map(v=>[v,v+'x']),i.speed));
    h+=fld(T('p_volume'),'<div class="crow"><input type="range" class="g" id="volR" min="0" max="2" step="0.05" value="'+i.volume+'" aria-label="'+esc(T('p_volume'))+'"><button type="button" class="chip" id="muteB" aria-pressed="'+(i.volume===0)+'">'+esc(T('p_mute'))+'</button></div>','<output id="volO">'+Math.round(i.volume*100)+'%</output>');
  }
  if(i.kind==='video') h+=fld(T('p_rev'),'<div class="crow" style="min-height:26px"><span class="g">'+esc(T('p_revP'))+'</span><button class="sw" role="switch" id="swR" aria-label="'+esc(T('p_rev'))+'" aria-checked="'+!!i.reverse+'"></button></div>');
  h+=fld(T('p_time'),'<div class="g2">'+num('nS',T('p_start'),i.start)+(i.kind==='telop'?num('nE',T('p_end'),endOf(i)):num('nL',T('p_len'),durOf(i)))+'</div>'+(i.kind==='audio'&&videoEnd()>i.start+MIN_DUR&&endOf(i)>videoEnd()+.05?'<button type="button" class="btn wide" id="fitLen" style="margin-top:8px">'+esc(T('p_fitlen'))+'</button>':''));
  h+=fld(T('p_fade'),'<div class="g2">'+['fadeIn','fadeOut'].map((k,n)=>'<label>'+esc(T(n?'p_fo':'p_fi'))+'<output>'+esc(T('sec',{n:(i[k]||0).toFixed(1)}))+'</output><input type="range" data-fade="'+k+'" min="0" max="3" step="0.1" value="'+(i[k]||0)+'"></label>').join('')+'</div>');
  if(i.layer) h+=fld(T('p_layer'),chips('layer',[['front',T('l_front')],['back',T('l_back')]],i.layer));
  h+='<div class="acts"><button class="btn" data-act="dup" type="button">'+ICON.dup+esc(T('dup'))+'</button><button class="btn danger" data-act="del" type="button">'+ICON.del+esc(T('del'))+'</button></div>';
  P.innerHTML=h;
  const live=()=>{ if(!ui.playing){ paint(ui.t); renderOverlay(); } }, on=(id,ev,f)=>{ const e=$(id); if(e) e.addEventListener(ev,()=>f(e)); }, done=()=>{ commit(); };
  on('tpText','input',e=>{ i.text=e.value; live(); const b=tlIn.querySelector('.bar[data-id="'+i.id+'"] .nm'); if(b) b.textContent=nameOf(i); }); on('tpText','change',e=>{ if(!e.value.trim()){ i.text=e.value=T('telopDef'); live(); } done(); });
  P.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{ Object.assign(i,LOOKS[b.dataset.look]); done(); renderPanel(); live(); });
  [['cC','color'],['cS','stroke','strokeOn'],['cB','bg','bgOn']].forEach(([id,k,sw])=>{ on(id,'input',e=>{ i[k]=e.value; if(sw&&!i[sw]){ i[sw]=true; $(sw==='bgOn'?'swB':'swS').setAttribute('aria-checked',true); } live(); }); on(id,'change',done); });
  [['swS','strokeOn'],['swB','bgOn']].forEach(([id,k])=>on(id,'click',e=>{ i[k]=!i[k]; e.setAttribute('aria-checked',i[k]); live(); done(); }));
  ['ja','en','ko'].forEach(g=>onChips(P,'font-'+g,v=>{ i.font=v; P.querySelectorAll('.chip.font').forEach(c=>c.setAttribute('aria-pressed',c.dataset.v===v)); live(); done(); }));
  on('szR','input',e=>{ setSize(i,+e.value); $('szO').textContent=Math.round(sizeOf(i)*100)+'%'; live(); }); on('szR','change',done);
  on('resetB','click',()=>{ Object.assign(i,{x:.5,y:.5,scale:1}); done(); renderPanel(); live(); });
  onChips(P,'fit',v=>{ i.fit=v; live(); done(); }); onChips(P,'layer',v=>{ i.layer=v; done(); renderTimeline(); live(); }); onChips(P,'speed',v=>setSpeed(i,+v));
  on('volR','input',e=>{ i.volume=+e.value; $('volO').textContent=Math.round(i.volume*100)+'%'; $('muteB').setAttribute('aria-pressed',i.volume===0); }); on('volR','change',()=>{ done(); renderTimeline(); });
  on('muteB','click',()=>{ setVol(i,i.volume===0?(i.pv||1):0); done(); renderPanel(); renderTimeline(); });
  on('swR','click',()=>setReverse(i,!i.reverse));
  on('nS','change',e=>setStart(i,+e.value)); on('nL','change',e=>setLen(i,+e.value)); on('nE','change',e=>setLen(i,+e.value-i.start)); on('fitLen','click',()=>setLen(i,videoEnd()-i.start));
  P.querySelectorAll('[data-fade]').forEach(r=>{ r.oninput=()=>{ i[r.dataset.fade]=Math.min(+r.value,durOf(i)); r.previousElementSibling.textContent=T('sec',{n:i[r.dataset.fade].toFixed(1)}); live(); }; r.onchange=()=>{ done(); renderTimeline(); }; });
  P.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>TOOLS[b.dataset.act]());
}
// 画面全体を今の編集内容に合わせる
function refresh(){
  sweepRts(); const e=endAll(); ui.t=clamp(ui.t,0,e); $('totT').textContent=tc(e); $('curT').textContent=tc(ui.t); $('empty').hidden=S.items.length>0; cv.hidden=ov.hidden=!S.items.length; $('aspectSel').value=S.aspect;
  if($('editor').hidden) return; if(ui.autoFit) ui.pps=fitPps();
  layoutStage(); renderTimeline(); renderLib(); renderPanel(); if(ui.tab===3) renderExport(); updateTools(); updatePlay(); drawMeter(false); requestRender();
}

// ============================================================
//  11. 保存（ブラウザ内の IndexedDB）
//      素材と編集内容を分けて持つので、自動保存では軽い編集内容だけを書き込む
//      以前の版で保存したデータ（キー 'current'）もそのまま開ける
// ============================================================
let dbP=null;
function db(){
  if(dbP) return dbP;
  dbP=new Promise((res,rej)=>{ let q; try{ q=indexedDB.open('zanulis_db',2); }catch(e){ return rej(e); }
    q.onupgradeneeded=()=>{ const d=q.result; if(!d.objectStoreNames.contains('projects')) d.createObjectStore('projects'); if(!d.objectStoreNames.contains('media')) d.createObjectStore('media'); };
    q.onsuccess=()=>{ q.result.onversionchange=()=>{ q.result.close(); dbP=null; }; res(q.result); }; q.onerror=()=>rej(q.error); });
  dbP.catch(()=>{ dbP=null; }); return dbP;
}
async function tx(st,mode,f){ const d=await db(); return new Promise((res,rej)=>{ const t=d.transaction(st,mode); let r; const q=f(t); if(q) q.onsuccess=()=>{ r=q.result; }; t.oncomplete=()=>res(r); t.onerror=t.onabort=()=>rej(t.error||new Error('IndexedDB')); }); }
async function listProjects(){ const o=[]; try{ await tx('projects','readonly',t=>{ const c=t.objectStore('projects').openCursor(); c.onsuccess=()=>{ const k=c.result; if(k){ const v=k.value; if(v&&(v.v===2||(v.clips&&v.clips.length))) o.push({key:k.key,name:v.name||v.projectName||'',savedAt:v.savedAt||0,thumb:v.thumb||null,size:v.size||0,rec:v}); k.continue(); } }; }); }catch(e){ return null; } return o.sort((a,b)=>b.savedAt-a.savedAt); }
async function sweepMedia(){ const ps=await listProjects(); if(!ps) return; const keep=new Set(); ps.forEach(p=>(p.rec.media||[]).forEach(m=>keep.add(m.id))); await tx('media','readwrite',t=>{ const s=t.objectStore('media'), q=s.getAllKeys(); q.onsuccess=()=>q.result.forEach(k=>{ if(!keep.has(k)) s.delete(k); }); }); }
function whyNot(e){ const n=e&&e.name; if(n==='SecurityError'||n==='InvalidStateError'||n==='UnknownError'||typeof indexedDB==='undefined') return T('s_unavail'); return (n&&n!=='Error'?n+': ':'')+((e&&e.message)||''); }
let saving=null, autoT=null;
async function writeProject(){
  const data=snapStr(), sig=signature(), ids=[...new Set([...S.lib,...S.items.map(i=>i.media).filter(Boolean)])].filter(k=>media.has(k)), have=new Set(await tx('media','readonly',t=>t.objectStore('media').getAllKeys())), fresh=ids.filter(k=>!have.has(k)), need=fresh.reduce((n,k)=>n+media.get(k).size,0);
  if(need&&navigator.storage&&navigator.storage.estimate){ const q=await navigator.storage.estimate().catch(()=>null); if(q&&q.quota&&need>q.quota-(q.usage||0)){ const e=new Error(T('s_quota',{a:fmtBytes(need),b:fmtBytes(Math.max(0,q.quota-(q.usage||0)))})); e.name='Error'; throw e; } }
  for(const k of fresh){ const m=media.get(k); await tx('media','readwrite',t=>t.objectStore('media').put({blob:m.file},k)); }
  const id=ui.projectId||uid('p'), now=Date.now(); let thumb=null; try{ if(S.items.length&&!cv.hidden) thumb=thumbOf(cv,cv.width,cv.height); }catch(e){}
  const rec={v:2,name:$('projectName').value.trim(),savedAt:now,data,thumb,size:ids.reduce((n,k)=>n+media.get(k).size,0),media:ids.map(k=>{ const m=media.get(k); return {id:k,name:m.name,kind:m.kind,dur:m.dur,w:m.w,h:m.h,thumb:m.thumb,size:m.size}; })};
  await tx('projects','readwrite',t=>t.objectStore('projects').put(rec,id)); ui.projectId=id; ui.savedAt=now; savedSnap=sig;
}
async function save(auto){
  if(ui.exporting) return false; if(!S.items.length&&!S.lib.length){ if(!auto) toast(T('s_none')); return false; }
  while(saving) await saving.catch(()=>{});
  finishInline(); if(!auto){ stop(); load.show(T('ld_save')); } clearTimeout(autoT);
  try{ saving=writeProject(); await saving; ui.savedAuto=!!auto; if(!auto){ load.hide(); toast(T('s_ok')); if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}); sweepMedia().catch(()=>{}); } updateSaveState(); return true; }
  catch(e){ load.hide(); if(!auto) say(T('s_fail'),e&&e.name==='QuotaExceededError'?T('s_quota',{a:'-',b:'0MB'}):whyNot(e)); updateSaveState(); return false; }
  finally{ saving=null; }
}
function scheduleAutosave(){ if(!ui.projectId) return; clearTimeout(autoT); autoT=setTimeout(()=>{ if(ui.projectId&&isDirty()&&!load.d&&!ui.editing&&!drag&&!ui.playing) save(true); else if(ui.projectId&&isDirty()) scheduleAutosave(); },2500); }
function updateSaveState(){ const e=$('saveState'); if(!S.items.length&&!S.lib.length){ e.textContent=''; return; } e.textContent=isDirty()?T(ui.projectId?'st_dirty':'st_new'):T(ui.savedAuto?'st_auto':'st_saved',{t:fmtClock(ui.savedAt)}); }

function resetProject(){ stop(); finishInline(); rts.forEach((r,id)=>dropRt(id)); media.forEach(m=>{ URL.revokeObjectURL(m.url); m.bmp.forEach(o=>o.b&&o.b.close()); }); media.clear(); S=blank(); Object.assign(ui,{sel:null,t:0,projectId:null,savedAt:0,savedAuto:false,autoFit:true,active:{telop:0,image:0,video:0,audio:0}}); $('projectName').value=''; savedSnap=null; clearTimeout(autoT); resetHistory(); setTab(1); }
async function okToLeave(){ if(!isDirty()) return true; if(ui.projectId&&await save(true)) return true; return ask(T('pj_unsaved'),T('pj_unsavedP'),T('pj_discard'),true); }
async function openProject(key){
  const rec=await tx('projects','readonly',t=>t.objectStore('projects').get(key)); if(!rec) return;
  resetProject(); load.show(T('ld_open')); const lost=[];
  try{
    if(rec.v===2){
      let n=0; for(const x of rec.media){ load.set(T('ld_open'),Math.round(n++/rec.media.length*100),x.name);
        try{ const b=await tx('media','readonly',t=>t.objectStore('media').get(x.id)); if(!b||!b.blob) throw 0; const m=Object.assign({},x,{file:b.blob,url:URL.createObjectURL(b.blob),rev:new Map(),bmp:new Map(),revAudio:new Map()}); if(m.kind==='image') await loadImage(m); media.set(m.id,m); if(m.kind==='audio') makePeaks(m); else queueStrip(m); }catch(e){ lost.push(x.name); } }
      S=Object.assign(blank(),JSON.parse(rec.data)); ui.projectId=key;
    } else await fromOld(rec,lost);
    S.items=S.items.filter(i=>i.kind==='telop'||media.has(i.media)); S.lib=S.lib.filter(k=>media.has(k));
    $('projectName').value=rec.name||rec.projectName||'';
  }catch(e){ lost.push(whyNot(e)); }
  load.hide(); resetHistory(); ui.savedAt=rec.savedAt||0; savedSnap=rec.v===2&&!lost.length?signature():null; showEditor(); fitZoom(); refresh(); updateSaveState(); await ensureAllReverse();
  if(lost.length) say(T('s_lost'),lost.join('\n'));
}
// 以前の版のデータを今の形に直す
async function fromOld(d,lost){
  let n=0; for(const c of d.clips){ load.set(T('ld_open'),Math.round(n++/d.clips.length*100),c.name||'');
    try{ const m=await probe(c.blob,c.name); S.lib.push(m.id); const i=makeItem(m,Math.max(0,c.trackStart||0),m.kind==='image'?(c.track||0):0);
      if(m.kind==='image'){ i.dur=Math.max(MIN_DUR,c.trimEnd-c.trimStart); i.layer=c.layer==='back'?'back':'front'; }
      else { i.in=clamp(c.trimStart||0,0,m.dur); i.out=clamp(c.trimEnd==null?m.dur:c.trimEnd,i.in+.02,m.dur); i.speed=c.speed||1; i.volume=c.volume==null?1:c.volume; if(c.prevVolume) i.pv=c.prevVolume; i.reverse=m.kind==='video'&&!!c.reverse; }
      if(m.kind==='video'){ if(c.scale&&c.scale<1) i.scale=c.scale; else i.fit='cover'; }
      if(m.kind==='audio'){ let t=0; while(findFree('audio',t,i.start,durOf(i))>i.start+.01) t++; i.track=t; S.tracks.audio=Math.max(S.tracks.audio,t+1); }   // 重なっていた音声は別トラックに分けて、同時に鳴る状態を保つ
      if(m.kind==='image') S.tracks.image=Math.max(S.tracks.image,i.track+1); S.items.push(i); }catch(e){ lost.push(c.name||'?'); } }
  S.tracks.image=Math.max(S.tracks.image,d.imageTrackCount||1); S.tracks.telop=Math.max(1,d.telopTrackCount||1); const o=outSize(), b=Math.min(o.w,o.h);
  (d.telops||[]).forEach(t=>{ const tr=t.track||0; S.tracks.telop=Math.max(S.tracks.telop,tr+1); S.items.push({id:uid('i'),kind:'telop',text:t.text||T('telopDef'),start:t.start||0,dur:t.duration||TELOP_DUR,track:tr,x:t.x==null?.5:t.x,y:t.y==null?.85:t.y,size:clamp(t.sizePx?t.sizePx/b:.09,.02,.6),font:FONTS[t.font]?t.font:'gothic',color:'#FFFFFF',strokeOn:true,stroke:'#000000',bgOn:false,bg:'#111111',layer:t.layer==='back'?'back':'front',fadeIn:0,fadeOut:0}); });
}
// 最初の画面／プロジェクト一覧
async function projectsDlg(first){
  finishInline(); stop(); const ps=await listProjects()||[]; if(first&&!ps.length) return;   // 保存したものがなければ、画面中央の案内だけで足りる
  const box=document.createElement('div');
  if(first){ box.innerHTML='<p>'+esc(T('pj_p'))+'</p><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px"><button class="btn primary" data-pick>'+esc(T('pick'))+'</button><button class="btn" data-later>'+esc(T('pj_later'))+'</button></div>'; if(ps.length) box.insertAdjacentHTML('beforeend','<div class="pj-h">'+esc(T('pj_saved'))+'</div>'); }
  else if(!ps.length) box.innerHTML='<p>'+esc(T('pj_none'))+'</p>';
  ps.forEach(p=>{ const r=document.createElement('div'), nm=p.name||T('projPh'); r.className='pj'; r.innerHTML=(p.thumb?'<img alt="" src="'+p.thumb+'">':'<div class="ph"></div>')+'<div class="in"><div class="nm">'+esc(nm)+'</div><div class="mt">'+(p.savedAt?esc(fmtDate(p.savedAt)):'')+(p.size?'　'+fmtBytes(p.size):'')+'</div></div>'+(p.key===ui.projectId?'<span class="note">'+esc(T('pj_now'))+'</span>':'<button class="btn" data-o>'+esc(T('pj_open'))+'</button><button class="btn icon ghost" data-d aria-label="'+esc(T('del'))+'" title="'+esc(T('del'))+'">'+ICON.del+'</button>');
    const o=r.querySelector('[data-o]'), x=r.querySelector('[data-d]'); if(o) o.onclick=async()=>{ if(!await okToLeave()) return; d.close(); openProject(p.key); };
    if(x) x.onclick=async()=>{ if(!await ask(T('pj_del',{n:nm}),T('pj_delP'),T('del'),true)) return; await tx('projects','readwrite',t=>t.objectStore('projects').delete(p.key)); sweepMedia().catch(()=>{}); r.remove(); }; box.append(r); });
  const d=openDlg(T(first?'pj_t':'projects'),box,first?[]:[{label:T('pj_new'),cls:'primary',on:async q=>{ if(!await okToLeave()) return; q.close(); resetProject(); refresh(); updateSaveState(); projectsDlg(true); }}]);
  const a=box.querySelector('[data-pick]'), b=box.querySelector('[data-later]'); if(a) a.onclick=()=>{ d.close(); $('fileInput').click(); }; if(b) b.onclick=()=>d.close();
}

// ============================================================
//  12. 書き出し
// ============================================================
const MR=window.MediaRecorder, canRec=!!(MR&&HTMLCanvasElement.prototype.captureStream);
const MIME={ mp4:['video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1.640033,mp4a.40.2','video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.640033,opus','video/mp4'], webm:['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'] };
const mimeFor=f=>canRec?MIME[f].find(m=>{ try{ return MR.isTypeSupported(m); }catch(e){ return false; } }):undefined;
const okFmt={mp4:!!mimeFor('mp4'),webm:!!mimeFor('webm'),mp3:true};
ui.format=[store.get('zanulis_format'),'mp4','webm','mp3'].find(f=>f&&okFmt[f]);
function renderExport(){
  const P=$('panel3'), o=outSize(), mp3=ui.format==='mp3', len=mp3?S.items.filter(isMedia).reduce((m,i)=>Math.max(m,endOf(i)),0):endAll();
  P.innerHTML=fld(T('e_format'),chips('fmt',[['mp4','MP4',{off:!okFmt.mp4}],['webm','WebM',{off:!okFmt.webm}],['mp3','MP3']],ui.format)+(!canRec?'<div class="hp">'+esc(T('x_noRec'))+'</div>':!okFmt.mp4?'<div class="hp">'+esc(T('e_noMp4'))+'</div>':!okFmt.webm&&ui.format==='mp4'?'<div class="hp">'+esc(T('e_noWebm'))+'</div>':ui.format==='mp4'&&/opus/.test(mimeFor('mp4'))?'<div class="hp">'+esc(T('e_opus'))+'</div>':''))
    +(mp3?'':fld(T('e_res'),chips('res',[['src',T('r_src')],['1080','1080p'],['720','720p']],S.res)))
    +'<dl class="out"><dt>'+esc(T('e_out'))+'</dt><dd>'+(mp3?esc(T('e_audioOnly')):o.w+' × '+o.h)+'</dd><dt>'+esc(T('e_len',{t:''}).trim())+'</dt><dd>'+tc(len)+'</dd></dl>'
    +'<button class="btn primary wide" style="min-height:40px" id="exGo" type="button">'+esc(T('exportBtn'))+'</button><p class="note" style="margin:10px 0 18px">'+esc(T(mp3?'e_mp3':'e_real'))+'</p><button class="btn wide" id="exStill" type="button">'+esc(T('e_still'))+'</button>';
  onChips(P,'fmt',v=>{ ui.format=v; store.set('zanulis_format',v); renderExport(); }); onChips(P,'res',v=>{ S.res=v; commit(); renderExport(); requestRender(); });
  $('exGo').disabled=$('exStill').disabled=!S.items.length; $('exGo').onclick=runExport; $('exStill').onclick=saveStill;
}
function fileName(ext,suffix){ const n=$('projectName').value.trim().replace(/[\\\/:*?"<>|]/g,'_'); if(n) return n+(suffix||'')+'.'+ext; const m=S.items.map(i=>media.get(i.media)).find(Boolean); return (m?m.name.replace(/\.[^.]+$/,''):'zanulis')+(suffix||'_edited')+'.'+ext; }
function download(blob,name){ const u=URL.createObjectURL(blob), a=document.createElement('a'); a.href=u; a.download=name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),60000); }
async function atFullSize(f){ const o=outSize(); cv.width=o.w; cv.height=o.h; try{ return await f(); } finally{ layoutStage(); } }
async function saveStill(){ stop(); if(rBusy) await rBusy; ui.exporting=true; let b=null; try{ await prepare(ui.t); await fontsReady(); b=await atFullSize(()=>{ paint(ui.t); return new Promise(r=>cv.toBlob(r,'image/png')); }); }catch(e){} ui.exporting=false; requestRender(); if(b){ download(b,fileName('png','_'+fmt(ui.t).replace(/[:.]/g,'-'))); toast(T('t_still')); } }
async function fontsReady(){ if(!document.fonts) return; await Promise.race([Promise.all(S.items.filter(i=>i.kind==='telop').map(i=>{ const f=FONTS[i.font]||FONTS.gothic; return document.fonts.load(f.w+' 40px '+f.f,i.text).catch(()=>{}); })),sleep(5000)]); }

const STOP={stop:1};
async function runExport(){
  if(ui.exporting) return; finishInline(); stop();
  if(!S.items.length){ toast(T('x_nothing')); return; }
  if(ui.format==='mp3') return finish(await guard(exportMp3));
  if(!canRec||!mimeFor(ui.format)){ say(T('x_fail'),T('x_noRec')); return; }
  if(!S.items.some(isVisual)&&!await ask(T('x_onlyAudio'),T('x_onlyAudioP'),T('x_go'))) return;
  const back=ui.t, r=await guard(exportVideo); ui.t=back; layoutStage(); refresh(); finish(r);
}
async function guard(f){
  if(rBusy) await rBusy; ui.exporting=true; ui.cancel=false; renderOverlay(); audio(); let lock=null; try{ lock=await navigator.wakeLock.request('screen'); }catch(e){}   // 書き出し中に画面が消えないようにする
  load.show(T('x_prep'),()=>{ ui.cancel=true; load.set(T('x_stop')); });
  try{ return await f(); }catch(e){ return e===STOP?{stop:true}:{err:e}; } finally{ ui.exporting=false; load.hide(); if(lock) lock.release().catch(()=>{}); }
}
function finish(r){
  if(r.stop){ toast(T('x_cancel')); return; }
  if(r.err){ say(T('x_fail'),((r.err&&r.err.message)||'')+'\n'+T('x_failP')); return; }
  download(r.blob,r.name); const url=URL.createObjectURL(r.blob), f=new File([r.blob],r.name,{type:r.blob.type}); let share=false; try{ share=coarse()&&navigator.canShare&&navigator.canShare({files:[f]}); }catch(e){}
  const d=openDlg(T('x_done'),(r.ext==='mp3'?'<audio controls style="width:100%;margin-bottom:10px" src="'+url+'"></audio>':'<video controls playsinline src="'+url+'"></video>')+'<p><b>'+esc(r.name)+'</b><br>'+r.ext.toUpperCase().replace('WEBM','WebM')+(r.w?'　'+r.w+' × '+r.h:'')+'　'+fmtBytes(r.blob.size)+'</p><p>'+esc(T('x_doneP'))+'</p>',
    [{label:T('x_again'),on:()=>download(r.blob,r.name)}].concat(share?[{label:T('x_share'),cls:'primary',on:()=>navigator.share({files:[f]}).catch(()=>{})}]:[]).concat([{label:T('close'),cls:share?'':'primary'}]));
  d.closed.then(()=>URL.revokeObjectURL(url));
}
async function exportVideo(){
  const o=outSize(), end=endAll(), mime=mimeFor(ui.format), chunks=[]; let rec=null, stream=null, dest=null, bad=null, hidden=null;
  await fontsReady(); layoutStage(); cv.width=o.w; cv.height=o.h; ui.t=0; updateTime(true);
  for(const i of S.items){ if(ui.cancel) throw STOP; if(isMedia(i)&&i.start<2){ const r=rtOf(i); if(r){ await r.ready; wire(r); } } }
  await prepare(0); for(const i of S.items) if(i.kind==='audio'&&activeAt(i,0)){ const r=rtOf(i); if(!r.broken) await seekEl(r.el,i.in); }
  paint(0);
  try{
    await actx.resume(); dest=actx.createMediaStreamDestination(); bus.connect(dest); speaker.gain.value=0;   // 書き出し中はスピーカーから音を出さない
    stream=new MediaStream([...cv.captureStream(30).getVideoTracks(),...dest.stream.getAudioTracks()]);
    const opt={mimeType:mime,videoBitsPerSecond:Math.round(clamp(o.w*o.h*30*.14,5e6,28e6)),audioBitsPerSecond:192000};
    try{ rec=new MR(stream,opt); }catch(e){ rec=new MR(stream,{mimeType:mime}); }
    rec.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); }; rec.onerror=e=>{ bad=e.error||new Error('MediaRecorder'); };
    unlockIOS(); rec.start(1000); ui.playing=true; clockBase=performance.now(); const wall=performance.now(); let shown=0, held=false;
    await new Promise(res=>{
      // 別のタブに移ると映像が止まるので、録画ごと一時停止して、戻ったら続きから録る
      hidden=()=>{ if(document.hidden){ if(!held){ held=true; try{ rec.pause(); }catch(e){} haltMedia(); load.set(T('x_hold')); } } else if(held){ held=false; clockBase=performance.now()-ui.t*1000; try{ rec.resume(); }catch(e){} } };
      document.addEventListener('visibilitychange',hidden);
      const loop=now=>{
        if(ui.cancel||bad||rec.state==='inactive') return res(); if(held) return void requestAnimationFrame(loop);
        const t=step(now); if(t>=end-.001){ ui.t=end; haltMedia(); paint(end); return res(); }
        ui.t=t; sync(t); paint(t,true); updateTime(true); drawMeter(true);
        if(now-shown>250){ shown=now; const f=t/end; load.set(T('x_run',{p:Math.floor(f*100)}),f*100,f>.04?T('x_left',{t:fmt((performance.now()-wall)/1000/f*(1-f))}):''); }
        requestAnimationFrame(loop);
      }; requestAnimationFrame(loop);
    });
    ui.playing=false; haltMedia();
    if(rec.state!=='inactive'){ const done=new Promise(r=>{ rec.onstop=r; }); rec.stop(); await Promise.race([done,sleep(15000)]); }
    if(ui.cancel) throw STOP; if(bad) throw bad; if(!chunks.length) throw new Error(T('x_empty'));
    const ext=(rec.mimeType||mime).includes('mp4')?'mp4':'webm'; let blob=new Blob(chunks,{type:'video/'+ext}); if(ext==='webm') blob=await webmLength(blob,end).catch(()=>blob);
    return {blob,ext,name:fileName(ext),w:o.w,h:o.h};
  } finally {
    ui.playing=false; haltMedia(); if(hidden) document.removeEventListener('visibilitychange',hidden);
    try{ if(rec&&rec.state!=='inactive') rec.stop(); }catch(e){} if(stream) stream.getTracks().forEach(t=>t.stop()); try{ if(dest) bus.disconnect(dest); }catch(e){} if(speaker) speaker.gain.value=1; updatePlay();
  }
}
// ブラウザによっては、録画したWebMに長さが書かれず、頭出しができない。足りないときだけ書き足す
async function webmLength(blob,sec){
  const n=Math.min(blob.size,4096), b=new Uint8Array(await blob.slice(0,n).arrayBuffer()); let p=-1; for(let i=0;i<n-12;i++) if(b[i]===0x15&&b[i+1]===0x49&&b[i+2]===0xA9&&b[i+3]===0x66){ p=i+4; break; } if(p<0) return blob;
  let L_=1, k=0x80; while(L_<=8&&!(b[p]&k)){ L_++; k>>=1; } let size=b[p]&(k-1); for(let i=1;i<L_;i++) size=size*256+b[p+i]; const s=p+L_; if(s+size>n) return blob;
  let scale=1e6; for(let i=s;i<s+size-2;i++){ if(b[i]===0x44&&b[i+1]===0x89) return blob; if(b[i]===0x2A&&b[i+1]===0xD7&&b[i+2]===0xB1){ const l=b[i+3]&0x7f; scale=0; for(let j=0;j<l;j++) scale=scale*256+b[i+4+j]; i+=3+l; } }
  // 外側の Segment の長さが決まっている場合は、ずれるので触らない
  let sg=-1; for(let i=0;i<p;i++) if(b[i]===0x18&&b[i+1]===0x53&&b[i+2]===0x80&&b[i+3]===0x67) sg=i+4; if(sg<0||!(b[sg]===0x01&&b[sg+1]===0xff&&b[sg+7]===0xff||b[sg]===0xff)) return blob;
  const add=new Uint8Array(11); add.set([0x44,0x89,0x88]); new DataView(add.buffer).setFloat64(3,sec*1e9/scale); const ln=new Uint8Array(8); ln[0]=1; let v=size+11; for(let i=7;i>0;i--){ ln[i]=v&255; v=Math.floor(v/256); }
  return new Blob([b.slice(0,p),ln,b.slice(s,s+size),add,blob.slice(s+size)],{type:blob.type});
}
let lameP=null;
function lame(){ if(window.lamejs) return Promise.resolve(); if(!lameP) lameP=new Promise((res,rej)=>{ const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js'; s.onload=res; s.onerror=()=>{ lameP=null; s.remove(); rej(new Error(T('x_lame'))); }; document.head.append(s); }); return lameP; }
async function exportMp3(){
  const list=S.items.filter(isMedia); if(!list.length) throw new Error(T('x_noAudio')); await lame();
  const SR=44100, by=new Map(), parts=[]; list.forEach(i=>{ if(!by.has(i.media)) by.set(i.media,[]); by.get(i.media).push(i); }); let n=0;
  for(const [id,its] of by){   // 素材ごとに読み取り、使う範囲だけを取り出す（全部を同時にメモリへ載せない）
    if(ui.cancel) throw STOP; load.set(T('x_dec',{a:++n,b:by.size}),n/by.size*40); let b=null; try{ b=await decode(media.get(id)); }catch(e){} if(!b) continue;
    for(const i of its){ const a=clamp(Math.floor(i.in*b.sampleRate),0,b.length-1), z=clamp(Math.floor(i.out*b.sampleRate),a+1,b.length); let ch=[]; for(let c=0;c<Math.min(2,b.numberOfChannels);c++) ch.push(b.getChannelData(c).slice(a,z)); if(i.reverse) ch.forEach(d=>d.reverse()); if(i.speed!==1){ await sleep(0); ch=stretch(ch,b.sampleRate,i.speed); } parts.push({i,ch,sr:b.sampleRate}); }
  }
  if(!parts.length) throw new Error(T('x_noAudio')); if(ui.cancel) throw STOP; load.set(T('x_mix'));
  const total=Math.max(...parts.map(p=>endOf(p.i))), oc=new OfflineAudioContext(2,Math.max(1,Math.ceil(total*SR)),SR);
  for(const {i,ch,sr} of parts){ const b=oc.createBuffer(ch.length,ch[0].length,sr); ch.forEach((d,c)=>b.copyToChannel(d,c)); const s=oc.createBufferSource(), g=oc.createGain(), v=i.volume, a=i.start, z=endOf(i); s.buffer=b; s.connect(g); g.connect(oc.destination);
    const pts=[a,z]; if(i.fadeIn>0) pts.push(Math.min(z,a+i.fadeIn)); if(i.fadeOut>0) pts.push(Math.max(a,z-i.fadeOut)); [...new Set(pts)].sort((x,y)=>x-y).forEach((t,k)=>{ const e=v*envAt(i,t); if(k) g.gain.linearRampToValueAtTime(e,t); else g.gain.setValueAtTime(e,t); }); s.start(a); }
  const r=await oc.startRendering(), Lc=r.getChannelData(0), Rc=r.getChannelData(1), enc=new lamejs.Mp3Encoder(2,SR,192), out=[], B=1152, I=f=>{ const q=new Int16Array(f.length); for(let k=0;k<f.length;k++){ const s=clamp(f[k],-1,1); q[k]=s<0?s*32768:s*32767; } return q; };
  for(let p=0,k=0;p<Lc.length;p+=B,k++){ const d=enc.encodeBuffer(I(Lc.subarray(p,p+B)),I(Rc.subarray(p,p+B))); if(d.length) out.push(d); if(k%150===0){ if(ui.cancel) throw STOP; const f=p/Lc.length; load.set(T('x_mp3',{p:Math.round(f*100)}),45+f*55); await sleep(0); } }
  const e=enc.flush(); if(e.length) out.push(e); return {blob:new Blob(out,{type:'audio/mpeg'}),ext:'mp3',name:fileName('mp3')};
}

// ============================================================
//  13. トップページ（機能を順に見せる短い映像と、そのタイムライン）
// ============================================================
const SCENES=['cut','speed','rev','text','layer','out'], SLEN=2;
const demo={t:.9,on:!reduceMotion,vis:true,last:0,len:SCENES.length*SLEN,raf:0,cur:-1};
const eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, seg=(p,a,b)=>eio(clamp((p-a)/(b-a),0,1));
const DF=()=>lang==='ko'?'"IBM Plex Sans KR","Malgun Gothic",sans-serif':'"IBM Plex Sans JP","Hiragino Sans","Yu Gothic",sans-serif';
// 機能名そのものを、その機能らしく動かす
function scene(c,W,H,k,p){
  c.fillStyle='#0B0B0C'; c.fillRect(0,0,W,H); const w=T('d_'+SCENES[k])[0]; let px=H*.5; c.font='600 '+px+'px '+DF(); px*=Math.min(1,W*.66/c.measureText(w).width); c.font='600 '+px+'px '+DF(); c.textAlign='center'; c.textBaseline='middle'; c.lineJoin='round';
  const X=W/2,Y=H*.51,tw=c.measureText(w).width,txt=(x,y)=>c.fillText(w,x,y); c.fillStyle='#F1F1F2';
  if(k===0){ const d=seg(p,.3,.62)*(1-seg(p,.84,1)), s=W*.02; [[-1,0,X],[1,X,W]].forEach(([q,a,b])=>{ c.save(); c.translate(q*d*W*.045,q*d*H*.05); c.beginPath(); c.rect(a,-H,b-a,H*3); c.clip(); txt(X,Y); c.restore(); }); if(p>.16&&p<.5){ c.fillStyle='#FF4D40'; c.fillRect(X-W*.0008,H*.1,Math.max(1,W*.0016),H*.8*seg(p,.16,.3)); } }
  else if(k===1){ const v=Math.sin(Math.PI*clamp(p,0,1)), x=X+(eio(p)-.5)*W*.16; for(let n=9;n>0;n--){ c.globalAlpha=.34*(1-n/10)*v; txt(x-n*v*W*.022,Y); } c.globalAlpha=1; txt(x,Y); }
  else if(k===2){ const e=1-Math.abs(2*seg(p,.08,.92)-1), N=14, h=px*1.3/N; for(let n=0;n<N;n++){ const y=Y-px*.65+n*h; c.save(); c.beginPath(); c.rect(0,y,W,h+.5); c.clip(); txt(X+e*W*.2*Math.sin(n*1.9+.6),Y); c.restore(); } }
  else if(k===3){ const n=Math.min(w.length,Math.floor(p*1.7*w.length+.4)), s=w.slice(0,n); c.textAlign='left'; c.fillText(s,X-tw/2,Y); if(Math.floor(p*7)%2===0||n<w.length){ c.fillStyle='#58A6FF'; c.fillRect(X-tw/2+c.measureText(s).width+px*.03,Y-px*.46,Math.max(1,px*.022),px*.92); } if(p>.68){ c.strokeStyle='#F1F1F2'; c.lineWidth=Math.max(1,H*.0025); const a=X-tw/2-px*.1,b=Y-px*.6; c.strokeRect(a,b,tw+px*.2,px*1.2); [[0,0],[1,0],[0,1],[1,1]].forEach(([i,j])=>{ c.fillStyle='#F1F1F2'; const q=H*.014; c.fillRect(a+i*(tw+px*.2)-q/2,b+j*px*1.2-q/2,q,q); }); } }
  else if(k===4){ const e=seg(p,0,.55), N=6; for(let n=N;n>0;n--){ c.strokeStyle='rgba(241,241,242,'+(.75-n*.09)+')'; c.lineWidth=Math.max(.6,H*.0028); c.strokeText(w,X+n*e*W*.011,Y-n*e*H*.032); } c.fillStyle='#0B0B0C'; txt(X,Y); c.fillStyle='#F1F1F2'; txt(X,Y); }
  else { const e=clamp(p*1.12,0,1); c.strokeStyle='rgba(241,241,242,.5)'; c.lineWidth=Math.max(.6,H*.0026); c.strokeText(w,X,Y); c.save(); c.beginPath(); c.rect(0,0,X-tw/2+tw*e,H); c.clip(); c.fillStyle='#0B0B0C'; c.fillRect(X-tw/2-px*.1,Y-px*.8,tw+px*.2,px*1.6); c.fillStyle='#F1F1F2'; txt(X,Y); c.restore(); }
}
function demoFacts(k){ const s=k*SLEN, L2=[[T('p_start').replace(/[（(].*/,'').trim(),tc(s)],[T('p_len').replace(/[（(].*/,'').trim(),tc(SLEN)]], x={speed:[T('p_speed'),'1.5x'],rev:[T('p_rev'),'On'],text:[T('p_size'),'50%'],layer:[T('k_image'),'6'],out:[T('e_format'),'MP4'],cut:[T('split'),tc(s+.6)]}[SCENES[k]]; return [x].concat(L2); }
function paintDemo(){
  const k=clamp(Math.floor(demo.t/SLEN),0,SCENES.length-1), c=$('demoCv'); scene(c.getContext('2d'),c.width,c.height,k,demo.t/SLEN-k); $('demoTc').textContent=tc(demo.t);
  const h=$('demoTl').querySelector('.head'), r=$('demoTl').querySelector('.d-row'); if(h&&r) h.style.left=r.offsetLeft+r.clientWidth*demo.t/demo.len+'px'; const g=$('demoTl').querySelector('.grip'); if(g&&r) g.style.left=r.clientWidth*demo.t/demo.len+'px';
  if(k!==demo.cur){ demo.cur=k; const d=T('d_'+SCENES[k]); $('demoH').textContent=d[0]; $('demoP').textContent=d[1]; $('demoD').innerHTML=demoFacts(k).map(([a,b])=>'<dt>'+esc(a)+'</dt><dd>'+esc(b)+'</dd>').join(''); $('demoTl').querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',+b.dataset.k===k)); }
}
function demoLoop(n){ demo.raf=0; if(!demo.on||!demo.vis||$('landing').hidden) return; if(demo.last) demo.t=(demo.t+Math.min(.1,(n-demo.last)/1000))%demo.len; demo.last=n; paintDemo(); demo.raf=requestAnimationFrame(demoLoop); }
function demoRun(){ demo.last=0; const b=$('demoPlay'); b.innerHTML=demo.on?ICON.pause:ICON.play; b.setAttribute('aria-label',T(demo.on?'pause':'play')); if(!demo.raf) demo.raf=requestAnimationFrame(demoLoop); paintDemo(); }
function buildDemo(){
  const box=$('demoTl'), n=SCENES.length, pc=k=>'left:'+k/n*100+'%;width:calc('+100/n+'% - 1px)'; let r=''; for(let s=0;s<demo.len;s++){ r+='<i class="tick'+(s%2?' s':'')+'" style="left:'+s/demo.len*100+'%">'+(s%2?'':'<span>'+tc(s).slice(3,8)+'</span>')+'</i>'; }
  box.innerHTML='<div class="d-ruler">'+r+'<i class="grip"></i></div><div class="d-row t"><b>T1</b>'+SCENES.map((s,k)=>'<div class="bar k-telop" data-k="'+k+'" style="'+pc(k)+'"><span class="nm">'+esc(T('d_'+s)[0])+'</span></div>').join('')+'</div><div class="d-row v"><b>V1</b>'+SCENES.map((s,k)=>'<div class="bar k-video" data-k="'+k+'" style="'+pc(k)+'"><span class="nm">'+s+'.mp4</span><canvas class="fs"></canvas></div>').join('')+'</div><div class="d-row a"><b>A1</b><div class="bar k-audio" style="left:0;width:100%"><span class="nm">music.wav</span><canvas class="wv"></canvas></div></div><div class="head"></div>';
  demo.cur=-1; stripDemo();
  const go=e=>{ const q=box.querySelector('.d-row').getBoundingClientRect(); demo.t=clamp((e.clientX-q.left)/q.width,0,.9999)*demo.len; paintDemo(); };
  box.onpointerdown=e=>{ if(e.button) return; go(e); if(e.pointerType==='mouse') e.preventDefault(); box.setPointerCapture(e.pointerId); const was=demo.on; demo.on=false; box.onpointermove=go; box.onpointerup=box.onpointercancel=()=>{ box.onpointermove=null; demo.on=was; demoRun(); }; };
}
function stripDemo(){
  $('demoTl').querySelectorAll('.k-video').forEach(b=>{ const c=b.querySelector('.fs'), w=b.clientWidth, h=c.clientHeight; if(!w||!h) return; const d=Math.min(2,devicePixelRatio||1); c.width=w*d; c.height=h*d; const x=c.getContext('2d'), tw=h*d*1.78, t=document.createElement('canvas'); t.width=Math.ceil(tw); t.height=h*d; for(let p=0;p<c.width;p+=tw){ scene(t.getContext('2d'),t.width,t.height,+b.dataset.k,clamp((p+tw/2)/c.width,.05,.95)); x.drawImage(t,p,0); x.fillStyle='rgba(255,255,255,.14)'; x.fillRect(p,0,1,h*d); } });
  const c=$('demoTl').querySelector('.wv'), w=c.clientWidth, h=c.clientHeight; if(!w||!h) return; c.width=w; c.height=h; const x=c.getContext('2d'); x.fillStyle='rgba(255,255,255,.78)'; let r=7; const rnd=()=>(r=(r*16807)%2147483647)/2147483647; for(let p=0;p<w;p+=2){ const t=p/w*demo.len, beat=Math.exp(-((t*2)%1)*3.2), off=Math.exp(-((t*2+.5)%1)*6)*.5, a=clamp((.16+.62*beat+off*.6)*(.55+.45*rnd())*Math.min(1,t*1.5,(demo.len-t)*1.2),.02,.96); x.fillRect(p,h/2-a*h*.45,1.2,a*h*.9); }
}
// 言語を切り替えるたびに作り直す部分
function renderStatic(){
  $('flowList').innerHTML=FLOW[lang].map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('');
  $('specList').innerHTML=SPECS[lang].map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('');
  $('newsList').innerHTML=NEWS.map(n=>'<a href="#news/'+n.id+'"><time datetime="'+n.date+'">'+n.date.replace(/-/g,'.')+'</time><span>'+esc((n[lang]||n.ja).title)+'</span></a>').join('');
  $('footLinks').innerHTML=['overview','faq','terms','disclaimer','privacy','credits'].map(k=>'<button type="button" data-doc="'+k+'">'+esc(T('m_'+k))+'</button>').join('');
  $('aspectSel').innerHTML=[['auto','as_auto'],['16:9','as_169'],['9:16','as_916'],['1:1','as_11'],['4:5','as_45']].map(([v,k])=>'<option value="'+v+'">'+esc(T(k))+'</option>').join(''); $('aspectSel').value=S.aspect;
  const lb={undo:'undo',redo:'redo',split:'split',dup:'dup',del:'del',more:'more',gaps:'gaps',snap:'snap',zoomIn:'zoomIn',zoomOut:'zoomOut',zoomFit:'zoomFit'}, key={undo:'Ctrl+Z',redo:'Ctrl+Shift+Z',split:'S',dup:'Ctrl+D',del:'Delete',zoomIn:'+',zoomOut:'−'};
  $('tools').querySelectorAll('[data-tool]').forEach(b=>{ const n=b.dataset.tool; b.type='button'; b.innerHTML=ICON[n]+(b.classList.contains('lbl')?'<span class="tx">'+esc(T(lb[n]))+'</span>':''); b.title=T(lb[n])+(key[n]?' ('+key[n]+')':''); b.setAttribute('aria-label',T(lb[n])); });
  $('menuBtn').innerHTML=ICON.menu; $('toStart').innerHTML=ICON.start; $('fPrev').innerHTML=ICON.prev; $('fNext').innerHTML=ICON.next; $('toEnd').innerHTML=ICON.end; $('projectsBtn').querySelector('.ic').innerHTML=ICON.folder; $('projectsBtn').title=T('projects'); $('projectsBtn').setAttribute('aria-label',T('projects')); const ta=document.querySelector('.telop-add .ic'); ta.innerHTML=ICON.text; ta.dataset.s='＋'+T('k_telop'); $('dropBtn').querySelector('.ic').innerHTML=ICON.up;
  buildDemo(); demoRun(); if(!$('panel3').hidden) renderExport(); if(!$('article').hidden) renderArticle();
}
function openDoc(k){
  if(k==='keys') return openDlg(T('m_keys'),'<div class="keys">'+KEYS.map(([a,b])=>'<kbd>'+esc(a)+'</kbd><span>'+esc(typeof b==='string'?T(b):b[lang])+'</span>').join('')+'</div>');
  let h; const d=DOCS[lang];
  if(k==='faq') h=d.faq.map(([q,a])=>'<details><summary>'+q+'</summary><div>'+a+'</div></details>').join('');
  else if(k==='credits') h='<p>'+esc(T('creditsP'))+'</p>'+CREDITS.map(c=>'<a class="credit" href="'+c.href+'" target="_blank" rel="noopener noreferrer"><span class="av"><img src="'+c.img+'" alt="" onerror="this.parentNode.textContent=this.dataset.i" data-i="'+esc(c.name[0].toUpperCase())+'"></span><span>'+(c.role?'<span class="cr">'+esc(T(c.role))+'</span>':'')+'<span class="cn">'+esc(c.name)+'</span></span></a>').join('');
  else h=d[k];
  openDlg(T('m_'+k),h);
}
function menuDlg(){
  const b=document.createElement('div'); b.innerHTML='<div class="menu-pref"><select aria-label="'+esc(T('lang'))+'">'+$('langSel').innerHTML+'</select><button class="btn" type="button">'+(theme==='dark'?ICON.sun:ICON.moon)+esc(T('theme'))+'</button></div><div class="menu-list">'+['faq','keys','overview','terms','disclaimer','privacy','credits'].map(k=>'<button type="button" data-doc="'+k+'">'+esc(T('m_'+k))+'</button>').join('')+'</div>';
  const d=openDlg(T('menu'),b), s=b.querySelector('select'); s.value=lang; s.onchange=()=>{ d.close(); setLang(s.value); }; b.querySelector('.btn').onclick=()=>{ toggleTheme(); d.close(); }; b.querySelectorAll('[data-doc]').forEach(x=>x.onclick=()=>{ d.close(); openDoc(x.dataset.doc); });
}

// ============================================================
//  14. 画面の切り替えと初期化
// ============================================================
let fontsAsked=false;
function telopFonts(){ if(fontsAsked) return; fontsAsked=true; const l=document.createElement('link'); l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Noto+Sans+JP:wght@700&family=Shippori+Mincho:wght@700&family=M+PLUS+Rounded+1c:wght@800&family=M+PLUS+1+Code:wght@700&family=Yomogi&family=Bebas+Neue&family=Anton&family=Playfair+Display:wght@800&family=Pacifico&family=Permanent+Marker&family=Press+Start+2P&family=Black+Han+Sans&family=Nanum+Pen+Script&family=Noto+Sans+KR:wght@700&display=swap'; l.onload=()=>{ fontPend.clear(); requestRender(); }; document.head.append(l); }
// 画面は3つ：トップページ（#なし）、編集画面（#editor）、お知らせの記事（#news/記事のid）
let artId=null;
function renderArticle(){ const n=NEWS.find(x=>x.id===artId), a=n[lang]||n.ja; $('article').innerHTML='<article class="article"><aside><time datetime="'+n.date+'">'+n.date.replace(/-/g,'.')+'</time>'+esc(T('newsH'))+'</aside><div><h1>'+esc(a.title)+'</h1><div class="body">'+a.body+'</div><a class="btn" href="#" data-home>'+esc(T('allNews'))+'</a></div></article>'; document.title=a.title+' | Zanulis'; }
function setView(v){
  const ed=v==='editor'; $('landing').hidden=v!=='home'; $('editor').hidden=!ed; $('article').hidden=v!=='article'; document.body.classList.toggle('editing',ed); scrollTo(0,0); document.title=T('title');
  $('startBtn').textContent=$('headerStartBtn').textContent=T(S.items.length?'resume':'start');
  if(ed){ telopFonts(); refresh(); } else { stop(); if(v==='article') renderArticle(); else { stripDemo(); demoRun(); } }
}
function route(){ const h=location.hash, m=/^#news\/(.+)$/.exec(h), n=m&&NEWS.find(x=>x.id===m[1]); if(n){ artId=n.id; setView('article'); } else setView(h==='#editor'?'editor':'home'); }
function nav(to){ try{ history.pushState({},'',to||location.pathname+location.search); }catch(e){} }
function showEditor(){ if($('editor').hidden){ nav('#editor'); setView('editor'); } }
function goHome(){ nav(''); artId=null; setView('home'); }
document.addEventListener('click',e=>{   // サイト内のリンク（別タブで開くものは除く）
  const a=e.target.closest('a[href^="#"]'); if(!a||a.target||e.ctrlKey||e.metaKey||e.shiftKey) return; e.preventDefault(); if(a.hasAttribute('data-home')){ goHome(); return; } const n=NEWS.find(x=>'#news/'+x.id===a.getAttribute('href')); if(n){ nav('#news/'+n.id); artId=n.id; setView('article'); }
});
document.querySelector('.topnav').onclick=e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.doc) return void openDoc(b.dataset.doc); if($('landing').hidden) goHome(); $(b.dataset.go).scrollIntoView({behavior:reduceMotion?'auto':'smooth'}); };
function start(){ showEditor(); if(!S.items.length&&!S.lib.length) projectsDlg(true); }
addEventListener('popstate',()=>{ if(ui.exporting){ nav('#editor'); return; } route(); });
$('startBtn').onclick=$('headerStartBtn').onclick=start;
$('brandHome').onclick=()=>{ if($('landing').hidden&&!ui.exporting){ finishInline(); goHome(); } };
$('langSel').onchange=e=>setLang(e.target.value); $('themeBtn').onclick=toggleTheme; $('menuBtn').onclick=menuDlg; $('projectsBtn').onclick=()=>projectsDlg(false); $('saveBtn').onclick=()=>save(false);
$('exportBtn').onclick=()=>{ setTab(3); if(narrow()) $('tabs').scrollIntoView({block:'center'}); else $('exGo').focus(); };
$('emptyPick').onclick=$('dropBtn').onclick=()=>$('fileInput').click(); $('fileInput').onchange=e=>addFiles(e.target.files);
$('playBtn').onclick=toggle; $('toStart').onclick=()=>seek(0); $('toEnd').onclick=()=>seek(endAll()); $('fPrev').onclick=()=>{ stop(); seek(ui.t-1/TC_FPS); }; $('fNext').onclick=()=>{ stop(); seek(ui.t+1/TC_FPS); }; $('addTelopBtn').onclick=addTelop; $('aspectSel').onchange=e=>{ stop(); S.aspect=e.target.value; commit(); refresh(); };
$('projectName').addEventListener('input',()=>{ updateSaveState(); scheduleAutosave(); }); $('projectName').addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.isComposing) e.target.blur(); });
$('footLinks').onclick=e=>{ const b=e.target.closest('[data-doc]'); if(b) openDoc(b.dataset.doc); }; $('demoPlay').onclick=()=>{ demo.on=!demo.on; demoRun(); };
document.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b&&e.detail>0&&b.closest('#editor,.topbar')) b.blur(); });   // クリック後にスペースキーがボタンを押してしまうのを防ぐ
// 画面のどこに落としても追加できる（以前は枠の外に落とすとページが切り替わり、編集内容が消えていた）
let dragN=0; const hasFiles=e=>e.dataTransfer&&Array.from(e.dataTransfer.types||[]).includes('Files');
addEventListener('dragenter',e=>{ if(hasFiles(e)){ dragN++; document.body.classList.add('dragging-file'); } }); addEventListener('dragleave',e=>{ if(hasFiles(e)&&--dragN<=0){ dragN=0; document.body.classList.remove('dragging-file'); } });
addEventListener('dragover',e=>{ if(hasFiles(e)){ e.preventDefault(); e.dataTransfer.dropEffect='copy'; } });
addEventListener('drop',e=>{ if(!hasFiles(e)) return; e.preventDefault(); dragN=0; document.body.classList.remove('dragging-file'); if(ui.exporting||load.d) return; document.querySelectorAll('dialog[open]').forEach(d=>d.close()); const on=e.target.closest&&e.target.closest('.lane'); addFiles(e.dataTransfer.files,on&&S.items.length?tAt(e.clientX):undefined); });
addEventListener('keydown',e=>{
  if($('editor').hidden||document.querySelector('dialog[open]')) return; const a=document.activeElement, typing=a&&(a.isContentEditable||a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&a.type!=='range')), mod=e.ctrlKey||e.metaKey, k=e.key.toLowerCase();
  if(e.key==='Escape'){ if(ctxEl) closeCtx(); else if(!typing) select(null); return; }
  if(mod&&k==='s'){ e.preventDefault(); save(false); return; } if(typing||e.isComposing) return;
  if(mod){ if(k==='z'){ e.preventDefault(); travel(e.shiftKey?1:-1); } else if(k==='y'){ e.preventDefault(); travel(1); } else if(k==='d'){ e.preventDefault(); duplicate(); } return; } if(e.altKey) return;
  const range=a&&(a.type==='range'||a.tagName==='SELECT'), act={' ':()=>{ if(a&&a.tagName==='BUTTON') return 0; toggle(); },arrowleft:()=>range?0:seek(ui.t-(e.shiftKey?1:1/30)),arrowright:()=>range?0:seek(ui.t+(e.shiftKey?1:1/30)),home:()=>range?0:seek(0),end:()=>range?0:seek(endAll()),s:split,t:addTelop,delete:()=>ui.sel?remove(ui.sel):0,backspace:()=>ui.sel?remove(ui.sel):0,'+':TOOLS.zoomIn,';':TOOLS.zoomIn,'=':TOOLS.zoomIn,'-':TOOLS.zoomOut}[k];
  if(act&&act()!==0) e.preventDefault();
});
addEventListener('beforeunload',e=>{ if(ui.exporting||isDirty()){ e.preventDefault(); e.returnValue=''; } });
document.addEventListener('visibilitychange',()=>{ if(document.hidden&&ui.playing&&!ui.exporting) stop(); });
let rsT; new ResizeObserver(()=>{ if($('editor').hidden||ui.exporting) return; layoutStage(); if(ui.playing) return; clearTimeout(rsT); rsT=setTimeout(()=>{ if(ui.autoFit) ui.pps=fitPps(); renderTimeline(); requestRender(); },60); }).observe(stage);
new IntersectionObserver(x=>{ demo.vis=x[0].isIntersecting; if(demo.vis) demoRun(); }).observe($('demo')); addEventListener('resize',()=>{ if(!$('landing').hidden){ stripDemo(); paintDemo(); } }); if(document.fonts){ const again=()=>{ if(!$('landing').hidden){ stripDemo(); paintDemo(); } }; document.fonts.load('600 40px '+DF(),'切速度逆再生').then(again).catch(()=>{}); document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',again); }

ui.snap=store.get('zanulis_snap')!=='0'; applyTheme(); applyLang(); resetHistory(); renderStatic(); setTab(1); updatePlay(); updateTools();
route(); if(location.hash==='#editor') projectsDlg(true);

})();
