import { useEffect, useRef, useState } from "react";
import StudioSidebar from "../components/studio/StudioSidebar";
import StudioTopbar from "../components/studio/StudioTopbar";
import ElementsPanel from "../components/studio/ElementsPanel";
import ReportCanvas from "../components/studio/ReportCanvas";
import PropertiesPanel from "../components/studio/PropertiesPanel";
import {
  initialElements,
  createElement,
  type ElementType,
  type ReportElement,
} from "../components/studio/reportTypes";

export default function Studio() {
  const [savedReport] = useState(() => {
    try {
      const saved = localStorage.getItem("nexora-report");

      if (!saved) return null;

      const parsed = JSON.parse(saved);

      if (!Array.isArray(parsed.elements)) return null;

      return parsed as {
        elements: ReportElement[];
        canvasBackground: string;
        reportTitle?: string;
      };
    } catch {
      return null;
    }
  });

  const [elements, setElements] = useState<ReportElement[]>(
    savedReport?.elements ?? initialElements,
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [canvasBackground, setCanvasBackground] = useState(
    savedReport?.canvasBackground ?? "#171020",
  );
  const [reportTitle, setReportTitle] = useState(
    savedReport?.reportTitle ?? "Untitled Report",
  );

  const [saveStatus, setSaveStatus] = useState<"saving" | "saved" | "error">(
    "saved",
  );

  const historyRef = useRef<ReportElement[][]>([structuredClone(elements)]);

  const historyIndexRef = useRef(0);

  const [historyVersion, setHistoryVersion] = useState(0);

  const recordHistory = (nextElements: ReportElement[]) => {
    const history = historyRef.current.slice(0, historyIndexRef.current + 1);

    history.push(structuredClone(nextElements));

    if (history.length > 100) {
      history.shift();
    }

    historyRef.current = history;
    historyIndexRef.current = history.length - 1;

    setHistoryVersion((version) => version + 1);
  };

  const undo = () => {
    if (historyIndexRef.current === 0) return;

    historyIndexRef.current -= 1;

    setElements(structuredClone(historyRef.current[historyIndexRef.current]));

    setHistoryVersion((version) => version + 1);
  };

  const redo = () => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;

    historyIndexRef.current += 1;

    setElements(structuredClone(historyRef.current[historyIndexRef.current]));

    setHistoryVersion((version) => version + 1);
  };

  const canUndo = historyIndexRef.current > 0;

  const canRedo = historyIndexRef.current < historyRef.current.length - 1;

  const handlePreview = () => {
    const previewWindow = window.open("", "_blank");

    if (!previewWindow) {
      alert("Please allow pop-ups to preview your report.");
      return;
    }

    const reportPage =
      document.querySelector<HTMLElement>("[data-report-page]");

    if (!reportPage) {
      previewWindow.close();
      alert("Unable to find the report canvas.");
      return;
    }

    // Clone the actual canvas page.
    const clonedPage = reportPage.cloneNode(true) as HTMLElement;

    // Remove editor-only elements.
    clonedPage
      .querySelectorAll(
        "[data-alignment-guides], [data-resize-handle], [aria-label='Drag table'], [data-table-toolbar]",
      )
      .forEach((element) => element.remove());

    clonedPage.querySelectorAll("input").forEach((input) => {
      const cell = document.createElement("span");

      cell.className = input.className;
      cell.style.cssText = input.style.cssText;
      cell.textContent = input.value;

      input.replaceWith(cell);
    });

    // Remove editor selection styling.
    clonedPage
      .querySelectorAll("[data-report-element-id]")
      .forEach((element) => {
        element.classList.remove("border-violet-400", "bg-violet-500/[0.06]");

        element.classList.add("border-transparent");
      });

    // Copy the existing application's styles.
    const styles = Array.from(document.head.children)
      .filter(
        (element) => element.tagName === "STYLE" || element.tagName === "LINK",
      )
      .map((element) => element.outerHTML)
      .join("\n");

    previewWindow.document.open();

    previewWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nexora Report Preview</title>
        ${styles}

        <style>
          body {
            margin: 0;
            min-height: 100vh;
            background: #100c1b;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding: 40px 20px;
            box-sizing: border-box;
          }

          [data-report-page] {
            flex-shrink: 0;
          }

          @media print {
            body {
              background: white;
              padding: 0;
            }

            [data-report-page] {
              box-shadow: none !important;
            }
          }
        </style>
      </head>

      <body>
        ${clonedPage.outerHTML}
      </body>
    </html>
  `);

    previewWindow.document.close();
  };

  const handleExport = () => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to export your report.");
      return;
    }

    const reportPage =
      document.querySelector<HTMLElement>("[data-report-page]");

    if (!reportPage) {
      printWindow.close();
      alert("Unable to find the report canvas.");
      return;
    }

    const clonedPage = reportPage.cloneNode(true) as HTMLElement;

    // Remove editor-only elements.
    clonedPage
      .querySelectorAll(
        "[data-alignment-guides], [data-resize-handle], [aria-label='Drag table'], [data-table-toolbar]",
      )
      .forEach((element) => element.remove());

    clonedPage.querySelectorAll("input").forEach((input) => {
      const cell = document.createElement("span");

      cell.className = input.className;
      cell.style.cssText = input.style.cssText;
      cell.textContent = input.value;

      input.replaceWith(cell);
    });

    // Remove selection styling.
    clonedPage
      .querySelectorAll("[data-report-element-id]")
      .forEach((element) => {
        element.classList.remove("border-violet-400", "bg-violet-500/[0.06]");
        element.classList.add("border-transparent");
      });

    // Copy application styles.
    const styles = Array.from(document.head.children)
      .filter(
        (element) => element.tagName === "STYLE" || element.tagName === "LINK",
      )
      .map((element) => element.outerHTML)
      .join("\n");

    printWindow.document.open();

    printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Nexora Business Report</title>

        ${styles}

        <style>
          @page {
            size: A4 portrait;
            margin: 0;
          }

          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }

          body {
            margin: 0;
            padding: 30px;
            background: #100c1b;
          }

          [data-report-page] {
            width: 650px;
            max-width: none;
            margin: 0 auto;
            box-shadow: none !important;
          }

          /* Keep individual report elements together while printing */
        [data-report-element-id] {
        break-inside: avoid;
        page-break-inside: avoid;
        }

          @media print {
            body {
              padding: 0;
              background: white;
            }

            [data-report-page] {
              margin: 0 auto;
              break-inside: avoid;
            }
          }
        </style>
      </head>

      <body>
        ${clonedPage.outerHTML}
      </body>
    </html>
  `);

    printWindow.document.close();

    // Wait for fonts and styles before opening the print dialog.
    const triggerPrint = async () => {
      await printWindow.document.fonts.ready;

      printWindow.focus();

      window.setTimeout(() => {
        printWindow.print();
      }, 500);
    };

    triggerPrint();
  };

  const selectedElement =
    elements.find((element) => element.id === selectedId) ?? null;

  const commitElements = (nextElements: ReportElement[]) => {
    setElements(nextElements);
    recordHistory(nextElements);
  };

  const addElement = (type: ElementType) => {
    const newElement = createElement(type);

    commitElements([...elements, newElement]);
    setSelectedId(newElement.id);
  };

  const updateElement = (id: string, updates: Partial<ReportElement>) => {
    const nextElements = elements.map((element) =>
      element.id === id ? { ...element, ...updates } : element,
    );

    commitElements(nextElements);
  };

  const previewElement = (id: string, updates: Partial<ReportElement>) => {
    setElements((previous) =>
      previous.map((element) =>
        element.id === id ? { ...element, ...updates } : element,
      ),
    );
  };

  const completeElementUpdate = (
    id: string,
    updates: Partial<ReportElement>,
  ) => {
    setElements((previous) => {
      const nextElements = previous.map((element) =>
        element.id === id ? { ...element, ...updates } : element,
      );

      const historySnapshot =
        historyRef.current[historyIndexRef.current] ?? nextElements;

      if (JSON.stringify(historySnapshot) !== JSON.stringify(nextElements)) {
        recordHistory(nextElements);
      }

      return nextElements;
    });
  };

  const deleteElement = (id: string) => {
    const nextElements = elements.filter((element) => element.id !== id);

    commitElements(nextElements);
    setSelectedId(null);
  };

  const duplicateElement = (id: string) => {
    const original = elements.find((element) => element.id === id);
    if (!original) return;

    const copy = {
      ...original,
      id: crypto.randomUUID(),
    };

    commitElements([...elements, copy]);
    setSelectedId(copy.id);
  };

  const updateElementPosition = (id: string, x: number, y: number) => {
    const nextElements = elements.map((element) =>
      element.id === id
        ? {
            ...element,
            x: (element.x ?? 0) + x,
            y: (element.y ?? 0) + y,
          }
        : element,
    );

    commitElements(nextElements);
  };

  const updateElementSize = (
    id: string,
    width: number,
    height: number,
    scale: number,
  ) => {
    setElements((previous) =>
      previous.map((element) =>
        element.id === id ? { ...element, width, height, scale } : element,
      ),
    );
  };

  const completeElementResize = (
    id: string,
    width: number,
    height: number,
    scale: number,
  ) => {
    const nextElements = elements.map((element) =>
      element.id === id ? { ...element, width, height, scale } : element,
    );

    commitElements(nextElements);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;

      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();

        if (event.shiftKey) {
          redo();
        } else {
          undo();
        }
      }

      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "y") {
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [historyVersion]);

  useEffect(() => {
    setSaveStatus("saving");

    const timeout = window.setTimeout(() => {
      try {
        localStorage.setItem(
          "nexora-report",
          JSON.stringify({
            elements,
            canvasBackground,
            reportTitle,
          }),
        );

        setSaveStatus("saved");
      } catch (error) {
        console.error("Unable to save Nexora report:", error);
        setSaveStatus("error");
      }
    }, 500);

    return () => window.clearTimeout(timeout);
  }, [elements, canvasBackground, reportTitle]);

  return (
    <div className="flex h-screen overflow-hidden bg-[#08050f] text-white">
      <StudioSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <StudioTopbar
          onUndo={undo}
          onRedo={redo}
          canUndo={canUndo}
          canRedo={canRedo}
          saveStatus={saveStatus}
          onPreview={handlePreview}
          onExport={handleExport}
          reportTitle={reportTitle}
          onReportTitleChange={setReportTitle}
        />

        <div className="flex min-h-0 flex-1 overflow-hidden">
          <ElementsPanel onAddElement={addElement} />

          <ReportCanvas
            elements={elements}
            selectedId={selectedId}
            onSelectElement={setSelectedId}
            backgroundColor={canvasBackground}
            onUpdatePosition={updateElementPosition}
            onResizeElement={updateElementSize}
            onResizeComplete={completeElementResize}
            onUpdateElement={updateElement}
          />

          <PropertiesPanel
            selectedElement={selectedElement}
            onUpdateElement={updateElement}
            onPreviewElement={previewElement}
            onCompleteElementUpdate={completeElementUpdate}
            onDeleteElement={deleteElement}
            onDuplicateElement={duplicateElement}
            canvasBackground={canvasBackground}
            onCanvasBackgroundChange={setCanvasBackground}
          />
        </div>
      </div>
    </div>
  );
}
