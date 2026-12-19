<?php

class TransferenciaImagen
{
    public const MAX_BYTES = 5242880;

    private const MIME_TO_EXT = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/gif' => 'gif',
    ];

    /**
     * @param array<string, mixed>|null $file
     * @return array{ok: true, ext: string, mime: string}|array{ok: false, error: string}
     */
    public static function validar(?array $file): array
    {
        if ($file === null || !isset($file['tmp_name'], $file['error'], $file['size'], $file['name'])) {
            return ['ok' => false, 'error' => 'Debes adjuntar el comprobante de la transferencia'];
        }

        $error = (int) $file['error'];
        if ($error === UPLOAD_ERR_NO_FILE) {
            return ['ok' => false, 'error' => 'Debes adjuntar el comprobante de la transferencia'];
        }
        if ($error === UPLOAD_ERR_INI_SIZE || $error === UPLOAD_ERR_FORM_SIZE) {
            return ['ok' => false, 'error' => 'La imagen no puede superar 5 MB'];
        }
        if ($error !== UPLOAD_ERR_OK) {
            return ['ok' => false, 'error' => 'No se pudo recibir el archivo'];
        }

        $tmp = (string) $file['tmp_name'];
        if ($tmp === '' || !is_uploaded_file($tmp)) {
            return ['ok' => false, 'error' => 'El archivo subido no es valido'];
        }

        $size = (int) $file['size'];
        if ($size <= 0) {
            return ['ok' => false, 'error' => 'El archivo esta vacio'];
        }
        if ($size > self::MAX_BYTES) {
            return ['ok' => false, 'error' => 'La imagen no puede superar 5 MB'];
        }

        $mime = self::detectarMime($tmp);
        if ($mime === null || !isset(self::MIME_TO_EXT[$mime])) {
            return ['ok' => false, 'error' => 'Solo se permiten imagenes JPG, PNG, WEBP o GIF'];
        }

        return ['ok' => true, 'ext' => self::MIME_TO_EXT[$mime], 'mime' => $mime];
    }

    private static function detectarMime(string $tmp): ?string
    {
        $finfo = new finfo(FILEINFO_MIME_TYPE);
        $mime = $finfo->file($tmp);
        if (!is_string($mime)) {
            return null;
        }
        if ($mime === 'image/jpg') {
            return 'image/jpeg';
        }
        return $mime;
    }
}
