import React, { useState, useEffect, useRef } from 'react';
import { processSaveCommand, updateRemember } from './saveSystem';
import { Volume2, VolumeX } from 'lucide-react';

type ThemeMode = 'black' | 'white';
type ViewMode = 'terminal' | 'letter' | 'easter_egg' | 'doc_01_gr_1' | 'doc_01_lo_25' | 'doc_01_204_3' | 'doc_01_205_4' | 'doc_02_lo_15' | 'doc_02_tr_234' | 'doc_03_103_1' | 'doc_03_lo_2' | 'doc_03_204_35' | 'doc_03_tr_4' | 'doc_04_2h_125' | 'doc_04_ca_34' | 'doc_05_ca_1345' | 'doc_05_301_2' | 'doc_06_103_1' | 'doc_06_ca_2' | 'doc_06_204_3' | 'doc_06_205_4' | 'doc_06_to_5' | 'doc_07_103_1' | 'doc_07_102_235' | 'doc_07_205_4' | 'doc_08_103_1' | 'doc_08_102_25' | 'doc_08_lo_3' | 'doc_08_205_4' | 'doc_09_103_1' | 'doc_09_to_2' | 'doc_09_204_3' | 'doc_09_205_4' | 'doc_09_102_5' | 'doc_10_103_1' | 'doc_10_204_3' | 'doc_10_205_4' | 'doc_10_102_5' | 'doc_11_103_1' | 'doc_11_204_3' | 'doc_11_ca_45' | 'doc_12_ca_1345' | 'doc_13_301_1345' | 'doc_14_to_1' | 'doc_14_2h_34' | 'doc_14_lo_5' | 'doc_15_2h_1345'| 'doc_16_lo_1345' | 'doc_17_309_1' | 'doc_17_2h_34' | 'doc_17_ca_5' | 'doc_help_67' | 'doc_ouo' | 'letter_ridge_lodge' | 'letter_shiminaseo' | 'letter_promise_date' | 'letter_room_103' | 'letter_notebook' | 'letter_id' | 'letter_nightstand' | 'letter_padlock' | 'letter_dining_table' | 'letter_musicsheet' | 'letter_student_id' | 'letter_coffer' | 'letter_lyrics' | 'letter_letter' | 'letter_map' | 'letter_window' | 'letter_desk' | 'letter_poster' | 'letter_school_desk_set' | 'list' ;
type IntroPhase = 'typing' | 'hold' | 'fade_out' | 'blank' | 'completed';

interface LetterCatalogItem {
  id: string;
  cmd: string;
  title: string;
  view: ViewMode;
}

interface GameSnapshot {
  theme: ThemeMode;
  currentView: ViewMode;
  previousView: ViewMode;
  userName: string;
  name1: string;
  name2: string;
  name3: string;
  name4: string;
  name5: string;
  name6: string;
  name7: string;
  folderCustomNames: Record<string, string>;
  collapsedFolders: Record<string, boolean>;
  unlockedLetters: string[];
}

const LETTER_CATALOG: LetterCatalogItem[] = [
  {
    id: 'simple',
    cmd: 'simple',
    title: 'README (咪喵醬的信件)',
    view: 'letter',
  },
  {
    id: 'k33p_1t_s1mpl3',
    cmd: 'K33p_1t_S1mpl3',
    title: 'K33P_1t_S1mpl3 (彩蛋信件)',
    view: 'easter_egg',
  },
  {
    id: '01_gr_1',
    cmd: '01_GR_1',
    title: '01_GR_1 (暴雨中的綠嶺小徑)',
    view: 'doc_01_gr_1',
  },
    {
    id: '01_lo_25',
    cmd: '01_LO_25',
    title: '01_LO_25 (大廳的爭吵)',
    view: 'doc_01_lo_25',
  },
  {
    id: '01_204_3',
    cmd: '01_204_3',
    title: '01_204_3 (體驗式室內設計師)',
    view: 'doc_01_204_3',
  },
   {
    id: '01_205_4',
    cmd: '01_205_4',
    title: '01_205_4 (一個樂天派)',
    view: 'doc_01_205_4',
  },
   {
    id: '02_lo_15',
    cmd: '02_LO_15',
    title: '02_LO_15 (新客人)',
    view: 'doc_02_lo_15',
  },
   {
    id: '02_tr_234',
    cmd: '02_TR_234',
    title: '02_TR_234 (廁所裡的相遇)',
    view: 'doc_02_tr_234',
  },
   {
    id: '03_103_1',
    cmd: '03_103_1',
    title: '03_103_1',
    view: 'doc_03_103_1',
  },
  {
    id: '03_lo_2',
    cmd: '03_LO_2',
    title: '03_LO_2',
    view: 'doc_03_lo_2',
  },
   {
    id: '03_204_35',
    cmd: '03_204_35',
    title: '03_204_35',
    view: 'doc_03_204_35',
   },
    {
    id: '03_tr_4',
    cmd: '03_TR_4',
    title: '03_TR_4',
    view: 'doc_03_tr_4',
    },
    {
    id: '04_2h_125',
    cmd: '04_2H_125',
    title: '04_2H_125',
    view: 'doc_04_2h_125',
    },
    {
    id: '04_ca_34',
    cmd: '04_CA_34',
    title: '04_CA_34',
    view: 'doc_04_ca_34',
  },
   {
    id: '05_ca_1345',
    cmd: '05_CA_1345',
    title: '05_CA_1345',
    view: 'doc_05_ca_1345',
  },
   {
    id: '05_301_2',
    cmd: '05_301_2',
    title: '05_301_2',
    view: 'doc_05_301_2',
  },
   {
    id: '06_103_1',
    cmd: '06_103_1',
    title: '06_103_1',
    view: 'doc_06_103_1',
  },
   {
    id: '06_ca_2',
    cmd: '06_CA_2',
    title: '06_CA_2',
    view: 'doc_06_ca_2',
  },
  {
    id: '06_204_3',
    cmd: '06_204_3',
    title: '06_204_3',
    view: 'doc_06_204_3',
  },
  {
    id: '06_205_4',
    cmd: '06_205_4',
    title: '06_205_4',
    view: 'doc_06_205_4',
  },
  {
    id: '06_to_5',
    cmd: '06_TO_5',
    title: '06_TO_5',
    view: 'doc_06_to_5',
  },
  {
    id: '07_103_1',
    cmd: '07_103_1',
    title: '07_103_1',
    view: 'doc_07_103_1',
  },
  {
    id: '07_102_235',
    cmd: '07_102_235',
    title: '07_102_235',
    view: 'doc_07_102_235',
  },
  {
    id: '07_205_4',
    cmd: '07_205_4',
    title: '07_205_4',
    view: 'doc_07_205_4',
  },
  {
    id: '08_103_1',
    cmd: '08_103_1',
    title: '08_103_1',
    view: 'doc_08_103_1',
  },
  {
    id: '08_102_25',
    cmd: '08_102_25',
    title: '08_102_25',
    view: 'doc_08_102_25',
  },
  {
    id: '08_lo_3',
    cmd: '08_LO_3',
    title: '08_LO_3',
    view: 'doc_08_lo_3',
  },
  {
    id: '08_205_4',
    cmd: '08_205_4',
    title: '08_205_4',
    view: 'doc_08_205_4',
  },
  {
    id: '09_103_1',
    cmd: '09_103_1',
    title: '09_103_1',
    view: 'doc_09_103_1',
  },
  {
    id: '09_to_2',
    cmd: '09_TO_2',
    title: '09_TO_2',
    view: 'doc_09_to_2',
  },
  {
    id: '09_204_3',
    cmd: '09_204_3',
    title: '09_204_3',
    view: 'doc_09_204_3',
  },
  {
    id: '09_205_4',
    cmd: '09_205_4',
    title: '09_205_4',
    view: 'doc_09_205_4',
  },
  {
    id: '09_102_5',
    cmd: '09_102_5',
    title: '09_102_5',
    view: 'doc_09_102_5',
  },
   {
    id: '10_103_1',
    cmd: '10_103_1',
    title: '10_103_1',
    view: 'doc_10_103_1',
  },
  {
    id: '10_204_3',
    cmd: '10_204_3',
    title: '10_204_3',
    view: 'doc_10_204_3',
  },
  {
    id: '10_205_4',
    cmd: '10_205_4',
    title: '10_205_4',
    view: 'doc_10_205_4',
  },
  {
    id: '10_102_5',
    cmd: '10_102_5',
    title: '10_102_5',
    view: 'doc_10_102_5',
  },
    {
    id: '11_103_1',
    cmd: '11_103_1',
    title: '11_103_1',
    view: 'doc_11_103_1',
  },
     {
    id: '11_204_3',
    cmd: '11_204_3',
    title: '11_204_3',
    view: 'doc_11_204_3',
  },
     {
    id: '11_ca_45',
    cmd: '11_CA_45',
    title: '11_CA_45',
    view: 'doc_11_ca_45',
  },
   {
    id: '12_ca_1345',
    cmd: '12_CA_1345',
    title: '12_CA_1345',
    view: 'doc_12_ca_1345',
  },
   {
    id: '13_301_1345',
    cmd: '13_301_1345',
    title: '13_301_1345',
    view: 'doc_13_301_1345',
  },
  {
    id: '14_to_1',
    cmd: '14_TO_1',
    title: '14_TO_1',
    view: 'doc_14_to_1',
  },
   {
    id: '14_2h_34',
    cmd: '14_2H_34',
    title: '14_2H_34',
    view: 'doc_14_2h_34',
  },
   {
    id: '14_lo_5',
    cmd: '14_LO_5',
    title: '14_LO_5',
    view: 'doc_14_lo_5',
  },
     {
    id: '15_2h_1345',
    cmd: '15_2H_1345',
    title: '15_2H_1345',
    view: 'doc_15_2h_1345',
  },
  {
  id: '16_lo_1345',
  cmd: '16_LO_1345',
  title: '16_LO_1345',
  view: 'doc_16_lo_1345',
  },
  {
    id: '17_309_1',
    cmd: '17_309_1',
    title: '17_309_1',
    view: 'doc_17_309_1',
  },
   {
    id: '17_2h_34',
    cmd: '17_2H_34',
    title: '17_2H_34',
    view: 'doc_17_2h_34',
  },
   {
    id: '17_ca_5',
    cmd: '17_CA_5',
    title: '17_CA_5',
    view: 'doc_17_ca_5',
  },
  {
    id: 'help_67',
    cmd: 'HELP_67',
    title: 'HELP_67 (哈哈哈)',
    view: 'doc_help_67',
  },
  {
    id: 'ouo',
    cmd: 'OUO',
    title: 'OUO (OuO)',
    view: 'doc_ouo',
  },
  {
    id: 'inspect_ri',
    cmd: 'inspect_ri',
    title: '山脊旅店 (Ridge Lodge)',
    view: 'letter_ridge_lodge',
  },
  {
    id: 'inspect_sh',
    cmd: 'inspect_sh',
    title: '尸米那誰喔 (Shiminaseo)',
    view: 'letter_shiminaseo',
  },
  {
    id: 'inspect_pr',
    cmd: 'inspect_pr',
    title: '承諾的日期 (Promise Date)',
    view: 'letter_promise_date',
  },
  {
    id: 'inspect_103',
    cmd: 'inspect_103',
    title: '103 號房間 (Room 103)',
    view: 'letter_room_103',
  },
  {
  id: 'inspect_no',
  cmd: 'inspect_no',
  title: '筆記本（Notebook）',
  view: 'letter_notebook',
},
{
  id: 'inspect_id',
  cmd: 'inspect_id',
  title: '證件（ID）',
  view: 'letter_id',
},
{
  id: 'inspect_ni',
  cmd: 'inspect_ni',
  title: '床頭櫃（Nightstand）',
  view: 'letter_nightstand',
},
{
  id: 'inspect_pa',
  cmd: 'inspect_pa',
  title: '鎖頭（Padlock）',
  view: 'letter_padlock',
},
{
  id: 'inspect_di',
  cmd: 'inspect_di',
  title: '餐桌 (Dining Table)',
  view: 'letter_dining_table',
},
{
  id: 'inspect_mu',
  cmd: 'inspect_mu',
  title: '琴譜（Music sheet）',
  view: 'letter_musicsheet',
},
{
  id: 'inspect_st',
  cmd: 'inspect_st',
  title: '學生證（Student ID）',
  view: 'letter_student_id',
},
{
  id: 'inspect_co',
  cmd: 'inspect_co',
  title: '保險箱（Coffer）',
  view: 'letter_coffer',
},
{
  id: 'inspect_ly',
  cmd: 'inspect_ly',
  title: '歌詞（Lyrics）',
  view: 'letter_lyrics',
},
{
  id: 'inspect_le',
  cmd: 'inspect_le',
  title: '信件（Letter）',
  view: 'letter_letter',
},
{
  id: 'inspect_ma',
  cmd: 'inspect_ma',
  title: '旅店平面圖（Map）',
  view: 'letter_map',
},

{
  id: 'inspect_wi',
  cmd: 'inspect_wi',
  title: '氣窗（Window）',
  view: 'letter_window',
},
{
  id: 'inspect_de',
  cmd: 'inspect_de',
  title: '廢棄課桌椅（Desk）',
  view: 'letter_desk',
},
{
  id: 'inspect_po',
  cmd: 'inspect_po',
  title: '舊海報 （Poster）',
  view: 'letter_poster',
},
{
  id: 'inspect_sc',
  cmd: 'inspect_sc',
  title: '課桌椅 (School Desk Set )',
  view: 'letter_school_desk_set',
},
];

const INTRO_TEXT = "天暗示意\n是時候找地方落腳了...";
const CHAR_DELAY = 120; // 舒適且沉浸的無聲打字速度

// 照片路徑對應：使用朋友提供的 SVG 檔案
const getPhotoSrc = (img: string): string => {
  const photoMap: Record<string, string> = {
    'image_5a5fbb91.png': `${import.meta.env.BASE_URL}assets/aistudio/200w.gif`,
    'image_fd2bab39.png': `${import.meta.env.BASE_URL}assets/aistudio/42442.jpg`,
  };

  const src = photoMap[img] ?? `${import.meta.env.BASE_URL}assets/aistudio/200w.gif`;
  return src;
};

export default function App() {
  // 一次性重置遊戲至純淨初始狀態 (立即清除先前的所有暫存與記錄，開始全新遊玩)
  if (typeof window !== 'undefined') {
    try {
      const resetKey = 'game_fresh_start_play_v1';
      if (!localStorage.getItem(resetKey)) {
        localStorage.clear();
        localStorage.setItem(resetKey, 'true');
      }
    } catch {}
  }

  const [theme, setTheme] = useState<ThemeMode>('black');
  const [currentView, setCurrentView] = useState<ViewMode>('terminal');
  const [previousView, setPreviousView] = useState<ViewMode>('terminal');
  const [inputValue, setInputValue] = useState('');
  const [miniInputValue, setMiniInputValue] = useState('');
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const [isBgmMuted, setIsBgmMuted] = useState(false);
  const isBgmMutedRef = useRef(false);


      const [cofferCode, setCofferCode] = useState({
      year: '',
      month: '',
      day: '',
      hour: '',
      minute: '',
    });
    const [cofferError, setCofferError] = useState('');
    
    const updateCofferField = (
      field: keyof typeof cofferCode,
      value: string,
      maxLength: number,
    ) => {
      const digitsOnly = value.replace(/\D/g, '').slice(0, maxLength);
      setCofferCode((previous) => ({ ...previous, [field]: digitsOnly }));
    };
    
    const cofferInput = (
      field: keyof typeof cofferCode,
      label: string,
      maxLength: number,
      placeholder: string,
    ) => (
      <input
        type="text"
        aria-label={label}
        inputMode="numeric"
        autoComplete="off"
        maxLength={maxLength}
        placeholder={placeholder}
        value={cofferCode[field]}
        onChange={(event) =>
          updateCofferField(field, event.target.value, maxLength)
        }
        className={`bg-transparent text-center border-b outline-none ${
          maxLength === 4 ? 'w-14' : 'w-10'
        } ${
          isDark
            ? 'border-white text-white placeholder-white/40'
            : 'border-black text-black placeholder-black/40'
        }`}
      />
    );

  
  // 自訂資料夾名稱 (可透過 tittle 指令更改並持久化儲存)
  const [folderCustomNames, setFolderCustomNames] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('cli_folder_names');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const getFolderDisplayName = (key: string) => {
    return folderCustomNames[key] || key;
  };

  // 已解鎖觸發的信件記錄 (持久化儲存在 localStorage)
  const [unlockedLetters, setUnlockedLetters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cli_unlocked_letters');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 資料夾收合狀態
  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({});

  const toggleFolder = (folderKey: string) => {
    setCollapsedFolders(prev => ({
      ...prev,
      [folderKey]: !prev[folderKey],
    }));
  };

  const recordLetterUnlock = (letterId: string) => {
    setUnlockedLetters(prev => {
      if (!prev.includes(letterId)) {
        const next = [...prev, letterId];
        try {
          localStorage.setItem('cli_unlocked_letters', JSON.stringify(next));
        } catch {}
        return next;
      }
      return prev;
    });
  };

  // 當使用者觸發進入任何 letter 時，自動記錄到 list 目錄中
  useEffect(() => {
    if (currentView === 'letter') recordLetterUnlock('simple');
    else if (currentView === 'easter_egg') recordLetterUnlock('k33p_1t_s1mpl3');
    else if (currentView === 'doc_01_gr_1') recordLetterUnlock('01_gr_1');
    else if (currentView === 'doc_01_lo_25') recordLetterUnlock('01_lo_25');
    else if (currentView === 'doc_01_204_3') recordLetterUnlock('01_204_3');
    else if (currentView === 'doc_01_205_4') recordLetterUnlock('01_205_4');
    else if (currentView === 'doc_02_lo_15') recordLetterUnlock('02_lo_15')
    else if (currentView === 'doc_02_tr_234') recordLetterUnlock('02_tr_234')
    else if (currentView === 'doc_03_103_1') recordLetterUnlock('03_103_1');
    else if (currentView === 'doc_03_lo_2') recordLetterUnlock('03_lo_2');
    else if (currentView === 'doc_03_204_35') recordLetterUnlock('03_204_35');
    else if (currentView === 'doc_03_tr_4') recordLetterUnlock('03_tr_4');
    else if (currentView === 'doc_04_2h_125') recordLetterUnlock('04_2h_125');
    else if (currentView === 'doc_04_ca_34') recordLetterUnlock('04_ca_34');
    else if (currentView === 'doc_05_ca_1345') recordLetterUnlock('05_ca_1345');
    else if (currentView === 'doc_05_301_2') recordLetterUnlock('05_301_2');
    else if (currentView === 'doc_06_103_1') recordLetterUnlock('06_103_1');
    else if (currentView === 'doc_06_ca_2') recordLetterUnlock('06_ca_2');
    else if (currentView === 'doc_06_204_3') recordLetterUnlock('06_204_3');
    else if (currentView === 'doc_06_205_4') recordLetterUnlock('06_205_4');
    else if (currentView === 'doc_06_to_5') recordLetterUnlock('06_to_5');
    else if (currentView === 'doc_07_103_1') recordLetterUnlock('07_103_1');
    else if (currentView === 'doc_07_102_235') recordLetterUnlock('07_102_235');
    else if (currentView === 'doc_07_205_4') recordLetterUnlock('07_205_4');
    else if (currentView === 'doc_08_103_1') recordLetterUnlock('08_103_1');
    else if (currentView === 'doc_08_102_25') recordLetterUnlock('08_102_25');
    else if (currentView === 'doc_08_lo_3') recordLetterUnlock('08_lo_3');
    else if (currentView === 'doc_08_205_4') recordLetterUnlock('08_205_4');
    else if (currentView === 'doc_09_103_1') recordLetterUnlock('09_103_1');
    else if (currentView === 'doc_09_to_2') recordLetterUnlock('09_to_2');
    else if (currentView === 'doc_09_204_3') recordLetterUnlock('09_204_3');
    else if (currentView === 'doc_09_205_4') recordLetterUnlock('09_205_4');
    else if (currentView === 'doc_09_102_5') recordLetterUnlock('09_102_5');
    else if (currentView === 'doc_10_103_1') recordLetterUnlock('10_103_1');
    else if (currentView === 'doc_10_204_3') recordLetterUnlock('10_204_3');
    else if (currentView === 'doc_10_205_4') recordLetterUnlock('10_205_4');
    else if (currentView === 'doc_10_102_5') recordLetterUnlock('10_102_5');
    else if (currentView === 'doc_11_103_1') recordLetterUnlock('11_103_1');
    else if (currentView === 'doc_11_204_3') recordLetterUnlock('11_204_3');
    else if (currentView === 'doc_11_ca_45') recordLetterUnlock('11_ca_45');
    else if (currentView === 'doc_12_ca_1345') recordLetterUnlock('12_ca_1345');
    else if (currentView === 'doc_13_301_1345') recordLetterUnlock('13_301_1345');
    else if (currentView === 'doc_14_to_1') recordLetterUnlock('14_to_1');
    else if (currentView === 'doc_14_2h_34') recordLetterUnlock('14_2h_34');
    else if (currentView === 'doc_14_lo_5') recordLetterUnlock('14_lo_5');
    else if (currentView === 'doc_15_2h_1345') recordLetterUnlock('15_2h_1345');
    else if (currentView === 'doc_16_lo_1345') recordLetterUnlock('16_lo_1345');
    else if (currentView === 'doc_17_309_1') recordLetterUnlock('17_309_1');
    else if (currentView === 'doc_17_2h_34') recordLetterUnlock('17_2h_34');
    else if (currentView === 'doc_17_ca_5') recordLetterUnlock('17_ca_5');
    else if (currentView === 'doc_help_67') recordLetterUnlock('help_67');
    else if (currentView === 'doc_ouo') recordLetterUnlock('ouo');
    else if (currentView === 'letter_ridge_lodge') recordLetterUnlock('inspect_ri');
    else if (currentView === 'letter_promise_date') recordLetterUnlock('inspect_pr');
    else if (currentView === 'letter_shiminaseo') recordLetterUnlock('inspect_sh');
    else if (currentView === 'letter_room_103') recordLetterUnlock('inspect_103');
    else if (currentView === 'letter_notebook') recordLetterUnlock('inspect_no');
    else if (currentView === 'letter_id') recordLetterUnlock('inspect_id');
    else if (currentView === 'letter_nightstand') recordLetterUnlock('inspect_ni');
    else if (currentView === 'letter_padlock') recordLetterUnlock('inspect_pa');
    else if (currentView === 'letter_dining_table') recordLetterUnlock('inspect_di');
    else if (currentView === 'letter_musicsheet') recordLetterUnlock('inspect_mu');
    else if (currentView === 'letter_student_id') recordLetterUnlock('inspect_st');
    else if (currentView === 'letter_coffer') recordLetterUnlock('inspect_co');
    else if (currentView === 'letter_lyrics') recordLetterUnlock('inspect_ly');
    else if (currentView === 'letter_letter') recordLetterUnlock('inspect_le');
    else if (currentView === 'letter_map') recordLetterUnlock('inspect_ma');
    else if (currentView === 'letter_window') recordLetterUnlock('inspect_wi');
    else if (currentView === 'letter_desk') recordLetterUnlock('inspect_de');
    else if (currentView === 'letter_poster') recordLetterUnlock('inspect_po');
    else if (currentView === 'letter_school_desk_set') recordLetterUnlock('inspect_sc');
  }, [currentView]);

      const handleBack = () => {
        stopStoryAudio();
      
        if (currentView === 'list') {
          setCurrentView('terminal');
        } else if (currentView.startsWith('letter_')) {
          // 物件頁返回進入它時記錄的來源：可為話、章節或 list
          setCurrentView(previousView);
        } else {
          setCurrentView('list');
        }
      
        setHintMessage(null);
      };

  // User name state with localStorage persistence (已初始化為預設值 'User')
  const [userName, setUserName] = useState<string>(() => {
    try {
      localStorage.removeItem('cli_user_name'); // 清除先前的測試記錄
      return localStorage.getItem('cli_user_name_v2') || 'User';
    } catch {
      return 'User';
    }
  });

  // 1 號碼的代號/名稱 (預設為 '1'，可透過 1 或 name 指令更名)
   const [name1, setName1] = useState<string>(() => {
    try {
      return localStorage.getItem('cli_name_1') || '1';
    } catch {
      return '1';
    }
  });
  
  // 2 號碼的代號/名稱 (預設為 '2'，可透過 2 或 name 指令更名)
   const [name2, setName2] = useState<string>(() => {
    try {
      return localStorage.getItem('cli_name_2') || '2';
    } catch {
      return '2';
    }
  });
  // 3 號碼的代號/名稱 (預設為 '3'，可透過 3 或 name 指令更名)
   const [name3, setName3] = useState<string>(() => {
    try {
      return localStorage.getItem('cli_name_3') || '3';
    } catch {
      return '3';
    }
  });
  
  // 4 號碼的代號/名稱 (預設為 '4'，可透過 4 或 name 指令更名)
   const [name4, setName4] = useState<string>(() => {
    try {
      return localStorage.getItem('cli_name_4') || '4';
    } catch {
      return '4';
    }
  });
  
  // 5 號碼的代號/名稱 (預設為 '5'，可透過 5 或 name 指令更名)
    const [name5, setName5] = useState<string>(() => {
    try {
      return localStorage.getItem('cli_name_5') || '5';
    } catch {
      return '5';
    }
  });
  
  // 6 號碼的代號/名稱 (預設為 '6'，可透過 6 或 name 指令更名)
  const [name6, setName6] = useState<string>(() => {
    try {
      return localStorage.getItem('cli_name_6') || '6';
    } catch {
      return '6';
    }
  });

  // 7 號碼的代號/名稱 (預設為 '7'，可透過 7 或 name 指令更名)
  const [name7, setName7] = useState<string>(() => {
    try {
      return localStorage.getItem('cli_name_7') || '7';
    } catch {
      return '7';
    }
  });

    // 取得所有可更名的資料夾 key
  const getFolderNameKeys = () =>
    Array.from(new Set([
      'others',
      'inspect',
      ...LETTER_CATALOG
        .filter(item => /^\d+_[A-Za-z]+_\d+$/.test(item.cmd))
        .map(item => item.cmd.match(/^(\d+)_/)?.[1] || ''),
    ])).filter(Boolean);

    // 檢查名稱是否正被「其他」角色或資料夾使用
  const isNameUsed = (candidate: string, exceptId: string) => {
    const cleaned = candidate.trim().toLowerCase();

    const activeNames = [
      { id: 'user', name: userName },
      { id: '1', name: name1 },
      { id: '2', name: name2 },
      { id: '3', name: name3 },
      { id: '4', name: name4 },
      { id: '5', name: name5 },
      { id: '6', name: name6 },
      { id: '7', name: name7 },
      ...getFolderNameKeys().map(key => ({
        id: `folder:${key}`,
        name: folderCustomNames[key] || key,
      })),
    ];

    return activeNames.some(
      item =>
        item.id !== exceptId &&
        item.name.trim().toLowerCase() === cleaned
    );
  };

  // Entrance typewriter lifecycle: typing -> hold -> fade_out -> blank -> completed
  const [introPhase, setIntroPhase] = useState<IntroPhase>('typing');
  const [displayedText, setDisplayedText] = useState('');
  const [showInput, setShowInput] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 音效：雨聲與三下敲門
const rainAudioRef = useRef<HTMLAudioElement | null>(null);
const bgmAudioRef = useRef<HTMLAudioElement | null>(null);
const knockAudioRef = useRef<HTMLAudioElement | null>(null);
const knockTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
const typewriterAudioContextRef = useRef<AudioContext | null>(null);
const typewriterTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
const activeStorySoundsRef = useRef<Set<HTMLAudioElement>>(new Set());
const doorSequenceIdRef = useRef(0);
const cancelKnocksRef = useRef<(() => void) | null>(null);
const sceneTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
const dreamAudioRef = useRef<HTMLAudioElement | null>(null);
const musicSoundRef = useRef<HTMLAudioElement | null>(null);

const audioPath = (file: string) =>
  `${import.meta.env.BASE_URL}assets/audio/${file}`;

const playEffect = (file: string, volume = 0.8): Promise<void> =>
  new Promise((resolve) => {
    const sound = new Audio(audioPath(file));
    sound.volume = volume;
    activeStorySoundsRef.current.add(sound);

    const finish = () => {
      activeStorySoundsRef.current.delete(sound);
      resolve();
    };

    sound.addEventListener('ended', finish, { once: true });
    sound.addEventListener('error', () => {
      console.error(`[音效] 載入失敗：${file}`);
      finish();
    }, { once: true });

    void sound.play().catch((error) => {
      console.error(`[音效] 播放失敗：${file}`, error);
      finish();
    });
  });

const fadeAudio = (
  audio: HTMLAudioElement | null,
  targetVolume: number,
  durationMs: number
): Promise<void> =>
  new Promise((resolve) => {
    if (!audio) {
      resolve();
      return;
    }

    const startVolume = audio.volume;
    const steps = 20;
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      audio.volume =
        startVolume + (targetVolume - startVolume) * (step / steps);

      if (step >= steps) {
        clearInterval(timer);
        if (targetVolume === 0) {
          audio.pause();
          audio.currentTime = 0;
          audio.volume = startVolume;
        }
        resolve();
      }
    }, durationMs / steps);
  });
  const startEffectAudio = (file: string, initialVolume = 0): HTMLAudioElement => {
  const sound = new Audio(audioPath(file));
  sound.volume = initialVolume;
  activeStorySoundsRef.current.add(sound);

  const cleanup = () => {
    activeStorySoundsRef.current.delete(sound);
  };

  sound.addEventListener('ended', cleanup, { once: true });
  sound.addEventListener('error', () => {
    console.error(`[音效] 載入失敗：${file}`);
    cleanup();
  }, { once: true });

  void sound.play().catch((error) => {
    console.error(`[音效] 播放失敗：${file}`, error);
    cleanup();
  });

  return sound;
};
// 以瀏覽器合成短促的按鍵聲，不需要額外音效檔
const playTypewriterKey = () => {
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const context = typewriterAudioContextRef.current ?? new AudioContextClass();
    typewriterAudioContextRef.current = context;
    if (context.state === 'suspended') void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(1050 + Math.random() * 250, context.currentTime);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.025);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + 0.028);
  } catch {
    // 若瀏覽器不支援音效，仍正常播放打字動畫
  }
};

