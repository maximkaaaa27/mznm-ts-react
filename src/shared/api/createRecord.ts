import { runTransaction, type DatabaseReference } from 'firebase/database';

export async function createRecord(
  reference: DatabaseReference,
  content: object,
  duplicateMessage: string,
) {
  const result = await runTransaction(
    reference,
    (current) => (current === null ? content : undefined),
    { applyLocally: false },
  );
  if (!result.committed) throw new Error(duplicateMessage);
}
