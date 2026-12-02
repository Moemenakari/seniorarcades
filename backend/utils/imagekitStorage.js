/**
 * ============================================================
 * IMAGE STORAGE — VERCEL BLOB (new uploads) / IMAGEKIT (older photos)
 * ============================================================
 * Same two functions the upload routes already call, so nothing
 * else in the codebase had to change:
 *
 *   uploadImage(buffer, mimetype, originalName) -> public URL
 *   deleteImage(publicUrl)                      -> void
 * ============================================================
 */

const ImageKit = require('imagekit');
const {
  IMAGEKIT_PUBLIC_KEY,
  IMAGEKIT_PRIVATE_KEY,
  IMAGEKIT_URL_ENDPOINT,
} = require('../config/env');

let client = null;

/** Created on first use, so a missing key only breaks uploads, not the whole API. */
function getImageKit() {
  if (!IMAGEKIT_PUBLIC_KEY || !IMAGEKIT_PRIVATE_KEY || !IMAGEKIT_URL_ENDPOINT) {
    const err = new Error('Image uploads are not configured (ImageKit keys missing).');
    err.status = 503;
    throw err;
  }
  if (!client) {
    client = new ImageKit({
      publicKey: IMAGEKIT_PUBLIC_KEY,
      privateKey: IMAGEKIT_PRIVATE_KEY,
      urlEndpoint: IMAGEKIT_URL_ENDPOINT,
    });
  }
  return client;
}

const FOLDER = '/nlg';

// New uploads go to Vercel Blob when the project has a Blob store connected.
// Photos uploaded earlier stay on ImageKit and keep working from their URLs.
const useBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const isBlobUrl = (url) => /\.blob\.vercel-storage\.com$/.test(new URL(url).hostname);

async function uploadImage(fileBuffer, mimetype, originalName) {
  const ext = (originalName.split('.').pop() || 'jpg').toLowerCase();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  if (useBlob()) {
    const { put } = require('@vercel/blob');
    const blob = await put(`nlg/${fileName}`, fileBuffer, { access: 'public', contentType: mimetype });
    return blob.url;
  }

  const result = await getImageKit().upload({
    file: fileBuffer,
    fileName,
    folder: FOLDER,
    useUniqueFileName: false,
  });

  return result.url;
}

async function deleteImage(publicUrl) {
  if (isBlobUrl(publicUrl)) {
    const { del } = require('@vercel/blob');
    await del(publicUrl);
    return;
  }
  // An old ImageKit photo can only be removed while the ImageKit keys are set.
  if (!IMAGEKIT_PRIVATE_KEY) return;

  // ImageKit deletes by file id, so the name from the URL has to be looked up.
  const name = decodeURIComponent(new URL(publicUrl).pathname.split('/').pop() || '');
  if (!name) return;

  const matches = await getImageKit().listFiles({ name, limit: 1 });
  if (!matches.length) return;

  await getImageKit().deleteFile(matches[0].fileId);
}

module.exports = { uploadImage, deleteImage };
