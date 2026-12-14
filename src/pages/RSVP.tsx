import { useState } from 'react';
import type { FormEvent } from 'react';
import SplitPage from '../components/SplitPage';

export default function RSVP() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [attending, setAttending] = useState('yes');
  const [preview, setPreview] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreview(true);
  }

  return <SplitPage eyebrow="KINDLY REPLY" title="RSVP" intro="Let us know if you'll be joining us for the celebration.">
    <form className="rsvp-form" onSubmit={submit}>
      <label>Full name<input value={name} onChange={e => setName(e.target.value)} required placeholder="Your full name" /></label>
      <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
      <fieldset><legend>Will you attend?</legend>
        <label><input type="radio" name="attending" value="yes" checked={attending==='yes'} onChange={e=>setAttending(e.target.value)} /> Joyfully accepts</label>
        <label><input type="radio" name="attending" value="no" checked={attending==='no'} onChange={e=>setAttending(e.target.value)} /> Regretfully declines</label>
      </fieldset>
      <button type="submit">PREVIEW RSVP</button>
      {preview && <div className="preview-note" role="status"><strong>Form preview only.</strong> Your selection has not been submitted or saved. Connect a secure backend before inviting guests.</div>}
    </form>
  </SplitPage>;
}
