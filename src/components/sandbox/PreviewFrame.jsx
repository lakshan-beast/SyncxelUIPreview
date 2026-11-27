// import { useCallback, useRef, useState } from "react";
// import { createPortal } from "react-dom";

// export default function PreviewFrame({
//   children,
//   title = "Component Preview",
// }) {
//   const iframeRef = useRef(null);
//   const [iframeBody, setIframeBody] = useState(null);

//   const handleIframeLoad = useCallback(() => {
//     const iframe = iframeRef.current;

//     if (!iframe) return;

//     const doc = iframe.contentDocument;

//     if (!doc) return;

//     const rootElement = doc.getElementById("sandbox-root");

//     if (rootElement) {
//       setIframeBody(rootElement);
//     }
//   }, []);

//   return (
//     <>
//       <iframe
//         ref={iframeRef}
//         title={title}
//         srcDoc={`
//           <!DOCTYPE html>
//           <html lang="en">
//             <head>
//               <meta charset="UTF-8" />
//               <meta
//                 name="viewport"
//                 content="width=device-width, initial-scale=1.0"
//               />
//               <style>
//                 * {
//                   box-sizing: border-box;
//                 }

//                 html,
//                 body {
//                   margin: 0;
//                   min-height: 100%;
//                   background: #ffffff;
//                   font-family: ui-sans-serif, system-ui, sans-serif;
//                 }

//                 body {
//                   overflow-x: hidden;
//                 }

//                 #sandbox-root {
//                   min-height: 100vh;
//                 }
//               </style>
//             </head>
//             <body>
//               <div id="sandbox-root"></div>
//             </body>
//           </html>
//         `}
//         onLoad={handleIframeLoad}
//         className="block w-full min-h-[600px] border-0"
//       />

//       {iframeBody && createPortal(children, iframeBody)}
//     </>
//   );
// }

//   <style>
//     * {
//       box-sizing: border-box;
//     }

//     html,
//     body {
//       margin: 0;
//       min-height: 100%;
//       background: #ffffff;
//       font-family: ui-sans-serif, system-ui, sans-serif;
//     }

//     body {
//       overflow-x: hidden;
//     }

//     #sandbox-root {
//       min-height: 100vh;
//     }
//   </style>


import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import previewStyles from "../../styles/preview.css?inline";

const MIN_HEIGHT = 600;
const MAX_HEIGHT = 900;

export default function PreviewFrame({
  children,
  title = "Component Preview",
}) {
  const iframeRef = useRef(null);
  const [iframeBody, setIframeBody] = useState(null);
  const [frameHeight, setFrameHeight] = useState(MIN_HEIGHT);

  const updateHeight = useCallback(() => {
    const doc = iframeRef.current?.contentDocument;
    const root = doc?.getElementById("sandbox-root");

    if (!root) return;

    const contentHeight = Math.max(
      root.scrollHeight,
      root.getBoundingClientRect().height,
      doc.body.scrollHeight
    );

    setFrameHeight(
      Math.min(
        Math.max(contentHeight, MIN_HEIGHT),
        MAX_HEIGHT
      )
    );
  }, []);

  const handleIframeLoad = useCallback(() => {
    const doc = iframeRef.current?.contentDocument;
    const root = doc?.getElementById("sandbox-root");

    if (!root) return;

    setIframeBody(root);
    updateHeight();
  }, [updateHeight]);

  useEffect(() => {
    if (!iframeBody) return;

    const observer = new ResizeObserver(updateHeight);

    observer.observe(iframeBody);
    updateHeight();

    return () => observer.disconnect();
  }, [iframeBody, updateHeight]);

  return (
    <>
      <iframe
        ref={iframeRef}
        title={title}
        srcDoc={`
          <!DOCTYPE html>
          <html lang="en">
            <head>
              <meta charset="UTF-8" />
              <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
              />
              <style>${previewStyles}</style>
            </head>
            <body>
              <div id="sandbox-root"></div>
            </body>
          </html>
        `}
        onLoad={handleIframeLoad}
        style={{ height: `${frameHeight}px` }}
        className="block w-full border-0"
      />

      {iframeBody && createPortal(children, iframeBody)}
    </>
  );
}
