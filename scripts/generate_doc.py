"""Utility script to generate the project report DOCX file."""

import zipfile
from pathlib import Path


def main():
  root = Path(__file__).resolve().parent.parent
  docx_path = root / "Project_Report.docx"

  content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>
"""

  rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>
"""

  document = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:wpc="http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:w10="urn:schemas-microsoft-com:office:word" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" xmlns:wne="http://schemas.microsoft.com/office/2006/wordml" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" mc:Ignorable="w14 wp14">
  <w:body>
    <w:p>
      <w:r>
        <w:t>Thrive Circle Integrated Wellness Hub</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>Course Practical Coverage Summary</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>Student Name: ____________________________</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>Enrollment No: ____________________________</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>Date: ____________________________</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>Screenshot Checklist:</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>1. Home Page Hero Section</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>2. Programs Calendar Table</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>3. Planner Form Submission and Saved Plans</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>Add images below this line:</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>___________________________________________</w:t>
      </w:r>
    </w:p>
    <w:p>
      <w:r>
        <w:t>Notes: Replace placeholders with your details and paste screenshots in the indicated section before submission.</w:t>
      </w:r>
    </w:p>
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/>
      <w:cols w:space="708"/>
      <w:docGrid w:linePitch="360"/>
    </w:sectPr>
  </w:body>
</w:document>
"""

  with zipfile.ZipFile(docx_path, "w") as docx:
    docx.writestr("[Content_Types].xml", content_types)
    docx.writestr("_rels/.rels", rels)
    docx.writestr("word/document.xml", document)


if __name__ == "__main__":
  main()

