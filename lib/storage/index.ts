import { mkdir, writeFile } from "fs/promises";
import path from "path";
import sharp from "sharp";
import { prisma } from "@/lib/db/client";

const UPLOAD_DIR =
  process.env.UPLOAD_DIR ??
  path.join(/* turbopackIgnore: true */ process.cwd(), "uploads");

const ALLOWED_TYPES: Record<string, string[]> = {
  image: ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"],
  document: [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
  video: ["video/mp4", "video/webm"],
  resume: [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
  certificate: ["application/pdf", "image/jpeg", "image/png"],
};

export type UploadCategory = keyof typeof ALLOWED_TYPES;

function getMediaType(mimeType: string): string {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  return "document";
}

export async function saveUpload(
  file: File,
  options: { folder?: string; category?: UploadCategory; uploadedBy?: string } = {},
) {
  const folder = options.folder ?? "uploads";
  const mimeType = file.type;
  const allowed = options.category
    ? ALLOWED_TYPES[options.category]
    : [...ALLOWED_TYPES.image, ...ALLOWED_TYPES.document, ...ALLOWED_TYPES.video];

  if (!allowed.includes(mimeType)) {
    throw new Error(`File type ${mimeType} not allowed`);
  }

  const dir = path.join(UPLOAD_DIR, folder);
  await mkdir(dir, { recursive: true });

  const ext = path.extname(file.name) || ".bin";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}${ext}`;
  const filepath = path.join(dir, filename);
  const buffer = Buffer.from(await file.arrayBuffer());

  if (mimeType.startsWith("image/") && mimeType !== "image/svg+xml") {
    await sharp(buffer)
      .resize(2400, 2400, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 85, progressive: true })
      .toFile(filepath.replace(ext, ".jpg"));
  } else {
    await writeFile(filepath, buffer);
  }

  const url = `/uploads/${folder}/${mimeType.startsWith("image/") && mimeType !== "image/svg+xml" ? filename.replace(ext, ".jpg") : filename}`;

  const media = await prisma.media.create({
    data: {
      name: file.name,
      type: getMediaType(mimeType),
      url,
      folder,
      size: file.size,
      mimeType,
      uploadedBy: options.uploadedBy,
    },
  });

  return media;
}

export { UPLOAD_DIR };
