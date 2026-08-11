package com.campusone.platform.tools;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;

import java.io.File;

public class PdfTextInspector {

    public static void main(String[] args) throws Exception {

        File pdf = new File(
                "../database/imports/raw/University-ALL UNIVERSITIES.pdf"
        );

        try (PDDocument document = Loader.loadPDF(pdf)) {

            PDFTextStripper stripper = new PDFTextStripper();

            stripper.setStartPage(1);
            stripper.setEndPage(Math.min(5, document.getNumberOfPages()));

            String text = stripper.getText(document);

            System.out.println(text);
        }
    }
}
