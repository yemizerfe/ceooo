import { describe, expect, it } from 'bun:test';
import { decryptSecret, encryptSecret, isEncrypted } from './crypto.js';

describe('integration credential encryption', () => {
  it('returns null for empty input', () => {
    expect(encryptSecret(null)).toBeNull();
    expect(encryptSecret(undefined)).toBeNull();
    expect(encryptSecret('')).toBeNull();
  });

  it('round-trips a secret without storing the plaintext', () => {
    const plain = 'ya29.a0AfH6SMB-example-token';
    const encrypted = encryptSecret(plain);

    expect(encrypted).not.toBeNull();
    expect(isEncrypted(encrypted!)).toBe(true);
    expect(encrypted!.startsWith('v1.')).toBe(true);
    expect(encrypted!.includes(plain)).toBe(false);
    expect(encrypted!.split('.')).toHaveLength(4);
    expect(decryptSecret(encrypted)).toBe(plain);
  });

  it('uses a fresh IV for every encryption of the same value', () => {
    const first = encryptSecret('same-secret');
    const second = encryptSecret('same-secret');
    expect(first).not.toBe(second);
    expect(decryptSecret(first)).toBe('same-secret');
    expect(decryptSecret(second)).toBe('same-secret');
  });

  it('leaves already encrypted values unchanged', () => {
    const encrypted = encryptSecret('token')!;
    expect(encryptSecret(encrypted)).toBe(encrypted);
  });

  it('passes legacy plaintext rows through decryption', () => {
    expect(decryptSecret('legacy-plain-token')).toBe('legacy-plain-token');
    expect(decryptSecret(null)).toBeNull();
  });

  it('returns null for tampered ciphertext instead of throwing', () => {
    const encrypted = encryptSecret('secret-value')!;
    const parts = encrypted.split('.');
    const tampered = [parts[0], parts[1], parts[2], `${parts[3]}AAAA`].join('.');
    expect(decryptSecret(tampered)).toBeNull();
    expect(decryptSecret('v1.not.a.valid.payload')).toBeNull();
  });
});
