"use client";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

import { RotateCw } from "lucide-react";
import Image from "next/image";
import { ChangeEvent, TextareaHTMLAttributes, useState } from "react";

export default function Home() {
  const [image, setImage] = useState<File | undefined>(undefined);
  const [spin, setSpin] = useState("");
  const [getIncreadientText, setGetIncreadientText] = useState("");
  const [getImageText, setGetImageText] = useState("");
  const [loading, setLoading] = useState(false);
  const [inputOfRecognation, setInputOfRecognation] = useState<
    string | undefined
  >("");
  const fileChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImage(e.target.files[0]);
    }
  };
  function ReloudImageToText(e: React.FormEvent) {
    if (loading) {
      setSpin("animate-spin");
    }
    generateImage(e);
  }
  function textAreaHandler(e: ChangeEvent<HTMLInputElement>) {
    setInputOfRecognation(e.target.value);
  }
  async function increadientRecognation() {
    if (image) {
      setLoading(true);
      setInputOfRecognation(undefined);
      try {
        const response = await fetch("/api/incredient-recognation", {
          method: "POST",
          body: inputOfRecognation,
        });
        const data = await response.json();
        if (data) {
          setGetIncreadientText(data.data);
        }

        console.log(data);
      } catch (error) {
        console.error("Error:", error);
        alert("Failed to generate image");
      } finally {
        setLoading(false);
      }
    }
  }

  const generateImage = async (e: React.FormEvent) => {
    if (image) {
      e.preventDefault();
      setLoading(true);
      setImage(undefined);
      try {
        const form = new FormData();
        if (image) {
          form.append("image", image);
        }

        const response = await fetch("/api/image-generate", {
          method: "POST",
          body: form,
        });
        const data = await response.json();
        if (data) {
          console.log(data.data);
          setGetImageText(data.data);
        }

        console.log(data);
      } catch (error) {
        console.error("Error:", error);
        alert("Failed to generate image");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      <div className="h-20 flex  ml-30 mr-30 items-center">
        <h1 className="font-bold"> AI tools</h1>
      </div>
      <div className="flex justify-center items-center mt-[200px]">
        <Tabs defaultValue="account" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="Image analysis">Image analysis</TabsTrigger>
            <TabsTrigger value="Ingredient recognition">
              Ingredient recognition
            </TabsTrigger>
            <TabsTrigger value="Image creator">Image creator</TabsTrigger>
          </TabsList>
          <TabsContent value="Image analysis">
            <div>
              <div
                className="flex justify-between
            "
              >
                <div className="flex gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M3 1V5M17 15V19M1 3H5M15 17H19M10 1L8.088 6.813C7.99015 7.11051 7.82379 7.38088 7.60234 7.60234C7.38088 7.82379 7.11051 7.99015 6.813 8.088L1 10L6.813 11.912C7.11051 12.0099 7.38088 12.1762 7.60234 12.3977C7.82379 12.6191 7.99015 12.8895 8.088 13.187L10 19L11.912 13.187C12.0099 12.8895 12.1762 12.6191 12.3977 12.3977C12.6191 12.1762 12.8895 12.0099 13.187 11.912L19 10L13.187 8.088C12.8895 7.99015 12.6191 7.82379 12.3977 7.60234C12.1762 7.38088 12.0099 7.11051 11.912 6.813L10 1Z"
                      stroke="#09090B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h1 className="font-bold">Image analysis</h1>
                </div>
                <div>
                  <button
                    className="w-10 h-10 flex justify-end "
                    onClick={ReloudImageToText}
                  >
                    <RotateCw className={`${spin}`} />
                  </button>
                </div>
              </div>
              <div className="flex flex-col">
                <p>Upload a food photo, and AI will detect the ingredients.</p>
                <input type="file" onChange={fileChangeHandler} />
                <button
                  onClick={generateImage}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-500 text-white p-4 rounded-lg text-lg font-semibold hover:bg-blue-600 disabled:bg-gray-300"
                >
                  {loading ? "Generating..." : "Generate Image"}
                </button>
              </div>
              <div>
                <div className="flex gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="22"
                    viewBox="0 0 18 22"
                    fill="none"
                  >
                    <path
                      d="M11 1V7H17M13 12H5M13 16H5M7 8H5M11.5 1H3C2.46957 1 1.96086 1.21071 1.58579 1.58579C1.21071 1.96086 1 2.46957 1 3V19C1 19.5304 1.21071 20.0391 1.58579 20.4142C1.96086 20.7893 2.46957 21 3 21H15C15.5304 21 16.0391 20.7893 16.4142 20.4142C16.7893 20.0391 17 19.5304 17 19V6.5L11.5 1Z"
                      stroke="#09090B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h1 className="font-bold">Here is the summary</h1>
                </div>
                {loading ||
                  (!getImageText && (
                    <p>First, enter your image to recognize an ingredients.</p>
                  ))}

                {loading && <p>Loading</p>}
                {getImageText && <p>{getImageText}</p>}
              </div>
            </div>
          </TabsContent>
          <TabsContent value="Ingredient recognition">
            <div>
              <div
                className="flex justify-between
            "
              >
                <div className="flex gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M3 1V5M17 15V19M1 3H5M15 17H19M10 1L8.088 6.813C7.99015 7.11051 7.82379 7.38088 7.60234 7.60234C7.38088 7.82379 7.11051 7.99015 6.813 8.088L1 10L6.813 11.912C7.11051 12.0099 7.38088 12.1762 7.60234 12.3977C7.82379 12.6191 7.99015 12.8895 8.088 13.187L10 19L11.912 13.187C12.0099 12.8895 12.1762 12.6191 12.3977 12.3977C12.6191 12.1762 12.8895 12.0099 13.187 11.912L19 10L13.187 8.088C12.8895 7.99015 12.6191 7.82379 12.3977 7.60234C12.1762 7.38088 12.0099 7.11051 11.912 6.813L10 1Z"
                      stroke="#09090B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h1 className="font-bold">Ingredient recognition</h1>
                </div>
                <div>
                  <button
                    className="w-10 h-10 flex justify-end "
                    onClick={ReloudImageToText}
                  >
                    <RotateCw className={`${spin}`} />
                  </button>
                </div>
              </div>
              <div className="flex flex-col">
                <p>Describe the food, and AI will detect the ingredients</p>

                <Input
                  onChange={textAreaHandler}
                  placeholder="Type your message here."
                />
                <button
                  onClick={increadientRecognation}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-500 text-white p-4 rounded-lg text-lg font-semibold hover:bg-blue-600 disabled:bg-gray-300"
                >
                  {loading ? "Ingredienting..." : "Ingredient recognation"}
                </button>
              </div>
              <div>
                <div className="flex gap-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="22"
                    viewBox="0 0 18 22"
                    fill="none"
                  >
                    <path
                      d="M11 1V7H17M13 12H5M13 16H5M7 8H5M11.5 1H3C2.46957 1 1.96086 1.21071 1.58579 1.58579C1.21071 1.96086 1 2.46957 1 3V19C1 19.5304 1.21071 20.0391 1.58579 20.4142C1.96086 20.7893 2.46957 21 3 21H15C15.5304 21 16.0391 20.7893 16.4142 20.4142C16.7893 20.0391 17 19.5304 17 19V6.5L11.5 1Z"
                      stroke="#09090B"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <h1 className="font-bold">Here is the summary</h1>
                </div>
                {loading ||
                  (!getImageText && (
                    <p>First, enter your image to recognize an ingredients.</p>
                  ))}

                {loading && <p>Loading</p>}
                {getImageText && <p>{getImageText}</p>}
              </div>
            </div>
          </TabsContent>
          <TabsContent value="Image creator">
            Change your password here.
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
