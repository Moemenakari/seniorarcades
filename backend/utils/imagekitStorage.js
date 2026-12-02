/**
 * ============================================================
 * IMAGE STORAGE — IMAGEKIT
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

async function uploadImage(fileBuffer, mimetype, originalName) {
  const ext = (originalName.split('.').pop() || 'jpg').toLowerCase();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const result = await getImageKit().upload({
    file: fileBuffer,
    fileName,
    folder: FOLDER,
    useUniqueFileName: false,
  });

  return result.url;
}

async function deleteImage(publicUrl) {
  // ImageKit deletes by file id, so the name from the URL has to be looked up.
  const name = decodeURIComponent(new URL(publicUrl).pathname.split('/').pop() || '');
  if (!name) return;

  const matches = await getImageKit().listFiles({ name, limit: 1 });
  if (!matches.length) return;

  await getImageKit().deleteFile(matches[0].fileId);
}

module.exports = { uploadImage, deleteImage };
