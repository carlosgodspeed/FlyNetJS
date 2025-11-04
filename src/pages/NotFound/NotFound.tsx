import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import "./NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <h1>404</h1>
        <h2>Página não encontrada</h2>
        <p>
          A página que você está procurando não existe ou foi movida.
        </p>
        <Button
          onClick={() => navigate("/")}
          className="notfound-btn"
        >
          Voltar para a página inicial
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