useEffect(() => {
  const base = import.meta.env.BASE_URL;

  const rain = new Audio(`${base}assets/audio/rain.mp3`);
  rain.loop = true;
  rain.volume = 0.6;
  rain.preload = 'auto';

  const knock = new Audio(`${base}assets/audio/knock.wav`);
  knock.volume = 0.8;
  knock.preload = 'auto';

  rainAudioRef.current = rain;
  knockAudioRef.current = knock;

  return () => {
    rain.pause();
    knock.pause();
    knockTimersRef.current.forEach(clearTimeout);
  };
}, []);
  
useEffect(() => {
  const bgm = new Audio(
    `${import.meta.env.BASE_URL}assets/audio/backgroundmusic.m4a`
  );

  bgm.loop = true;
  bgm.volume = 0.1; // 可依實際聽感調整
  bgm.preload = 'auto';
  bgmAudioRef.current = bgm;

  let starting = false;
  const startBgm = () => {
    if (isBgmMutedRef.current || !bgm.paused || starting) return;
    starting = true;

    void bgm.play()
      .then(() => {
        window.removeEventListener('pointerdown', startBgm);
        window.removeEventListener('keydown', startBgm);
      })
      .catch((error) => {
        starting = false;
        console.warn('[音樂] 背景音樂無法播放，等待使用者操作後重試', error);
      });
  };

  startBgm();
  window.addEventListener('pointerdown', startBgm);
  window.addEventListener('keydown', startBgm);

  return () => {
    window.removeEventListener('pointerdown', startBgm);
    window.removeEventListener('keydown', startBgm);
    bgm.pause();
    bgm.currentTime = 0;
    bgmAudioRef.current = null;
  };
}, []);
  const toggleBackgroundMusic = () => {
  const muted = !isBgmMutedRef.current;
  isBgmMutedRef.current = muted;
  setIsBgmMuted(muted);

  const bgm = bgmAudioRef.current;
  if (!bgm) return;

  if (muted) {
    bgm.pause();
  } else {
    void bgm.play().catch((error) => {
      console.warn('[音樂] 背景音樂無法播放', error);
    });
  }
};
const startRain = () => {
  const rain = rainAudioRef.current;
  if (rain && rain.paused) {
    void rain.play().catch(() => {
      // 瀏覽器可能禁止尚未經使用者操作的自動播放
    });
  }
};
const stopStoryAudio = () => {
  // 讓正在等待的音效流程失效，避免返回後接著播放其他音效
  doorSequenceIdRef.current += 1;

  cancelKnocksRef.current?.();
  cancelKnocksRef.current = null;

  knockTimersRef.current.forEach(clearTimeout);
  knockTimersRef.current = [];

  const rain = rainAudioRef.current;
  if (rain) {
    rain.pause();
    rain.currentTime = 0;
  }

  activeStorySoundsRef.current.forEach((sound) => {
    sound.pause();
    sound.currentTime = 0;
  });
  activeStorySoundsRef.current.clear();
};

  const playThreeKnocks = (): Promise<void> => {
    const originalKnock = knockAudioRef.current;

    if (!originalKnock) {
      console.error('[音效] 找不到敲門音效');
      return Promise.resolve();
    }

    knockTimersRef.current.forEach(clearTimeout);
    knockTimersRef.current = [];

    return new Promise((resolve) => {
      let finished = false;
      // 防止瀏覽器未觸發 ended 時，後續腳步與開門音效永遠不播放
      const fallbackTimer = setTimeout(finish, 12000);
     function finish() {
          if (finished) return;
          finished = true;
          clearTimeout(fallbackTimer);
          if (cancelKnocksRef.current === finish) {
            cancelKnocksRef.current = null;
          }
          resolve();
        }
        cancelKnocksRef.current = finish;
      [0, 2000, 4000].forEach((delay, index) => {
        const timer = setTimeout(() => {
          const knock = originalKnock.cloneNode(true) as HTMLAudioElement;
          activeStorySoundsRef.current.add(knock);
            
            const removeKnock = () => activeStorySoundsRef.current.delete(knock);
            knock.addEventListener('ended', removeKnock, { once: true });
            knock.addEventListener('error',removeKnock, { once: true });
          knock.volume = originalKnock.volume;
          knock.currentTime = 0;

          if (index === 2) {
            knock.addEventListener('ended', finish, { once: true });
            knock.addEventListener('error', finish, { once: true });
          }

          console.log(`[音效] 播放第 ${index + 1} 下敲門`, knock.src);
          void knock.play().catch((error) => {
            console.error(`[音效] 第 ${index + 1} 下播放失敗`, error);
            if (index === 2) finish();
          });
        }, delay);

        knockTimersRef.current.push(timer);
      });
    });
  };

/** 播放木門開啟聲：可在其他解謎事件重複使用 */
const playDoorOpen = () => {
  const sound = new Audio(
    `${import.meta.env.BASE_URL}assets/audio/door-creak.wav`
  );

  sound.volume = 0.3;
  activeStorySoundsRef.current.add(sound);

  const cleanup = () => {
    activeStorySoundsRef.current.delete(sound);
  };

  sound.addEventListener('ended', cleanup, { once: true });
  sound.addEventListener('error', cleanup, { once: true });

  void sound.play().catch((error) => {
    cleanup();
    console.error('[音效] 木門開啟聲播放失敗：', error);
  });
};

/** 播放拖沓腳步聲，等待音檔完整播放完畢 */
const playFootsteps = (): Promise<void> => {

  return new Promise((resolve, reject) => {
    const sound = new Audio(
      `${import.meta.env.BASE_URL}assets/audio/footsteps.mp3`
    );
    activeStorySoundsRef.current.add(sound);

    sound.volume = 0.55;
    let finished = false;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      activeStorySoundsRef.current.delete(sound);
      resolve();
    };

    sound.addEventListener('ended', finish, { once: true });
    sound.addEventListener('error', () => {
      if (finished) return;
      finished = true;
      if (fallbackTimer) clearTimeout(fallbackTimer);
      activeStorySoundsRef.current.delete(sound);
      reject(new Error('腳步音效載入失敗，請確認 assets/audio/footsteps.mp3 路徑'));
    }, { once: true });
    sound.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(sound.duration) && sound.duration > 0) {
        // 若瀏覽器漏掉 ended 事件，最多在音檔長度加 2 秒後繼續
        fallbackTimer = setTimeout(finish, (sound.duration + 2) * 1000);
      }
    }, { once: true });

    void sound.play().catch((error) => {
      if (fallbackTimer) clearTimeout(fallbackTimer);
      finished = true;
      activeStorySoundsRef.current.delete(sound);
      reject(error);
    });
  });
};

