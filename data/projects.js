export const projects = [
{
  id: "Canvas AI",
  title: "Agentic AI Chat Bot",
  summary: "Internal AI Chatbot for automating common application engineering tasks like creating Devices for Building Automation Systems on our Facility & Energy Management Software.",
  imageSrc: "/chat-bot-stock-image.jpg",
  tags: ["React", "Node.js", "DynamoDB", "HVAC", "AWS", "NPM Packages"],
  metrics: ["Currently in private beta, Intended to replace Application Engineers"],
  caseStudy: {
    problem: "Application Engineers needed a way to automate common tasks like creating Devices and I/O Objects including Analog, Bianry, Multistate control points and readings for Building Automation Systems.",
    role: "Full-stack engineer responsible for AI Chatbot architecture from SQS service, Node.js SSE server for real time streaming responses and UI Chat window that can we used accross all products.",
    approach: "Solo Front End Engineer Utilizing Bedrock Agent responses routed through a node.js server hosted on AWS ECS with a SQS queue for processing responses and events.",
    techStack: ["React", "Node.js", "AWS", "NPM Packages"],
    results: [
     "Bundled into a private NPM Package for easy integration into any npm product.",
     "UMD moduel compatibility for legacy code bases",
     "Currently in private beta, Intended to replace Application Engineers",
     "Will result in a 50% or greater reduction in application engineering time."
    ],
    links: [
      { label: "Building Canvas (Beta)", url: "" }
    ]
  }},
  {
  id: "Seymour Connect",
  title: "Seymour Connect - Occupant Interface",
  summary: "The Seymour Connect mobile app is the standard touchless occupant interface. It provides a simple way for occupants to monitor and control their environments and interact with Delta Controls' devices.",
  imageSrc: "/Seymour-Resized-logo.jpg",
  tags: ["React Native", "Bluetooth Low Energy", "Delta Controls Protocols", "AWS Cloud"],
  metrics: ["Used by technicians globally", "Real-time device control and monitoring"],
  caseStudy: {
    problem: "Occupants needed a simple way to monitor and control their environments and interact with Delta Controls’ devices.",
    role: "Full-stack engineer responsible for mobile app architecture, UI/UX, BLE device communication, and AWS cloud integration.",
    approach: "Lead Developer of a React Native app with a clean, modern UI that allows occupants to monitor and control their environments and interact with Delta Controls’ devices. Implemented BLE device communication allowing users to connect to nearby devices. Users can control their environments and interact with Delta Controls’ devices in real-time. Integrated a guest mode the allows users to connect via BLE by using a QR code.",
    techStack: ["React Native", "Bluetooth Low Energy", "Delta Controls Protocols", "AWS Cloud", "BLE-PLX"],
    results: [
     "Real-time device control",
     "Used by technicians globally",
     "Live Polling over BLE"
    ],
    links: [
      { label: "Seymour Connect", url: "https://deltacontrols.com/products/seymour-connect-app/" }
    ]
  }},
  {
  id: "VAV Control Application Deployment",
  title: "VAV Control Application Deployment",
  summary: "Designed architecture for deploying control applications to VAV controllers, automating a previously manual HVAC setup process.",
  imageSrc: "https://bcicontrols.com/wp-content/uploads/2023/10/red-5_2.jpg",
  tags: ["React", "Node.js", "DynamoDB", "HVAC", "AWS", "Node.js Scripting"],
  metrics: ["Reduced algorithm setup time by 40%"],
  caseStudy: {
    problem: "Technicians had to manually configure VAV controller applications—an error-prone workflow that reduced energy efficiency and increased building setup time.",
    role: "Full-stack engineer designing the UI, backend, and DynamoDB data model for algorithm selection and deployment.",
    approach: "Designed a React-Native workflow into the Proviso app, colaborating with our in house HVAC engineering team to enable technicians to write control applications directly to devices in the field or prior to installation using NFC technology. Built an AWS backend with a DynamoDB seeding script for scalable configuration data, and Lambda-powered API calls to fetch and deliver optimized application data to the app in real-time.",
    techStack: ["React", "Node.js", "AWS DynamoDB", "HVAC Protocols", "Node.js Scripting"],
    results: [
      "Reduced setup time by 40% through automated seeding",
      "Improved airflow efficiency and performance consistency across facilities",
      "Eliminated manual input errors",
    ],
    links: [
      { label: "Delta Controls Proviso App", url: "https://deltacontrols.com/products/proviso/" },
      { label: "Delta Controls Official Site", url: "https://www.deltacontrols.com" }
    ]
  }},
  {
  id: "Golf-Swing-Analyzer",
  title: "Golf Swing Analyzer – Video & Annotation App",
  summary: "A high-performance React Native app for capturing golf swings, drawing overlays, and scrubbing through playback for analysis.",
  imageSrc: "https://placehold.co/1200x675/7349FB/FFFFFF/png?text=Golf+Swing+Analyzer",
  tags: ["React Native", "Video Processing", "Canvas Drawing", "Firebase"],
  metrics: ["Low-latency playback", "Supports frame-level scrubbing"],
  caseStudy: {
    problem: "Golfers and coaches rely on slow, outdated swing analysis tools with limited editing features and unintuitive UI.",
    role: "Passion project that I solo engineered. Architecture for video recording, editing tools, Firebase integration, and animated UI interactions.",
    approach: "Implemented a video recorder with custom playback controls, timeline scrubbing, and annotation tools (lines, circles, paths) with full CRUD functionality. Added Firebase upload and note storage.",
    techStack: ["React Native", "Expo AV / react-native-video", "Firebase Storage", "Firestore", "Reanimated"],
    results: [
      "Fast scrubbing and low-latency playback matching pro swing apps",
      "Users can draw movable/editable annotations directly on video",
      "Local + cloud saving allows multi-session swing comparison",
      "Clean, modern UI with animated transitions"
    ],
    links: [
      { label: "Instagram @golfbybino", url: "https://www.instagram.com/golfbybino" }
    ]
  }},
]   
;
