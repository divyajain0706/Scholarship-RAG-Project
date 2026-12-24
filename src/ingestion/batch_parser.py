import os
import time
import json
from pathlib import Path
from docling.document_converter import DocumentConverter, PdfFormatOption
from docling.datamodel.base_models import InputFormat
from docling.datamodel.pipeline_options import PdfPipelineOptions

class BatchPDFParser:
    """
    Fast Docling parser for scholarship documents.
    - Disables slow OCR to run in seconds on CPU.
    - Keeps tables intact.
    - Skips already processed files automatically.
    """
    def __init__(self, raw_dir: str = "data/raw_pdfs", processed_dir: str = "data/processed"):
        self.raw_dir = Path(raw_dir)
        self.processed_dir = Path(processed_dir)
        self.processed_dir.mkdir(parents=True, exist_ok=True)

        # ⚡ 1. SPEED FIX: OCR OFF, Tables ON
        pipeline_options = PdfPipelineOptions()
        setattr(pipeline_options, "do_ocr", False)
        setattr(pipeline_options, "do_table_structure", True)

        self.converter = DocumentConverter(
            format_options={
                InputFormat.PDF: PdfFormatOption(pipeline_options=pipeline_options)
            }
        )
        print("BatchPDFParser is ready (Fast CPU Mode).")

    def parse_pdf(self, pdf_path: Path):
        file_name = [suspicious link removed]
        doc_stem = pdf_path.stem
        
        # Markdown aur Metadata output file paths
        md_file = self.processed_dir / f"{doc_stem}.markdown"
        meta_file = self.processed_dir / f"{doc_stem}_meta.json"

        start_time = time.time()
        print(f"⏳ Processing started: {file_name}")

        try:
            conv_result = self.converter.convert(pdf_path)
            markdown_text = conv_result.document.export_to_markdown()
            elapsed = time.time() - start_time

            # Save extracted markdown text
            with open(md_file, "w", encoding="utf-8") as f:
                f.write(markdown_text)

            # Also save as standard md for chunker compatibility
            standard_md = self.processed_dir / f"{doc_stem}.m" f"d"
            with open(standard_md, "w", encoding="utf-8") as f:
                f.write(markdown_text)

            # Save metadata
            meta_data = {
                "source_file": file_name,
                "doc_name": doc_stem,
                "char_count": len(markdown_text),
                "parse_time_sec": round(elapsed, 2),
                "has_tables": "|" in markdown_text
            }
            with open(meta_file, "w", encoding="utf-8") as f:
                json.dump(meta_data, f, indent=2)

            print(f"✅ Finished {file_name} in {elapsed:.2f} seconds!")
            return meta_data

        except Exception as e:
            print(f"❌ Error while parsing {file_name}: {e}")
            return None

    def execute_batch(self, force_reprocess: bool = False):
        pdf_files = list(self.raw_dir.glob("*.pdf"))
        if not pdf_files:
            print(f"No PDF files found in {self.raw_dir}")
            return

        print(f"Found {len(pdf_files)} PDF file(s). Checking status...")

        for pdf_file in pdf_files:
            file_name = [suspicious link removed]
            doc_stem = pdf_file.stem
            target_md = self.processed_dir / f"{doc_stem}.m" f"d"

            # ⚡ 2. SKIP FIX: Pehle se processed PDF ko turant chhod do
            if target_md.exists() and not force_reprocess:
                print(f"⏩ Skipping {file_name} (Already processed!)")
                continue

            self.parse_pdf(pdf_file)

if __name__ == "__main__":
    parser = BatchPDFParser()
    parser.execute_batch()