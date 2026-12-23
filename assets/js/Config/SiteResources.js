(function () {
  'use strict';

  const A = './assets/';

  const SITE_FONT_STYLES = window.SiteFonts && Array.isArray(window.SiteFonts.externalStyles)
    ? window.SiteFonts.externalStyles
    : [];

  const FULL_CALENDAR = {
    styles: [
      {
        href: 'https://cdn.jsdelivr.net/npm/fullcalendar@5.11.3/main.min.css'
      }
    ],
    scripts: [
      {
        src: 'https://cdn.jsdelivr.net/npm/fullcalendar@5.11.3/main.min.js'
      },
      {
        src: 'https://cdn.jsdelivr.net/npm/fullcalendar@5.11.3/locales-all.min.js'
      }
    ]
  };

  const SCHEDULE_STYLES = [
    A + 'css/schedule/schedule-shell.css',
    A + 'css/schedule/schedule-calendar.css',
    A + 'css/schedule/schedule-general-timetable.css',
    A + 'css/schedule/schedule-modal.css',
    A + 'css/schedule/schedule-ustc-base.css',
    A + 'css/schedule/schedule-course-cells.css',
    A + 'css/schedule/schedule-semester-controls.css',

    A + 'css/schedule/schedule-export-toolbar.css',
    A + 'css/schedule/schedule-export-print.css',
    A + 'css/schedule/schedule-week-selector.css'
  ];

  window.SiteResources = {
    site: {
      title: 'alienshun',
      favicon: {
        href: A + 'images/favicon.png',
        type: 'image/png'
      }
    },

    offline: {
      enabled: true,
      serviceWorker: '/sw.js',
      scope: '/',

      /*
        Register the offline fallback service worker only after the page has become quiet.
        This keeps sw.js from competing with first-load resources and page warm-up scripts.
      */
      registerDelay: 2000,
      registerTimeout: 2000,
      resourceQuietWindow: 2200,
      maxRegisterDelay: 12000,
      waitForFonts: true,
      fontWaitTimeout: 3000,
      updateViaCache: 'none'
    },

    /*
      Cover video resources are derived from images.coverFiles.

      Naming rule:
      assets/images/cover/cover_1.webp
      assets/animation/cover/cover_1.mp4

      The video file names are intentionally not listed again, so the cover
      image list remains the single source of truth.
    */
    coverVideo: {
      enabled: true,
      dir: A + 'animation/cover/',
      extension: '.mp4'
    },

    navigation: {
      defaultPage: 'resume',
      pages: ['resume', 'schedule', 'social', 'toolkit', 'life'],

      warmup: {
        /*
          Visitor-experience-first warm-up policy:
          - The cover remains the first critical visual target.
          - Once the cover background is ready, all main modules keep warming.
          - Hidden/easter-egg pages are excluded.
          - FullCalendar and Life moment details stay lazy-loaded.
        */
        afterCover: ['resume', 'schedule', 'social', 'life'],
        afterFirstPage: ['resume', 'schedule', 'social', 'life'],

        delayAfterCover: 250,
        delayAfterFirstPage: 600,
        delayBetweenPages: 350,
        idleAfterCover: 150,
        idleAfterFirstPage: 500,
        hoverDelay: 60
      }
    },

    external: {
      styles: [
        ...SITE_FONT_STYLES
      ],

      libraries: {
        fullCalendar: FULL_CALENDAR
      },

      // Analytics disabled by default while Social stats UI is hidden.
      // Uncomment to enable GoatCounter tracking on alienshun.goatcounter.com.
      analytics: []
      /*
      analytics: [
        {
          src: 'https://gc.zgo.at/count.js',
          attrs: {
            async: true,
            'data-goatcounter': 'https://alienshun.goatcounter.com/count'
          }
        }
      ]
      */
    },

    preload: {
      fonts: {}
    },

    styles: {
      core: [
        A + 'css/fonts.css',

        A + 'css/base/core.css',
        A + 'css/base/site-zoom.css',
        A + 'css/layout/page-shell.css',
        A + 'css/components/legacy-controls.css',
        A + 'css/components/expanders.css',
        A + 'css/base/dark-mode.css',

        A + 'css/top-nav.css',
        A + 'css/cover/cover-shell.css',
        A + 'css/cover/cover-identity.css',
        A + 'css/cover/cover-enter.css'
      ]
    },

    scripts: {
      core: [
        A + 'js/Functions/Top-nav.js',

        A + 'js/Functions/cover/CoverBackground.js',
        A + 'js/Functions/cover/CoverDepthMotion.js',
        A + 'js/Functions/cover/CoverEnterHint.js',
        A + 'js/Functions/cover/Cover.js',

        A + 'js/Functions/general/Clock.js',
        A + 'js/Functions/general/Theme.js',
        A + 'js/Functions/general/Translate.js',
        A + 'js/Functions/general/Expanders.js',
        A + 'js/Functions/general/Custom-cursors.js',
        A + 'js/Functions/general/SitePreloader.js',
        A + 'js/Functions/general/SitePages.js'
      ],

      bootstrap: [
        A + 'js/Functions/bootstrap/BootstrapRoutes.js',
        A + 'js/Functions/bootstrap/BootstrapWarmup.js',
        A + 'js/Functions/bootstrap/BootstrapCoverInput.js',
        A + 'js/Functions/bootstrap/Bootstrap.js'
      ]
    },

    pages: {
      resume: {
        route: 'about',
        domId: 'resume',
        mountId: 'mount-resume',
        styles: [
          A + 'css/about/about.css'
        ],
        scripts: [
          A + 'js/Content/EN/about/resume_EN.js',
          A + 'js/Content/ZH/about/resume_ZH.js',
          A + 'js/Functions/about/AboutResumeRender.js'
        ]
      },

      schedule: {
        route: 'schedule',
        domId: 'schedule',
        mountId: 'mount-schedule',
        styles: [
          ...SCHEDULE_STYLES
        ],
        scripts: [
          A + 'js/Content/EN/schedule/schedule_EN.js',
          A + 'js/Content/ZH/schedule/schedule_ZH.js',
          A + 'js/Config/ScheduleSemesterConfig.js',
          A + 'js/Functions/schedule/ScheduleUstcClasses.js',
          A + 'js/Functions/schedule/ScheduleCalendarGeneral.js',
          A + 'js/Functions/schedule/ScheduleCore.js',
          A + 'js/Functions/schedule/ScheduleRoutes.js',
          A + 'js/Functions/schedule/ScheduleExport.js',
          A + 'js/Functions/schedule/ScheduleSemesterSelector.js',
          A + 'js/Functions/schedule/ScheduleWeekSelector.js',
          A + 'js/Functions/schedule/ScheduleCellBorderFix.js'
        ]
      },

      social: {
        route: 'social',
        domId: 'social',
        mountId: 'mount-social',
        styles: [
          A + 'css/social/social-cards.css',
          A + 'css/social/social-stats.css'
        ],
        scripts: [
          A + 'js/Content/EN/social/social_EN.js',
          A + 'js/Content/ZH/social/social_ZH.js',
          A + 'js/Functions/social/SocialRender.js',
          A + 'js/Functions/social/SocialStats.js',
          A + 'js/Functions/social/SocialComments.js'
        ]
      },

      toolkit: {
        route: 'toolkit',
        domId: 'toolkit',
        mountId: 'mount-toolkit',
        styles: [
          A + 'css/toolkit/toolkit.css'
        ],
        scripts: [
          A + 'js/Content/EN/toolkit/toolkit_EN.js',
          A + 'js/Content/ZH/toolkit/toolkit_ZH.js',
          A + 'js/Functions/toolkit/Toolkit.js'
        ]
      },

      life: {
        route: 'life',
        domId: 'life',
        mountId: 'mount-life',
        styles: [
          A + 'css/life/life.css'
        ],
        scripts: [
          A + 'js/Content/EN/life/life_EN.js',
          A + 'js/Content/ZH/life/life_ZH.js',
          A + 'js/Functions/life/Life.js'
        ]
      }
    },

    images: {
      favicon: A + 'images/favicon.png',
      avatar: A + 'images/avatar.jpg',

      coverDir: A + 'images/cover/',

      coverFiles: [
        'cover_1.webp',
        'cover_2.webp',
        'cover_3.webp',
        'cover_4.webp',
        'cover_5.webp',
        'cover_6.webp',
        'cover_7.webp',
        'cover_8.webp',
        'cover_9.webp',
        'cover_10.webp',
        'cover_11.webp',
        'cover_12.webp'
      ],

      about: {
        profile: A + 'images/about/profile.jpg'
      }
    }
  };
})();