/** 開場音效順序：三下敲門 → 等 4 秒 → 腳步 → 等 1 秒 → 開門 */
const playDoorSequence = async () => {
  const sequenceId = ++doorSequenceIdRef.current;

  try {
    await playThreeKnocks();
    if (sequenceId !== doorSequenceIdRef.current) return;

    await new Promise<void>((resolve) => setTimeout(resolve, 4000));
    if (sequenceId !== doorSequenceIdRef.current) return;

    await playFootsteps();
    if (sequenceId !== doorSequenceIdRef.current) return;

    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    if (sequenceId !== doorSequenceIdRef.current) return;

    playDoorOpen();
  } catch (error) {
    console.error('[音效] 故事音效播放失敗：', error);
  }
};

  // Skip / fast-forward intro
  const skipIntro = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDisplayedText(INTRO_TEXT);
    setIntroPhase('completed');
    setShowInput(true);
    setTimeout(() => inputRef.current?.focus(), 80);
  };

  // 打字主排程程序 (純靜音版本)
  const startTypingSequence = () => {
    let charIndex = 0;
    setDisplayedText('');
    setIntroPhase('typing');
    setShowInput(false);

    const typeNextChar = () => {
      if (charIndex < INTRO_TEXT.length) {
        charIndex++;
        setDisplayedText(INTRO_TEXT.slice(0, charIndex));
        timeoutRef.current = setTimeout(typeNextChar, CHAR_DELAY);
      } else {
        // 1. 打字結束，停留讓使用者沉浸閱讀 (約 1.2 秒)
        setIntroPhase('hold');
        timeoutRef.current = setTimeout(() => {
          // 2. 文字開始緩緩淡出消失 (慢速漸隱，耗時 1.2 秒)
          setIntroPhase('fade_out');
          timeoutRef.current = setTimeout(() => {
            // 3. 留白時間 (完全空白屏息，約 0.65 秒)
            setIntroPhase('blank');
            timeoutRef.current = setTimeout(() => {
              // 4. 輸入欄再緩緩淡入浮現 (1.2 秒平滑浮現)
              setIntroPhase('completed');
              setShowInput(true);
            }, 650);
          }, 1200);
        }, 1200);
      }
    };
    

    // 稍候 350ms 後開始流暢打字
    timeoutRef.current = setTimeout(typeNextChar, 350);
  };
  useEffect(() => {
    startTypingSequence();
  
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // 組件掛載後啟動打字排程
  useEffect(() => {
  sceneTimersRef.current.forEach(clearTimeout);
  sceneTimersRef.current = [];
  stopStoryAudio();

  const later = (ms: number, callback: () => void) => {
    const timer = setTimeout(callback, ms);
    sceneTimersRef.current.push(timer);
  };

  switch (currentView) {
    case 'doc_01_gr_1':
      startRain();
      void playDoorSequence();
      break;

    case 'doc_02_lo_15':
      startRain();
      void playEffect('open_door.m4a');
      later(8000, () => {
        void playEffect('close_door.m4a');
        void fadeAudio(rainAudioRef.current, 0, 4000);
      });
      break;

    case 'letter_notebook': // inspect_no
      void playEffect('turnpage.m4a');
      break;

    case 'doc_04_2h_125':
      void playEffect('bump.m4a')
        .then(() => playEffect('2first.m4a', 0.3));
      break;

    case 'doc_09_103_1':
      later(6000, () => void playEffect('dizzy.m4a'));
      break;

    case 'doc_11_103_1': {
      let groupAudio: HTMLAudioElement | null = null;
      let laughAudio: HTMLAudioElement | null = null;
    
      void playEffect('open_door.m4a');

      later(17000, () => {
        void playEffect('bucket.m4a');
      });
      
      later(74000, () => {
        laughAudio = startEffectAudio('laugh.m4a', 0);
        void fadeAudio(laughAudio, 0.65, 2500);
      });
      
      later(50000, () => {
        void playEffect('slap.m4a');
      });
      
      later(57000, () => {
        void playEffect('gethit.m4a');
      });
      
      later(67000, () => {
        groupAudio = startEffectAudio('group.m4a', 0);
        void fadeAudio(groupAudio, 0.7, 6000);
      });
      
      later(86000, () => {
        void playEffect('pong.m4a', 3);
      });
      
      later(88000, () => {
        void playEffect('dizzy.m4a');
      
        void Promise.all([
          fadeAudio(groupAudio, 0, 2000),
          fadeAudio(laughAudio, 0, 2000),
        ]).then(() => {
          groupAudio?.pause();
          laughAudio?.pause();
      
          if (groupAudio) {
            activeStorySoundsRef.current.delete(groupAudio);
          }
          if (laughAudio) {
            activeStorySoundsRef.current.delete(laughAudio);
          }
      
          return Promise.all([
            playEffect('getup.m4a'),
            playEffect('gasp.m4a'),
          ]);
        }).then(async () => {
          await fadeAudio(dreamAudioRef.current, 0, 4000);
          dreamAudioRef.current = null;
      
          if (!isBgmMutedRef.current) {
            void bgmAudioRef.current?.play().catch((error) => {
              console.warn('[音樂] 背景音樂無法播放', error);
            });
          }
        });
      });
      break;
    }

    case 'doc_13_301_1345':
      void playEffect('knockdoor.m4a');
      break;

    case 'doc_14_2h_34':
      later(3000, () => void playEffect('scream.m4a', 0.2));
      break;
  }

  return () => {
    sceneTimersRef.current.forEach(clearTimeout);
    sceneTimersRef.current = [];
    stopStoryAudio();
  };
}, [currentView]);
  useEffect(() => {
    if (currentView === 'doc_06_103_1') {
      if (dreamAudioRef.current) {
        dreamAudioRef.current.pause();
        dreamAudioRef.current.currentTime = 0;
      }
    
      bgmAudioRef.current?.pause();
    
      const dream = new Audio(audioPath('dreambgm.m4a'));
      dream.volume = 0.3;
      dream.loop = false;
      dream.preload = 'auto';
      dreamAudioRef.current = dream;
    
      void dream.play().catch((error) => {
        console.warn('[音樂] dreambgm 播放失敗', error);
      });
    }

  if (currentView === 'doc_07_103_1') {
    musicSoundRef.current?.pause();
  
    const music = new Audio(audioPath('musicsound.m4a'));
    music.loop = true;
    music.volume = 0;
    music.preload = 'auto';
    musicSoundRef.current = music;
  
    void music.play()
      .then(() => fadeAudio(music, 0.35, 4000))
      .catch((error) => {
        console.warn('[音樂] musicsound 播放失敗', error);
      });
  }

  if (currentView === 'doc_09_103_1') {
    const music = musicSoundRef.current;
  
    void fadeAudio(music, 0, 4000).then(() => {
      if (musicSoundRef.current === music) {
        musicSoundRef.current = null;
      }
    });
  }
}, [currentView]);
  // README 逐字打出；Enter / Space 可直接完成。指令框在自身文字打完後才繪製。
  useEffect(() => {
    typewriterTimersRef.current.forEach(clearTimeout);
    typewriterTimersRef.current = [];
    if (currentView !== 'letter') return;

    let cancelled = false;
    let finished = false;
    const page = document.querySelector<HTMLElement>('.readme-page');
    page?.classList.add('readme-typing-active');
    let finishTyping: (() => void) | null = null;
    let fastForwardRequested = false;
    // 等信紙外框完整展開後，才開始逐字顯示內容。
    const beginTimer = setTimeout(() => {
      const content = document.querySelector<HTMLElement>('.readme-letter-content');
      const title = document.querySelector<HTMLElement>('.readme-title-hidden');
      if (!content || cancelled) return;

      const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      while (walker.nextNode()) {
        const node = walker.currentNode as Text;
        if (node.nodeValue && node.nodeValue.length > 0) textNodes.push(node);
      }
      const characters: HTMLElement[] = [];
      textNodes.forEach((node) => {
        const fragment = document.createDocumentFragment();
        Array.from(node.nodeValue || '').forEach((character) => {
          const span = document.createElement('span');
          span.textContent = character;
          span.style.visibility = 'hidden';
          span.dataset.readmeCharacter = 'true';
          fragment.appendChild(span);
          characters.push(span);
        });
        node.parentNode?.replaceChild(fragment, node);
      });

      const commandFrames = Array.from(content.querySelectorAll<HTMLElement>('.readme-command-frame'));
      commandFrames.forEach((frame) => {
        frame.classList.remove('readme-frame-draw');
        if (frame.textContent?.includes('01_GR_1')) frame.classList.add('readme-command-disabled');
      });
      content.style.visibility = 'visible';

      const revealFrameIfReady = (frame: HTMLElement) => {
        const chars = Array.from(frame.querySelectorAll<HTMLElement>('[data-readme-character="true"]'));
        if (chars.every((char) => char.style.visibility === 'visible')) {
          frame.classList.remove('readme-command-disabled');
          frame.classList.add('readme-frame-draw');
        }
      };
      const finish = () => {
        if (finished || cancelled) return;
        finished = true;
        characters.forEach((span) => { span.style.visibility = 'visible'; });
        content.querySelectorAll('.readme-yellow-highlight').forEach((item) => {
  item.classList.add('readme-yellow-highlight-visible');
});
        commandFrames.forEach((frame) => {
          frame.classList.remove('readme-command-disabled');
          frame.classList.add('readme-frame-draw');
        });
        if (title) {
          title.classList.remove('readme-title-hidden');
          title.classList.add('readme-title-visible');
        }
        document.querySelector<HTMLElement>('.readme-footer')?.classList.remove('readme-footer-hidden');
        page?.classList.remove('readme-typing-active');
      };
      finishTyping = finish;
      if (fastForwardRequested) {
  finish();
  typewriterTimersRef.current.forEach(clearTimeout);
  typewriterTimersRef.current = [];
  return;
}

      let elapsed = 0;
      let lastParagraph: Element | null = null;

      characters.forEach((span) => {
        const paragraph = span.closest('p');

        if (lastParagraph && paragraph && paragraph !== lastParagraph) {
          elapsed += 420;
        }

        lastParagraph = paragraph || lastParagraph;

        const frame = span.closest<HTMLElement>('.readme-command-frame');
        const delay = elapsed;

        typewriterTimersRef.current.push(setTimeout(() => {
          if (cancelled || finished) return;

          span.style.visibility = 'visible';

          const highlight = span.closest<HTMLElement>('.readme-yellow-highlight');

          if (highlight) {
            const chars = Array.from(
              highlight.querySelectorAll<HTMLElement>(
                '[data-readme-character="true"]'
              )
            );

            if (
              chars.length > 0 &&
              chars.every((item) => item.style.visibility === 'visible')
            ) {
              highlight.classList.add('readme-yellow-highlight-visible');
            }
          }

          const char = span.textContent || '';
          if (char.trim()) playTypewriterKey();

          if (frame) revealFrameIfReady(frame);
        }, delay));

        elapsed += span.textContent === ' ' || span.textContent === '\n' ? 18 : 38;
      });

      typewriterTimersRef.current.push(setTimeout(finish, elapsed + 20));
    }, 2400);
    typewriterTimersRef.current.push(beginTimer);

    const onFastForward = (event: KeyboardEvent) => {
      if (
        (event.key === 'Enter' || event.code === 'Space' || event.key === ' ') &&
        !finished
      ) {
        event.preventDefault();
        fastForwardRequested = true;

        if (finishTyping) {
          finishTyping();
          typewriterTimersRef.current.forEach(clearTimeout);
          typewriterTimersRef.current = [];
        }
      }
    };

    window.addEventListener('keydown', onFastForward);
    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onFastForward);
      typewriterTimersRef.current.forEach(clearTimeout);
      typewriterTimersRef.current = [];
    };
  }, [currentView]);

  // 當輸入欄完全浮現後自動聚焦
  useEffect(() => {
    if (showInput && currentView === 'terminal') {
      inputRef.current?.focus();
    }
  }, [showInput, currentView]);

  // 全域點擊事件
  const handleGlobalClick = () => {
    if (introPhase !== 'completed') {
      skipIntro();
      return;
    }
    if (currentView === 'terminal') {
      inputRef.current?.focus();
    }
  };

  // Toggle theme between full black and full white with smooth transition
  const toggleTheme = (target?: ThemeMode) => {
    setTheme(prev => target ?? (prev === 'black' ? 'white' : 'black'));
  };

  // Keyboard shortcuts:
  // - Ctrl+T / Ctrl+B: Toggle theme
  // - Esc: Return to terminal when on letter view
  // - Any key during intro: skip intro
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 全域黑白色彩切換快捷鍵: Ctrl+T 或 Ctrl+B
      if ((e.ctrlKey || e.metaKey) && (e.key === 't' || e.key === 'T' || e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        toggleTheme();
        return;
      }

      if (e.key === 'Escape' && currentView !== 'terminal') {
        e.preventDefault();
        handleBack();
        return;
      }

      // 終端機按 Esc
      if (e.key === 'Escape' && currentView === 'terminal') {
        setHintMessage(null);
      }

      // 入場階段按下任意鍵跳過
      if (introPhase !== 'completed' && currentView === 'terminal') {
        skipIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentView, previousView, introPhase]);

  // Terminal command submission handler
  const isChapterPattern = (cmd: string) => /^\d+_[A-Za-z0-9]+_\d+$/.test(cmd);

  // 指令核心處理函式 (供主終端機與目錄小輸入欄共用)
  const processCommand = (rawCommand: string) => {
    const command = rawCommand.trim();
    if (!command) return;

    // ========================================================
    // 指令編輯區 (未來可在此直接加入或修改您的自訂指令邏輯)
    // ========================================================
    const lower = command.toLowerCase();
    const args = lower.split(/\s+/);
    const cmd = args[0];

      const saveMessage = processSaveCommand<GameSnapshot>(command, {
  getSnapshot,
  restoreSnapshot,
  resetGame,
});

if (saveMessage !== null) {
  setHintMessage(saveMessage);
  return;
}
    
       if (/^[1-7]$/.test(cmd)) {
      const currentNames: Record<string, string> = {
        '1': name1,
        '2': name2,
        '3': name3,
        '4': name4,
        '5': name5,
        '6': name6,
        '7': name7,
      };

      const parts = command.split(/\s+/);
      const specifiedName = parts[1]?.replace(/^["']|["']$/g, '').trim();
      const newName = parts.slice(2).join(' ').replace(/^["']|["']$/g, '').trim();
      const currentName = currentNames[cmd];

           if (!specifiedName || !newName) {
        setHintMessage(`格式錯誤。格式為: ${cmd} <目前名稱> <新名稱>`);
      } else if (specifiedName.toLowerCase() !== currentName.toLowerCase()) {
        setHintMessage(`目前 ${cmd} 號碼的名稱為 "${currentName}"。`);
      } else if (/\s/.test(newName)) {
        setHintMessage('名字不能包含空格，建議使用底線。');
      } else if (isNameUsed(newName, cmd)) {
        setHintMessage(
          `名稱 "${newName}" 正被其他角色或資料夾使用，不能重複。`
        );
      } else {
        if (cmd === '1') setName1(newName);
        if (cmd === '2') setName2(newName);
        if (cmd === '3') setName3(newName);
        if (cmd === '4') setName4(newName);
        if (cmd === '5') setName5(newName);
        if (cmd === '6') setName6(newName);
        if (cmd === '7') setName7(newName);

        try {
          localStorage.setItem(`cli_name_${cmd}`, newName);
        } catch {}

        setHintMessage(`${cmd} 號碼名稱已由 "${currentName}" 修改為 "${newName}"！`);
      }
    } else if (cmd === 'toggle' || cmd === 'theme') {
      toggleTheme();
      setHintMessage(null);
    } else if (cmd === 'black') {
      toggleTheme('black');
      setHintMessage(null);
    } else if (cmd === 'white') {
      toggleTheme('white');
      setHintMessage(null);
    } else if (cmd === 'simple') {
      // 導向信件風格頁面
      setCurrentView('letter');
      setHintMessage(null);
    } else if (cmd === 'k33p_1t_s1mpl3') {
      // 彩蛋指令：導向彩蛋信件頁面
      setCurrentView('easter_egg');
      setHintMessage(null);
    } else if (cmd === '01_gr_1') {
      // 劇情文件指令：導向 01_GR_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_01_gr_1');
      setHintMessage(null);
    } else if (cmd === '01_lo_25') {
      // 劇情文件指令：導向 01_LO_25 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_01_lo_25');
      setHintMessage(null);
     } else if (cmd === '01_204_3') {
      // 劇情文件指令：導向 01_LO_25 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_01_204_3');
      setHintMessage(null);
     } else if (cmd === '01_205_4') {
      // 劇情文件指令：導向 01_LO_25 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_01_205_4');
      setHintMessage(null);
    } else if (cmd === '02_lo_15') {
      // 劇情文件指令：導向 02_LO_15 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_02_lo_15');
      setHintMessage(null);
    } else if (cmd === '02_tr_234') {
      // 劇情文件指令：導向 02_TR_234 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_02_tr_234');
      setHintMessage(null);
    } else if (cmd === '03_103_1') {
      // 劇情文件指令：導向 03_103_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_03_103_1');
      setHintMessage(null);
    } else if (cmd === '03_lo_2') {
      // 劇情文件指令：導向 03_lo_2 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_03_lo_2');
      setHintMessage(null);
    } else if (cmd === '03_204_35') {
      // 劇情文件指令：導向 03_204_35 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_03_204_35');
      setHintMessage(null);
    } else if (cmd === '03_tr_4') {
      // 劇情文件指令：導向 03_tr_4 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_03_tr_4');
      setHintMessage(null);
    } else if (cmd === '04_2h_125') {
      // 劇情文件指令：導向 04_2h_125 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_04_2h_125');
      setHintMessage(null);
    } else if (cmd === '04_ca_34') {
      // 劇情文件指令：導向 04_ca_34 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_04_ca_34');
      setHintMessage(null);
    } else if (cmd === '05_ca_1345') {
      // 劇情文件指令：導向 05_ca_1345 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_05_ca_1345');
      setHintMessage(null);
     } else if (cmd === '05_301_2') {
      // 劇情文件指令：導向 05_301_2 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_05_301_2');
      setHintMessage(null);
     } else if (cmd === '06_103_1') {
      // 劇情文件指令：導向 06_103_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_06_103_1');
      setHintMessage(null);
    } else if (cmd === '06_ca_2') {
      // 劇情文件指令：導向 06_ca_2 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_06_ca_2');
      setHintMessage(null);
    } else if (cmd === '06_204_3') {
      // 劇情文件指令：導向 06_204_3 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_06_204_3');
      setHintMessage(null);
    } else if (cmd === '06_205_4') {
      // 劇情文件指令：導向 06_205_4 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_06_205_4');
      setHintMessage(null);
    } else if (cmd === '06_to_5') {
      // 劇情文件指令：導向 06_to_5 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_06_to_5');
      setHintMessage(null);
    } else if (cmd === '07_103_1') {
      // 劇情文件指令：導向 07_103_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_07_103_1');
      setHintMessage(null);
    } else if (cmd === '07_102_235') {
      // 劇情文件指令：導向 07_102_235 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_07_102_235');
      setHintMessage(null);
    } else if (cmd === '07_205_4') {
      // 劇情文件指令：導向 07_205_4 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_07_205_4');
      setHintMessage(null);     
    } else if (cmd === '08_103_1') {
      // 劇情文件指令：導向 08_103_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_08_103_1');
      setHintMessage(null);
    } else if (cmd === '08_102_25') {
      // 劇情文件指令：導向 08_102_25 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_08_102_25');
      setHintMessage(null);
    } else if (cmd === '08_lo_3') {
      // 劇情文件指令：導向 08_lo_3 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_08_lo_3');
      setHintMessage(null);
    } else if (cmd === '08_205_4') {
      // 劇情文件指令：導向 08_205_4 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_08_205_4');
      setHintMessage(null);
    } else if (cmd === '09_103_1') {
      // 劇情文件指令：導向 09_103_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_09_103_1');
      setHintMessage(null);
     } else if (cmd === '09_to_2') {
      // 劇情文件指令：導向 09_301_2 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_09_to_2');
      setHintMessage(null);
     } else if (cmd === '09_204_3') {
      // 劇情文件指令：導向 09_204_3 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_09_204_3');
      setHintMessage(null);
     } else if (cmd === '09_205_4') {
      // 劇情文件指令：導向 09_205_4 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_09_205_4');
      setHintMessage(null);
     } else if (cmd === '09_102_5') {
      // 劇情文件指令：導向 09_102_5 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_09_102_5');
      setHintMessage(null);
      } else if (cmd === '10_103_1') {
      // 劇情文件指令：導向 10_103_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_10_103_1');
      setHintMessage(null);
      } else if (cmd === '10_204_3') {
      // 劇情文件指令：導向 10_204_3 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_10_204_3');
      setHintMessage(null);
      } else if (cmd === '10_205_4') {
      // 劇情文件指令：導向 10_205_4 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_10_205_4');
      setHintMessage(null);
      } else if (cmd === '10_102_5') {
      // 劇情文件指令：導向 10_102_5 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_10_102_5');
      setHintMessage(null);
      } else if (cmd === '11_103_1') {
      // 劇情文件指令：導向 11_103_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_11_103_1');
      setHintMessage(null);
      } else if (cmd === '11_204_3') {
      // 劇情文件指令：導向 11_204_3 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_11_204_3');
      setHintMessage(null);
      } else if (cmd === '11_ca_45') {
      // 劇情文件指令：導向 11_ca_45 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_11_ca_45');
      setHintMessage(null);
      } else if (cmd === '12_ca_1345') {
      // 劇情文件指令：導向 12_ca_1345 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_12_ca_1345');
      setHintMessage(null);
      } else if (cmd === '13_301_1345') {
      // 劇情文件指令：導向 13_301_1345 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_13_301_1345');
      setHintMessage(null);
      } else if (cmd === '14_to_1') {
      // 劇情文件指令：導向 14_to_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_14_to_1');
      setHintMessage(null);
      } else if (cmd === '14_2h_34') {
      // 劇情文件指令：導向 14_2h_34 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_14_2h_34');
      setHintMessage(null);
      } else if (cmd === '14_lo_5') {
      // 劇情文件指令：導向 14_lo_5 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_14_lo_5');
      setHintMessage(null);
      } else if (cmd === '15_2h_1345') {
      // 劇情文件指令：導向 15_2h_1345 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_15_2h_1345');
      setHintMessage(null);
      // 劇情文件指令：導向 16_lo_1345 劇情頁面
      } else if (cmd === '16_lo_1345') {
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_16_lo_1345');
      setHintMessage(null);   
      } else if (cmd === '17_309_1') {
      // 劇情文件指令：導向 17_309_1 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_17_309_1');
      setHintMessage(null);
      } else if (cmd === '17_2h_34') {
      // 劇情文件指令：導向 17_2h_34 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_17_2h_34');
      setHintMessage(null);
      } else if (cmd === '17_ca_5') {
      // 劇情文件指令：導向 17_ca_5 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_17_ca_5');
      setHintMessage(null);
    } else if (cmd === 'help_67') {
      // 劇情文件指令：導向 HELP_ˊ˙ 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_help_67');
      setHintMessage(null);
     } else if (cmd === 'ouo') {
      // 劇情文件指令：導向 ouo 劇情頁面
      setPreviousView(currentView === 'list' ? 'list' : 'terminal');
      setCurrentView('doc_ouo');
      setHintMessage(null);
    } else if (cmd === 'list') {
      // 導向探索記錄目錄 (僅限 list，移除 log 指令)
      setPreviousView(currentView === 'list' ? previousView : currentView);
      setCurrentView('list');
      setHintMessage(null);
    } else if (cmd === 'exit' || cmd === 'back') {
      setCurrentView('terminal');
      setHintMessage(null);
    } else if (lower === 'inspect' || lower === 'inspect_' || lower.startsWith('inspect_') || lower.startsWith('inspect ')) {
      // 物件調查互動指令: inspect_<物件英文前兩字> (例如: inspect_ri)
      let target = '';
      if (lower.startsWith('inspect_')) {
        target = lower.slice('inspect_'.length).trim();
      } else if (lower.startsWith('inspect ')) {
        target = lower.slice('inspect '.length).trim();
      }

      if (!target) {
        setHintMessage('格式錯誤。格式為: inspect_<物件英文前兩字> (例如: inspect_ri)');
      } else if (!/^(?:[a-z]{2}|\d{3})$/.test(target)) {
        setHintMessage('代號格式錯誤。請輸入物件英文名稱的前兩個字母 (例如: inspect_ri) 或者 房號 (例如: inspect_103)');
      } else if (target === 'ri') {
        // 成功調查「山脊旅店 (Ridge Lodge)」
        setPreviousView(currentView);
        setCurrentView('letter_ridge_lodge');
        setHintMessage(null);
      } else if (target === '103') {
        setPreviousView(currentView);
        setCurrentView('letter_room_103');
        setHintMessage(null);
      } else if (target === 'no') {
        setPreviousView(currentView);
        setCurrentView('letter_notebook');
        setHintMessage(null);
      } else if (target === 'id') {
        setPreviousView(currentView);
        setCurrentView('letter_id');
        setHintMessage(null);
      } else if (target === 'ni') {
        setPreviousView(currentView);
        setCurrentView('letter_nightstand');
        setHintMessage(null);
      } else if (target === 'pa') {
        setPreviousView(currentView);
        setCurrentView('letter_padlock');
        setHintMessage(null);
      } else if (target === 'di') {
        setPreviousView(currentView);
        setCurrentView('letter_dining_table');
        setHintMessage(null);
      } else if (target === 'mu') {
        setPreviousView(currentView);
        setCurrentView('letter_musicsheet');
        setHintMessage(null);
       } else if (target === 'st') {
        setPreviousView(currentView);
        setCurrentView('letter_student_id');
        setHintMessage(null);
        } else if (target === 'co') {
        setPreviousView(currentView);
        setCurrentView('letter_coffer');
        setHintMessage(null);
      } else if (target === 'ly') {
        setPreviousView(currentView);
        setCurrentView('letter_lyrics');
        setHintMessage(null);
      } else if (target === 'le') {
        setPreviousView(currentView);
        setCurrentView('letter_letter');
        setHintMessage(null);
      } else if (target === 'ma') {
        setPreviousView(currentView);
        setCurrentView('letter_map');
        setHintMessage(null);
      } else if (target === 'wi') {
        setPreviousView(currentView);
        setCurrentView('letter_window');
        setHintMessage(null);
      } else if (target === 'de') {
        setPreviousView(currentView);
        setCurrentView('letter_desk');
        setHintMessage(null);
      } else if (target === 'po') {
        setPreviousView(currentView);
        setCurrentView('letter_poster');
        setHintMessage(null);
       } else if (target === 'sc') {
        setPreviousView(currentView);
        setCurrentView('letter_school_desk_set');
        setHintMessage(null);
      } else if (target === 'sh') {
        // 成功調查「尸米那誰喔 (Shiminaseo)」
        setPreviousView(currentView);
        setCurrentView('letter_shiminaseo');
        setHintMessage(null);
      } else {
        setHintMessage(`未知的目標物件代號: "${target}"。請確認物件英文名稱 (例如: inspect_ri, inspect_sh)`);
      }
    } else if (cmd === 'tittle' || cmd === 'title') {
      // 更改資料夾名稱指令: tittle <原本的名字> <要換的名字>
      const rest = command.slice(cmd.length).trim();
      const parts = rest.split(/\s+/);

      if (parts.length < 2 || !parts[0] || !parts[1]) {
        setHintMessage(`格式錯誤。格式為: tittle <原本的名字> <要換的名字>`);
      } else {
        const cleanSpecified = parts[0].replace(/^["']|["']$/g, '');
        const cleanNewName = parts.slice(1).join(' ').trim().replace(/^["']|["']$/g, '');

        if (!cleanNewName) {
          setHintMessage(`格式錯誤。格式為: tittle <原本的名字> <要換的名字>`);
        } else if (/\s/.test(cleanNewName)) {
          // 偵測到新名字包含空格時提示報錯
          setHintMessage(`資料夾名稱不能包含空格，建議使用底線 (例如: chapter_01)`);
        } else {
          // 搜尋所有可能匹配的資料夾 key (包括 'others', 'inspect' 及各章節數字前綴如 '01')
          const allPrefixes = Array.from(new Set([
            'others',
            'inspect',
            ...LETTER_CATALOG.filter(it => isChapterPattern(it.cmd)).map(it => it.cmd.match(/^(\d+)_/)?.[1] || '')
          ])).filter(Boolean);

          const matchedKey = allPrefixes.find(k => {
            const currentDisplay = folderCustomNames[k] || k;
            return k.toLowerCase() === cleanSpecified.toLowerCase() ||
                   currentDisplay.toLowerCase() === cleanSpecified.toLowerCase();
          });

                  if (!matchedKey) {
            setHintMessage(`找不到指定的資料夾 "${cleanSpecified}"。`);
           } else {
            const oldDisplayName =
              folderCustomNames[matchedKey] || matchedKey;

            const nextNames = {
              ...folderCustomNames,
              [matchedKey]: cleanNewName,
            };

            setFolderCustomNames(nextNames);

            try {
              localStorage.setItem(
                'cli_folder_names',
                JSON.stringify(nextNames)
              );
            } catch {}

              setHintMessage(
               `資料夾名稱已由 "${oldDisplayName}" 修改為 "${cleanNewName}"`
            );
          }
        }
      }
    } else if (cmd === 'name') {
      // 通用名字更名指令: name <目前名字> <新名字>
      const rest = command.slice(cmd.length).trim();
      const parts = rest.split(/\s+/);

      if (parts.length < 2 || !parts[0] || !parts[1]) {
        setHintMessage(
          '格式錯誤。格式為: name <目前名字> <新名字>'
        );
      } else {
        const cleanSpecified = parts[0]
          .replace(/^["']|["']$/g, '')
          .trim();

        const cleanNewName = parts
          .slice(1)
          .join(' ')
          .trim()
          .replace(/^["']|["']$/g, '');

        const targets = [
          {
            id: 'user',
            name: userName,
            setName: setUserName,
            storageKey: 'cli_user_name_v2',
          },
          {
            id: '1',
            name: name1,
            setName: setName1,
            storageKey: 'cli_name_1',
          },
          {
            id: '2',
            name: name2,
            setName: setName2,
            storageKey: 'cli_name_2',
          },
          {
            id: '3',
            name: name3,
            setName: setName3,
            storageKey: 'cli_name_3',
          },
          {
            id: '4',
            name: name4,
            setName: setName4,
            storageKey: 'cli_name_4',
          },
          {
            id: '5',
            name: name5,
            setName: setName5,
            storageKey: 'cli_name_5',
          },
          {
            id: '6',
            name: name6,
            setName: setName6,
            storageKey: 'cli_name_6',
          },
          {
            id: '7',
            name: name7,
            setName: setName7,
            storageKey: 'cli_name_7',
          },
        ];

        const target = targets.find(
          item =>
            item.name.toLowerCase() ===
            cleanSpecified.toLowerCase()
        );

        if (!cleanNewName) {
          setHintMessage(
            '格式錯誤。格式為: name <目前名字> <新名字>'
          );
        } else if (!target) {
          setHintMessage(
            `找不到目前名稱為 "${cleanSpecified}" 的角色。`
          );
        } else if (/\s/.test(cleanNewName)) {
          setHintMessage(
            '名字不能包含空格，建議使用底線。'
          );
        } else if (isNameUsed(cleanNewName, target.id)) {
          setHintMessage(
            `名稱 "${cleanNewName}" 正被其他角色或資料夾使用，不能重複。`
          );
        } else {
          const oldName = target.name;

          target.setName(cleanNewName);

          try {
            localStorage.setItem(
              target.storageKey,
              cleanNewName
            );
          } catch {}

          setHintMessage(
            `名稱已由 "${oldName}" 修改為 "${cleanNewName}"！`
          );
        }
      }
    } else {
      // 非關鍵字/指令時，顯示柔和呼吸提示文字
      setHintMessage('Type "simple" for help. 👈(ﾟヮﾟ👈) ');
    }
  };

  //save 機制
  const getSnapshot = (): GameSnapshot => ({
  theme,
  currentView,
  previousView,
  userName,
  name1,
  name2,
  name3,
  name4,
  name5,
  name6,
  name7,
  folderCustomNames,
  collapsedFolders,
  unlockedLetters,
});

const restoreSnapshot = (snapshot: GameSnapshot) => {
  setTheme(snapshot.theme);
  setCurrentView(snapshot.currentView);
  setPreviousView(snapshot.previousView);
  setUserName(snapshot.userName);
  setName1(snapshot.name1);
  setName2(snapshot.name2);
  setName3(snapshot.name3);
  setName4(snapshot.name4);
  setName5(snapshot.name5);
  setName6(snapshot.name6);
  setName7(snapshot.name7);
  setFolderCustomNames(snapshot.folderCustomNames);
  setCollapsedFolders(snapshot.collapsedFolders);
  setUnlockedLetters(snapshot.unlockedLetters);

  // 同步回原本使用的 key，避免重新整理後又讀到載入前的舊資料。
  try {
    localStorage.setItem('cli_user_name_v2', snapshot.userName);
    localStorage.setItem('cli_name_1', snapshot.name1);
    localStorage.setItem('cli_name_2', snapshot.name2);
    localStorage.setItem('cli_name_3', snapshot.name3);
    localStorage.setItem('cli_name_4', snapshot.name4);
    localStorage.setItem('cli_name_5', snapshot.name5);
    localStorage.setItem('cli_name_6', snapshot.name6);
    localStorage.setItem('cli_name_7', snapshot.name7);
    localStorage.setItem('cli_folder_names', JSON.stringify(snapshot.folderCustomNames));
    localStorage.setItem('cli_unlocked_letters', JSON.stringify(snapshot.unlockedLetters));
  } catch {}
};

const resetGame = () => {
  setTheme('black');
  setCurrentView('terminal');
  setPreviousView('terminal');
  setUserName('User');
  setName1('1');
  setName2('2');
  setName3('3');
  setName4('4');
  setName5('5');
  setName6('6');
  setName7('7');
  setFolderCustomNames({});
  setCollapsedFolders({});
  setUnlockedLetters([]);

  // 只清除目前遊玩的資料；不要刪存檔模組自己的 key。
  try {
    [
      'cli_user_name_v2',
      'cli_name_1',
      'cli_name_2',
      'cli_name_3',
      'cli_name_4',
      'cli_name_5',
      'cli_name_6',
      'cli_name_7',
      'cli_folder_names',
      'cli_unlocked_letters',
    ].forEach(key => localStorage.removeItem(key));
  } catch {}
};

useEffect(() => {
  updateRemember(getSnapshot());
}, [
  theme,
  currentView,
  previousView,
  userName,
  name1,
  name2,
  name3,
  name4,
  name5,
  name6,
  name7,
  folderCustomNames,
  collapsedFolders,
  unlockedLetters,
]);

  const handleCofferSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  const isCorrect =
    cofferCode.year === '2002' &&
    cofferCode.month === '11' &&
    cofferCode.day === '18' &&
    cofferCode.hour === '03' &&
    cofferCode.minute === '47';

  if (!isCorrect) {
    setCofferError('密碼不正確，請再試一次。');
    return;
  }

  setCofferError('');
  setCurrentView('doc_ouo');
};
  
  // Terminal command submission handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processCommand(inputValue);
    setInputValue('');
  };

  // Mini input bar handler (目錄頁面小輸入欄)
  const handleMiniSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processCommand(miniInputValue);
    setMiniInputValue('');
  };

  // 分組與排序邏輯：
  // 1. inspect 指令獨立一組 [ inspect ]
  // 2. 符合 "數字_字母_數字" (例如 01_GR_1) 的指令，依數字開頭 01, 02, 03... 分資料夾
  // 3. 其他文字指令 (例如 simple, K33p_1t_S1mpl3) 集中置頂於 [ others ]
  const unlockedItems = LETTER_CATALOG.filter(item => unlockedLetters.includes(item.id));

  const inspectItems = unlockedItems.filter(item => item.cmd.startsWith('inspect_'));
  const otherItems = unlockedItems.filter(item => !isChapterPattern(item.cmd) && !item.cmd.startsWith('inspect_'));
  const chapterItems = unlockedItems.filter(item => isChapterPattern(item.cmd));

  const chapterGroups: Record<string, LetterCatalogItem[]> = {};
  chapterItems.forEach(item => {
    const prefix = item.cmd.match(/^(\d+)_/)?.[1] || '00';
    if (!chapterGroups[prefix]) chapterGroups[prefix] = [];
    chapterGroups[prefix].push(item);
  });

  const sortedPrefixes = Object.keys(chapterGroups).sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  sortedPrefixes.forEach(prefix => {
    chapterGroups[prefix].sort((a, b) => a.cmd.localeCompare(b.cmd, undefined, { numeric: true }));
  });

  const isDark = theme === 'black';
  const musicSheetPages = [1, 2];

  return (
    <>
      <style>{`
        @keyframes readmeTopDraw {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes readmeSideDraw {
          from { transform: scaleY(0); }
          to { transform: scaleY(1); }
        }
        @keyframes readmeBottomDraw {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .readme-paper { border-color: transparent !important; }
        .readme-letter-content { visibility: hidden; }
        /* White mode: yellow text frame */
.theme-light .readme-yellow-highlight {
  background-color: #fef9c3 !important;
  border: 1px solid rgba(250, 204, 21, 0.6) !important;
  border-radius: 2px !important;
  padding: 0.08rem 0.25rem !important;
  color: #854d0e !important;
}

.theme-light .readme-yellow-highlight.readme-yellow-highlight-visible {
  background-color: #fef9c3 !important;
  border: 1px solid rgba(250, 204, 21, 0.6) !important;
}
        .readme-yellow-highlight {
  background-color: transparent;
  border-color: transparent;
}

.readme-yellow-highlight.readme-yellow-highlight-visible {
  background-color: #fef9c3;
  border-color: rgba(250, 204, 21, 0.6);
}
        .readme-page.readme-typing-active { pointer-events: none !important; }
        .readme-footer-hidden { visibility: hidden; }
        .readme-command-frame { border-color: transparent !important; outline: none !important; position: relative; }
        .readme-command-frame:not(.readme-frame-draw) { box-shadow: none !important; }
        .readme-command-frame.readme-frame-draw::before { content: ""; position: absolute; inset: -2px; border: 1px solid currentColor; pointer-events: none; animation: readmeCommandFrameDraw .55s ease-out both; }
        @keyframes readmeCommandFrameDraw { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        .readme-command-frame.readme-command-disabled { pointer-events: none !important; cursor: default !important; opacity: .72; }
        .readme-title-hidden { visibility: hidden; }
        .readme-title-visible { visibility: visible; animation: readmeTitleAppear .25s steps(6, end) both; }
        @keyframes readmeTitleAppear { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
        .readme-border-top { position:absolute; top:-2px; left:-2px; right:-2px; height:2px; transform:scaleX(0); transform-origin:left center; animation:readmeTopDraw .65s linear .15s forwards; }
        .readme-border-left { position:absolute; top:-2px; bottom:-2px; left:-2px; width:2px; transform:scaleY(0); transform-origin:top center; animation:readmeSideDraw .85s ease-out .8s forwards; }
        .readme-border-right { position:absolute; top:-2px; bottom:-2px; right:-2px; width:2px; transform:scaleY(0); transform-origin:top center; animation:readmeSideDraw .85s ease-out .8s forwards; }
        .readme-border-bottom { position:absolute; bottom:-2px; left:-2px; right:-2px; height:2px; transform:scaleX(0); transform-origin:left center; animation:readmeBottomDraw .55s linear 1.7s forwards; }
        @media (prefers-reduced-motion: reduce) {
          .readme-border-top, .readme-border-left, .readme-border-right, .readme-border-bottom { animation:none !important; transform:none !important; }
        }
      `}</style>
    <div
      onClick={handleGlobalClick}
      className={`min-h-screen w-full flex flex-col items-center justify-start font-mono theme-transition ${
      isDark ? 'theme-dark bg-black text-white' : 'theme-light bg-white text-black'
      }`}
    >
      {/* 哪裡都有我謝謝 QQ */}
         <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleTheme();
          }}
          className={`fixed top-6 right-6 px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 z-50 ${
            isDark
              ? 'border-white hover:bg-white hover:text-black bg-black text-white'
              : 'border-black hover:bg-black hover:text-white bg-white text-black'
          }`}
          title="切換黑白模式 (快捷鍵: Ctrl+T)"
        >
          {isDark ? '[ SWITCH TO WHITE ]' : '[ SWITCH TO BLACK ]'}
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') e.stopPropagation();
          }}
          onClick={(e) => {
            e.stopPropagation();
            toggleBackgroundMusic();
          }}
          aria-label={isBgmMuted ? '開啟背景音樂' : '關閉背景音樂'}
          aria-pressed={isBgmMuted}
          title={isBgmMuted ? '開啟背景音樂' : '關閉背景音樂'}
          className={`fixed top-16 right-6 z-50 flex h-10 w-10 items-center justify-center border-2 cursor-pointer ${
            isDark
              ? 'border-white bg-black text-white hover:bg-white hover:text-black'
              : 'border-black bg-white text-black hover:bg-black hover:text-white'
          }`}
        >
          {isBgmMuted
            ? <VolumeX size={20} aria-hidden="true" />
            : <Volume2 size={20} aria-hidden="true" />}
        </button>

      {/* VIEW 1: Terminal / Input Bar View */}
      {currentView === 'terminal' && (
        <div className="w-full max-w-xl flex flex-col items-center px-4 relative">
          {/* Phase A: Entrance Typewriter Text (僅在入場時出現，字打完後停頓一下再淡出) */}
          {introPhase !== 'completed' && introPhase !== 'blank' && (
            <div
              className={`w-full text-center px-4 pt-[28vh] flex items-center justify-center transition-opacity duration-[1200ms] ease-in-out ${
                introPhase === 'fade_out' ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <h1 className="text-xl sm:text-3xl font-mono tracking-widest leading-relaxed whitespace-pre-line theme-transition">
                {displayedText}
                {false && introPhase === 'typing' && (
                  <span
                    className={`inline-block w-2.5 h-5 sm:w-3.5 sm:h-7 ml-1.5 align-middle pixel-cursor ${
                      isDark ? 'bg-white' : 'bg-black'
                    }`}
                  />
                )}
              </h1>
            </div>
          )}

          {/* Phase B: Blank state (一樣留空) */}
          {introPhase === 'blank' && (
            <div className="w-full pt-[28vh] min-h-[5rem]" />
          )}

          {/* Phase C: Command Input Section (留空後輸入欄緩緩淡入) */}
          {introPhase === 'completed' && (
            <div
              className={`w-full pt-[25vh] transition-all duration-[1200ms] ease-out flex flex-col items-center ${
                showInput
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              {/* Welcome text with retro breathing blink */}
              <div className="mb-4 text-base sm:text-xl font-mono tracking-widest animate-comfortable-blink select-none theme-transition font-bold text-center">
                Welcome {userName} !
              </div>

              {/* Command Input Form */}
              <form onSubmit={handleSubmit} className="w-full relative" onClick={(e) => e.stopPropagation()}>
                <div className="relative flex items-center w-full">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    autoFocus={showInput}
                    spellCheck={false}
                    className={`w-full text-lg sm:text-2xl py-3 px-4 bg-transparent border-2 outline-none font-mono tracking-wide theme-transition ${
                      isDark
                        ? 'border-white text-white placeholder-white/30 focus:border-white'
                        : 'border-black text-black placeholder-black/30 focus:border-black'
                    }`}
                    placeholder="輸入指令..."
                  />
                  {/* Retro blinking pixel block cursor */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-4 w-3 h-5 pixel-cursor pointer-events-none ${
                      isDark ? 'bg-white' : 'bg-black'
                    }`}
                  />
                </div>
              </form>

              {/* Comfortable Breathing Hint Message: Type "simple" for help. 👈(ﾟヮﾟ👈) */}
              {hintMessage && (
                <div
                  className={`mt-6 text-sm sm:text-base font-mono tracking-wider animate-comfortable-blink select-none theme-transition ${
                    isDark ? 'text-white' : 'text-black'
                  }`}
                >
                  {hintMessage}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: Letter Page View (信件頁面) */}
      {currentView === 'letter' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (白色框框 像是信件這樣) */}
          <div
            className={`readme-paper w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* 外框動畫：上邊先畫出，再向下延伸，最後畫出底邊；不改動原本內容尺寸與字體 */}
            <span aria-hidden="true" className="readme-border-top pointer-events-none z-20" style={{ backgroundColor: isDark ? '#ffffff' : '#000000' }} />
            <span aria-hidden="true" className="readme-border-left pointer-events-none z-20" style={{ backgroundColor: isDark ? '#ffffff' : '#000000' }} />
            <span aria-hidden="true" className="readme-border-right pointer-events-none z-20" style={{ backgroundColor: isDark ? '#ffffff' : '#000000' }} />
            <span aria-hidden="true" className="readme-border-bottom pointer-events-none z-20" style={{ backgroundColor: isDark ? '#ffffff' : '#000000' }} />

            {/* Top Postage / Stamp Accent */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="readme-title-hidden text-xl sm:text-2xl font-bold tracking-wider">README</span>
            </div>

            {/* Letter Content Area (信件內容) */}
            <div className="readme-letter-content min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p className="font-bold text-sm sm:text-base">
                親愛的玩家，歡迎來到沉浸式推理解謎遊戲 <span className="underline underline-offset-4 decoration-1">《K33P_1t_S1mpl3》</span>！o(////▽////)q
              </p>

              <p>
                我是你的 專屬助理 —— <strong className="font-bold">咪喵醬</strong> (￣▽￣)”
              </p>

              <p>
                這封信件裡包含了一些最基本的常用指令跟快鍵，至於更高階的嘛……就要靠你自己去其他神祕文件中發掘囉！（＾-＾）
              </p>

              <p className="opacity-90 italic">
                偷偷告訴你 ~不墨守成規的 咪喵醬 常常觸發意想不到的小驚喜喔？ (//ˋ _ ˊ//)
              </p>

              <p>
                好啦！「User」這個稱呼實在太沒個性了……<br />
                快使用下方指令，給自己取個特別的專屬代號吧！( •̀ ω •́ )
              </p>

              <p className="py-1">
                <span className="font-bold">指令：</span>
                <code className="readme-command-frame font-bold px-1.5 py-0.5 border tracking-wider ml-1 inline-block">
                  name &lt;目前名字&gt; &lt;新名字&gt;
                </code>
              </p>

              <p>
                當然！還有其他超酷的魔法喔 
              </p>

              <p>
                用 <code className="readme-command-frame font-bold px-1.5 py-0.5 border mx-0.5 inline-block">theme</code> 或 <code className="readme-command-frame font-bold px-1.5 py-0.5 border mx-0.5 inline-block">toggle</code> 就能自由切換黑白畫面 
              </p>

              <p>
                如果出現 <span className={`font-bold inline-block px-1 border readme-yellow-highlight ${isDark ? 'text-[#fef08a]' : 'text-[#854d0e]'}`}>黃色</span> 的字體時，點下去後會有有趣的事情發生喔 （*＾-＾*）
              </p>

              <p className="pt-1">
                迷路時也別擔心，按一下 <kbd className="readme-command-frame font-bold px-1.5 py-0.5 border mx-0.5 inline-block">Esc</kbd> 就能一秒回到輸入欄啦 (๑•̀ㅂ•́)و✧
              </p>

              <p className="pt-2">
                OK 那麼親愛的 <strong className="font-bold">{userName}</strong> 歡迎來到我們創造的世界、聽一個有趣故事 <code className="readme-command-frame readme-command-disabled font-bold px-1.5 py-0.5 border mx-0.5 inline-block cursor-pointer hover:opacity-80" onClick={() => setCurrentView('doc_01_gr_1')} title="點擊或輸入 01_GR_1 前往">01_GR_1</code>
              </p>
            </div>

            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: Easter Egg Letter Page View (彩蛋信件頁面) */}
      {currentView === 'easter_egg' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (與 README 相同外觀的信件框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Postage / Stamp Accent */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">K33P_1t_S1mpl3</span>
            </div>

            {/* Letter Content Area (彩蛋內容區 - 目前留空供後續填寫) */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5">
              {/* 請在此處放入您未來的彩蛋內容 */}
            </div>

            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 4: Story Document View (01_GR_1) */}
      {currentView === 'doc_01_gr_1' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Document Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">01_GR_1</span>
            </div>

            {/* Document Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p>狂風裹挾著暴雨，像無數細針砸在視線裡。</p>
              <p>雨水順著我的額頭滑進眼睛，刺得發痛。</p>
              <p>
                獨自走在幾乎要被黑暗吞噬的 <strong className="font-bold">綠嶺小徑</strong>（<strong className="font-bold italic">Green Summit Way</strong>）時，我隱約看見前方出現了一座隱匿在大樹後方的木造建築。
              </p>
              <p>
                門口掛著一盞搖搖欲墜的油燈，映出四個字 ——「
                <span
                  onClick={() => {
                    setPreviousView('doc_01_gr_1');
                    setCurrentView('letter_ridge_lodge');
                  }}
                  className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_ri 進行互動"
                >
                  山脊旅店 (<span className="italic">Ridge Lodge</span>)
                </span>
                」。
              </p>
              <p>
                <strong className="font-bold">瑪拉</strong>衝上階梯，站在沉重的木門前，抬手緊握銅環。
              </p>
              <p className="tracking-widest">
                叩、叩、叩 ——
              </p>
              <p>
                沒有回應。只有風聲與雨水砸在屋頂上的巨響。
              </p>
              <p>
                她再次發力敲擊。這次，門內傳來了拖沓的腳步聲。
              </p>
              <p className="tracking-widest">
                「吱呀——」
              </p>
            </div>

            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 01_LO_25 Story Document View */}
            {currentView === 'doc_01_lo_25' && (
              <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (與 README 相同外觀的信件框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Postage / Stamp Accent */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">01_LO_25</span>
            </div>

            
            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5">
              {/* 對話 1 */}
              <div className="flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「這裡是哪裡？為什麼房間裡會有那些東西……你到底是誰？！」
                </span>
              </div>

              {/* 旁白 1 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                <strong className="font-bold italic">Ash</strong> 臉色慘白，聲音因為極度的恐懼與憤怒而微微顫抖。
              </p>

              {/* 對話 2 */}
              <div className="pt-1 flex items-start">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「親愛的<strong className="font-bold">小艾</strong>，請妳先冷靜下來，不要激動。」
                </span>
              </div>

              {/* 旁白 2 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                <strong className="font-bold italic">Iris</strong> 的眼神裡滿是心疼，她試圖安撫，語氣輕柔卻帶著一絲無奈。
              </p>

              {/* 對話 3 */}
              <div className="pt-1 flex items-start">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「我現在還沒辦法把一切都解釋清楚，但請妳相信，我真的沒有惡意……我了解妳的心情，也很同情妳過去所遭遇的那些……」
                </span>
              </div>

              {/* 對話 4 */}
              <div className="pt-1 flex items-start">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「滾！我不需要妳的同情！少在這邊假惺惺……我現在就要離開這個鬼地方！」
                </span>
              </div>

              {/* 旁白 3 */}
              <p className="pt-1 pl-4 sm:pl-6 opacity-90">
                面對 <strong className="font-bold italic">Ash</strong> 的崩潰與敵意，
                <strong className="font-bold italic">Iris</strong> 什麼也沒有反駁。
                她只是默默地走上前，張開雙臂，溫柔卻不容拒絕地將
                <strong className="font-bold italic">Ash</strong> 緊緊擁入懷中。
              </p>

              {/* 對話 5 */}
              <div className="pt-1 flex items-start">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「對不起……但這一次，絕對不會了……外面現在雨下得很大，等雨停了再走，好嗎？」
                </span>
              </div>

              {/* 旁白 4 */}
              <p className="pt-1 pl-4 sm:pl-6 opacity-90">
                這突如其來的懷抱和道歉讓 <strong className="font-bold italic">Ash</strong> 感到莫名其妙，
                心中隨之湧上一股荒謬與被冒犯的怒火。
              </p>

              {/* 對話 6 */}
              <div className="pt-1 flex items-start">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「滾。」
                </span>
              </div>

              {/* 旁白 5 */}
              <p className="pt-1 pl-4 sm:pl-6 opacity-90">
                她用力甩開了 <strong className="font-bold italic">Iris</strong>，轉過身，踩著憤怒又急促的步伐直直走回三樓。
              </p>

              {/* 音效 / 特殊標示 */}
              <p className="pt-1 pl-4 sm:pl-6 opacity-90">
                叩、叩、叩 ——
              </p>

              {/* 對話 7 */}
              <div className="pt-1 flex items-start">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「人終於到齊了……」
                </span>
              </div>

              {/* 旁白 6 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                <strong className="font-bold italic">Iris</strong> 走向大門，緩緩將其推開一條縫。
              </p>
            </div>
            {/* Bottom Letter Footer / Divider */}
               <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* view 01_204_3 info!!!! */}
      {currentView === 'doc_01_204_3' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (與 README 相同外觀的信件框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Postage / Stamp Accent */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">01_204_3</span>
            </div>

            {/* Letter Content Area */}
           <div className="min-h-[220px] sm:min-h-[280px] font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p className="pl-6 sm:pl-7">
                在 <strong><em>Eve Florence</em></strong> 的記憶中，她已經在這間有些詭異的旅店待了兩天了。
              </p>
            
              <p className="pl-6 sm:pl-7">
                她是旅店主人 <strong><em>Iris</em></strong> 女士很久以前就重金預約的貴客。
              </p>
            
              <p className="pl-6 sm:pl-7">
                作為一名頂尖的「體驗式室內設計師」，<strong><em>Eve</em></strong> 的創作向來不看藍圖，而是習慣親自入住；而這一次，她正是被請來為這棟老舊旅店進行全面整修。
              </p>
            
              <p className="pl-6 sm:pl-7">
                此時，她正坐在桌前，一邊感受著空間的氛圍，一邊順手畫著旅店的室內空間草圖。突然間，她的肚子一陣劇烈絞痛。
              </p>
            
              <p className="pl-6 sm:pl-7">
                但建築實在太過古老，所有客房內部都沒有獨立衛浴。整棟旅店只有兩間公用廁所，一間設在一樓大廳<strong>（<em>LRestroom</em>）</strong>，另一間則在三樓<strong>（<em>TRestroom</em>）</strong>。
              </p>
            
              <p className="pl-6 sm:pl-7">
                身處 <strong>204 號房</strong>的 <strong><em>Eve</em></strong> 痛得臉色發白。
              </p>
            
              <div className="pt-1 flex items-start font-normal">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「到底是哪個天才設計師？哪有旅店房間不設廁所的，這完全不符合人體工學和現代邏輯好嗎！等整修動工後，我絕對要叫 <strong><em>Iris</em></strong> 在每一個房間裡都加裝獨立衛浴！」
                </span>
              </div>
            
              <p className="pl-6 sm:pl-7">
                她一邊揉著肚子，一邊急促地推開 <strong>204 號房</strong>門，快步朝著三樓的廁所趕去。
              </p>
            </div>

            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 01_LUUU_4 */}
      {currentView === 'doc_01_205_4' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (與 README 相同外觀的信件框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Postage / Stamp Accent */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">01_205_4</span>
            </div>

            {/* Letter Content Area */}
<div className="min-h-[220px] sm:min-h-[280px] font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                <p>房間內傳來均勻的呼吸聲。</p>
        
                <p>
                  <strong><em>Lumi</em></strong> 正在溫暖的床鋪裡睡得正香，但她明明是一個極度「認床」的人。
                </p>
        
                <p>
                  不知為何，這 <strong>205 號房</strong>間彷彿是專門為她量身打造的一樣，帶有一種說不出的熟悉與安心感。
                </p>
        
                <p>
                  不過，作為一個樂天派，<strong><em>Lumi</em></strong> 翻了個身，壓根沒想過去深究這些細節。
                </p>
        
                <p>
                  在她的世界裡，這一切一定是因為 <strong><em>Iris</em></strong> 女士太貼心、太了解客人的需求了！
                </p>
        
                <p>
                  現在的她什麼都不想煩惱，只管安安穩穩地在這裡住下去，直到父母來接她的那一天為止。
                </p>
        
                <p>
                  只是……她其實也不知道父母究竟什麼時候才會來。在她的記憶中，爸爸媽媽總是那麼忙碌，忙到似乎連{' '}
                  <span
                    onClick={() => {
                      setPreviousView('doc_01_205_4');
                      setCurrentView('letter_promise_date');
                    }}
                    className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                      isDark
                        ? 'text-[#fef08a] hover:text-[#fffbeb]'
                        : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                    }`}
                  >
                    承諾的日期 (<span className="italic">Promise Date</span>)
                  </span>
                  {' '}都變得模糊……
                </p>
              </div>
            
            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

            {/* VIEW: 02_LO_15 Story Document View */}
            {currentView === 'doc_02_lo_15' && (
              <div
                className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full flex justify-start mb-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                      isDark
                        ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                        : 'border-black hover:bg-black hover:text-white bg-white text-black'
                   }`}
                   title="返回 (Esc)"
                 >
                   [ ◄ 返回 ]
                 </button>
               </div>

               <div
                 className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                   isDark ? 'border-white bg-black' : 'border-black bg-white'
                 }`}
               >
                 <div className="flex items-center justify-between border-b pb-4 mb-6">
                   <span className="text-xl sm:text-2xl font-bold tracking-wider">
                     02_LO_15
                   </span>
                 </div>

                 <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                   <p className="pl-6 sm:pl-7">
                     門被輕輕推開，一股混合著霉味與潮濕木頭的味道從 <strong>大廳（<em>Lobby</em>）</strong> 撲面而來。
                   </p>
                   <p className="pl-6 sm:pl-7">
                     站在門後的女人舉止優雅、神色平靜，散發著沉穩端莊的氣質。
                   </p>

                   <p className="pl-6 sm:pl-7">
                     此時，<strong><em>Iris</em></strong> 溫和的聲音響起。
                   </p>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name5}
                       </span>
                       <span>：</span>
                     </span>
                       
                     <span className="block pl-6 sm:pl-7">
                       「外面的雨太大了，客人快請進吧。」
                     </span>
                   </div>

                   <p className="pl-6 sm:pl-7">
                     瑪拉連忙進屋，大門隨後在背後重重關上，將暴雨隔離在外。
                   </p>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name1}
                       </span>
                       <span>：</span>
                     </span>
                       
                     <span className="block pl-6 sm:pl-7">
                       「您好，我是<strong>瑪拉·哈靈頓（<em>Mara Harrington</em>）</strong>。非常抱歉在這麼晚的時間打擾您，但外面的雨勢實在太大……不知道今晚是否方便在這裡留宿一晚？」
                     </span>
                   </div>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name5}
                       </span>
                       <span>：</span>
                     </span>
                       
                     <span className="block pl-6 sm:pl-7">
                       「當然可以。我是這裡的主人，你可以稱呼我為<strong>里斯女士</strong>。」
                     </span>
                   </div>

                   <p className="pl-6 sm:pl-7">
                     一邊說著，<strong><em>Iris</em></strong> 走到櫃檯後方，從抽屜的鑰匙堆裡隨手抽出一把遞給瑪拉。
                   </p>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name5}
                       </span>
                       <span>：</span>
                     </span>
                     
                     <span className="block pl-6 sm:pl-7">
                       「這是{' '}
                       <strong
                         onClick={() => {
                           setPreviousView('doc_02_lo_15');
                           setCurrentView('letter_room_103');
                         }}
                         className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                           isDark
                             ? 'text-[#fef08a] hover:text-[#fffbeb]'
                             : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                         }`}
                         title="可調查物件：點擊或輸入 inspect_103 進行互動"
                       >
                         <strong>103房間</strong>（<em>Room 103</em>）
                       </strong>{' '}
                       的鑰匙，裡面有乾淨的衣服可以更換。」
                     </span>
                   </div>

                   <p className="pl-6 sm:pl-7">
                     瑪拉正準備付錢，摸了摸口袋才猛然發現，自己除了身上的衣服和一支沒訊號的手機，什麼都沒帶。
                   </p>
                   <p className="pl-6 sm:pl-7">
                     察覺到瑪拉的窘迫，<strong><em>Iris</em></strong> 露出體貼的微笑。
                   </p>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name5}
                       </span>
                       <span>：</span>
                     </span>
                     
                     <span className="block pl-6 sm:pl-7">
                       「<strong><em>旅店</em></strong> 現在其實已經打烊了，況且出門在外總有不便，助人為樂是應該的，你就安心住下吧，不收你的費用。」
                     </span>
                   </div>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name1}
                       </span>
                       <span>：</span>
                     </span>
                     
                     <span className="block pl-6 sm:pl-7">
                       「真的萬分感謝您，<strong>里斯女士</strong>！等雨停之後我一定……」
                     </span>
                   </div>

                   <p className="pl-6 sm:pl-7">
                     話音未落，<strong>瑪拉</strong>的肚子不合時宜地發出一陣咕嚕嚕的飢餓聲。
                   </p>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name5}
                       </span>
                       <span>：</span>
                     </span>
                     
                     <span className="block pl-6 sm:pl-7">
                       「<strong>瑪拉小姐</strong>，不必客氣。看來你折騰了一路也累了，想必還沒吃晚餐吧？旅店的其他客人也都還沒用餐呢。晚上七點時，歡迎你來<strong>食堂（<em>Cafeteria</em>）</strong> 和我們一起用餐。」
                     </span>
                   </div>

                   <div className="relative">
                     <span className="absolute left-6 sm:left-7 -translate-x-full whitespace-nowrap">
                       <span className={`font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                         {name1}
                       </span>
                       <span>：</span>
                     </span>
                     
                     <span className="block pl-6 sm:pl-7">
                       「好的，<strong>里斯女士</strong>。」
                     </span>
                   </div>

                   <p className="pl-6 sm:pl-7">
                     <strong><em>Mara</em></strong> 離開了大廳。
                   </p>
                   <p className="pl-6 sm:pl-7">
                     不久後，<strong><em>Iris</em></strong> 也離開了。
                   </p>
                 </div>

                 <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                   <span>END OF LETTER</span>
                 </div>
               </div>
             </div>
           )}

            {/* VIEW: 02_TR_234 Story Document View */}
      {currentView === 'doc_02_tr_234' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
              02_TR_234
              </span>
            </div>
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p className="pl-6 sm:pl-7">
                廁所就設在樓梯口旁……
              </p>

              <p className="pl-6 sm:pl-7">
                這種毫無動線邏輯可言的空間規劃，讓正在洗手的{' '}
                <strong>伊芙（<em>Eve</em>）</strong>眉頭緊鎖，整個人散發著低氣壓。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「真是爛透了的配置、毫無美感的設計，還有那個害我住進這種地方、愚蠢至極的{' '}
                  <strong><em>Iris</em></strong>……」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">噠、噠、噠——</p>

              <p className="pl-6 sm:pl-7">
                <strong><em>Ash</em></strong> 滿臉怒氣地大步上樓，一眼就撞見了{' '}
                <strong>伊芙</strong>。
              </p>

              <p className="pl-6 sm:pl-7">
                毫不意外地，<strong>伊芙</strong>也瞥見了她。
              </p>

              <p className="pl-6 sm:pl-7">
                打量著面前臉臭得跟什麼一樣的 <strong><em>Ash</em></strong>，
                <strong>伊芙</strong>原本煩躁的情緒更煩躁了。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「你誰啊？擺什麼臭臉呢？我欠你錢？」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong><em>Ash</em></strong> 本就暴躁的情緒瞬間被點燃。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「要你管？我路過而已，根本沒在跟你擺臭臉。」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「你還沒回答我，你是誰？還有怎麼會來這破旅店？」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong><em>Ash</em></strong> 沉默了幾分鐘。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「關你屁事？」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong><em>Ash</em></strong> 懶得再跟這個莫名其妙的女人耗下去，煩躁地轉身，大步走到{' '}
                <strong>301 號房</strong>門前準備開門。
              </p>

              <p className="pl-6 sm:pl-7">
                然而她在口袋裡摸索了半天，卻遲遲沒有推門進去……
              </p>

              <p className="pl-6 sm:pl-7">
                <strong>伊芙</strong>雙手抱胸，發出一聲輕笑。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「該不會是把鑰匙弄丟了吧？連這點小事都辦不好？」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「滾！」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                一旁正迷迷糊糊走上樓準備上廁所的<strong>小盧</strong>，也被這聲充滿火藥味的「滾」嚇得瞬間清醒。
              </p>

              <p className="pl-6 sm:pl-7">
                <strong>伊芙</strong>見狀，臉上的表情緩和了一些。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「<strong>小盧</strong>醒啦～睡得好嗎？」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「我睡得很好，<strong>衣服女士</strong>。」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「臭小鬼，你故意叫錯的吧！是<strong>伊芙．佛羅倫斯</strong>！」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「好啦～<strong>衣服女士</strong>。對了……你們剛剛在吵架嗎？」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「沒有。」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「嘖 ——」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                煩躁的 <strong><em>Ash</em></strong> 確定鑰匙應該是剛剛在一樓{' '}
                <strong>大廳（<em>Lobby</em>）</strong>時落下的，轉身便大步下樓。
              </p>

              <p className="pl-6 sm:pl-7">
                不久後，<strong><em>Eve</em></strong> 也離開了。
              </p>
            </div>
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

     {currentView === 'doc_03_103_1' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                03_103_1
              </span>
            </div>
      
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p className="pl-6 sm:pl-7">
                踏進房間後，角落裡那個醒目的紅色背包立刻抓住了我的視線。
              </p>
      
              <p className="pl-6 sm:pl-7">
                好奇心驅使著我上前翻找。
              </p>
      
              <p className="pl-6 sm:pl-7">
                背包裡塞著幾件衣物、一本{' '}
                <strong
                  onClick={() => processCommand('inspect_no')}
                  className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_no"
                >
                  筆記本（<em>Notebook</em>）
                </strong>
                ，還有一張{' '}
                <strong
                  onClick={() => processCommand('inspect_id')}
                  className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_id"
                >
                  證件（<em>ID</em>）
                </strong>
                。
              </p>
      
              <p className="pl-6 sm:pl-7">
                當我瞥見證件上的名字時，一股寒意瞬間竄上背脊，讓人毛骨悚然……而那本被撕得殘破的筆記本，上頭殘留的內容也透著說不出的詭異。
              </p>
      
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「這是誰的……為什麼這些東西會在這裡...。<strong className="font-bold italic">Iris</strong> 知道嗎？還是這間旅館有鬼？」
                </span>
              </div>
      
              <p className="pl-6 sm:pl-7">
                我視線不自覺地移向一旁的{' '}
                <strong
                  onClick={() => processCommand('inspect_ni')}
                  className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_ni"
                >
                  床頭櫃（<em>Nightstand</em>）
                </strong>
                。
              </p>
      
              <p className="pl-6 sm:pl-7">
                那裡似乎寫著什麼東西。
              </p>
      
              <p className="pl-6 sm:pl-7">
                就在我準備過去查看時，瞥見時間已經來到 6:55 pm —— 晚餐時間快到了。
              </p>
      
              <p className="pl-6 sm:pl-7">
                為了不引起懷疑，我只好先壓下好奇心，轉身前往二樓的{' '}
                <strong className="font-bold">
                  食堂（<em>Cafeteria</em>）
                </strong>
                。
              </p>
            </div>
      
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

       {/* VIEW: 03_lo_2 Story Document View */}
      {currentView === 'doc_03_lo_2' && (
                <div
                  className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* 返回按鈕 */}
                  <div className="w-full flex justify-start mb-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                        isDark
                          ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                          : 'border-black hover:bg-black hover:text-white bg-white text-black'
                      }`}
                      title="返回 (Esc)"
                    >
                      [ ◄ 返回 ]
                    </button>
                  </div>
              
                  {/* Letter 外框 */}
                  <div
                    className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                      isDark ? 'border-white bg-black' : 'border-black bg-white'
                    }`}
                  >
                    {/* 標題 */}
                    <div className="flex items-center justify-between border-b pb-4 mb-6">
                      <span className="text-xl sm:text-2xl font-bold tracking-wider">
                        03_LO_2
                      </span>
                    </div>
              
                    {/* Letter 內容 */}
                    <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                      <div className="flex items-start">
                        <span
                          className={`shrink-0 whitespace-nowrap font-bold ${
                            isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                          }`}
                        >
                          {name2}
                        </span>
                        <span className="shrink-0">：</span>
                        <span className="min-w-0 flex-1">
                          「我的鑰匙呢？奇怪⋯⋯明明就放在口袋裡的⋯⋯」
                        </span>
                      </div>
              
                      <div className="flex items-start">
                        <span
                          className={`shrink-0 whitespace-nowrap font-bold ${
                            isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                          }`}
                        >
                          {name2}
                        </span>
                        <span className="shrink-0">：</span>
                        <span className="min-w-0 flex-1">
                          「該死！到底掉到哪裡了？！」
                        </span>
                      </div>
              
                      <div className="flex items-start">
                        <span
                          aria-hidden="true"
                          className="shrink-0 whitespace-nowrap font-bold invisible"
                        >
                          {name2}
                        </span>
                        <span aria-hidden="true" className="shrink-0 invisible">：</span>
                        <p className="min-w-0 flex-1">
                          空曠的 <strong className="font-bold italic">大廳（Lobby）</strong>
                          裡，<strong className="font-bold italic">Ash</strong>
                          煩躁地把能找的地方全翻了一遍——從正對大門的櫃台，到角落裡那架被當成桌子堆滿雜物的{' '}
                          <strong
                            onClick={() => processCommand('inspect_mu')}
                            className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                              isDark
                                ? 'text-[#fef08a] hover:text-[#fffbeb]'
                                : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                            }`}
                            title="可調查物件：點擊或輸入 inspect_mu"
                          >
                            琴譜（Music sheet）
                          </strong>
                          ，但 <strong className="font-bold italic">301 號房</strong>
                          的鑰匙依然沒個影子。
                        </p>
                      </div>

                      <div className="flex items-start">
                        <span
                          aria-hidden="true"
                          className="shrink-0 whitespace-nowrap font-bold invisible"
                        >
                          {name2}
                        </span>
                        <span aria-hidden="true" className="shrink-0 invisible">：</span>
                        <p className="min-w-0 flex-1">
                          <strong className="font-bold italic">Ash</strong>
                          咬了咬牙，轉身沿著剛才的路大步折返——既然大廳沒有，那肯定是在之前經過
                          <strong className="font-bold italic">樓梯間</strong>
                          的時候掉出來的。
                        </p>
                      </div>
                    </div>
              
                    {/* Letter 頁尾 */}
                    <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                      <span>END OF LETTER</span>
                    </div>
                  </div>
                </div>
              )}
      
      
           {/* VIEW: 03_204_35 Story Document View */}
        {currentView === 'doc_03_204_35' && (
          <div
            className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex justify-start mb-4">
              <button
                type="button"
                onClick={handleBack}
                className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                  isDark
                    ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                    : 'border-black hover:bg-black hover:text-white bg-white text-black'
                }`}
                title="返回 (Esc)"
              >
                [ ◄ 返回 ]
              </button>
            </div>
        
            <div
              className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                isDark ? 'border-white bg-black' : 'border-black bg-white'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="text-xl sm:text-2xl font-bold tracking-wider">
                  03_204_35
                </span>
              </div>
        
              <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                <p className="pl-6 sm:pl-7 tracking-widest">
                  叩、叩、叩——
                </p>
        
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name3}
                  </span>
                  <span className="shrink-0">：</span>
                  <span className="min-w-0 flex-1">「請進。」</span>
                </div>
        
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name5}
                  </span>
                  <span className="shrink-0">：</span>
                  <span className="min-w-0 flex-1">
                    「晚安，<strong className="font-bold italic">Eve</strong>，設計得如何了？」
                  </span>
                </div>
        
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name3}
                  </span>
                  <span className="shrink-0">：</span>
                  <span className="min-w-0 flex-1">「...還可以...」</span>
                </div>
        
                <p className="pl-6 sm:pl-7">
                  <strong className="font-bold italic">Eve</strong> 嘆了口氣。
                </p>
        
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name3}
                  </span>
                  <span className="shrink-0">：</span>
                  <span className="min-w-0 flex-1">
                    「<strong className="font-bold italic">Iris</strong> 啊……你也是真可憐，年紀輕輕就長期守著這個破地方，你不打算賣掉嗎？」
                  </span>
                </div>
        
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name5}
                  </span>
                  <span className="shrink-0">：</span>
                  <span className="min-w-0 flex-1">
                    「<strong className="font-bold italic">Eve</strong> 女士見笑了，這是父母留下的事業，我並沒有這個打算。對了，我是來通知你，晚上 7 點在 <strong className="font-bold"><em>食堂（Cafeteria）</em></strong> 用餐。」
                  </span>
                </div>
        
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name3}
                  </span>
                  <span className="shrink-0">：</span>
                  <span className="min-w-0 flex-1">「我知道了。」</span>
                </div>
        
                <p className="pl-6 sm:pl-7">
                  隨後，<strong className="font-bold italic">Eve</strong> 起身離開了房間。
                </p>
        
                <p className="pl-6 sm:pl-7">
                  不久後，<strong className="font-bold italic">Iris</strong> 也離開了。
                </p>
              </div>
        
              <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                <span>END OF LETTER</span>
              </div>
            </div>
          </div>
        )}
              
      {/* VIEW: 03_TR_4 Story Document View */}
      {currentView === 'doc_03_tr_4' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                03_TR_4
              </span>
            </div>
      
            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p>
                上完廁所後，<strong><em>Lumi</em></strong> 只覺得餓得發慌，索性回到二樓的<strong>食堂（<em>Cafeteria</em>）</strong>覓食。
              </p>
            </div>
      
            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

       {/* VIEW: 04_2H_125 Story Document View */}
      {currentView === 'doc_04_2h_125' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
          
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    04_2H_125
                  </span>
                </div>
          
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                  <p className="pl-6 sm:pl-7">
                    在 <strong className="font-bold italic">二樓的走廊（2HALL）</strong>上，
                    <strong className="font-bold italic">瑪拉</strong>在路上不小心撞到了
                    <strong className="font-bold italic">艾許</strong>。
                  </p>
          
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name2}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「走路不看路，到底在做甚麼？」
                    </span>
                  </div>
          
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name1}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">「我-」</span>
                  </div>
          
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name2}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">「夠了，閉嘴，下次注意。」</span>
                  </div>
          
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">艾許</strong>很快地離開了，她似乎在找什麼東西。
                  </p>
          
                  <p className="pl-6 sm:pl-7">
                    之後，<strong className="font-bold italic">瑪拉</strong>又在走廊遇見
                    <strong className="font-bold italic">伊里斯</strong>。
                  </p>
          
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">Iris</strong>自然也目睹了這一切。
                  </p>
          
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「<strong className="font-bold italic">艾許</strong>最近的狀況不太好，你別放在心上。」
                    </span>
                  </div>
          
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name1}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">「妳好像很了解她。」</span>
                  </div>
          
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「畢竟她也住了一段時間。」
                    </span>
                  </div>
          
                  <p className="pl-6 sm:pl-7 italic">
                    （但這是個謊言……<strong className="font-bold italic">Ash</strong>
                    其實是在今天下午 4 點多才到旅店的……）
                  </p>
          
                  <p className="pl-6 sm:pl-7">
                    就在兩人交談之際，<strong className="font-bold italic">瑪拉</strong>
                    無意間瞥見腳邊多了一個{' '}
                    <strong
                      onClick={() => processCommand('inspect_pa')}
                      className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                        isDark
                          ? 'text-[#fef08a] hover:text-[#fffbeb]'
                          : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                      }`}
                      title="可調查物件：點擊或輸入 inspect_pa"
                    >
                      鎖頭（Padlock）
                    </strong>
                    。
                  </p>
          
                  <p className="pl-6 sm:pl-7">
                    她並沒有聲張，只是不動聲色地彎腰將鎖頭撿起。
                  </p>
          
                  <p className="pl-6 sm:pl-7">
                    隨後，兩人便一同前往了{' '}
                    <strong className="font-bold italic">食堂（Cafeteria）</strong>。
                  </p>
                </div>
          
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}

      {/* VIEW: 04_CA_34 Story Document View */}
      {currentView === 'doc_04_ca_34' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
    
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    04_CA_34
                  </span>
                </div>
    
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name4}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「哈囉，衣服女士！你也來覓食的嗎？」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「別把所有人都想得跟你一樣，<strong className="font-bold italic">小盧</strong>」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「 是 <strong className="font-bold italic">Iris</strong> 剛剛跟我說要吃晚餐了。」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name4}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「原來如此！」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「今天吃什麼？」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name4}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「吃火鍋！我剛剛在桌上看到了，看起來超好吃的。」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「一般般吧……我們等一下其他人吧」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name4}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「好的，衣服女士」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「懶得糾正你了……」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">伊芙</strong>不再理會，只是默默地找了把椅子，在{' '}
                    <strong
                      onClick={() => processCommand('inspect_di')}
                      className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                        isDark
                          ? 'text-[#fef08a] hover:text-[#fffbeb]'
                          : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                      }`}
                      title="可調查物件：點擊或輸入 inspect_di"
                    >
                      餐桌（<em>Dining Table</em>）
                    </strong>{' '}
                    旁坐下。
                  </p>
                </div>
    
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}

      {/* VIEW: 05_CA_1345 Story Document View */}
            {currentView === 'doc_05_ca_1345' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter Envelope Box (與 README 相同外觀的信件框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Postage / Stamp Accent */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">05_CA_1345</span>
            </div>
      
            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5">
              {/* 旁白 1 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                看見<strong className="font-bold italic">伊里斯</strong>和<strong className="font-bold italic">瑪拉</strong>走進<strong className="font-bold italic">食堂（Cafeteria）</strong>，<strong className="font-bold italic">Lumi</strong> 立刻熱情地迎上前招呼，而坐在一旁的 <strong className="font-bold italic">Eve</strong> 則是一副對什麼都提不起勁的模樣。
              </p>
      
              {/* 對話 1 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「哈囉~ <strong className="font-bold italic">Iris</strong> 女士！我跟 <strong className="font-bold italic">Eve</strong> 一早就到啦！」
                </span>
              </div>
      
              {/* 對話 2 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「今天的晚餐看起來超好吃呢！ㄟ…這位是？」
                </span>
              </div>
      
              {/* 對話 3 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「她叫 <strong className="font-bold italic">Mara</strong> ，是剛剛才到的旅客。」
                </span>
              </div>
      
              {/* 對話 4 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「喔喔！我好久沒有跟這麼多人一起吃飯了。」
                </span>
              </div>
      
              {/* 對話 5 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「怎麼說？你平常沒朋友？」
                </span>
              </div>
      
      
              {/* 對話 6 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「在家的時候，我都一個人……」
                </span>
              </div>
      
              {/* 對話 7 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「答非所問……」
                </span>
              </div>
      
              {/* 對話 8 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「一個人？為什麼？」
                </span>
              </div>
      
              {/* 對話 9 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「我不知道。爸爸媽媽都不會回來，只會給我錢，讓我可以買東西。」
                </span>
              </div>
      
              {/* 對話 10 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「這樣啊……」
                </span>
              </div>
      
              {/* 旁白 3 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                食堂內陷入短暫的沉默。
              </p>
      
              {/* 對話 11 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「哎呀～！忘掉我說的吧！我講了那麼多自己的事，你們要不要也分享一下？」
                </span>
              </div>
      
              {/* 旁白 4 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                空氣中又是一陣沉默。
              </p>
      
              {/* 對話 12 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「要不你來說吧，<strong className="font-bold italic">瑪拉</strong>？你剛剛一句話都沒說。」
                </span>
              </div>
      
              {/* 對話 13 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「我不記得任何來到這裡以前的事。」
                </span>
              </div>
      
              {/* 對話 14 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「太扯了吧。不想說就不想說，何必撒謊？」
                </span>
              </div>
      
              {/* 對話 15 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「我沒有……」
                </span>
              </div>
      
              {/* 對話 16 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「換個話題吧！我平常喜歡畫畫。你們呢？」
                </span>
              </div>
      
              {/* 對話 17 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「我喜歡自己做音樂。」
                </span>
              </div>
      
              {/* 對話 18 */}
              <div className="pt-1 flex items-start gap-1">
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  「哦！那也太厲害了！」
                </span>
              </div>
      
              {/* 旁白 5 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                接下來的時間裡，<strong className="font-bold italic">盧米</strong>分享了許多這三週在旅店內發生的大小趣事，<strong className="font-bold italic">伊芙</strong>在旁不時吐槽，而<strong className="font-bold italic">伊里斯</strong>則始終留意著在場每個人的狀況。
              </p>
      
              {/* 旁白 6 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                晚餐結束後，<strong className="font-bold italic">瑪拉</strong>沒有留下來閒聊，便起身離開食堂，回到了自己的房間。
              </p>
      
              {/* 旁白 7 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                不久之後，其他人也陸續回到自己的房間。
              </p>
               {/* 旁白 8 */}
              <p className="pl-4 sm:pl-6 opacity-90">
                (除了 Iris... 她去哪裡了呢？)
              </p>
      
             {/* 對話 19 (僅框起 name 6 苡萱醬) */}
              <div className="pt-4 flex items-start gap-1">
                <span className="shrink-0">（</span>
                <span className={`shrink-0 font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name6}
                </span>
                <span className="shrink-0">：</span>
                <span className="flex-1 min-w-0">
                  你知道 <strong className="font-bold italic">name</strong> 也可以用來取編號角色的名字嗎？ 例如：{' '}
                  <span
                        className={`inline-block px-2 py-0.5 mx-1 border-2 font-bold ${
                          isDark ? 'border-white' : 'border-black'
                        }`}
                      >
                    name 6 苡萱醬
                  </span>{' '}
                  (❁´◡`❁)）
                </span>
              </div>
            </div>
            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

       {/* VIEW: 05_301_2 Story Document View */}
            {currentView === 'doc_05_301_2' && (
                  <div
                    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="w-full flex justify-start mb-4">
                      <button
                        type="button"
                        onClick={handleBack}
                        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                          isDark
                            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                            : 'border-black hover:bg-black hover:text-white bg-white text-black'
                        }`}
                        title="返回 (Esc)"
                      >
                        [ ◄ 返回 ]
                      </button>
                    </div>
          
                    <div
                      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                        isDark ? 'border-white bg-black' : 'border-black bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between border-b pb-4 mb-6">
                        <span className="text-xl sm:text-2xl font-bold tracking-wider">
                          05_301_2
                        </span>
                      </div>
          
                      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                        <p className="pl-6 sm:pl-7">
                          過了十幾分鐘後，<strong className="font-bold italic">Ash</strong> 在<strong className="font-bold italic">三樓走廊（3Hall）</strong>找到了鑰匙，便直接回到了 <strong className="font-bold italic">301 號房</strong>。
                        </p>
          
                        <p className="pl-6 sm:pl-7">
                          房間裡的每樣東西都透著惡意——被砸爛的書桌、撕得破爛的校服。
                        </p>
          
                        <p className="pl-6 sm:pl-7">
                          那真是一段黑暗的時光……
                        </p>
          
                        <p className="pl-6 sm:pl-7">
                          <strong className="font-bold italic">Ash</strong> 只覺得糟透了。雖然早上早就看過這副景象，當時他好像還順手揣了一個鎖頭，準備去找 <strong className="font-bold italic">Iris</strong> 對峙來著……
                        </p>
          
                        <div className="flex items-start">
                          <span
                            className={`shrink-0 whitespace-nowrap font-bold ${
                              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                            }`}
                          >
                            {name2}
                          </span>
                          <span className="shrink-0">：</span>
                          <span className="min-w-0 flex-1">
                            「該死……他們全部都該死……」
                          </span>
                        </div>
          
                        <p className="pl-6 sm:pl-7">
                          就在這時，<strong className="font-bold italic">Ash</strong> 的肚子不合時宜地叫了起來。
                        </p>
          
                        <p className="pl-6 sm:pl-7">
                          於是，他轉身下樓往 <strong className="font-bold italic">食堂（Cafeteria）</strong>走去。
                        </p>
                      </div>
          
                      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                        <span>END OF LETTER</span>
                      </div>
                    </div>
                  </div>
                )}

       {/* VIEW: 06_103_1 Story Document View */}
          {currentView === 'doc_06_103_1' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                06_103_1
              </span>
            </div>

            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">瑪拉</strong>回到房間後，很快就進入了夢鄉。
              </p>

              <p className="pl-6 sm:pl-7">
                在夢裡，她發現自己正站在旅館的<strong className="font-bold italic">大廳（Lobby）</strong>中央。她低頭看著自己的雙手，卻感到一陣強烈的違和感。
              </p>

              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「我還在旅館……但是，這不是我？這是誰的身體……？」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                櫃檯後方傳來一道平靜的聲音。
              </p>

              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「歡迎光臨，有什麼需要幫助的嗎？」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">瑪拉</strong>雖然滿腹疑惑，但身體卻像是順應著某種直覺，自然地開口回答。
              </p>

              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「我是來入住的。」
                </span>
              </div>

              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「好的，請稍等，我先幫你辦理入住。」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">Iris</strong> 熟練地操作了一會兒，隨即遞出一把鑰匙。
              </p>

              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「這是 <strong className="font-bold italic">301 房間</strong> 的鑰匙，裡面有乾淨的衣服可以更換哦。對了，晚間七點會在二樓 <strong className="font-bold italic">食堂（Cafeteria）</strong>用晚餐，客人到時候可以過來，是本店免費提供的。」
                </span>
              </div>

              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「好的，謝謝。」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                話音剛落，眼前的景象忽然一陣劇烈模糊，耳邊好似傳來了爭吵的聲音——
              </p>

              <p className="pl-6 sm:pl-7">
                那聲音聽起來像是 <strong className="font-bold italic">Iris</strong> 跟……我？
              </p>

              <p className="pl-6 sm:pl-7">
                不對……應該說是跟 <strong className="font-bold italic">Ash</strong>。
              </p>

              <p className="pl-6 sm:pl-7">
                (
                <span
                  className={`select-text ${
                    isDark ? 'text-black' : 'text-white'
                  }`}
                >
                  <strong className="font-bold italic">彤彤醬</strong>：偷偷提示你 這件事情發生在... 01_XX_XX
                </span>
                )
              </p>

             <p className="pl-6 sm:pl-7">
                <span
                  className={`select-text ${
                    isDark ? 'text-black' : 'text-white'
                  }`}
                >
                  <strong className="font-bold italic">之後 Mara 會一直在這間房間裡作夢到11哦 ( ⓛ ω ⓛ *) </strong>
                </span>
              </p>
            </div>

            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 06_CA_2 Story Document View */}
          {currentView === 'doc_06_ca_2' && (
          <div
            className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex justify-start mb-4">
              <button
                type="button"
                onClick={handleBack}
                className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                  isDark
                    ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                    : 'border-black hover:bg-black hover:text-white bg-white text-black'
                }`}
                title="返回 (Esc)"
              >
                [ ◄ 返回 ]
              </button>
            </div>
  
            <div
              className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                isDark ? 'border-white bg-black' : 'border-black bg-white'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="text-xl sm:text-2xl font-bold tracking-wider">
                  06_CA_2
                </span>
              </div>
  
              <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                <p className="pl-6 sm:pl-7">
                  食堂桌上的火鍋與餐盤早已被收拾乾淨了——應該是 <strong className="font-bold italic">Iris</strong> 收拾的吧？
                </p>
  
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name2}
                  </span>
                  <span className="shrink-0 font-bold">：</span>
                  <span className="min-w-0 flex-1">
                    「該死……晚餐呢？不準時就沒飯吃是吧？老子不吃了！」
                  </span>
                </div>
  
                <p className="pl-6 sm:pl-7">
                  話剛說完，肚子卻不爭氣地叫了起來……
                </p>
  
                <div className="flex items-start">
                  <span
                    className={`shrink-0 whitespace-nowrap font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name2}
                  </span>
                  <span className="shrink-0 font-bold">：</span>
                  <span className="min-w-0 flex-1">
                    「X的……<strong className="font-bold italic">Iris</strong> 的房間在哪裡來著……好像是 <strong className="font-bold italic">102 房間</strong>」
                  </span>
                </div>
              </div>
  
              <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                <span>END OF LETTER</span>
              </div>
            </div>
          </div>
        )}

      {/* VIEW: 06_204_3 Story Document View */}
            {currentView === 'doc_06_204_3' && (
              <div
                className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full flex justify-start mb-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                      isDark
                        ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                        : 'border-black hover:bg-black hover:text-white bg-white text-black'
                    }`}
                    title="返回 (Esc)"
                  >
                    [ ◄ 返回 ]
                  </button>
                </div>
      
                <div
                  className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                    isDark ? 'border-white bg-black' : 'border-black bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between border-b pb-4 mb-6">
                    <span className="text-xl sm:text-2xl font-bold tracking-wider">
                      06_204_3
                    </span>
                  </div>
      
                  <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                    <p className="pl-6 sm:pl-7">
                      <strong className="font-bold italic">伊芙</strong>回到房間後，繼續畫著旅店的室內空間草圖。但畫著畫著，她忽然發現自己少畫了一個地方——那就是 <strong className="font-bold italic">頂樓（Top）</strong>。
                    </p>
      
                    <p className="pl-6 sm:pl-7">
                      雖然一般不會有人去到那裡，但作為一個負責任的設計師，加上 <strong className="font-bold italic">Iris</strong> 給的費用並不少，<strong className="font-bold italic">伊芙</strong>還是決定把 <strong className="font-bold italic">頂樓</strong> 也一併重新規劃整修。
                    </p>
      
                    <p className="pl-6 sm:pl-7">
                      她看了看窗外一直未停下的暴雨，以及已經轉到 8:40 的時鐘，感覺時間尚早，正好可以上去看一看。
                    </p>
      
                    <p className="pl-6 sm:pl-7">
                      於是，她決定先前往 <strong className="font-bold italic">Iris</strong> 的房間，詢問能不能去 <strong className="font-bold italic">頂樓</strong>。
                    </p>
                  </div>
      
                  <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                    <span>END OF LETTER</span>
                  </div>
                </div>
              </div>
            )}

      {/* VIEW: 06_205_4 Story Document View */}
      {currentView === 'doc_06_205_4' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
    
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    06_205_4
                  </span>
                </div>
    
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">Lumi</strong> 一回到房間就躺在床上睡著了——畢竟她還只是個 13 歲的孩子，正是長身體的時候。
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    (之後 07~10 話，<strong className="font-bold italic">Lumi</strong> 會一直在房間中 XDD)
                  </p>
                </div>
    
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}

        {/* VIEW: 06_TO_5 Story Document View */}
              {currentView === 'doc_06_to_5' && (
                <div
                  className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-full flex justify-start mb-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                        isDark
                          ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                          : 'border-black hover:bg-black hover:text-white bg-white text-black'
                      }`}
                      title="返回 (Esc)"
                    >
                      [ ◄ 返回 ]
                    </button>
                  </div>
        
                  <div
                    className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                      isDark ? 'border-white bg-black' : 'border-black bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b pb-4 mb-6">
                      <span className="text-xl sm:text-2xl font-bold tracking-wider">
                        06_TO_5
                      </span>
                    </div>
        
                    <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                      <p className="pl-6 sm:pl-7">
                        <strong className="font-bold italic">Iris</strong> 到了 <strong className="font-bold italic">頂樓（Top）</strong>。
                      </p>
        
                      <p className="pl-6 sm:pl-7">
                        她看著眼前的滂沱暴雨和角落裡的處藏室。
                      </p>
        
                      <div className="flex items-start">
                        <span
                          className={`shrink-0 whitespace-nowrap font-bold ${
                            isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                          }`}
                        >
                          {name5}
                        </span>
                        <span className="shrink-0 font-bold">：</span>
                        <span className="min-w-0 flex-1">
                          「應該是這裡吧？……我不會再讓這件事情發生了。」
                        </span>
                      </div>
        
                      <p className="pl-6 sm:pl-7">
                        <strong className="font-bold italic">Iris</strong> 沒有繼續逗留，轉身鎖上了唯一通往 <strong className="font-bold italic">頂樓</strong> 的大門，隨後便回到了自己的房間。
                      </p>
                    </div>
        
                    <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                      <span>END OF LETTER</span>
                    </div>
                  </div>
                </div>
              )}
      
       {/* VIEW: 07_103_1 Story Document View */}
          {currentView === 'doc_07_103_1' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
    
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    07_103_1
                  </span>
                </div>
    
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                  <p className="pl-6 sm:pl-7">
                    一陣恍惚後，<strong className="font-bold italic">瑪拉</strong>進入了一個房間。
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    他摸了摸口袋，裡面有一個鎖頭，跟自己之前撿到的那枚一模一樣——
                    <br />
                    只不過這時他才發現，鎖身上刻著一句話：
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">"You don't deserve this."</strong>
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name1}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「……」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    之後他又在身上搜了搜，找到了一張{' '}
                    <strong
                      onClick={() => processCommand('inspect_st')}
                      className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                        isDark
                          ? 'text-[#fef08a] hover:text-[#fffbeb]'
                          : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                      }`}
                      title="可調查物件：點擊或輸入 inspect_st"
                    >
                      學生證（<em>Student ID</em>）
                    </strong>
                    。
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name1}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「<strong className="font-bold italic">艾許</strong>還是小孩？不會吧……好吧，難怪他那麼……叛逆。」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    走出房門，他迎面撞上了某個人。
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name1}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「走路不看路，到底在做什麼？」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    等等……眼前這個人，不就是我自己嗎？
                    <br />
                    怎麼會……我怎麼說出了當初<strong className="font-bold italic">艾許</strong>說過的話？
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold italic ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      某人
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「我——」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name1}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「夠了，閉嘴，下次注意。」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">瑪拉</strong>匆匆轉身離開。
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name1}
                    </span>
                    <span className="shrink-0">：</span>
                    <span className="min-w-0 flex-1">
                      「這到底是怎麼回事……」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">瑪拉</strong>聽到某個房間傳來音樂……
                  </p>
                </div>
    
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}

      {/* VIEW: 07_102_235 Story Document View */}
            {currentView === 'doc_07_102_235' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
    
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    07_102_235
                  </span>
                </div>
    
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「<strong className="font-bold italic">Ash</strong>？大晚上看到你，我也真是倒楣……」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">Ash</strong> 因為太餓，懶得理會 <strong className="font-bold italic">Eve</strong> 的嘴砲，轉身便砸起了 <strong className="font-bold italic">102 的房門</strong>。
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    不久，<strong className="font-bold italic">Iris</strong> 便開了門，兩人隨即走進了 <strong className="font-bold italic">102 房間</strong>。
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「晚安 <strong className="font-bold italic">Ash</strong>，你是來問晚餐的吧？坐吧～你的晚餐在這裡，我也……」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    說到一半，<strong className="font-bold italic">Iris</strong> 這才發現站在 <strong className="font-bold italic">Ash</strong> 身後的 <strong className="font-bold italic">Eve</strong>。
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「晚安，<strong className="font-bold italic">Eve</strong> 女士，有什麼需要我協助的嗎？」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「有的，<strong className="font-bold italic">Iris</strong>。請問現在樓頂是否方便讓我前往？」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「這……外面雨勢太大，樓頂並沒有遮蔽的地方，現在上去或許不太妥當。」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「<strong className="font-bold italic">Iris</strong>，妳不會是不想讓我去吧？難道上面有什麼秘密不成？」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    空氣陷入一陣沉默。
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「我開玩笑的，別這麼緊張。我也不急於這一時，等雨停我再去吧。」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「謝謝 <strong className="font-bold italic">Eve</strong> 女士的體諒。上面自然是沒有什麼秘密，只是為了確保客人的安全。」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name3}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「好啦！那我先去其他地方轉轉，我還沒仔仔細細地逛過旅店呢。」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「<strong className="font-bold italic">Eve</strong> 女士請便。」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    說完，<strong className="font-bold italic">Eve</strong> 便轉身離開了。
                  </p>
                </div>
    
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}

      {/* VIEW: 07_205_4 Story Document View */}
      {currentView === 'doc_07_205_4' && (
              <div
                className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full flex justify-start mb-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                      isDark
                        ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                        : 'border-black hover:bg-black hover:text-white bg-white text-black'
                    }`}
                    title="返回 (Esc)"
                  >
                    [ ◄ 返回 ]
                  </button>
                </div>
      
                <div
                  className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                    isDark ? 'border-white bg-black' : 'border-black bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between border-b pb-4 mb-6">
                    <span className="text-xl sm:text-2xl font-bold tracking-wider">
                      07_205_4
                    </span>
                  </div>
      
                  <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                    <p className="pl-6 sm:pl-7">
                      窗外的暴雨用力拍打在 <strong className="font-bold italic">205 號房</strong> 的玻璃上，卻絲毫無法吵醒早已熟睡的<strong className="font-bold italic">盧咪</strong>。
                    </p>
      
                    <p className="pl-6 sm:pl-7">
                      在 <strong className="font-bold italic">Lumi</strong> 的夢裡，她正在星空中快樂地飛翔，時不時會漂來一些彩色雲朵、<strong className="font-bold italic">Iris</strong> 女士、同學、父母，還有....一個{' '}
                      <strong
                        onClick={() => processCommand('inspect_co')}
                        className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                          isDark
                            ? 'text-[#fef08a] hover:text-[#fffbeb]'
                            : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                        }`}
                        title="可調查物件：點擊或輸入 inspect_co"
                      >
                        保險箱（<em className="font-bold italic">Coffer</em>）
                      </strong>
                    </p>
      
                    <div className="flex items-start">
                      <span
                        className={`shrink-0 whitespace-nowrap font-bold ${
                          isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                        }`}
                      >
                        {name4}
                      </span>
                      <span className="shrink-0 font-bold">：</span>
                      <span className="min-w-0 flex-1">
                        「嗯？這是什麼？」
                      </span>
                    </div>
      
                    <p className="pl-6 sm:pl-7">
                      <strong className="font-bold italic">盧米</strong>試著開了開，但沒成功。
                    </p>
      
                    <p className="pl-6 sm:pl-7">
                      保險箱的螢幕亮著，上面只有一排空白的格子。
                    </p>
      
                    <div className="flex items-start">
                      <span
                        className={`shrink-0 whitespace-nowrap font-bold ${
                          isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                        }`}
                      >
                        {name4}
                      </span>
                      <span className="shrink-0 font-bold">：</span>
                      <span className="min-w-0 flex-1">
                        「這個格式……是日期？還是時間？不對，兩個都有。」
                      </span>
                    </div>
      
                    <div className="flex items-start">
                      <span
                        className={`shrink-0 whitespace-nowrap font-bold ${
                          isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                        }`}
                      >
                        {name4}
                      </span>
                      <span className="shrink-0 font-bold">：</span>
                      <span className="min-w-0 flex-1">
                        「好像在哪裡看過一串數字，只是……不長這樣。」
                      </span>
                    </div>
                  </div>
      
                  <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                    <span>END OF LETTER</span>
                  </div>
                </div>
              </div>
            )}

      {/* VIEW: 08_103_1 Story Document View */}
        {currentView === 'doc_08_103_1' && (
          <div
            className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex justify-start mb-4">
              <button
                type="button"
                onClick={handleBack}
                className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                  isDark
                    ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                    : 'border-black hover:bg-black hover:text-white bg-white text-black'
                }`}
                title="返回 (Esc)"
              >
                [ ◄ 返回 ]
              </button>
            </div>
  
            <div
              className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                isDark ? 'border-white bg-black' : 'border-black bg-white'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="text-xl sm:text-2xl font-bold tracking-wider">
                  08_103_1
                </span>
              </div>
  
              <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                <p className="pl-6 sm:pl-7">
                  <strong className="font-bold italic">瑪拉</strong>很快就找到了播著音樂的間房。
                </p>
  
                <p className="pl-6 sm:pl-7">
                  房間裡有許多設計草圖、{' '}
                  <strong
                    onClick={() => processCommand('inspect_ly')}
                    className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                      isDark
                        ? 'text-[#fef08a] hover:text-[#fffbeb]'
                        : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                    }`}
                    title="可調查物件：點擊或輸入 inspect_ly"
                  >
                    歌詞（Lyrics）
                  </strong>
                  、{' '}
                  <strong
                    onClick={() => processCommand('inspect_le')}
                    className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                      isDark
                        ? 'text-[#fef08a] hover:text-[#fffbeb]'
                        : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                    }`}
                    title="可調查物件：點擊或輸入 inspect_le"
                  >
                    信件（Letter）
                  </strong>{' '}
                  ，以及一張完整的{' '}
                  <strong
                    onClick={() => processCommand('inspect_ma')}
                    className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                      isDark
                        ? 'text-[#fef08a] hover:text-[#fffbeb]'
                        : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                    }`}
                    title="可調查物件：點擊或輸入 inspect_ma"
                  >
                    旅店平面圖（Map）
                  </strong>{' '}
                  。
                </p>
  
                <p className="pl-6 sm:pl-7">
                  設計圖上有許多奇怪的標記，但是好像並沒有對 <strong className="font-bold italic">頂樓(Top)</strong> 做設計.....
                </p>
  
                <p className="pl-6 sm:pl-7">
                  不過，旅店平面圖裡倒有一處顯得十分可疑，於是 <strong className="font-bold italic">Mara</strong> 決定前去一探究竟。
                </p>
              </div>
  
              <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                <span>END OF LETTER</span>
              </div>
            </div>
          </div>
        )}
      
      {/* VIEW: 08_102_25 Story Document View */}
      {currentView === 'doc_08_102_25' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
    
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    08_102_25
                  </span>
                </div>
    
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                  <p className="pl-6 sm:pl-7">
                    房間外隱約傳來斷斷續續的鋼琴聲……聽起來像是從<strong className="font-bold italic">大廳（Lobby）</strong>傳來的...
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「晚餐放這了，今晚吃的是火鍋。」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name2}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「你找我有什麼事？」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「沒什麼，只是想問問你要不要換間房？房裡那些陳設……」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name2}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「我的事不用你管！你也別在這裡假惺惺的——那間房，不就是當初你親手幫我挑的嗎？」
                    </span>
                  </div>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「我……」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">Iris</strong> 的太陽穴忽然傳來一陣撕裂般的劇痛——
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    與此同時，外頭的鋼琴聲也戛然而止……
                  </p>
    
                  <div className="flex items-start">
                    <span
                      className={`shrink-0 whitespace-nowrap font-bold ${
                        isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                      }`}
                    >
                      {name5}
                    </span>
                    <span className="shrink-0 font-bold">：</span>
                    <span className="min-w-0 flex-1">
                      「好吧……那你記得把窗戶關好，外頭下著大雨，早點回去睡個好覺……」
                    </span>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    話音剛落，<strong className="font-bold italic">Ash</strong> 便頭也不回地轉身離開了 <strong className="font-bold italic">102 號房</strong>。
                  </p>
                </div>
    
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}
      
       {/* VIEW: 08_lo_3 Story Document View */}
              {currentView === 'doc_08_lo_3' && (
                <div
                  className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-full flex justify-start mb-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                        isDark
                          ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                          : 'border-black hover:bg-black hover:text-white bg-white text-black'
                      }`}
                      title="返回 (Esc)"
                    >
                      [ ◄ 返回 ]
                    </button>
                  </div>
        
                  <div
                    className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                      isDark ? 'border-white bg-black' : 'border-black bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b pb-4 mb-6">
                      <span className="text-xl sm:text-2xl font-bold tracking-wider">
                        08_LO_3
                      </span>
                    </div>
        
                    <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                      <p className="pl-6 sm:pl-7">
                        <strong className="font-bold italic">Eve</strong> 注意到了<strong className="font-bold italic">大廳（Lobby）</strong>角落那架鋼琴，以及琴架上的樂譜。
                      </p>
        
                      <p className="pl-6 sm:pl-7">
                        她鬼使神差地將手覆上琴鍵。
                      </p>
        
                      <p className="pl-6 sm:pl-7">
                        天知道她究竟有多久沒碰過鋼琴了，然而就在指尖落下的那一瞬，塵封的記憶彷彿被悄然喚醒，她順著本能，緩緩彈奏出了譜面上的<strong className="font-bold italic">《小星星》</strong>。
                      </p>
        
                      <p className="pl-6 sm:pl-7">
                        直到最後一個音符消散，她才緩緩起身，走回 <strong className="font-bold italic">204 號房</strong>。
                      </p>
                    </div>
        
                    <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                      <span>END OF LETTER</span>
                    </div>
                  </div>
                </div>
              )}
      
       {/* VIEW: 08_205_4 Story Document View */}
        {currentView === 'doc_08_205_4' && (
                <div
                  className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-full flex justify-start mb-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                        isDark
                          ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                          : 'border-black hover:bg-black hover:text-white bg-white text-black'
                      }`}
                      title="返回 (Esc)"
                    >
                      [ ◄ 返回 ]
                    </button>
                  </div>
        
                  <div
                    className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                      isDark ? 'border-white bg-black' : 'border-black bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b pb-4 mb-6">
                      <span className="text-xl sm:text-2xl font-bold tracking-wider">
                        08_205_4
                      </span>
                    </div>
        
                    <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                      <div className="flex items-start">
                        <span
                          className={`shrink-0 whitespace-nowrap font-bold ${
                            isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                          }`}
                        >
                          {name4}
                        </span>
                        <span className="shrink-0 font-bold">：</span>
                        <span className="min-w-0 flex-1">
                          「啊不想了…不重要….」
                        </span>
                      </div>
        
                      <p className="pl-6 sm:pl-7">
                        <strong className="font-bold italic">盧米</strong>又繼續在夜空中飛翔 ~~
                      </p>
        
                      <p className="pl-6 sm:pl-7">
                        o(*////▽////*)q
                      </p>
                    </div>
        
                    <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                      <span>END OF LETTER</span>
                    </div>
                  </div>
                </div>
              )}

      {/* VIEW: 09_103_1 Story Document View */}
      {currentView === 'doc_09_103_1' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                09_103_1
              </span>
            </div>
      
            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              <p>
                我推開了房門——
                <br />
                映入眼簾的，竟然是一間寬敞得有些空曠的……<strong><em>病房</em></strong>。
              </p>

              <p>
                空氣裡瀰漫著淡淡的消毒水味.... 說也奇怪，眼前的這一切非但沒有讓我感到陌生，反而有種說不出的熟悉感，就好像……我曾經在這裡長年生活過一樣。
              </p>
              
              <p>
                突然間，病房的模樣變成了一個屋頂
              </p>
              <p>
                這是…？
              </p>
              <p>
                雨下在身上，瑪拉正要環顧四周，結果腳一滑…往後…
              </p>

              <p className="pt-2 opacity-90">
                一陣天旋地轉的眩暈襲來——
              </p>
            </div>
      
            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 09_TO_2 Story Document View */}
      {currentView === 'doc_09_to_2' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                09_TO_2
              </span>
            </div>

            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-4">
              <p className="pl-6 sm:pl-7">
                我沒有回到房間，而是穿過空無一人的三樓走廊。
              </p>

              <p className="pl-6 sm:pl-7">
                通往上層的階梯隱沒在濃重的陰影裡。
              </p>

              <p className="pl-6 sm:pl-7">
                我沒有猶豫，拖著沉重的步伐一步步踏了上去。
              </p>

              <p className="pl-6 sm:pl-7">
                通往<strong className="font-bold italic">頂樓（TOP）</strong>的鐵門被鎖住了。
              </p>

              {/* Speaker 2 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「該死……」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                我煩躁地用力推了幾下，正準備放棄轉身時——
              </p>

              <p className="pl-6 sm:pl-7 font-bold tracking-widest">
                喀——
              </p>

              <p className="pl-6 sm:pl-7">
                那枚生鏽的鎖頭硬生生被我撞斷，我也順勢踏上了<strong className="font-bold italic">頂樓</strong>。
              </p>

              <p className="pl-6 sm:pl-7">
                狂風夾雜著刺骨的冰雨迎面撲來，<strong className="font-bold italic">頂樓</strong>邊緣只有一圈生鏽的矮欄杆，在閃電下泛著冷光。
              </p>

              {/* Speaker 2 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「這裡怎麼會有儲藏室？這樣不會受潮嗎？」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                好奇心驅使我走近，伸手推開了儲藏室的門。
              </p>

              {/* Speaker 2 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「……」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                畫滿刮痕的舊課桌椅。
              </p>

              <p className="pl-6 sm:pl-7">
                那股潮濕、帶著鐵鏽味的氣息，一下子全湧了上來。
              </p>

              {/* Speaker 2 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「為什麼……」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                砸在身上的雨水，此刻只剩下徹骨的寒冷。
              </p>

              <p className="pl-6 sm:pl-7">
                耳邊突然傳來無數刺耳的嘻笑聲。
              </p>

              {/* Speaker 2 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「不……不、不，不！滾！都給我滾！！」
                </span>
              </div>

              <p className="pl-6 sm:pl-7">
                不管我喊得多大聲、哭得多慘，樓下的住戶都像是沒聽見一樣。
              </p>

              <p className="pl-6 sm:pl-7">
                而我，也沒力氣去管他們了。
              </p>

              <p className="pl-6 sm:pl-7">
                雙腿一軟，我摔坐在積水的地上。
              </p>

              <p className="pl-6 sm:pl-7">
                這一摔，剛好讓幻影與現實重疊。
              </p>

              {/* Speaker 2 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「不……」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                帶頭的女人掛著微笑，朝我一步步靠近。
              </p>

              <p className="pl-6 sm:pl-7">
                冷風把我的衣服吹得獵獵作響，但胸口那股壓抑了多年的怒火與絕望，比任何時候都要滾燙。
              </p>

              {/* Speaker 2 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「……我受夠了。」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                我想站起來，雨水卻把地面浸得濕滑無比。
              </p>

              <p className="pl-6 sm:pl-7">
                腳下一打滑，整個人又一次往後倒去——
                <br />
                背後，是那圈生鏽的矮欄杆，和欄杆外面，深不見底的漆黑。
              </p>

              <p className="pl-6 sm:pl-7 pt-3 font-bold tracking-widest">
                碰——
              </p>
            </div>

            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
      
      {/* VIEW: 09_204_3 Story Document View */}
      {currentView === 'doc_09_204_3' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                09_204_3
              </span>
            </div>
      
            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              <p>
                迷迷糊糊回到房間後，<strong><em>《小星星》</em></strong>的旋律仍在腦海迴盪，喚起了她對過往與初戀的記憶。
              </p>

              <p className="pt-2 opacity-85">
                她躺上冰冷的床，在悲傷中緩緩睡去。
              </p>
            </div>
      
            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 09_205_4 Story Document View */}
      {currentView === 'doc_09_205_4' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                09_205_4
              </span>
            </div>
      
            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              <p>
                熟睡的<strong><em>盧咪</em></strong>依然沒有醒來的跡象，只是無意識地翻了個身、拉了拉被角，便又沉沉地睡了過去。
              </p>
            </div>
      
            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 09_102_5 Story Document View */}
      {currentView === 'doc_09_102_5' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                09_102_5
              </span>
            </div>

            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              {/* Speaker 5 Dialogue */}
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「應該不會再發生了吧……我做了防護、也提醒過了……不會再發生的，不會了……」
                </span>
              </div>

              {/* Narration */}
              <p className="pl-6 sm:pl-7">
                望著窗外的傾盆暴雨，<strong className="font-bold italic">Iris</strong> 提心吊膽地上了床，滿懷擔憂地沉沉睡去。
              </p>

              {/* Inner Monologue / Parenthetical Whisper */}
              <p className="pl-6 sm:pl-7 pt-2 opacity-75">
                <strong className="font-bold italic">
                  （隱約好像聽見有什麼重物墜落……或許只是風吹斷了樹枝吧）
                </strong>
              </p>
            </div>

            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
      {/* VIEW: 10_204_3 Story Document View */}
      {currentView === 'doc_10_204_3' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                10_204_3
              </span>
            </div>
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">伊芙</strong>還沉浸在睡眠中~
              </p>
            </div>
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
      
      {/* VIEW: 10_205_4 Story Document View */}
      {currentView === 'doc_10_205_4' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                10_205_4
              </span>
            </div>
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              <p className="pl-6 sm:pl-7">
                <strong className="font-bold">盧米</strong>睜開眼，深了個懶腰。
              </p>
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「我感覺自己做了個有趣的夢呢！！但我每次醒來都會忘記...QQ」
                </span>
              </div>
              <p className="pl-6 sm:pl-7">
                邊抱怨著，肚子傳來咕嚕嚕的叫聲。
              </p>
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「不知道其他人醒沒...先去<strong className="font-bold">食堂（<span className="italic">Cafeteria</span>）</strong>看看有沒有能吃的東西。」
                </span>
              </div>
              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">Lumi</strong>
                蹦蹦跳跳地拋下棉被，直直前往<strong className="font-bold">食堂（<span className="italic">Cafeteria</span>）</strong>。
              </p>
              <p className="pl-6 sm:pl-7">
                （   <span className={isDark ? 'text-black' : 'text-white'}> <strong className="font-bold">彤彤醬</strong>：嘿嘿~ 我又來提示了www 在這一話所有人都在房間裡....除了<strong className="font-bold italic">Ash</strong>…. </span> ）
                <br />
                <span className={isDark ? 'text-black' : 'text-white'}>11_CA_45</span>
              </p>
            </div>
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
      
      {/* VIEW: 10_102_5 Story Document View */}
      {currentView === 'doc_10_102_5' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                10_102_5
              </span>
            </div>
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">Iris</strong> 睜開眼，看著窗外的大雨好像有什麼心事。
              </p>
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「一切都會好的...」</span>
              </div>
              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">Iris</strong>
                起身將被子摺好後，前往了食堂（Cafeteria）。
              </p>
            </div>
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
      {/* VIEW: 10_103_1 Story Document View */}
      {currentView === 'doc_10_103_1' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                10_103_1
              </span>
            </div>
      
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-loose text-xs sm:text-sm space-y-5">
              <p className="pl-6 sm:pl-7">
                一睜開眼，<strong className="font-bold italic">瑪拉</strong>
                發現自己在一個儲藏室裡，借著門板上方那排狹窄{' '}
                <strong
                  onClick={() => processCommand('inspect_wi')}
                  className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_wi"
                >
                  氣窗（Window）
                </strong>{' '}
                透進來的微弱光線，<strong className="font-bold italic">瑪拉</strong>
                迅速掃視了一圈這間位於走廊盡頭的小儲藏室。
              </p>
              <p className="pl-6 sm:pl-7">
                瑪拉大口喘著粗氣，明顯還未從剛才平復。
              </p>
            
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「還沒醒嗎…？」</span>
              </div>
      
              <p className="pl-6 sm:pl-7">
                空間比想像中還要狹窄，空氣裡瀰漫著陳年木頭、粉筆灰與過期清潔劑混雜的悶熱氣味。
              </p>
      
              <p className="pl-6 sm:pl-7">
                靠牆的角落裡，幾張缺了角、或是桌面刻滿塗鴉的{' '}
                <strong
                  onClick={() => processCommand('inspect_de')}
                  className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_de"
                >
                  廢棄課桌椅（Desk）
                </strong>{' '}
                層層疊疊地堆成一座小山，表面積了一層厚厚的灰，看起來已經很久沒人動過。另一側的牆邊則散落著幾把早已開花的舊掃把、生鏽的鐵製畚斗，還有幾個疊在一起的紅色塑膠水桶，旁邊還塞著幾箱蒙塵的{' '}
                <strong
                  onClick={() => processCommand('inspect_po')}
                  className={`inline-block font-bold italic cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_po"
                >
                  舊海報（Poster）
                </strong> 與雜物。
              </p>
      
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「這是哪……？」</span>
              </div>
      
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「有人嗎……？」</span>
              </div>
      
              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">瑪拉</strong>
                嘗試開門，但門被鎖著，外面也沒有人回應。
              </p>
      
              <p className="pl-6 sm:pl-7">
                光線在昏暗的室內切出一道斜影，細小的灰塵在光束裡無聲地浮動。
              </p>
      
              <p className="pl-6 sm:pl-7">
                除了這些被學校遺忘的淘汰品之外，光禿禿的水泥牆面上連個掛鉤或置物架都沒有。在這種平時根本沒人會進來的雜物間裡，要找到備用鑰匙的機率恐怕微乎其微。
              </p>
      
              <p className="pl-6 sm:pl-7">
                頭頂感覺有什麼涼涼的，像是液體……我伸手摸過去，是血。
              </p>
      
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「怎麼回事……」</span>
              </div>
      
              <div className="flex items-start">
                <span
                  className={`shrink-0 whitespace-nowrap font-bold italic ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「還是先想辦法出去吧……」</span>
              </div>
            </div>
      
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 11_103_1 Story Document View */}
{currentView === 'doc_11_103_1' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          11_103_1
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          還沒想到怎麼出去，倒是先等來了門把轉動的聲音。
          <br />
          門把「喀噠」一聲轉動，刺眼的走廊光線瞬間灌了進來。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「是——」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          話音未落，幾道逆光的身影已經堵住了門口。為首的是個染著淺色頭髮、一臉不耐煩的男生，身旁跟著一個神情刻薄的女生；而躲在他們身後探出半張臉的，是個眼眶紅紅、抱著書本，看起來楚楚可憐的女孩。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生女人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「哎呦，我還以為我們家『大天才』已經自己開鎖出來了呢？怎麼還縮在角落啊，像隻老鼠一樣，真夠噁心的。」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          陌生男人嗤笑一聲，大搖大擺地走進來，一腳踢翻旁邊的紅色水桶。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生男人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「拜託，他要真有本事，也不會連親生爸媽都嫌丟臉不想管他，在班上活得跟過街老鼠一樣了。」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          周圍的跟班立刻爆出一陣哄笑。躲在後面的女孩輕輕拉了拉陌生男人的衣角，聲音軟糯，帶著哭腔：
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            柔弱女
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「算、算了吧……你們別這樣說他了。我知道他不是故意把我的筆記弄髒，也不是故意推我的……都是我不好，我不該靠近他的……」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          說著說著，眼淚就像斷了線的珠子一樣掉了下來。
          <br />
          陌生女人立刻心疼地回頭拍拍她的背，轉過頭時，眼神瞬間變得兇狠。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生女人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「妳就是太善良了，才會一直被這種人欺負！幹嘛替這種垃圾說話？」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">瑪拉</strong>皺緊眉頭，額角滲出的血順著臉頰滑落。
          <br />
          我根本不認識眼前這群人，更不知道他們在說什麼，但那股被人聯手栽贓、百口莫辯的窒息感，卻像毒蛇一樣死死纏住了她的心臟。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「我根本不認識你們……你們在胡說八道什麼？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生男人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「哈？你現在是想裝失憶嗎？」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          他往前逼近一步，伸手用力戳著<strong className="font-bold">瑪拉</strong>的額頭，把我推得連連後退。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生男人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「敢做不敢當啊？平時看你一副清高、不屑跟任何人說話的死樣子，背地裡卻專挑軟柿子欺負。你這種人，活著到底有什麼用？」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          柔弱女吸了吸鼻子，怯生生地看著<strong className="font-bold">瑪拉</strong>，一副鼓起很大勇氣的模樣。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            柔弱女
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「沒關係的……只要你現在跟我道個歉，我真的不會跟老師說的，你別生氣好不好……」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生女人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「道什麼歉？這種不知感恩的東西，跟他講道理根本是浪費口水！」
          </span>
        </div>

        <p className="pl-6 sm:pl-7 font-bold tracking-widest">
          「啪！」
        </p>

        <p className="pl-6 sm:pl-7">
          一記狠戾的耳光毫無預警地甩在<strong className="font-bold">瑪拉</strong>臉上，力道大得讓我耳膜嗡嗡作響，嘴角瞬間嚐到濃重的鐵鏽味。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生女人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            （厭惡地甩了甩手，像沾到了什麼髒東西）「聽見沒有？人家那麼善良不跟你計較，你還擺這張臭臉給誰看？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「我憑什麼要道歉——！」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">瑪拉</strong>剛抬起頭，腹部就挨了陌生男人一記重踢！劇痛讓我整個人蜷縮起來，膝蓋重重砸在冰冷的水泥地上，狼狽得連呼吸都困難。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生男人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「操，還敢頂嘴？」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          他一腳踩在她的肩膀上，居高臨下地冷笑。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生男人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「給我好好跪著！今天不把你這身賤骨頭打服，你還真以為自己是什麼人物了！」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          柔弱女摀住嘴巴，一臉「好可怕、好不忍心」的表情往後退了一步。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            柔弱女
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「呀……別打臉，萬一被老師發現就不好了……」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          聽見這句話，陌生男人笑得更猖狂了，甚至掏出手機，對準跪在地上的<strong className="font-bold">瑪拉</strong>：
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生男人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「放心，有分寸。來，笑一個，這張跪地求饒的帥照一定要發到全年級群組裡，讓大家好好欣賞一下我們班的『大英雄』——」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          看著那支對準自己的鏡頭，看著那幾張扭曲得意的嘴臉，還有角落裡那個低著頭、嘴角卻隱約勾起一絲得逞笑意的女孩——
          <br />
          <strong className="font-bold">瑪拉</strong>的瞳孔猛地一縮。心底那股不屬於我、卻積壓了太久的絕望與怒火，在這一瞬間徹底炸開！
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「……去死吧！」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          她雙手猛地撐地，在眾人還沒反應過來之前暴起，像頭被逼到絕境的野獸一樣，朝著拿手機的男人狠狠撞了過去！
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            陌生男人
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「操！你瘋了——！」</span>
        </div>

        <p className="pl-6 sm:pl-7 font-bold tracking-widest">
          「砰！」
        </p>

        <p className="pl-6 sm:pl-7">
          兩人重重撞在一起，手機飛了出去，<strong className="font-bold">儲藏室</strong>裡頓時尖叫與怒罵聲四起。<strong className="font-bold">瑪拉</strong>憑著一股近乎自毀的狠勁，死死揪住對方的衣領揮拳。混亂中，另外幾個人也紅著眼撲了上來，拳腳雨點般落在她背上與肋骨上。
          <br />
          在激烈的拉扯與推擠中，<strong className="font-bold">瑪拉</strong>腳下一滑，被人狠狠往前一推——
          <br />
          重心徹底失衡，整個人直直往後倒去。
        </p>

        <p className="pl-6 sm:pl-7 font-bold tracking-widest">
          「咚！！」
        </p>

        <p className="pl-6 sm:pl-7">
          後腦勺結結實實地撞上了身後堆疊的廢棄課桌椅桌角，尖銳的劇痛在顱內瞬間炸開，視野在這一秒徹底陷入黑暗——
        </p>

        <div className="pt-4 border-t border-dashed border-current/20" />

        <p className="pl-6 sm:pl-7 opacity-80">
          早上了……
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「那到底是什麼鬼夢……」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          就在此時，他肚子傳來了咕嚕聲……
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「……算了，還是去 <strong className="font-bold"><em>食堂（Cafeteria）</em></strong> 一趟吧。」
          </span>
        </div>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 11_204_3 Story Document View */}
{currentView === 'doc_11_204_3' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          11_204_3
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          窗外的雨聲還在淅瀝作響，房間裡光線有些昏暗。
          <br />
          <strong className="font-bold">伊芙</strong>迷迷糊糊地睜開眼睛，眨了眨眼，好一會兒才從睡意裡慢慢清醒過來。
          <br />
          她打了個小小的呵欠，拉開被子坐起身，伸手理了理有些凌亂的頭髮。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「嗯……差不多該起床吃早餐了吧。」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          肚子適時地傳來一點微弱的咕嚕聲。
          <br />
          <strong className="font-bold">伊芙</strong>下了床，穿好鞋子、隨手整了整衣服，推開房門，打算去 <strong className="font-bold"><em>食堂（Cafeteria）</em></strong> 吃早餐。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 11_CA_45 Story Document View */}
{currentView === 'doc_11_ca_45' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          11_CA_45
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">Iris</strong> 到了 <strong className="font-bold"><em>食堂（Cafeteria）</em></strong> 就聞到空氣中熱湯香氣。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「謝謝你……」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          邊說著她邊走向了櫃檯的後方。
          <br />
          這時，<strong className="font-bold">Lumi</strong> 也走到了廚房。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「<strong className="font-bold">Iris</strong> 姐，早安！你煮什麼呀？好香阿～ 我能幫什麼忙嗎？」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          櫃檯後方正在盛湯的<strong className="font-bold">伊里斯</strong>動作微微一頓，轉過頭，勉強擠出一抹溫和的微笑。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「早安 <strong className="font-bold">Lumi</strong>，當然可以呀，你能幫我將餐盤擺好嗎？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「收到！」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          邊說著，<strong className="font-bold">小盧</strong>已經把所有餐具擺好了。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「很整齊，<strong className="font-bold">小盧</strong>真的很乖……不過妳也起得太早了，怎麼不多睡一會兒？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「嘿嘿，我想當個好幫手嘛～ 好吧 我其實是來覓食的……」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「對了，不知道<strong className="font-bold">艾許</strong>今天會不會早點下來？昨天晚上我都沒跟她說到話呢，要是她看到熱騰騰的早餐，心情會不會好一點？」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">伊里斯</strong>握著湯勺的手指猛然收緊，不知為何，從清晨醒來開始，胸口那股強烈的不安感就揮之不去。
          <br />
          她下意識望向被暴雨狠狠沖刷的窗外，窗玻璃外一片灰暗混沌。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「……或許吧。等<strong className="font-bold">瑪拉</strong>和<strong className="font-bold">伊芙</strong>下來了，我們再一起吃吧。」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">伊里斯</strong>輕聲說著，努力壓下心底掠過的那道冰冷寒意。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 12_CA_1345 Story Document View */}
{currentView === 'doc_12_ca_1345' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          12_CA_1345
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">伊芙</strong>和 <strong className="font-bold">Mara</strong> 陸續來到了<strong className="font-bold">食堂</strong>就坐。
          <br />
          所有人默契地等待 <strong className="font-bold">Ash</strong> 的到來，但過了 10 分鐘後依舊沒有人。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「奇怪……<strong className="font-bold">艾許</strong>呢……？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「他會不會是心情不好不想出門……？或是睡過頭了？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「你管他去哪？反正他不在這裡也挺好，省得一大早還要看他那張死人臉。」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「我還是去找找吧……」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「<strong className="font-bold">伊里斯</strong>女士！要不我們先吃完，再帶一點早餐上去找<strong className="font-bold">艾許</strong>？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「好……」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「對了 <strong className="font-bold">Ash</strong> 的房間在哪裡？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「在 <strong className="font-bold">301</strong>」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「你怎麼知道？」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「昨天傍晚在你出現之前，我上完 <strong className="font-bold"><em>廁所（TRestroom）</em></strong> 看見她站在 <strong className="font-bold">301</strong> 找不到鑰匙來著……」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「難怪她心情不好……還是我們給她送早餐？關心她一下？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「為什麼要去？關我們什麼事？」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「去嘛～～～ <strong className="font-bold">伊芙</strong>女士～～～～ 你不說話我就當你默認了～」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「對了 <strong className="font-bold">Mara</strong> 女士 要跟我們一起去嗎？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「好」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          吃完飯後，大家一起前往了 <strong className="font-bold">301</strong>。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 13_301_1345 Story Document View */}
{currentView === 'doc_13_301_1345' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          13_301_1345
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">伊芙</strong>一臉不情願地跟在<strong className="font-bold">伊里斯</strong>和<strong className="font-bold">盧米</strong>身後，<strong className="font-bold">盧米</strong>手裡端著一碗還冒著熱氣的早餐。一行人來到了<strong className="font-bold">艾許</strong>的房門前。
        </p>

        <p className="pl-6 sm:pl-7 tracking-widest">
          叩、叩、叩。
        </p>

        <p className="pl-6 sm:pl-7">
          門內沒有任何回應。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「<strong className="font-bold">艾許</strong>……？你在裡面嗎？」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          走廊上安靜得有些不合理，只聽得見窗外淅瀝瀝的雨聲。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「該不會還在睡死吧？要不直接破門算了？」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「嗯……我有備用鑰匙。」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">伊里斯</strong>掏出鑰匙轉開了門鎖。門推開的瞬間，眾人卻愣住了——房間裡整整齊齊，根本沒有人影。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「或許……他一大早就出去散心了……？」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「大家分頭找一下吧……」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「什麼？還要找？拜託，這棟破旅館總共也才三層樓，他一個大活人還能出什麼事不成？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「<strong className="font-bold">伊芙</strong>……」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「我實話實說而已啊！還有，<strong className="font-bold">瑪拉</strong>，你從剛才開始怎麼一直不講話？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「……因為沒什麼好講的。」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          眾人分頭行動：<strong className="font-bold">瑪拉</strong>留在三樓繼續找，不過她的腳步，似乎走向了通往 <strong className="font-bold"><em>頂樓（Top）</em></strong> 的樓梯。<strong className="font-bold">伊芙</strong>和<strong className="font-bold">盧米</strong>去 <strong className="font-bold"><em>二樓走廊（2Hall）</em></strong>，<strong className="font-bold">伊里斯</strong>則到 <strong className="font-bold"><em>一樓大廳（Lobby）</em></strong>。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 14_TO_1 Story Document View */}
{currentView === 'doc_14_to_1' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    {/* Minimalist Return Button */}
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    {/* Document Box */}
    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          14_TO_1
        </span>
      </div>

      {/* Document Content Area */}
      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「昨天的夢裡……<strong className="font-bold">艾許</strong>好像是在<strong className="font-bold">頂樓</strong>……」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          我打開通往<strong className="font-bold">頂樓</strong>的門，有點卡，但我沒怎麼在意。
          <br />
          雨繼續下著，像是為了沖刷什麼。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「嗯……還真的是一間<strong className="font-bold">儲藏室</strong>在<strong className="font-bold">頂樓</strong>……」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">儲藏室</strong>裡面好像有一些……
          <span
            onClick={() => {
              setPreviousView('doc_14_to_1');
              setCurrentView('letter_school_desk_set');
            }}
            className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
              isDark
                ? 'text-[#fef08a] hover:text-[#fffbeb]'
                : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
            }`}
            title="可調查物件：點擊或輸入 inspect_sc 進行互動"
          >
            課桌椅（<span className="italic">School Desk Set</span>）
          </span>
          。
        </p>

        <p className="pl-6 sm:pl-7">
          我正要前往時……
        </p>

        <p className="pl-6 sm:pl-7 font-bold tracking-wider">
          「啊啊啊啊啊——！！」
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「這是……<strong className="font-bold">盧米</strong>的聲音？發生什麼事了？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「得趕快去會合……」</span>
        </div>
      </div>

      {/* Bottom Letter Footer / Divider */}
      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}
      
      {/* VIEW: 14_2H_34 Story Document View */}
{currentView === 'doc_14_2h_34' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          14_2H_34
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「什麼鬼啊……我們已經將 <strong className="font-bold">2樓</strong> 翻了個遍了……<strong className="font-bold">Ash</strong> 呢？難道還能憑空消失？」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「我們再去其他地方找找吧……」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          隨即兩人便準備下樓。
          <br />
          此時，<strong className="font-bold">Lumi</strong> 瞥向了走廊旁的窗戶，外面除了大雨……以及……
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1 font-bold tracking-wider">
            「啊啊啊啊啊——！！」
          </span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「喂！怎麼了？叫那麼大聲幹嘛？」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「窗……窗……外……」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">盧米</strong>雙手死死遮著眼睛，癱軟跌坐在地板上發抖。
          <br />
          <strong className="font-bold">伊芙</strong>順著<strong className="font-bold">盧米</strong>剛才的目光看去。
          <br />
          窗外依舊下著傾盆暴雨，雨水打在玻璃上模糊了視線，但透過水痕，還是能清楚看見樓下泥濘的地面上，靜靜躺著<strong className="font-bold">艾許</strong>扭曲的身影……
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「……先冷靜……」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          說完，<strong className="font-bold">伊芙</strong>自己也忍不住乾嘔了一瞬。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「她們應該都有聽到了……等大家過來處理吧……」
          </span>
        </div>

        <p className="pl-6 sm:pl-7 opacity-80">
          <strong className="font-bold">盧米</strong>用嗚咽聲回應。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 14_LO_5 Story Document View */}
{currentView === 'doc_14_lo_5' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          14_LO_5
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">Iris</strong> 著急地把整個<strong className="font-bold">一樓大廳</strong>上上下下都找了個遍。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「她肯定還活著……一定是的……我明明……」
          </span>
        </div>

        <p className="pl-6 sm:pl-7 font-bold tracking-wider">
          「啊啊啊啊啊——！！」
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「是 <strong className="font-bold">Lumi</strong>……不會的……」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">Iris</strong> 只覺得心臟漏了一拍，飛奔向了 <strong className="font-bold"><em>二樓走廊（2 Hall）</em></strong>。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 15_2h_1345 Story Document View */}
{currentView === 'doc_15_2h_1345' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          15_2H_1345
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          我趕到時，<strong className="font-bold">盧米</strong>坐在地上摀著臉，<strong className="font-bold">伊芙</strong>臉色蒼白地坐在她旁邊。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「怎麼回事？」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          我靠近了一些。
          <br />
          <strong className="font-bold">伊芙</strong>有一瞬看起來想阻止我，但後來放棄了。
          <br />
          我往下一看……
          <br />
          呼吸猛地一滯，胃裡一陣翻攪，耳邊彷彿又響起夢裡那聲沉悶的撞擊聲。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name3}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「那姿勢……看起來像是從高處——」</span>
        </div>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name4}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「別、別說了……！嗚……」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          我沉默著……想起昨晚的夢。
          <br />
          空氣彷彿凝固了，眾人陷入一片死寂，只剩下窗外無止盡的雨聲。
        </p>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">伊里斯</strong>這時才趕到。
          <br />
          她臉色蒼白得嚇人，眼底湧動著濃得化不開的悲傷與自責。
          <br />
          她湊近往樓下看，嘴唇微微顫抖。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「又來不及了……」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          站在一旁的我隱約聽見了這句話。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name1}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">「『又』……？」</span>
        </div>

        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">Iris</strong> 猛地回過神，迅速掩去眼底的情緒。
        </p>

        <div className="flex items-start">
          <span
            className={`shrink-0 whitespace-nowrap font-bold ${
              isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
            }`}
          >
            {name5}
          </span>
          <span className="shrink-0">：</span>
          <span className="min-w-0 flex-1">
            「……沒什麼。你們緩一緩，別再看了，我去處理一下。」
          </span>
        </div>

        <p className="pl-6 sm:pl-7">
          隨後<strong className="font-bold">伊里斯</strong>往樓下 <strong className="font-bold"><em>大廳（Lobby）</em></strong> 走去。
          <br />
          <strong className="font-bold">伊里斯</strong>下樓後，我們其他人也陸續跟了下去。
        </p>

        <p className="pl-6 sm:pl-7 opacity-80">
          沒有人想待在那扇窗旁邊……
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}
      {/* VIEW: 16_LO_1345 Story Document View */}
      {currentView === 'doc_16_lo_1345' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                16_LO_1345
              </span>
            </div>

            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p className="pl-6 sm:pl-7">
                在大廳裡，
                <strong className="font-bold italic">伊里斯</strong>
                已經穿好雨衣、提著工具站在大門前。她握住門把，轉了一下，又轉了一下。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「……」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「怎麼了？」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「門鎖好像……壞了……」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「什麼？打不開？」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「可能是年久失修……故障了。」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  （<strong className="font-bold italic">伊里斯</strong>……該不會是故意的……？）「難不成我們要被困在這裡一輩子？」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「可以砸窗啊。」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「可以……等雨小一點，或是完全停的時候。」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">盧米</strong>對著窗外的
                <strong className="font-bold italic">艾許</strong>，像是祈禱了一下。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「辛苦了……」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">伊芙</strong>在沙發上活動了一下筋骨緩解緊張。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「唉……想那麼多幹嘛，休息一下吧。」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                <strong className="font-bold italic">伊里斯</strong>看著窗外的暴雨。
              </p>

              <p className="pl-6 sm:pl-7">
                我默默走到大門，試著轉動門把。
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「真的鎖住了……」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                我用沒有人能聽見的聲音低語...
              </p>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「你們還會想吃午餐嗎？」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name3}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「不是很想。」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name1}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「我比較想去走走。」</span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name5}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">
                  「好……那我不準備了。不過我會在食堂，有需要可以過來，晚餐時間見。」
                </span>
              </div>

              <div className="flex items-start">
                <span className={`shrink-0 whitespace-nowrap font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>
                  {name4}
                </span>
                <span className="shrink-0">：</span>
                <span className="min-w-0 flex-1">「好……晚餐時間見！」</span>
              </div>

              <p className="pl-6 sm:pl-7">
                我想起了在頂樓看到的日記背面的數字。
              </p>
            </div>

            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
      {/* VIEW 5: Interactive Object Letter View (Ridge Lodge / 山脊旅店) */}
      {currentView === 'letter_ridge_lodge' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (與其他信件同款框框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                山脊旅店 (Ridge Lodge)
              </span>
            </div>

            {/* Letter Content Area (預留給您日後填寫內容) */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5 px-4">
            <p>
            我是一座座落於 <strong className="font-bold">綠嶺小徑</strong>（<strong className="font-bold italic">Green Summit Way</strong>）的古老建築，因為依山而建所以得名「山脊」。
            </p>
            
            <p>
            我的由來與歷史早已湮滅在歲月中，完全無從追溯。
            </p>
          
            <p className="opacity-90">
            在這漫長的時間長河裡，默默吞噬了無數不為人知的祕密。我或許也曾以不同的姿態，存在於其他經典的解謎遊戲中，扮演著那令人屏息的神祕場景。
            </p>
            
            <p>
            正因如此，留下了一封不屬於這個世界的信。
            </p>
            
            <p className="opacity-90">
            作為一座建築，我無法親手打開它、也無法跨越維度去觸碰它，但或許來到這裡的你能做到。
            </p>
            
            <p className="pt-1">
            隱藏在 <code className={`font-bold px-1.5 py-0.5 border mx-0.5 inline-block ${isDark ? 'border-white text-white' : 'border-black text-black'}`}>HELP_67</code> 裡的祕密……
            </p>
            
            <p className="pt-1 opacity-90">
            喔對了，順帶一提——從大門進入的你會直接到達 <strong className="font-bold">大廳（Lobby）</strong>，<span className={`inline-block font-bold ${isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'}`}>{name5}</span> 正在這裡，但是剛剛其實不只有她....
            </p>
            
            <p className="pt-2 italic opacity-80">
            （不知道你有沒有發現，這些文章的格式是有跡可循的~ 它們分別是 <span className="font-bold">章節_地址的前兩個字母_此篇章節內存在角色編號 (由小到大)</span>）
            </p>
            </div>

            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: 103 Room Inspect Letter */}
{currentView === 'letter_room_103' && (
   <div 
        className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
    {/* Minimalist Return Button */}
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    {/* Letter Envelope Box */}
    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          103 房間 (Room 103)
        </span>
      </div>

      {/* Letter Content */}
      <div className="min-h-[220px] sm:min-h-[280px] font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p>
          <strong className="italic">「這間房間裡藏著瑪拉的過往……呃、呃啊！我……只能告訴你這麼多了……」</strong>
        </p>

        <p className="text-right">
          — from <strong className="italic">RI</strong>
        </p>

        <p>
          ( 旅行者你好！這是一個特殊、卻也不是那麼特殊的Letter XDD
          <br />
          它是專門為處理「房號」而創作的 :&gt;
          <br />
          So… 遇到有房號的路徑，請幫我統一使用以下格式輸入：
          <br />
          <code
            className={`font-mono font-bold italic px-1.5 py-0.5 border tracking-wider mx-1 inline-block ${
              isDark ? 'border-white text-white' : 'border-black text-black'
            }`}
          >
            章節_房號_角色編號
          </code>
          <br />
          範例 (Example)： <strong className="italic">03_103_1</strong> )
        </p>
      </div>

      {/* Bottom Footer */}
      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}
      
      {/* VIEW: 承諾的日期 (Promise Date) Letter View */}
      {currentView === 'letter_promise_date' && (
          <div
            className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex justify-start mb-4">
              <button
                type="button"
                onClick={handleBack}
                className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                  isDark
                    ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                    : 'border-black hover:bg-black hover:text-white bg-white text-black'
                }`}
                title="返回 (Esc)"
              >
                [ ◄ 返回 ]
              </button>
            </div>
        
            <div
              className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                isDark ? 'border-white bg-black' : 'border-black bg-white'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="text-xl sm:text-2xl font-bold tracking-wider">
                  承諾的日期 (Promise Date)
                </span>
              </div>

               {/* VIEW: 承諾的日期 (Promise Date) 內容 */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono text-left leading-8 text-xs sm:text-sm space-y-5">
              <p>
                <strong>1037591220 (UTC)</strong>
              </p>
            
              <p>
                這是我的出生日期，爸爸媽媽不知道還記不記得呢？明明他們說過會為我辦生日派對的...
              </p>
            
              <p>
                說起來也有趣，要不是以前有同學好奇問起，我根本從來不知道，原來「<strong>生日</strong>」這一天，大家竟然都是會特別慶祝呢！
              </p>
            
              <p>
                我的印象裡，那一向是個再平凡不過的日子。
              </p>
            
              <p>
                不過……沒關係啦！今年只要在這裡乖乖等他們來接我，就一定能補辦了對吧？
              </p>

              <p className="pt-4">
                （
                <span
                  className={`inline-block font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name7}
                </span>
                ：偷偷告訴你，食堂裡現在只有 4 個人喔……至於{' '}
                <span
                  className={`inline-block font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name2}
                </span>
                嘛，他正在忙呢 (^◕.◕^)）
              </p>
            </div>
        
              <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                <span>END OF LETTER</span>
              </div>
            </div>
          </div>
        )}

      {/* VIEW: Letter nootebook */}
      {currentView === 'letter_notebook' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 返回按鈕 */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter 外框 */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* 標題 */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                筆記本（<em>Notebook</em>）
              </span>
            </div>
      
            {/* Letter 內容 */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p className="font-bold">我不想再想起來了。</p>
            
              <p className="font-bold">如果忘記就好了。</p>
            
              <p className="font-bold">如果大家都能安靜下來就好了。</p>
            
              <p className="pt-4">
                我感到困惑，卻無法想起這些文字是誰寫的....
              </p>
            
              <p className="pt-1">（奇怪的表格）</p>
            
              <div className="w-full overflow-x-auto">
                <table className="w-full table-fixed border-collapse border border-current text-left font-bold">
                  <tbody>
                    <tr>
                      <td className="border border-current px-3 py-1">0</td>
                      <td className="border border-current px-3 py-1">48</td>
                      <td className="border border-current px-3 py-1">29</td>
                      <td className="border border-current px-3 py-1">5</td>
                    </tr>
                    <tr>
                      <td className="border border-current px-3 py-1">1</td>
                      <td className="border border-current px-3 py-1">49</td>
                      <td className="border border-current px-3 py-1">30</td>
                      <td className="border border-current px-3 py-1">9</td>
                    </tr>
                    <tr>
                      <td className="border border-current px-3 py-1">2</td>
                      <td className="border border-current px-3 py-1">50</td>
                      <td className="border border-current px-3 py-1">31</td>
                      <td className="border border-current px-3 py-1">H</td>
                    </tr>
                    <tr>
                      <td className="border border-current px-3 py-1">3</td>
                      <td className="border border-current px-3 py-1">51</td>
                      <td className="border border-current px-3 py-1">32</td>
                      <td className="border border-current px-3 py-1">T</td>
                    </tr>
                    <tr>
                      <td className="border border-current px-3 py-1">4</td>
                      <td className="border border-current px-3 py-1">52</td>
                      <td className="border border-current px-3 py-1">34</td>
                      <td className="border border-current px-3 py-1">E</td>
                    </tr>
                    <tr>
                      <td className="border border-current px-3 py-1">D</td>
                      <td className="border border-current px-3 py-1">53</td>
                      <td className="border border-current px-3 py-1">35</td>
                      <td className="border border-current px-3 py-1">V</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            
              <p className="pt-1">（其他頁都被撕掉了...）</p>
            </div>
      
            {/* Letter 頁尾 */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: ID Room Inspect Letter */}
      {currentView === 'letter_id' && (
          <div
            className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* 返回按鈕 */}
            <div className="w-full flex justify-start mb-4">
              <button
                type="button"
                onClick={handleBack}
                className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                  isDark
                    ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                    : 'border-black hover:bg-black hover:text-white bg-white text-black'
                }`}
                title="返回 (Esc)"
              >
                [ ◄ 返回 ]
              </button>
            </div>
        
            {/* Letter 外框 */}
            <div
              className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                isDark ? 'border-white bg-black' : 'border-black bg-white'
              }`}
            >
              {/* 標題 */}
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="text-xl sm:text-2xl font-bold tracking-wider">
                  證件（<em>ID</em>）
                </span>
              </div>
        
              {/* Letter 內容：正面在上，背面在下 */}
              <div className="min-h-[220px] sm:min-h-[280px] w-full">
                <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4">
                  <img
                    src={`${import.meta.env.BASE_URL}assets/id-card/${isDark ? 'white_front.png' : 'black_ft.png'}`}
                    alt="證件正面"
                    className="block h-auto w-full object-contain"
                  />
        
                  <img
                    src={`${import.meta.env.BASE_URL}assets/id-card/${isDark ? 'white_back.png' : 'black_back.png'}`}
                    alt="證件背面"
                    className="block h-auto w-full object-contain"
                  />
                </div>
              </div>
        
              {/* Letter 頁尾 */}
              <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                <span>END OF LETTER</span>
              </div>
            </div>
          </div>
        )}

      {/* VIEW: Nightstand Room Inspect Letter */}
      {currentView === 'letter_nightstand' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 返回按鈕 */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter 外框 */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* 標題 */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                床頭櫃（<em>Nightstand</em>）
              </span>
            </div>
      
            {/* Letter 內容 */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm">
              <p>上面刻著....</p>
            
              <p className="pt-8 font-bold italic tracking-wider">
                48 52 _ 50 31 _ 49 50 29
              </p>
            </div>
      
            {/* Letter 頁尾 */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
      
      {/* VIEW: letter_padlock Letter View */}
      {currentView === 'letter_padlock' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* 返回按鈕 */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>
      
          {/* Letter 外框 */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* 標題 */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                鎖頭（<em>Padlock</em>）
              </span>
            </div>
      
            {/* Letter 內容 */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm">
              <p>鎖頭上刻著：</p>
      
             <p className="pt-8 font-bold tracking-wider">
                48 29_51 48 49_50
              </p>
              
              <p className="pt-8">
                （千心醬：你知道嗎？每一個章節都能看到不同角色的故事喔！我就是想帶你好好認識一下可愛的 小Lu www (•ˋ _ ˊ•) TA 在{' '}
               <code
                  className="font-bold px-1.5 py-0.5 border border-black mx-0.5 inline-block"
                >
                  01_205_4
                </code>
                ）
              </p>
            </div>
      
            {/* Letter 頁尾 */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: Dining Table Inspect Letter */}
            {currentView === 'letter_dining_table' && (
              <div
                className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Minimalist Return Button */}
                <div className="w-full flex justify-start mb-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                      isDark
                        ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                        : 'border-black hover:bg-black hover:text-white bg-white text-black'
                    }`}
                    title="返回 (Esc)"
                  >
                    [ ◄ 返回 ]
                  </button>
                </div>
      
                {/* Letter Envelope Box */}
                <div
                  className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                    isDark ? 'border-white bg-black' : 'border-black bg-white'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-center justify-between border-b pb-4 mb-6">
                    <span className="text-xl sm:text-2xl font-bold tracking-wider">
                      餐桌（<em className="font-bold italic">Dining Table</em>）
                    </span>
                  </div>
      
                  {/* Letter Content */}
                  <div className="min-h-[220px] sm:min-h-[280px] font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                    <p className="pl-6 sm:pl-7">
                      這間旅館哪來的食物？這裡不是一間像是廢棄在山裡的旅館嗎？
                    </p>
      
                    <p className="pl-6 sm:pl-7">
                      頭突然開始痛了起來——算了，別再想了。
                    </p>
      
                    <p className="pl-6 sm:pl-7">
                      (
                      <span
                        className={`select-text ${
                          isDark ? 'text-black' : 'text-white'
                        }`}
                      >
                        02_TR_234
                      </span>
                      )
                    </p>
                  </div>
      
                  {/* Bottom Footer */}
                  <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                    <span>END OF LETTER</span>
                  </div>
                </div>
              </div>
            )}

      {/* VIEW: 琴譜 (Music sheet) Inspect Letter */}
          {currentView === 'letter_musicsheet' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
          
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    琴譜（<em>Music sheet</em>）
                  </span>
                </div>
          
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm">
                  <div className="music-sheet-content">
                          {[1, 2].map((page) => (
                            <img
                              key={page}
                              src={`${import.meta.env.BASE_URL}assets/music-sheet/images/${
                                isDark ? `white${page}` : `black${page}`
                              }.png`}
                              alt={`樂譜第 ${page} 頁`}
                              className="music-sheet-page"
                            />
                          ))}
                    </div>
                </div>
          
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}

      {/* VIEW: Student ID Inspect Letter */}
              {currentView === 'letter_student_id' && (
                <div
                  className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Minimalist Return Button */}
                  <div className="w-full flex justify-start mb-4">
                    <button
                      type="button"
                      onClick={handleBack}
                      className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                        isDark
                          ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                          : 'border-black hover:bg-black hover:text-white bg-white text-black'
                      }`}
                      title="返回 (Esc)"
                    >
                      [ ◄ 返回 ]
                    </button>
                  </div>
        
                  {/* Letter Envelope Box */}
                  <div
                    className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                      isDark ? 'border-white bg-black' : 'border-black bg-white'
                    }`}
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b pb-4 mb-6">
                      <span className="text-xl sm:text-2xl font-bold tracking-wider">
                        學生證（<em className="font-bold italic">Student ID</em>）
                      </span>
                    </div>
        
                    {/* Letter Content (Image Container) */}
                    <div className="min-h-[220px] sm:min-h-[280px] w-full flex flex-col items-center justify-center font-mono text-xs sm:text-sm">
                      <div
                        className={`w-full max-w-md border p-2 ${
                          isDark ? 'border-white/40' : 'border-black/40'
                        }`}
                      >
                       <img
                            src={`${import.meta.env.BASE_URL}assets/id-card/${isDark ? 'st_white.png' : 'st_black.png'}`}
                            alt="學生證 (Student ID)"
                            className="w-full h-auto object-contain block"
                          />
                      </div>
                    </div>
        
                    {/* Bottom Footer */}
                    <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                      <span>END OF LETTER</span>
                    </div>
                  </div>
                </div>
              )}

      {/* VIEW: Coffer Inspect Letter */}
      {currentView === 'letter_coffer' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                保險箱（<em className="font-bold italic">Coffer</em>）
              </span>
            </div>

            {/* Letter Content */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                              <form
                  onSubmit={handleCofferSubmit}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault();
                      event.currentTarget.requestSubmit();
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-1 font-mono">
                    {cofferInput('year', '年份', 4, '____')}
                    <span>/</span>
                    {cofferInput('month', '月份', 2, '__')}
                    <span>/</span>
                    {cofferInput('day', '日期', 2, '__')}
                    <span className="w-2" aria-hidden="true" />
                    {cofferInput('hour', '小時', 2, '__')}
                    <span>:</span>
                    {cofferInput('minute', '分鐘', 2, '__')}
                  </div>
                
                  <button
                    type="submit"
                    className={`border px-3 py-1 font-bold ${
                      isDark
                        ? 'border-white text-white hover:bg-white hover:text-black'
                        : 'border-black text-black hover:bg-black hover:text-white'
                    }`}
                  >
                    解鎖（Enter）
                  </button>
                
                  {cofferError && (
                    <p role="status" className="text-xs text-red-500">
                      {cofferError}
                    </p>
                  )}
                </form>
            </div>

            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: letter letter Letter View */}
        {currentView === 'letter_letter' && (
          <div
            className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex justify-start mb-4">
              <button
                type="button"
                onClick={handleBack}
                className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                  isDark
                    ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                    : 'border-black hover:bg-black hover:text-white bg-white text-black'
                }`}
                title="返回 (Esc)"
              >
                [ ◄ 返回 ]
              </button>
            </div>
  
            <div
              className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                isDark ? 'border-white bg-black' : 'border-black bg-white'
              }`}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-6">
                <span className="text-xl sm:text-2xl font-bold tracking-wider">
                  信件（<em className="font-bold italic">Letter</em>）
                </span>
              </div>
  
              <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                <p className="pl-6 sm:pl-7">
                  To 夏O：
                </p>
  
                <p className="pl-6 sm:pl-7">
                  在茫茫人海中，
                  <br />
                  一顆韜光隱晦的星，
                  <br />
                  本不會看到，本不會接觸，
                  <br />
                  偶然間的相遇，改變了一切。
                  <br />
                  她不像其他星星只顧自己閃耀，
                  <br />
                  而是先顧慮到別人。
                  <br />
                  這樣的特別，又有幾人發現？
                  <br />
                  當然不希望有人發現。
                  <br />
                  抱歉，人是自私的。
                  <br />
                  我已經得到想要的了，卻還想要更多，
                  <br />
                  想留住，不想放手。
                  <br />
                  好想說：「拜託不要離開我，我好害怕。」
                  <br />
                  我以為這次會不一樣。
                  <br />
                  我以為對著流星許願，會得到回應，
                  <br />
                  是我想多了，也是我想少了。
                  <br />
                  畢竟這世界，真的有「完美」嗎？
                  <br />
                  流星啊，我愛你。
                  <br />
                  不是那種愛，
                  <br />
                  只是珍視，以及感謝罷了。
                </p>
              </div>
  
              <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                <span>END OF LETTER</span>
              </div>
            </div>
          </div>
        )}

      {/* VIEW: lyrics Letter View */}
          {currentView === 'letter_lyrics' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
    
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    歌詞（<em className="font-bold italic">Lyrics</em>）
                  </span>
                </div>
    
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                 
                  <p className="pl-6 sm:pl-7">
                    [Verse 1]
                    <br />
                    draining my blood from your teeth
                    <br />
                    and thinking it's just little treat
                    <br />
                    you can't even notice
                    <br />
                    <strong className="font-bold">nine times over</strong>, i'm aware of all this…
                    <br />
                    oh..
                  </p>
                  
                  <p className="pl-6 sm:pl-7">
                    [Chorus]
                    <br />
                    why aren't you bad to the bone
                    <br />
                    so i can hate you how i want
                    <br />
                    why do you still have the good in you
                    <br />
                    so i can't..
                    <br />
                    curse your name every time i see you
                    <br />
                    and be the villain of your story
                    <br />
                    why aren't you bad to the bone
                    <br />
                    so i can hate you how i want
                  </p>
                </div>
    
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}

      {/* VIEW: Map Inspect Letter */}
      {currentView === 'letter_map' && (
        <div
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                旅店平面圖（<em className="font-bold italic">Map</em>）
              </span>
            </div>

            {/* Map Content */}
            <div className="min-h-[220px] sm:min-h-[280px] w-full flex flex-col items-center justify-center font-mono text-xs sm:text-sm">
              <div className="min-h-[220px] sm:min-h-[280px] w-full flex flex-col items-center font-mono text-xs sm:text-sm">
                  {[1, 2, 3].map((page) => (
                    <img
                      key={page}
                      src={`${import.meta.env.BASE_URL}assets/map/${
                        isDark ? `white_map${page}` : `black_map${page}`
                      }.png`}
                      alt={`旅店平面圖第 ${page} 張`}
                      className="block h-auto max-w-full"
                    />
                  ))}
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: Window View */}
{currentView === 'letter_window' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          氣窗（<em className="font-bold italic">Window</em>）
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          <strong className="font-bold">瑪拉</strong>墊起腳尖看了看，<strong className="font-bold">氣窗</strong>的位置太高了。
        </p>

        <p className="pl-6 sm:pl-7">
          就算搬椅子來墊，那道縫隙也窄得連肩膀都過不去。
        </p>

        <p className="pl-6 sm:pl-7">
          遠處隱約傳來下課鐘聲，接著是幾道由遠而近的雜亂腳步聲與笑鬧聲——有人好像正往這邊走過來。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: inspect_de View */}
{currentView === 'letter_desk' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          廢棄課桌椅（<em className="font-bold italic">Desk</em>）
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
        <p className="pl-6 sm:pl-7">
          我試著翻找了幾張破舊的<strong className="font-bold">課桌椅</strong>，抽屜裡塞滿揉皺的<strong className="font-bold">考卷</strong>和發霉的衛生紙，揚起的灰塵嗆得人忍不住咳嗽。
        </p>

        <p className="pl-6 sm:pl-7">
          視線掃過最上層那張桌子的桌角時，我的動作頓了一下。
          <br />
          木頭邊緣有一小塊已經發黑的暗紅色印記，旁邊的地上，還散落著幾張被踩得全是鞋印的筆記本內頁。
        </p>
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: 海報 (Poster) Inspect Letter */}
{currentView === 'letter_poster' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          海報（<em className="font-bold italic">Poster</em>）
        </span>
      </div>

      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm flex justify-center items-center">
        <img
          src={`${import.meta.env.BASE_URL}assets/Ash_poster/${
            isDark ? 'black_ash' : 'white_ash'
          }.png`}
          alt="海報"
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}

      {/* VIEW: School Desk Set Inspection View (letter_school_desk_set) */}
{currentView === 'letter_school_desk_set' && (
  <div
    className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
    onClick={(e) => e.stopPropagation()}
  >
    {/* Minimalist Return Button */}
    <div className="w-full flex justify-start mb-4">
      <button
        type="button"
        onClick={handleBack}
        className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
          isDark
            ? 'border-white hover:bg-white hover:text-black bg-black text-white'
            : 'border-black hover:bg-black hover:text-white bg-white text-black'
        }`}
        title="返回 (Esc)"
      >
        [ ◄ 返回 ]
      </button>
    </div>

    {/* Document Box */}
    <div
      className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
        isDark ? 'border-white bg-black' : 'border-black bg-white'
      }`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b pb-4 mb-6">
        <span className="text-xl sm:text-2xl font-bold tracking-wider">
          課桌椅（<span className="italic">School Desk Set</span>）
        </span>
      </div>

      {/* Document Content Area */}
      <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-5">
        <p>課桌椅上有兩張紙：</p>

        {/* 第一張 */}
        <div
          className={`border border-dashed p-4 sm:p-5 space-y-2.5 ${
            isDark ? 'border-white/50 bg-white/[0.03]' : 'border-black/40 bg-black/[0.02]'
          }`}
        >
          <div className="flex items-center justify-between border-b border-current/20 pb-1.5">
            <span className="font-bold">【第一張】</span>
            <span className="font-bold opacity-80">10 月 14 日</span>
          </div>
          <p>
            今天又被關進舊校舍的<strong className="font-bold">儲藏室</strong>了。其實我早就習慣了。不管怎麼解釋、怎麼忍讓，只要她一掉眼淚，所有人就會理所當然地認定都是我的錯。在他們眼裡，我好像連呼吸都是多餘的。
          </p>
          <p>
            額頭不小心撞到了桌角，流了點血，不過沒關係，只要在回家前洗掉，就不會有人發現，也不會有人多問。
          </p>
          <p>
            只是不知道為什麼，最後我好像失控了。明明知道反抗只會換來更慘的下場，卻還是忍不住動了手。
          </p>
          <p className="opacity-80">
            真是可笑……明明什麼都改變不了。
          </p>
        </div>

        {/* 第二張 */}
        <div
          className={`border border-dashed p-4 sm:p-5 space-y-2.5 ${
            isDark ? 'border-white/50 bg-white/[0.03]' : 'border-black/40 bg-black/[0.02]'
          }`}
        >
          <div className="flex items-center justify-between border-b border-current/20 pb-1.5">
            <span className="font-bold">【第二張】</span>
            <span className="font-bold opacity-80">10 月 21 日</span>
          </div>
          <p>
            今天的午餐又被倒掉了。班上沒有一個人敢看我，甚至連幫我說句話都不敢。
          </p>
          <p>
            他們總愛在背後指指點點，把我的忍耐當成軟弱，把我的沉默當成默認。有時候我真的很想問，到底做錯了什麼，才要這樣每天活在恐懼跟羞辱裡？
          </p>
          <p>
            放學後又被堵了一次，嘴角破了，身上青一塊紫一塊。回到家只能躲進房間，連父母問起，也只能說是不小心摔的。
          </p>
          <p className="opacity-80">
            每天睜開眼就像是一場折磨，什麼時候才能結束……
          </p>
        </div>
      </div>

      {/* 緊接在虛線框框下方、外框內側：黑底黑字 / 白底白字 */}
        <div className="pt-2 flex items-center justify-between text-xs font-mono">
          <span
            aria-hidden="true"
            className={isDark ? 'text-black' : 'text-white'}
          >
            09_TO_2
          </span>
      </div>

      {/* Bottom Letter Footer / Divider */}
      <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
        <span>END OF LETTER</span>
      </div>
    </div>
  </div>
)}
      
      {/* VIEW: 尸米那誰喔 (Shiminaseo) Letter View */}
      {currentView === 'letter_shiminaseo' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (與其他信件同款框框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                尸米那誰喔 (Shiminaseo)
              </span>
            </div>

            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p>
                <span
                  className={`inline-block font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name6}
                </span>
                ：你是從哪裡來的? 你是怎麼來的?
              </p>
              <p className="pl-4 sm:pl-6 opacity-90">
                你知不知道可以用 <code className={`font-bold px-1.5 py-0.5 border mx-0.5 inline-block ${isDark ? 'border-white text-white' : 'border-black text-black'}`}>inspect_sh</code> 來?
              </p>
              <p className="pl-4 sm:pl-6 opacity-90">
                好的現在你知道了~親~ :D
              </p>

              <div className="pt-3 pb-1 pl-4 sm:pl-6 opacity-80 tracking-wider">
                ㄅ一 ㄅ一   迎來到 苡萱醬小課堂 ~
              </div>

              <p className="pt-1">
                <span
                  className={`inline-block font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name6}
                </span>
                ： 尸米那誰喔 is すみません (•ˋ _ ˊ•)
              </p>
              <p className="pl-4 sm:pl-6 opacity-90">
                {'意思是 失禮了、不好意思 (>⇀᷿<)'}
              </p>
              <p className="pl-4 sm:pl-6 opacity-90">
                QQ
              </p>
              <p className="pl-4 sm:pl-6 opacity-90 pt-1">
                但前兩個字是 苡萱醬的食物~ 
              </p>
              <p className="pl-4 sm:pl-6 opacity-90">
                啾咪~ (/▽＼)
              </p>
            </div>

            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: HELP_67 Story Document View */}
      {currentView === 'doc_help_67' && (
        <div 
          className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Minimalist Return Button */}
          <div className="w-full flex justify-start mb-4">
            <button
              type="button"
              onClick={handleBack}
              className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                isDark
                  ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                  : 'border-black hover:bg-black hover:text-white bg-white text-black'
              }`}
              title="返回 (Esc)"
            >
              [ ◄ 返回 ]
            </button>
          </div>

          {/* Letter Envelope Box (與其他信件同款框框) */}
          <div
            className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
              isDark ? 'border-white bg-black' : 'border-black bg-white'
            }`}
          >
            {/* Top Header */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
              <span className="text-xl sm:text-2xl font-bold tracking-wider">
                HELP_67
              </span>
            </div>

            {/* Letter Content Area */}
            <div className="min-h-[220px] sm:min-h-[280px] font-mono leading-relaxed text-xs sm:text-sm space-y-3.5">
              <p>
                <span
                  className={`inline-block font-bold ${
                    isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                  }`}
                >
                  {name6}
                </span>
                ： 哈喽 大家好 我是苡萱醬 ~~~ o(*////▽////*)q
              </p>
              <p className="pl-4 sm:pl-6 opacity-90">
                我喜歡吃...{' '}
                <span
                  onClick={() => {
                    setPreviousView('doc_help_67');
                    setCurrentView('letter_shiminaseo');
                  }}
                  className={`inline-block font-bold cursor-pointer transition-colors underline decoration-dotted underline-offset-4 ${
                    isDark
                      ? 'text-[#fef08a] hover:text-[#fffbeb]'
                      : 'text-[#854d0e] bg-[#fef9c3] px-1 border border-[#facc15]/60 hover:bg-[#fef08a]'
                  }`}
                  title="可調查物件：點擊或輸入 inspect_sh 進行互動"
                >
                  尸米那誰喔 (<span className="italic">Shiminaseo</span>)
                </span>
                {' '}(? www 
              </p>
              <p className="pl-4 sm:pl-6 opacity-90">
                嘿嘿嘿 以下是我的美照 (❁´◡`❁)
              </p>

              {/* 苡萱醬美照展示 */}
              <div className="pt-4 pl-4 sm:pl-6">
                <div
                  className={`inline-block p-2 border-2 ${
                    isDark ? 'border-white/60 bg-white/5' : 'border-black/60 bg-black/5'
                  }`}
                >
                  <img
                    src={getPhotoSrc('image_fd2bab39.png')}
                    alt="苡萱醬的美照"
                    className="max-w-[260px] sm:max-w-[320px] w-full h-auto object-contain block select-none"
                    loading="lazy"
                  />
                  <div className="pt-2 text-[10px] sm:text-xs opacity-60 text-center tracking-wider font-mono">
                    [ 苡萱醬的美照 (❁´◡`❁) ]
                  </div>
                </div>
              </div>

              {/* 杜杜醬 (7) 區塊 */}
              <div className="pt-6 space-y-3.5 border-t border-dashed opacity-95">
                <p>
                  <span
                    className={`inline-block font-bold ${
                      isDark ? 'text-[#7dd3fc]' : 'text-[#1d4ed8]'
                    }`}
                  >
                    {name7}
                  </span>
                  ：大家好~ 我是杜杜醬~ (•ˋ _ ˊ•)
                </p>
                <p className="pl-4 sm:pl-6 opacity-90">
                  我是過來湊數的 ￣へ￣
                </p>
                <p className="pl-4 sm:pl-6 opacity-90">
                  因為咪喵醬希望路徑最後有 67 (?
                </p>

                {/* 杜杜醬照片展示 */}
                <div className="pt-3 pl-4 sm:pl-6">
                  <div
                    className={`inline-block p-2 border-2 ${
                      isDark ? 'border-white/60 bg-white/5' : 'border-black/60 bg-black/5'
                    }`}
                  >
                    <img
                      src={getPhotoSrc('image_5a5fbb91.png')}
                      alt="杜杜醬的美照"
                      className="max-w-[200px] sm:max-w-[240px] w-full h-auto object-contain block select-none"
                      loading="lazy"
                    />
                    <div className="pt-2 text-[10px] sm:text-xs opacity-60 text-center tracking-wider font-mono">
                      [ 杜杜醬 (•ˋ _ ˊ•) ]
                    </div>
                  </div>
                </div>

                {/* 結尾 list 指令框框提示 (純文字 highlight 框框，無超連結) */}
                <p className="pt-4 opacity-90">
                  喔對了.... 可以使用 <code className={`font-bold px-1.5 py-0.5 border mx-0.5 inline-block ${isDark ? 'border-white text-white' : 'border-black text-black'}`}>list</code> 能看到有點過的文件喔
                </p>
              </div>
            </div>

            {/* Bottom Letter Footer / Divider */}
            <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
              <span>END OF LETTER</span>
            </div>
          </div>
        </div>
      )}
          {/* 保險箱的秘密 OUO */}
          {currentView === 'doc_ouo' && (
            <div
              className="readme-page w-full max-w-2xl flex flex-col items-center pt-[10vh] pb-16 px-4 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex justify-start mb-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className={`px-3 py-1 text-xs sm:text-sm border-2 cursor-pointer font-bold tracking-wider uppercase transition-transform active:translate-y-0.5 ${
                    isDark
                      ? 'border-white hover:bg-white hover:text-black bg-black text-white'
                      : 'border-black hover:bg-black hover:text-white bg-white text-black'
                  }`}
                  title="返回 (Esc)"
                >
                  [ ◄ 返回 ]
                </button>
              </div>
    
              <div
                className={`w-full border-2 p-6 sm:p-10 relative theme-transition ${
                  isDark ? 'border-white bg-black' : 'border-black bg-white'
                }`}
              >
                <div className="flex items-center justify-between border-b pb-4 mb-6">
                  <span className="text-xl sm:text-2xl font-bold tracking-wider">
                    OuO
                  </span>
                </div>
    
                <div className="min-h-[220px] sm:min-h-[280px] w-full font-mono text-left leading-relaxed text-xs sm:text-sm space-y-3.5">
                  <p className="pl-6 sm:pl-7">
                    <strong className="font-bold italic">千心醬</strong>的存檔使用說明介紹 (｡･ω･｡)ﾉ♡
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    （小提醒：輸入時只要打英文就好，不要把括號打進去喔！）
                  </p>
    
                  <p className="pl-6 sm:pl-7 mb-5">
                    <span
                      className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                        isDark ? 'border-white/70' : 'border-black/70'
                      }`}
                    >
                      save
                    </span>
                    --&gt; 幫你記住現在的進度！系統會自動取名叫 save1、save2... 依此類推（如果之前刪掉了 save1，下一次存檔會自動填補這個空缺喔！ ) (๑•̀ㅂ•́)و✧
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    <span
                      className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                        isDark ? 'border-white/70' : 'border-black/70'
                      }`}
                    >
                      saves
                    </span>
                    --&gt; 偷看你之前存了哪些檔案，忘記編號的時候打這個就對了 (・ω・)ノ
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    <span
                      className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                        isDark ? 'border-white/70' : 'border-black/70'
                      }`}
                    >
                      load
                    </span>{' '}
                    XX --&gt; 時光倒流！比方說 load save1，就會回到 save1 的進度(つ´ω`)つ
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    <span
                      className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                        isDark ? 'border-white/70' : 'border-black/70'
                      }`}
                    >
                      delete
                    </span>{' '}
                    XX--&gt; 丟掉不想要的存檔 (っ´▽`)っ
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    <span
                      className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                        isDark ? 'border-white/70' : 'border-black/70'
                      }`}
                    >
                      reset
                    </span>
                    --&gt; 全部歸零！放棄現在的進度，從頭開始玩（按下去之前要三思呀 &gt;﹏&lt; ）
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    好啦～介紹完畢，接下來就是大家最期待的福利時間！一起來認識一下「毒舌美人」<strong className="font-bold italic">Eve</strong> 女士吧 wwww
                  </p>
    
                  <p className="pl-6 sm:pl-7">
                    這可是我偷偷背著<strong className="font-bold italic">咪喵醬</strong>加進來的……千萬不要告訴 TA 喔 ( •̀ .̫ •́ )✧
                  </p>
    
                  <div className="pl-6 sm:pl-7 space-y-2">
                    <div>
                      -{' '}
                      <span
                        className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                          isDark ? 'border-white/70' : 'border-black/70'
                        }`}
                      >
                        01_204_3
                      </span>
                    </div>
                    <div>
                      -{' '}
                      <span
                        className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                          isDark ? 'border-white/70' : 'border-black/70'
                        }`}
                      >
                        03_204_35
                      </span>
                    </div>
                    <div>
                      -{' '}
                      <span
                        className={`inline-block px-1.5 py-0.5 border font-bold italic ${
                          isDark ? 'border-white/70' : 'border-black/70'
                        }`}
                      >
                        06_204_3
                      </span>
                    </div>
                  </div>
    
                  <p className="pl-6 sm:pl-7">
                    好啦～只能偷偷給你這麼多了……剩下的就靠你自己去發掘囉！
                  </p>
                </div>
    
                <div className="readme-footer readme-footer-hidden pt-6 border-t mt-6 flex justify-between items-center text-xs opacity-50">
                  <span>END OF LETTER</span>
                </div>
              </div>
            </div>
          )}
      
      {/* VIEW 6: Pure Black Directory / Log View (純黑無框資料夾目錄) */}
      {currentView === 'list' && (
        <div 
          className={`w-full min-h-screen p-6 sm:p-12 font-mono flex flex-col items-start select-none animate-fadeIn ${
                isDark ? 'bg-black text-white' : 'bg-white text-black'
                     }`}
             onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar: Return Button & Mini Command Input */}
          <div className="w-full max-w-lg mb-8 space-y-3">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setCurrentView('terminal');
                  setHintMessage(null);
                }}
                  className={`px-2.5 py-1 text-xs sm:text-sm border cursor-pointer font-bold tracking-wider uppercase transition-colors ${
                  isDark
                     ? 'border-white/60 hover:border-white hover:bg-white hover:text-black text-white'
                     : 'border-black/60 hover:border-black hover:bg-black hover:text-white text-black'
                  }`}
                title="返回 (Esc)"
              >
                [ ◄ 返回 ]
              </button>
            </div>

            {/* Mini Command Input Bar for List View */}
           <form onSubmit={handleMiniSubmit} className="relative flex items-center w-full" onClick={(e) => e.stopPropagation()}>
              <span className={`mr-2 text-xs font-bold opacity-70 ${isDark ? 'text-white' : 'text-black'}`}>&gt;</span>
              <input
                type="text"
                value={miniInputValue}
                onChange={(e) => setMiniInputValue(e.target.value)}
                placeholder="輸入指令..."
                spellCheck={false}
              className={`w-full text-xs sm:text-sm py-1.5 px-3 border outline-none font-mono tracking-wider cursor-text select-text ${
                isDark
                ? 'bg-black border-white/40 focus:border-white placeholder-white/30 text-white'
                : 'bg-white border-black/40 focus:border-black placeholder-black/30 text-black'
                }`}
                />
                </form>

            {/* Hint message in list view (改為純白提示，黃色專供 inspect 物件使用) */}
            {hintMessage && (
              <div className={`text-xs font-mono tracking-wider animate-comfortable-blink ${isDark ? 'text-white' : 'text-black'}`}>
                {hintMessage}
              </div>
            )}
          </div>

          {/* Directory Tree */}
          {unlockedItems.length === 0 ? (
            <div className="text-xs sm:text-sm opacity-40 tracking-wider">
              ( empty )
            </div>
          ) : (
            <div className="space-y-6 w-full max-w-lg">
              {/* 1. Top Group: Other text commands (最頂端其他文字指令) */}
              {otherItems.length > 0 && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => toggleFolder('others')}
                    className="flex items-center gap-2 text-sm sm:text-base font-bold tracking-wider cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <span className="w-3 text-center opacity-70">{collapsedFolders['others'] ? '▶' : '▼'}</span>
                    <span>[ {getFolderDisplayName('others')} ]</span>
                  </button>

                  {!collapsedFolders['others'] && (
               <div className={`pl-6 ml-1.5 border-l space-y-1.5 ${
  isDark ? 'border-white/60' : 'border-black/40'
}`}>
                   {otherItems.map(item => (
                     <div key={item.id}>
                      <button
                         type="button"
                        onClick={() => {
                          setPreviousView('list');
                          setCurrentView(item.view);
                        }}
                       className={`cursor-pointer text-xs sm:text-sm tracking-wider transition-colors py-0.5 block text-left ${
                         isDark ? 'text-white/90 hover:underline hover:text-white' : 'text-black/90 hover:underline hover:text-black'
                       }`}
                      >
                         {item.cmd}
                      </button>
                </div>
                 ))}
                </div>
                  )}
                </div>
              )}

              {/* 2. Inspect Commands Group (調查物件專屬資料夾) */}
              {inspectItems.length > 0 && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => toggleFolder('inspect')}
                    className="flex items-center gap-2 text-sm sm:text-base font-bold tracking-wider cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <span className="w-3 text-center opacity-70">{collapsedFolders['inspect'] ? '▶' : '▼'}</span>
                    <span>[ {getFolderDisplayName('inspect')} ]</span>
                  </button>

                  {!collapsedFolders['inspect'] && (
                    <div className={`pl-6 ml-1.5 border-l space-y-1.5 ${
  isDark ? 'border-white/60' : 'border-black/40'
}`}>
                      {inspectItems.map(item => (
                        <div key={item.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setPreviousView('list');
                              setCurrentView(item.view);
                            }}
                            className={`cursor-pointer text-xs sm:text-sm tracking-wider transition-colors py-0.5 block text-left ${
                                isDark ? 'text-white/90 hover:underline hover:text-white' : 'text-black/90 hover:underline hover:text-black'
                            }`}
                          >
                            {item.cmd}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 3. Numbered Chapter Groups: 01, 02, 03... */}
              {sortedPrefixes.map(prefix => {
                const items = chapterGroups[prefix] || [];
                const isCollapsed = !!collapsedFolders[prefix];
                return (
                  <div key={prefix} className="space-y-2">
                    <button
                      type="button"
                      onClick={() => toggleFolder(prefix)}
                      className="flex items-center gap-2 text-sm sm:text-base font-bold tracking-wider cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <span className="w-3 text-center opacity-70">{isCollapsed ? '▶' : '▼'}</span>
                      <span>[ {getFolderDisplayName(prefix)} ]</span>
                    </button>

                    {!isCollapsed && (
                      <div className={`pl-6 ml-1.5 border-l space-y-1.5 ${
  isDark ? 'border-white/60' : 'border-black/40'
}`}>
                        {items.map(item => (
                          <div key={item.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setPreviousView('list');
                                setCurrentView(item.view);
                              }}
                              className={`cursor-pointer text-xs sm:text-sm tracking-wider transition-colors py-0.5 block text-left ${
                                 isDark ? 'text-white/90 hover:underline hover:text-white' : 'text-black/90 hover:underline hover:text-black'
                               }`}
                            >
                              {item.cmd}
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
    </>
  );
}
