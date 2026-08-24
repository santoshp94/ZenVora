import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({ providedIn: 'root' })
export class CryptoService {
  encrypt(plainText: string, aesKeyBase64: string, aesIvBase64: string): string {
    const key = CryptoJS.enc.Base64.parse(aesKeyBase64);
    const iv = CryptoJS.enc.Base64.parse(aesIvBase64);
    const encrypted = CryptoJS.AES.encrypt(plainText, key, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    return encrypted.toString(); // Base64 ciphertext
  }

  hmacSign(cipherText: string, hmacSecretBase64: string): string {
    const secret = CryptoJS.enc.Base64.parse(hmacSecretBase64);
    const hash = CryptoJS.HmacSHA256(cipherText, secret);
    return CryptoJS.enc.Base64.stringify(hash);
  }
}
