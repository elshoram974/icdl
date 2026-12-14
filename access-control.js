(function () {
  'use strict';

  const accessFile = 'course-access.json';
  const lessonPattern = /MRECode_Student_Lesson_(\d{2})_[^/]+?(?:\.html)?$/;
  // Local files provide the full downloaded course; web access uses the JSON schedule.
  const localPreviewConfig = Object.freeze({
  "openLessons": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33
  ],
  "lessonFiles": {
    "10": "MRECode_Student_Lesson_10_Word_Select_Copy_Font.html",
    "11": "MRECode_Student_Lesson_11_Word_Paragraphs_Lists.html",
    "12": "MRECode_Student_Lesson_12_Word_Styles_Page_Layout.html",
    "13": "MRECode_Student_Lesson_13_Word_Tables_Pictures.html",
    "14": "MRECode_Student_Lesson_14_Word_Mail_Merge_Print.html",
    "15": "MRECode_Student_Lesson_15_Word_Project_CV.html",
    "16": "MRECode_Student_Lesson_16_Word_Project_Letter_Delivery.html",
    "17": "MRECode_Student_Lesson_17_Excel_Start_Cells_Data.html",
    "18": "MRECode_Student_Lesson_18_Excel_Columns_Format_Sheets_Sort.html",
    "19": "MRECode_Student_Lesson_19_Excel_Formulas_First.html",
    "20": "MRECode_Student_Lesson_20_Excel_References_Functions.html",
    "21": "MRECode_Student_Lesson_21_Excel_IF_COUNTIF_SUMIF.html",
    "22": "MRECode_Student_Lesson_22_Excel_Sort_Filter_Validation.html",
    "23": "MRECode_Student_Lesson_23_Excel_Project_Data_Summary.html",
    "24": "MRECode_Student_Lesson_24_Excel_Charts_Printing.html",
    "25": "MRECode_Student_Lesson_25_PowerPoint_Start_Slides.html",
    "26": "MRECode_Student_Lesson_26_PowerPoint_Design_Master_Pictures.html",
    "27": "MRECode_Student_Lesson_27_PowerPoint_Tables_Charts_Shapes.html",
    "28": "MRECode_Student_Lesson_28_PowerPoint_Effects_Delivery.html",
    "29": "MRECode_Student_Lesson_29_Security_Threats_Phishing.html",
    "30": "MRECode_Student_Lesson_30_Security_Passwords_Backup.html",
    "31": "MRECode_Student_Lesson_31_AI_Basics_Uses.html",
    "32": "MRECode_Student_Lesson_32_AI_Prompt_Verify.html",
    "33": "MRECode_Student_Lesson_33_AI_Tools_By_Field.html",
    "01": "MRECode_Student_Lesson_01_Computer_And_Parts.html",
    "02": "MRECode_Student_Lesson_02_Mouse_Keyboard_Ports_Power.html",
    "03": "MRECode_Student_Lesson_03_Windows_Desktop_Apps_Settings.html",
    "04": "MRECode_Student_Lesson_04_Files_Folders.html",
    "05": "MRECode_Student_Lesson_05_Network_Internet_Browser.html",
    "06": "MRECode_Student_Lesson_06_Search_Evaluate_Download.html",
    "07": "MRECode_Student_Lesson_07_Email.html",
    "08": "MRECode_Student_Lesson_08_Calendar_Cloud_Teams.html",
    "09": "MRECode_Student_Lesson_09_Word_Start_Typing_Save.html"
  }
});

  document.documentElement.classList.add('access-checking');

  function lessonNumberFromUrl(value) {
    const match = decodeURIComponent(value).match(lessonPattern);
    return match ? Number(match[1]) : null;
  }

  function addStyles() {
    const style = document.createElement('style');
    style.textContent = `
      html.access-checking body { visibility: hidden; }
      .idxcard.locked, a[data-lesson-locked="true"] { opacity: .58; cursor: not-allowed; }
      .idxcard.locked { background: #f1f3f7; }
      .idxcard.locked b { color: #657084; }
      .mobile-nav[data-buttons="next"] { grid-template-columns: auto 1fr; }
      .mobile-nav[data-buttons="previous"] { grid-template-columns: 1fr auto; }
      .mobile-nav[data-buttons="none"] { grid-template-columns: 1fr; }
      .complete-practice { border-right: 5px solid #2855d9; }
      .complete-practice h3 { color: #203b8e; margin: 18px 0 7px; }
      .complete-practice .step-check { background:#edf9f3; border:1px solid #bce5d1; border-radius:12px; padding:12px 14px; margin-top:14px; color:#15533d; }
      .complete-practice .step-warn { background:#fff7df; border-right:4px solid #d69e00; border-radius:10px; padding:10px 12px; }
      @media (min-width: 761px) {
        .mobile-nav {
          position: fixed;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 8px;
          width: min(540px, calc(100% - 32px));
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 50;
          padding: 10px;
          background: rgba(255,255,255,.96);
          border: 1px solid #e1e6ef;
          border-radius: 16px;
          box-shadow: 0 12px 30px rgba(20,34,66,.16);
        }
        .mobile-nav a {
          padding: 10px 14px;
          border-radius: 10px;
          background: #f1f4f9;
          color: #172033;
          font: 800 14px "Segoe UI",Tahoma,Arial,sans-serif;
          text-align: center;
          text-decoration: none;
        }
        .mobile-nav a.primary { background: #2855d9; color: #fff; }
        .mobile-nav span { color: #657084; font: 700 12px "Segoe UI",Tahoma,Arial,sans-serif; }
      }
    `;
    document.head.append(style);
  }

  function showUnavailable() {
    document.title = 'الحصة غير متاحة';
    document.body.innerHTML = `
      <main style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#f5f7fb;font-family:Segoe UI,Tahoma,Arial;text-align:center;color:#172033">
        <section style="max-width:500px;background:#fff;padding:32px;border-radius:20px;box-shadow:0 14px 38px rgba(20,34,66,.08)">
          <div style="font-size:42px">🔒</div><h1>الحصة غير متاحة الآن</h1>
          <p>هذه الحصة لم تُفتح بعد. ارجع إلى قائمة الحصص أو تواصل مع المدرّس.</p>
          <a href="index.html" style="display:inline-block;margin-top:10px;padding:10px 16px;border-radius:10px;background:#2855d9;color:#fff;text-decoration:none;font-weight:700">قائمة الحصص</a>
        </section>
      </main>`;
  }

  function lockClosedLinks(openLessons) {
    document.querySelectorAll('a[href]').forEach((link) => {
      const lesson = lessonNumberFromUrl(link.getAttribute('href'));
      if (lesson === null || openLessons.has(lesson)) return;
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
      link.dataset.lessonLocked = 'true';
      link.addEventListener('click', (event) => event.preventDefault());
      if (link.classList.contains('idxcard')) {
        link.classList.add('locked');
        const indicator = link.querySelector('b');
        if (indicator) indicator.textContent = '🔒';
      }
    });
  }

  function updateLessonNavigation(currentLesson, openLessons, lessonFiles) {
    const navigation = document.querySelector('.mobile-nav');
    if (!navigation) return;

    const lessons = [...openLessons].sort((first, second) => first - second);
    const currentIndex = lessons.indexOf(currentLesson);
    const previousLesson = lessons[currentIndex - 1];
    const nextLesson = lessons[currentIndex + 1];
    const previousLink = navigation.querySelector('a:not(.primary)');
    const nextLink = navigation.querySelector('a.primary');
    const position = navigation.querySelector('span');

    if (previousLesson) {
      previousLink.href = lessonFiles[String(previousLesson).padStart(2, '0')];
      previousLink.textContent = 'الحصة السابقة';
    } else {
      previousLink.remove();
    }

    if (nextLesson) {
      nextLink.href = lessonFiles[String(nextLesson).padStart(2, '0')];
      nextLink.textContent = 'الحصة التالية';
    } else {
      nextLink.remove();
    }

    if (position) position.textContent = `${currentIndex + 1} / ${lessons.length}`;
    navigation.dataset.buttons = `${previousLesson ? 'previous' : ''}${previousLesson && nextLesson ? '-' : ''}${nextLesson ? 'next' : ''}` || 'none';
  }

  async function applyAccessRules() {
    addStyles();
    try {
      const config = window.location.protocol === 'file:'
        ? localPreviewConfig
        : await fetchAccessConfig();
      if (!Array.isArray(config.openLessons)) throw new Error('Invalid access list.');
      const openLessons = new Set(config.openLessons.filter((lesson) =>
        Number.isInteger(lesson) && Object.hasOwn(config.lessonFiles || {}, String(lesson).padStart(2, '0')),
      ));
      const currentLesson = lessonNumberFromUrl(window.location.pathname);
      if (currentLesson !== null && !openLessons.has(currentLesson)) {
        showUnavailable();
      } else {
        if (currentLesson !== null) {
          updateLessonNavigation(currentLesson, openLessons, config.lessonFiles);
        }
        lockClosedLinks(openLessons);
      }
    } catch (error) {
      console.error('Could not load course-access.json.', error);
      showUnavailable();
    } finally {
      document.documentElement.classList.remove('access-checking');
    }
  }

  async function fetchAccessConfig() {
    const response = await fetch(accessFile, { cache: 'no-store' });
    if (!response.ok) throw new Error('Access list was not found.');
    return response.json();
  }

  applyAccessRules();
}());
