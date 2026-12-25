// The projects shown in the Projects section, in display order.
export interface Project {
  title: string;
  image: string;
  alt: string;
  description: string;
  howIBuiltIt: string;
  tags: string[];
  /** Public source code. Leave out for a private project. */
  repo?: string;
  /** The project's own website, if it has one. */
  website?: string;
}

export const projects: Project[] = [
  {
    title: 'Scrub',
    image: '/img/scrub.webp',
    alt: 'Scrub app start screen with the three steps',
    description:
      'An Android app that finds every photo of a person on your phone using on-device face recognition, then moves them to the trash or a private vault. You add a clear photo of the person, tap their face, and Scrub scans the whole gallery. You decide which matches go to the trash and which get hidden. Nothing is removed until you confirm.',
    // TODO: explain how the private vault works.
    howIBuiltIt:
      'Kotlin with Jetpack Compose. ML Kit finds the faces, which are aligned, turned into FaceNet embeddings with TensorFlow Lite (LiteRT) and matched by cosine similarity, with filters for size, pose and blur and an adjustable threshold. Everything runs on the phone, so no photo leaves it. Embeddings are cached so repeat scans only process new photos, and the matching, caching and face pipeline are covered by JUnit and instrumented tests.',
    tags: ['Kotlin', 'Jetpack Compose', 'ML Kit', 'TensorFlow Lite'],
    website: 'https://stefannajdoskii.github.io/Scrub/',
  },
  {
    title: 'FinTrack',
    image: '/img/fintrack.webp',
    alt: 'FinTrack dashboard with balance, income, expenses and charts',
    description:
      'A personal finance manager with a built-in AI assistant that answers questions about your own spending. Bank, cash and crypto accounts in several currencies, income and expense tracking, charts, light and dark themes, English and Macedonian.',
    howIBuiltIt:
      'Spring Boot on Java 21 with Spring Security and JPA, storing data in PostgreSQL. The frontend is plain HTML, CSS and JavaScript with Chart.js. The assistant runs a local model in Ollama: the backend works out the totals in Java with BigDecimal and passes them to the model as fixed numbers, so the model never does arithmetic and no data leaves the machine.',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Ollama', 'JavaScript'],
    repo: 'https://github.com/StefanNajdoskii/Personal-Finance-Manager',
  },
  {
    title: 'Rent-a-Car MK',
    image: '/img/rentacar.webp',
    alt: 'Rent-a-Car MK logo',
    description:
      'An Android app for browsing, booking and managing car rentals, built as a university project at FICT. Pick a car and the dates, confirm the booking and see your booking history. Sign in with email, Google, Facebook or as a guest. Dark mode and Macedonian are built in.',
    howIBuiltIt:
      'Kotlin with MVVM, LiveData and the Navigation component, styled with Material 3. Cars and bookings live in Cloud Firestore and are mirrored in a Room database so they can be read offline. Booking confirmations arrive through Firebase Cloud Messaging.',
    tags: ['Kotlin', 'Firebase', 'Room', 'Material 3'],
    repo: 'https://github.com/StefanNajdoskii/rentacar-pmp',
  },
  {
    title: 'PixelCapture',
    image: '/img/pixelcapture.webp',
    alt: 'PixelCapture main window',
    description:
      'A screen recorder for Windows built with JavaFX. It records the whole screen or a selected area to MP4 with microphone audio, using FFmpeg through JavaCV. Pause and resume, webcam overlay, hotkeys, system tray, dark and light themes.',
    // TODO: add the hardest technical problem you solved.
    howIBuiltIt:
      "The screen is grabbed with Java's AWT Robot and the microphone with javax.sound. A recording service runs the idle/recording/paused states and writes H.264 video and AAC audio through FFmpeg (JavaCV). Settings are saved with the Java Preferences API, and Maven packages everything into one JAR.",
    tags: ['Java', 'JavaFX', 'FFmpeg / JavaCV', 'Maven'],
    repo: 'https://github.com/StefanNajdoskii/PixelCapture',
  },
];
