export default function LoginScreen({ onLogin }) {
  return (
    <div className="vh-100 d-flex justify-content-center align-items-center">
      <button className="btn btn-primary" onClick={() => onLogin({name:"Admin"})}>
        Login Demo
      </button>
    </div>
  );
}