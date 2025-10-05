import SnackTimeWidget from "./components/SnackTimeWidget";

export default function App() {
  return (
    <div className="size-full flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <SnackTimeWidget />
      </div>
    </div>
  );
}