import {
  Document,
  Heading,
  Text,
  Column,
  render,
  validate,
} from "@hyper-elements/react";
import type { ReactElement } from "react";
import type { ReportElement } from "./reportTypes";

export function validateNexoraReport(elements: ReportElement[]) {
  const document = createHyperElementsDocument(elements);

  return validate(document);
}

export async function renderNexoraReport(elements: ReportElement[]) {
  const document = createHyperElementsDocument(elements);

  const validation = validate(document);

  if (!validation.valid) {
    return {
      validation,
      rendered: null,
    };
  }

  const rendered = await render(document);

  return {
    validation,
    rendered,
  };
}

export function createHyperElementsDocument(
  elements: ReportElement[],
): ReactElement {
  return (
    <Document
      size="A4"
      orientation="portrait"
      title="Nexora Business Report"
      margin={32}
    >
      <Document.Page
        style={{
          backgroundColor: "#171020",
          gap: 20,
        }}
      >
        {elements.map((element) => {
          switch (element.type) {
            case "heading":
              return (
                <Heading
                  key={element.id}
                  level={1}
                  style={{
                    fontSize: element.fontSize,
                    color: element.color,
                  }}
                >
                  {element.content}
                </Heading>
              );

            case "text":
              return (
                <Text
                  key={element.id}
                  style={{
                    fontSize: element.fontSize,
                    color: element.color,
                  }}
                >
                  {element.content}
                </Text>
              );

            case "statistic":
              return (
                <Column
                  key={element.id}
                  style={{
                    padding: 16,
                    gap: 8,
                    backgroundColor: "#241b32",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      color: "#a8a0b8",
                    }}
                  >
                    {element.label ?? element.content}
                  </Text>

                  <Heading
                    level={2}
                    style={{
                      fontSize: element.fontSize,
                      color: element.color,
                    }}
                  >
                    {element.value ?? element.content}
                  </Heading>
                </Column>
              );

            default:
              return null;
          }
        })}
      </Document.Page>
    </Document>
  );
}
