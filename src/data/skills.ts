// Skills card in the About section: each skill points to the project that uses it.
export const skills: { group: string; items: [skill: string, usedIn: string][] }[] = [
  {
    group: 'Android',
    items: [
      ['Kotlin', 'Scrub, Rent-a-Car MK'],
      ['Jetpack Compose', 'Scrub'],
      ['ML Kit, TensorFlow Lite', 'Scrub'],
      ['Firebase, Firestore', 'Rent-a-Car MK'],
      ['Room, MVVM', 'Rent-a-Car MK'],
    ],
  },
  {
    group: 'Backend',
    items: [
      ['Java, Spring Boot', 'FinTrack'],
      ['PostgreSQL', 'FinTrack'],
      ['Ollama (local AI)', 'FinTrack'],
    ],
  },
  {
    group: 'Desktop',
    items: [
      ['Java, JavaFX', 'PixelCapture'],
      ['FFmpeg / JavaCV', 'PixelCapture'],
      ['Maven', 'PixelCapture'],
    ],
  },
  {
    group: 'Web',
    items: [
      ['HTML, CSS, JavaScript', 'FinTrack'],
      ['Chart.js', 'FinTrack'],
    ],
  },
];
