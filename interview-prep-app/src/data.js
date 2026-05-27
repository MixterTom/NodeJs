export const interviewData = [
  {
    category: "Node.js Core",
    questions: [
      {
        question: "Event loop",
        answer: "A mechanism that allows Node.js to perform non-blocking I/O operations despite being single-threaded. It delegates operations to the system kernel whenever possible. Callbacks are executed when tasks are ready."
      },
      {
        question: "Process.nextTick",
        answer: "A special Node.js feature, not part of the event loop. It executes callbacks before the event loop continues, giving them the highest priority (e.g., syncing a variable from an API return before the loop starts)."
      },
      {
        question: "Non Blocking I/O",
        answer: "Allows Node.js to handle thousands of requests with a single thread. Instead of blocking the process during I/O operations (like fs.writeFile), the process is delegated and a callback/promise is triggered upon completion. Benefits: performance, scalability, responsiveness."
      },
      {
        question: "Buffer and stream",
        answer: "Buffer: Used to read/store media or network data, allocated with fixed size in server memory (small data). Stream: Used for large files, separating data into smaller chunks to save memory and improve performance. Types: readable, writable, duplex."
      },
      {
        question: "Promise & Async/Await",
        answer: "Handles asynchronous operations. Async methods always return a promise, so await pauses execution until the promise settles. Improves readability and error handling compared to callbacks."
      },
      {
        question: "Event Emitter",
        answer: "Built-in Node feature to create listeners and emit events for asynchronous handling. Keep emitter count under control to avoid memory leaks, remove unused listeners, and handle errors inside listeners."
      },
      {
        question: "Worker threads in Node.js",
        answer: "Used for heavy, CPU-intensive tasks (e.g., PDF generation, data processing) without blocking the main event loop. Offloads work to other CPU threads."
      },
      {
        question: "High concurrency in a Node.js server",
        answer: "Apply non-blocking I/O, use worker threads for heavy processes, cache data, use streams over buffers, apply rate limiting (e.g., express-rate-limit), and consider Node.js clustering for multi-core utilization."
      },
      {
        question: "Debug a slow API in Node.js",
        answer: "Reproduce in Postman. Set breakpoints from middleware to controller to external API calls. Use Date() or performance tools to measure execution time for each scope."
      },
      {
        question: "Garbage collection in Node.js (V8)",
        answer: "Runs in the background automatically to clear unreferenced variables. To prevent memory leaks, ensure closures don't hold unnecessary references and clear intervals/listeners."
      },
      {
        question: "Vì sao Node.js hợp I/O-intensive nhưng không hợp CPU-intensive?",
        answer: "Vì tác vụ tính toán nặng sẽ block Event Loop (single-thread), làm mọi request khác phải chờ. Giải pháp: dùng Worker Threads hoặc tách ra service riêng."
      }
    ]
  },
  {
    category: "React.js Concepts",
    questions: [
      {
        question: "useEffect vs useLayoutEffect",
        answer: "useEffect (99% usage): Runs asynchronously after the browser paints. useLayoutEffect: Runs synchronously immediately after DOM mutations, blocking the browser paint. Use it to prevent UI flickering when measuring DOM."
      },
      {
        question: "useMemo and useCallback",
        answer: "useMemo caches a computed value (e.g., an array or object). useCallback caches a function definition to maintain the same memory address. Both help prevent unnecessary re-renders in child components."
      },
      {
        question: "Custom Hook",
        answer: "Extracts reusable logic (like API fetching, managing loading/error states) from components. Makes code cleaner, easier to test, and highly reusable."
      },
      {
        question: "useContext vs Redux/Zustand",
        answer: "useContext is good for simple state but causes re-renders in all consumers even if they don't use the changed part. Redux/Zustand use selectors to prevent unnecessary re-renders, making them better for large apps."
      },
      {
        question: "Prop drilling",
        answer: "Passing props deeply through nested components that don't need them. Can be solved using Context API, Redux/Zustand, or custom hooks."
      },
      {
        question: "React.Fragment",
        answer: "Allows grouping multiple elements without adding redundant nodes (like <div>) to the DOM. Keeps HTML clean and reduces layout complexity. Syntax: <>...</>."
      },
      {
        question: "React.memo vs useMemo",
        answer: "useMemo freezes a value. React.memo freezes a component. It compares new props with old props and skips re-rendering if they are the same."
      },
      {
        question: "Virtual DOM and Real DOM",
        answer: "Virtual DOM is a lightweight copy of the Real DOM. React creates a new tree, compares it with the old one (Diffing), and batches updates to update the Real DOM optimally in one go."
      },
      {
        question: "Pure Component",
        answer: "Extends React.PureComponent. It implements shouldComponentUpdate with a shallow prop and state comparison to prevent unnecessary re-renders."
      },
      {
        question: "useRef vs useQuery",
        answer: "useRef interacts with the DOM without triggering re-renders (e.g., focus, storing websocket IDs). useQuery (React Query) manages server state, caching, and syncing data."
      },
      {
        question: "Lazy Loading",
        answer: "Uses React.lazy and Suspense to load heavy components only when needed, reducing initial load time. Shows a fallback UI while fetching."
      }
    ]
  },
  {
    category: "Rendering & Next.js",
    questions: [
      {
        question: "SSR (Server Side Rendering)",
        answer: "Server handles requests, fetches data, and returns a fully rendered HTML. Faster initial page load and great for SEO, but consumes more server resources (RAM, CPU)."
      },
      {
        question: "SSG (Static Site Generation)",
        answer: "HTML is generated at build time. Best for pages where data doesn't change frequently (landing pages, docs)."
      },
      {
        question: "ISR (Incremental Static Regeneration)",
        answer: "An upgrade to SSG. Updates static content in the background without requiring a full rebuild (e.g., fetch with `{next: {revalidate: 60}}`)."
      },
      {
        question: "CSR (Client Side Rendering)",
        answer: "Best for real-time apps, dashboards. Browser downloads JS, executes it, and renders UI on the client."
      },
      {
        question: "'use client' Directive",
        answer: "Used in Next.js to declare a Client Component, allowing the use of interactivity, hooks (useState, useEffect), and browser APIs."
      },
      {
        question: "Use Image instead of img",
        answer: "Next.js Image component provides automatic optimization, lazy loading, and prevents layout shift. <img> loads instantly even if off-screen, impacting performance."
      },
      {
        question: "getStaticProps & getServerSideProps",
        answer: "getStaticProps runs at build time for SSG. getServerSideProps runs on every request for SSR. In modern Next.js (App Router), standard fetch is used instead."
      },
      {
        question: "Routing in Next.js",
        answer: "Uses a file-system based router. Pages router uses `pages/`, App router uses `app/` directory with `layout.tsx` and `page.tsx`. Supports dynamic routes like `[id]`."
      }
    ]
  },
  {
    category: "System Design & Best Practices",
    questions: [
      {
        question: "Architecture for large-scale React app",
        answer: "Group by features instead of tech (e.g., FeatureA/components, FeatureA/hooks). Move server/API logic to a 'services' folder. Use shared UI components without business logic. Enforce policies with ESLint/Prettier."
      },
      {
        question: "Optimize rendering performance in React",
        answer: "Use state managers (Redux/Zustand), useMemo/useCallback appropriately, split UI into small components, avoid inline functions/styles, use pagination/lazy loading, and use React.Fragment."
      },
      {
        question: "Handling Race Conditions in Data Fetching",
        answer: "Use an AbortController to cancel API calls if the user navigates away, or use a boolean flag in useEffect to check if the component is still mounted."
      },
      {
        question: "Memory Leak",
        answer: "Occurs when unused objects are not garbage collected. Causes: unclosed listeners/sockets, uncleared timeouts/intervals, or streams loading large data directly into RAM."
      },
      {
        question: "Optimize SQL Query in Microservices",
        answer: "Filter data before JOIN, add indexes, select only needed columns. Use read models or API composition (Promise.all) for querying across multiple services."
      },
      {
        question: "Prevent SQL Injection",
        answer: "Do not concatenate query strings. Use parameterized queries/variables, validate input data types, and enforce least privilege (only CRUD, no DROP access)."
      },
      {
        question: "Secure React App",
        answer: "Store credentials in HttpOnly cookies, validate permissions per API call, escape user input (React does this automatically), avoid storing secrets in state/.env, and authenticate on required routes."
      },
      {
        question: "API Composition in Microservices",
        answer: "Use Promise.all to call independent microservices concurrently, aggregate the results, and return them. Use a Service Registry (like Eureka) or internal DNS to resolve endpoints."
      },
      {
        question: "Microservice là gì? (Vietnamese QA)",
        answer: "Kiến trúc chia ứng dụng thành các service nhỏ, độc lập. Mỗi service xử lý một nghiệp vụ cụ thể, có database riêng, deploy độc lập và giao tiếp qua network."
      },
      {
        question: "Các service giao tiếp với nhau như thế nào?",
        answer: "1. Synchronous (REST API/gRPC) cho kết quả ngay lập tức. 2. Asynchronous (Message Queue như RabbitMQ/Kafka) cho tác vụ nặng. Node.js thường dùng axios/fetch (REST), amqplib/kafkajs (Queue)."
      },
      {
        question: "Điểm mạnh và điểm yếu của Microservice?",
        answer: "✅ Điểm mạnh: Scale riêng lẻ, team làm việc độc lập, cô lập lỗi (fault isolation), dễ deploy từng phần. ❌ Điểm yếu: Phức tạp hơn monolith, khó debug, latency tăng do network call, tốn infra."
      },
      {
        question: "Kiến trúc hệ thống thực tế?",
        answer: "Hệ thống gồm Frontend React gọi Backend qua REST API. Backend chia module theo domain. DB dùng PostgreSQL/MongoDB. Có áp dụng JWT Auth, Redis cache, Message Queue. Deploy trên AWS/VPS."
      },
      {
        question: "Kiến trúc React cho project lớn (Feature-based)?",
        answer: "Chia thư mục theo Feature (vd: auth, orders, shared). Dùng React Query cho server state, Zustand/Redux cho client state. Tối ưu: Code Splitting (React.lazy), Virtualize list, Image lazy loading."
      },
      {
        question: "Thiết kế hệ thống import file CSV/Excel lớn?",
        answer: "Dùng async pipeline: FE upload file lên S3 -> Gọi API -> BE đẩy Job vào Queue -> Worker đọc file dạng stream (tránh tràn RAM), xử lý theo batch -> FE dùng WebSocket/Polling để xem tiến độ."
      }
    ]
  },
  {
    category: "Soft Skills & Teamwork",
    questions: [
      {
        question: "Handling missed timelines",
        answer: "Identify the issue early (at least 8 hours before). Build a POC to spot blockers. Communicate with the tech lead and team immediately to discuss solutions or adjust resources."
      },
      {
        question: "Tech lead doesn't like your idea",
        answer: "Present your reasoning, costs, and benefits clearly. Ask for their alternative ideas. If available, use a presentation. Ultimately, delegate the final decision to the tech lead."
      },
      {
        question: "Resolving merge conflicts",
        answer: "Modularize code (separate screens, components) so team members work on different files. Communicate frequently and use strict version control strategies."
      }
    ]
  }
];
