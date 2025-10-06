import SnackTimeWidget from './components/SnackTimeWidget';

export default function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: '#f7f7f7',
        padding: 24,
      }}
    >
      {/* fixed card width; height auto */}
      <div style={{ width: 360 }}>
        <SnackTimeWidget />
      </div>
    </div>
  );
}
