import Dexie, { type Table } from 'dexie';

export interface StateRecord {
  key: string;
  value: any;
}

export interface FileContentRecord {
  id: number;
  blob: Blob;
}

class AtlasDatabase extends Dexie {
  state!: Table<StateRecord, string>;
  files_content!: Table<FileContentRecord, number>;

  constructor() {
    super('Atlas_Database');
    this.version(1).stores({
      state: 'key',
      files_content: 'id'
    });
  }
}

export const db = new AtlasDatabase();
