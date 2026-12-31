/** Words that rise into place one after another when the page opens. Plain text for screen readers and without CSS animation. */
export function TextReveal({ text }: { text: string }) {
  return text.split(' ').map((word, i) => (
    <span key={word}>
      {i ? ' ' : ''}
      <span className="word">
        <span style={{ '--i': i }}>{word}</span>
      </span>
    </span>
  ));
}
