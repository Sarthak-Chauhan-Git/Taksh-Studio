import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { generateClientBriefPdf, type ClientBriefData } from "@/lib/pdf/generateClientBriefPdf";
import { createPdfFileName } from "@/lib/pdf/pdfHelpers";

const PDF_BUCKET = "client-brief-pdfs";

type PdfRequestBody = {
  submissionId?: string | number;
};

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as PdfRequestBody;
    const submissionId = body.submissionId;

    if (!submissionId) {
      return Response.json(
        { error: "Missing submission id for PDF generation." },
        { status: 400 },
      );
    }

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: record, error: fetchError } = await supabase
      .from("client_briefs")
      .select("*")
      .eq("id", submissionId)
      .single();

    if (fetchError || !record) {
      return Response.json(
        { error: "Could not load the submitted brief for PDF generation." },
        { status: 404 },
      );
    }

    const submissionData = record as ClientBriefData;
    const fileName = createPdfFileName(
      typeof submissionData.client_name === "string" ? submissionData.client_name : null,
      typeof submissionData.brief_date === "string" ? submissionData.brief_date : null,
    );
    const storagePath = `${submissionId}/${fileName}`;
    const pdfBytes = await generateClientBriefPdf(submissionData);

    const { error: uploadError } = await supabase.storage
      .from(PDF_BUCKET)
      .upload(storagePath, pdfBytes, {
        contentType: "application/pdf",
        upsert: true,
      });

    if (uploadError) {
      return Response.json(
        { error: "PDF was generated, but upload to Supabase Storage failed." },
        { status: 500 },
      );
    }

    const { data: publicUrlData } = supabase.storage
      .from(PDF_BUCKET)
      .getPublicUrl(storagePath);

    const pdfUrl = publicUrlData.publicUrl;

    const { error: updateError } = await supabase
      .from("client_briefs")
      .update({ pdf_url: pdfUrl })
      .eq("id", submissionId);

    if (updateError) {
      return Response.json(
        { error: "PDF uploaded, but saving the PDF URL to the brief failed." },
        { status: 500 },
      );
    }

    return Response.json({
      pdfUrl,
      fileName,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not generate the client brief PDF.";

    return Response.json({ error: message }, { status: 500 });
  }
}
