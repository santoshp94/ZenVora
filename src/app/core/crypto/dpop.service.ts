import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DpopService {
  private privateKey!: CryptoKey;
  private publicKeyJwk!: JsonWebKey;
  private _ready = false;

  get isReady(): boolean { return this._ready; }

  async init(): Promise<void> {
    const keyPair = await crypto.subtle.generateKey(
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,              // non-extractable — private key cannot be read by JS
      ['sign', 'verify'],
    );
    this.privateKey = keyPair.privateKey;
    this.publicKeyJwk = await crypto.subtle.exportKey('jwk', keyPair.publicKey);
    this._ready = true;
  }

  async createProof(method: string, url: string): Promise<string> {
    const header = {
      alg: 'ES256',
      typ: 'dpop+jwt',
      jwk: this.publicKeyJwk,
    };

    const payload = {
      htm: method.toUpperCase(),
      htu: stripQuery(url),
      iat: Math.floor(Date.now() / 1000),
      jti: crypto.randomUUID(),
    };

    const encodedHeader  = base64url(JSON.stringify(header));
    const encodedPayload = base64url(JSON.stringify(payload));
    const signingInput   = `${encodedHeader}.${encodedPayload}`;

    const signature = await crypto.subtle.sign(
      { name: 'ECDSA', hash: 'SHA-256' },
      this.privateKey,
      new TextEncoder().encode(signingInput),
    );

    return `${signingInput}.${base64urlBuffer(signature)}`;
  }
}

function base64url(value: string): string {
  return base64urlBuffer(new TextEncoder().encode(value));
}

function base64urlBuffer(buffer: ArrayBuffer | Uint8Array): string {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function stripQuery(url: string): string {
  try {
    const u = new URL(url);
    return `${u.origin}${u.pathname}`;
  } catch {
    return url.split('?')[0];
  }
}
