import { useState } from 'react';
import axios from 'axios';
import type { CalendarEvent } from './CalendarView';

type Props = {
  onEventsParsed: (events: CalendarEvent[]) => void;
};

export default function FileUploader({ onEventsParsed }: Props) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUpload(evt: React.ChangeEvent<HTMLInputElement>) {
    const file = evt.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await axios.post('/api/upload', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onEventsParsed(res.data.events as CalendarEvent[]);
    } catch (e: any) {
      setError(e?.message ?? 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <section className="uploader">
      <label className="btn">
        {isUploading ? 'Processing…' : 'Upload PDF / Image / Text'}
        <input type="file" onChange={handleUpload} accept=".pdf,.txt,image/*" hidden />
      </label>
      {error && <p className="error">{error}</p>}
    </section>
  );
}


