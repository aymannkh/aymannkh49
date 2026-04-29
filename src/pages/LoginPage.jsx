import { Navigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function LoginPage() {
  const { currentUser, loginAsRole } = useAppContext();

  if (currentUser) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="login-shell">
      <div className="login-card">
        <p className="eyebrow">Role based access</p>
        <h1>Connexion a ClubFlow Sport</h1>
        <p className="hero-copy">
          Mock d authentification frontend pour tester les roles avant integration
          JWT sur Django REST.
        </p>
        <div className="login-actions">
          <button className="primary-btn" onClick={() => loginAsRole("admin")}>
            Entrer comme admin
          </button>
          <button className="ghost-btn" onClick={() => loginAsRole("coach")}>
            Entrer comme coach
          </button>
          <button className="ghost-btn" onClick={() => loginAsRole("reception")}>
            Entrer comme receptionniste
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
