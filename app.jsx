import { AuthProvider } from './src/context/AuthContext';
import Enrutador from './src/routes/Enrutador';

export default function App() {
  return (
    <AuthProvider>
      <Enrutador />
    </AuthProvider>
  );
}
