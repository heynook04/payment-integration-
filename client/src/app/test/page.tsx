export default function Home() {
  return (
    <div style={{
      margin: 0,
      padding: 0,
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
    }}>
      <iframe
        src="http://localhost:8080/editor.php"
        title="Full Screen Iframe"
        width="100%"
        height="100%"
        style={{
          border: 'none',
          width: '100%',
          height: '100%',
        }}
        allowFullScreen
      ></iframe>
    </div>
  );
}
