(function () {
  'use strict';

  const accessFile = 'course-access.json';
  const lessonPattern = /MRECode_Student_Lesson_(\d{2})_[^/]+\.html$/;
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
    16
  ],
  "lessonFiles": {
    "10": "MRECode_Student_Lesson_10_Excel_Formulas_Functions_References.html",
    "11": "MRECode_Student_Lesson_11_Excel_IF_COUNTIF_SUMIF_Sort_Filter.html",
    "12": "MRECode_Student_Lesson_12_Excel_Charts_Output_Integrated_Project.html",
    "13": "MRECode_Student_Lesson_13_PowerPoint_Slides_Structure_Visual_Design.html",
    "14": "MRECode_Student_Lesson_14_PowerPoint_Objects_Charts_Effects_Delivery.html",
    "15": "MRECode_Student_Lesson_15_Cyber_Security_Safe_Web_Data_Protection.html",
    "16": "MRECode_Student_Lesson_16_AI_Essentials_Responsible_Generative_AI.html",
    "01": "MRECode_Student_Lesson_01_ICDL_Introduction_Computers_Devices.html",
    "02": "MRECode_Student_Lesson_02_Windows_Applications_Files_Storage.html",
    "03": "MRECode_Student_Lesson_03_Networks_Web_Search_Online_Information.html",
    "04": "MRECode_Student_Lesson_04_Email_Online_Communication_Calendar_Cloud.html",
    "05": "MRECode_Student_Lesson_05_Word_Basics_Document_Creation_Editing.html",
    "06": "MRECode_Student_Lesson_06_Word_Paragraphs_Lists_Styles_Page_Layout.html",
    "07": "MRECode_Student_Lesson_07_Word_Tables_Images_Mail_Merge_Output.html",
    "08": "MRECode_Student_Lesson_08_Word_Integrated_Project_Documents_Review.html",
    "09": "MRECode_Student_Lesson_09_Excel_Cells_Data_Worksheets_Formatting.html"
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
    document.title = 'الدرس غير متاح';
    document.body.innerHTML = `
      <main style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#f5f7fb;font-family:Segoe UI,Tahoma,Arial;text-align:center;color:#172033">
        <section style="max-width:500px;background:#fff;padding:32px;border-radius:20px;box-shadow:0 14px 38px rgba(20,34,66,.08)">
          <div style="font-size:42px">🔒</div><h1>الدرس غير متاح الآن</h1>
          <p>هذا الدرس لم يتم فتحه بعد. ارجع إلى قائمة الدروس أو تواصل مع المدرّس.</p>
          <a href="index.html" style="display:inline-block;margin-top:10px;padding:10px 16px;border-radius:10px;background:#2855d9;color:#fff;text-decoration:none;font-weight:700">قائمة الدروس</a>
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
      previousLink.textContent = 'الدرس السابق';
    } else {
      previousLink.remove();
    }

    if (nextLesson) {
      nextLink.href = lessonFiles[String(nextLesson).padStart(2, '0')];
      nextLink.textContent = 'الدرس التالي';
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
