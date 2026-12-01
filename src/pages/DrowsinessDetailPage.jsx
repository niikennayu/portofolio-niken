import { useNavigate } from 'react-router-dom';
import {
  Camera,
  Eye,
  Activity,
  Sliders,
  Volume2,
  Cpu,
  User,
  GraduationCap,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import ProjectDetailTemplate from '../components/ProjectDetailTemplate';

const TECH = [
  {
    name: 'Embedded C/C++',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
  },
  {
    name: 'ESP32-S3-CAM (ESP32-S3-N16R8)',
    url: 'https://cdn.simpleicons.org/espressif/E7352C',
  },
  { name: 'Edge Computer Vision', url: null },
  { name: 'Eye Aspect Ratio (EAR) Algorithm', url: null },
  { name: 'Active Buzzer', url: null },
];

const PIPELINE_STEPS = [
  {
    id: 'acquisition',
    step: '01',
    title: 'Image Acquisition',
    subtitle: 'ESP32-S3-CAM Capture',
    icon: Camera,
    color: '#06b6d4',
    detail:
      'The onboard CMOS camera sensor on the ESP32-S3-CAM captures sequential visual frames via DMA directly into local microcontroller buffer memory without requiring cloud streaming.',
    snippet: `// 01 Acquire real-time camera frame on ESP32-S3-CAM
camera_fb_t *fb = esp_camera_fb_get();
if (!fb) {
  ESP_LOGE("CAM", "Frame acquisition failed");
  return;
}
// Process frame locally in on-device PSRAM / SRAM`,
  },
  {
    id: 'roi',
    step: '02',
    title: 'Eye & Face Detection',
    subtitle: 'ROI Localization',
    icon: Eye,
    color: '#a855f7',
    detail:
      'On-device Embedded C/C++ routines localize the facial boundary and isolate the ocular Region of Interest (ROI) so compute cycles stay focused on eye state evaluation.',
    snippet: `// 02 Localize face & isolate ocular ROI
Rect faceROI = detectFaceRegion(fb);
if (!faceROI.valid) return;

Rect leftEyeROI  = extractEyeROI(faceROI, EYE_LEFT);
Rect rightEyeROI = extractEyeROI(faceROI, EYE_RIGHT);`,
  },
  {
    id: 'ear',
    step: '03',
    title: 'EAR Calculation',
    subtitle: 'Eye Openness Metric',
    icon: Activity,
    color: '#8b5cf6',
    detail:
      'Computes an Eye Aspect Ratio (EAR)-based metric comparing vertical eyelid aperture against horizontal eye dimensions to quantify openness across frames.',
    snippet: `// 03 Compute Eye Aspect Ratio (EAR) approximation
float eyeHeight = measureEyelidAperture(leftEyeROI);
float eyeWidth  = measureEyeSpan(leftEyeROI);

float currentEAR = eyeHeight / (eyeWidth + 1e-4f);`,
  },
  {
    id: 'smoothing',
    step: '04',
    title: 'Temporal Smoothing',
    subtitle: 'Duration Filtering',
    icon: Sliders,
    color: '#10b981',
    detail:
      'Aggregates EAR readings across a rolling temporal frame window to smooth inter-frame noise and prevent normal involuntary blinks from triggering false fatigue alarms.',
    snippet: `// 04 Rolling temporal window & blink duration check
earWindow[winIdx] = currentEAR;
winIdx = (winIdx + 1) % WINDOW_SIZE;

float smoothedEAR = averageWindow(earWindow, WINDOW_SIZE);
if (smoothedEAR < EAR_THRESHOLD) {
  closedFrameCounter++;
} else {
  closedFrameCounter = 0;
}`,
  },
  {
    id: 'alert',
    step: '05',
    title: 'Instant Audio Alert',
    subtitle: 'Active Buzzer GPIO',
    icon: Volume2,
    color: '#f59e0b',
    detail:
      'Once consecutive eye-closure frames cross the calibrated duration threshold, the ESP32-S3 drives the active piezo buzzer pin HIGH to warn the driver immediately.',
    snippet: `// 05 Trigger high-frequency active buzzer alert
if (closedFrameCounter >= DROWSY_FRAME_THRESHOLD) {
  digitalWrite(BUZZER_PIN, HIGH); // Instant audio alert
} else {
  digitalWrite(BUZZER_PIN, LOW);
}
esp_camera_fb_return(fb);`,
  },
];

const ARCHITECTURE_TABS = [
  {
    id: 'eye-detection',
    label: 'Real-Time Eye Detection',
    icon: Eye,
    headline: 'On-Device Visual Processing with Embedded C/C++',
    points: [
      'Captures continuous visual frames directly from the ESP32-S3-CAM camera module without offloading images to an external cloud server.',
      'Isolates facial and ocular regions in Embedded C/C++ to keep memory consumption bounded on the ESP32-S3-N16R8 module.',
      'Releases frame buffers back to the camera DMA pool after each cycle for predictable real-time responsiveness.',
    ],
    metric: '100% Edge',
    metricLabel: 'No Cloud / Internet Required',
  },
  {
    id: 'ear-classification',
    label: 'Drowsiness Classification (EAR)',
    icon: Activity,
    headline: 'Eye Aspect Ratio Estimation & Blink Duration Thresholding',
    points: [
      'Evaluates eye openness continuously using an Eye Aspect Ratio (EAR)-based metric comparing eyelid separation to eye width.',
      'Applies temporal window smoothing across consecutive frames so single-frame noise does not destabilize classification.',
      'Distinguishes brief natural blinks from sustained eye closure indicating fatigue or microsleep via a consecutive-frame threshold.',
    ],
    metric: 'EAR Metric',
    metricLabel: 'Open vs. Drowsy Classification',
  },
  {
    id: 'audio-alert',
    label: 'Instantaneous Audio Alert',
    icon: Volume2,
    headline: 'Hardware Buzzer Integration for Immediate Driver Warning',
    points: [
      'Integrates an active piezo buzzer wired on a prototyping breadboard directly to the ESP32-S3 GPIO output.',
      'Fires an instantaneous high-frequency audible alarm the moment the drowsy state duration threshold is reached.',
      'Automatically resets buzzer output once driver alertness returns and eye openness recovers above threshold.',
    ],
    metric: 'GPIO Direct',
    metricLabel: 'Instant Acoustic Alert',
  },
  {
    id: 'embedded-constraints',
    label: 'Hardware & Challenges',
    icon: Cpu,
    headline: 'Engineering Under Embedded Compute Constraints',
    points: [
      'Limited Embedded Resources: Optimized frame acquisition and ROI calculations to operate cleanly within ESP32-S3 memory and clock limits.',
      'Noisy Visual Readings: Mitigated frame-to-frame lighting or movement fluctuations through rolling temporal smoothing.',
      'False-Positive Prevention: Required sustained eye closure duration before activating the alarm rather than reacting to single closed frames.',
    ],
    metric: 'ESP32-S3',
    metricLabel: 'N16R8 Dual-Core MCU',
  },
];

function HardwareShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-center bg-[#060212]">
      {/* Real Hardware Photograph */}
      <div className="lg:col-span-6 p-6 sm:p-8 flex items-center justify-center bg-gradient-to-b from-[#0b041c] to-[#05020d]">
        <div className="relative max-w-xs sm:max-w-sm w-full rounded-2xl overflow-hidden border border-violet-500/30 shadow-[0_0_40px_rgba(139,92,246,0.22)]">
          <img
            src="/esp32-device.jpg"
            alt="Real hardware prototype of Driver Drowsiness Detection System using ESP32-S3-N16R8 camera module and active buzzer mounted on breadboard"
            className="w-full h-auto object-contain rounded-2xl transition-transform duration-700 group-hover:scale-[1.02]"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05020a]/60 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Hardware Physical Component Breakdown */}
      <div className="lg:col-span-6 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-violet-500/15 space-y-4">
        <div>
          <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-1">
            Physical Hardware Prototype
          </p>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            ESP32-S3-CAM & Active Buzzer Setup
          </h3>
          <p className="text-xs sm:text-sm text-slate-300/85 mt-2 leading-relaxed">
            Actual hardware unit assembled on a dual mini breadboard. All frame capture, EAR computation, and alarm actuation run natively on the microcontroller without cloud dependency.
          </p>
        </div>

        <div className="space-y-3 pt-1">
          {[
            {
              title: 'ESP32-S3-N16R8 (ESP32-S3 WROOM)',
              badge: 'Edge MCU',
              desc: 'Main dual-core microcontroller with native dual USB-C interfaces executing Embedded C/C++ vision logic.',
            },
            {
              title: 'Onboard Camera Sensor Module',
              badge: 'Visual Input',
              desc: 'Ribbon-connected CMOS camera lens capturing periodic real-time facial and eye frames.',
            },
            {
              title: 'Active Piezo Buzzer',
              badge: 'Audio Alert',
              desc: 'Wired to GPIO pins on the top breadboard rail to emit high-frequency warnings upon drowsiness detection.',
            },
            {
              title: 'Dual Mini Breadboard & Jumpers',
              badge: 'Prototype Rig',
              desc: 'Compact modular wiring connecting power, ground, and buzzer signal pins reliably during testing.',
            },
          ].map((part, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-violet-950/25 border border-violet-500/15"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <h4 className="text-xs sm:text-sm font-bold text-white">{part.title}</h4>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  {part.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{part.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DrowsinessDetailPage() {
  const navigate = useNavigate();

  return (
    <ProjectDetailTemplate
      documentTitle="Driver Drowsiness Detection System – Niken Ayu Salsabila"
      headerBadgeText="Hardware Prototype"
      headerRightAction={
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-200 text-xs font-semibold">
          <span>ESP32-S3-CAM</span>
        </span>
      }
      heroPills={[
        'Embedded Systems & Edge CV',
        'Edge Computer Vision · ESP32-S3-CAM',
        '2026',
      ]}
      titleLeading="Driver Drowsiness"
      titleHighlight="Detection System"
      heroDescription={
        <>
          Real-time edge computer vision drowsiness detection system engineered on the{' '}
          <strong className="text-white">ESP32-S3-CAM (ESP32-S3-N16R8)</strong>{' '}
          microcontroller without depending on internet or cloud connectivity. Processes
          facial and eye regions on-device using an Eye Aspect Ratio (EAR) approach to
          trigger an instantaneous active buzzer alarm upon detecting fatigue or
          microsleep.
        </>
      }
      quickMetrics={[
        { label: 'Target Hardware', val: 'ESP32-S3-N16R8', desc: 'On-device edge compute' },
        { label: 'Detection Approach', val: 'EAR Algorithm', desc: 'Ocular openness ratio' },
        { label: 'Noise Filtering', val: 'Temporal Window', desc: 'Multi-frame smoothing' },
        { label: 'Warning Output', val: 'Active Buzzer', desc: 'Instant audio alert' },
      ]}
      heroPrimaryAction={
        <a
          href="#showcase"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold tracking-wide transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] group"
        >
          <span>Inspect Hardware</span>
          <Camera className="w-4 h-4 group-hover:scale-105 transition-transform" />
        </a>
      }
      showcaseWindowTitle="hardware-prototype · ESP32-S3-CAM + Active Buzzer"
      showcaseWindowStatus="Real Prototype Photo"
      showcaseContent={<HardwareShowcase />}
      techStack={TECH}
      metadataCards={[
        {
          icon: User,
          label: 'My Engineering Role',
          value: 'Embedded Systems Developer',
          desc: 'Firmware, EAR Logic & Hardware Wiring',
        },
        {
          icon: GraduationCap,
          label: 'Course Context',
          value: 'Teknologi Terbaru SI',
          desc: 'Final Project Implementation',
        },
        {
          icon: Calendar,
          label: 'Project Period',
          value: '2026',
          desc: 'Edge Vision Prototyping',
        },
      ]}
      scopeParagraph={
        <>
          Developed as a final project for the{' '}
          <strong className="text-violet-300">
            Teknologi Terbaru Sistem Informasi
          </strong>{' '}
          course in 2026. The implementation focuses on overcoming constrained
          microcontroller resources by processing periodic camera frames, localizing the
          eye Region of Interest (ROI), computing EAR-based eye openness with temporal
          smoothing across frames, and actuating a hardware buzzer immediately when
          prolonged eye closure occurs — operating completely offline on edge hardware.
        </>
      }
      pipelineEyebrow="Interactive Flow"
      pipelineHeading="Edge Processing & Alert Workflow"
      pipelineSteps={PIPELINE_STEPS}
      pipelineSnippetFilename="drowsiness_edge.cpp"
      tabsEyebrow="Technical Specs"
      tabsHeading="Key Features & Implementation"
      architectureTabs={ARCHITECTURE_TABS}
      tabsSubtitle="Embedded computer vision architecture and hardware integration."
      ctaBadge="Embedded Edge Case Study"
      ctaHeading="Explore More Engineering Work"
      ctaDescription="Review other full-stack web, mobile, and backend projects in the portfolio."
      ctaPrimaryButton={
        <button
          type="button"
          onClick={() => navigate('/projects/smart-water-meter')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold transition-all shadow-[0_0_25px_rgba(139,92,246,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
        >
          <span>View Smart Water Meter</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      }
      footerProjectTitle="Driver Drowsiness Detection System"
    />
  );
}
