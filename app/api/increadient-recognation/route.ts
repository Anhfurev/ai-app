import { InferenceClient } from "@huggingface/inference";
import { createRepo, commit, deleteRepo, listFiles } from "@huggingface/hub";
import { McpClient } from "@huggingface/mcp-client";
import type { RepoId } from "@huggingface/hub";
import { NextRequest, NextResponse } from "next/server";
import { uploadImageToCloudinary } from "@/lib/uploadImage";
const hf = new InferenceClient(process.env.HF_TOKEN || "");
export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const image = formData.get("image") as File;

  let uploadedUrl = "";
  uploadedUrl = await uploadImageToCloudinary(image);
  console.log(uploadedUrl, "uploadedUrl");
  try {
    const response = await hf.chatCompletion({
      provider: "nebius",
      model: "google/gemma-3-27b-it",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "name ingredients in given photo without any explanation.",
            },
            { type: "image_url", image_url: { url: uploadedUrl } },
          ],
        },
      ],
    });
    const generatedText = response.choices[0]?.message?.content || "";
    return NextResponse.json({
      data: generatedText,
      message: "working good",
    });
  } catch (error) {
    console.error("Error generating image:", error);
    return NextResponse.json(
      { error: "Failed to generate image" },
      { status: 500 }
    );
  }
}
