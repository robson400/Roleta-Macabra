import express from "express";
import cors from "cors";
import { exec } from "child_process";

const app = express();
const PORT = 3000;

app.use(cors());

// 🧠 Função auxiliar para abrir o navegador padrão
function abrirNoNavegador(url) {
  const comando =
    process.platform === "win32"
      ? `start ${url}` // Windows
      : process.platform === "darwin"
      ? `open ${url}` // macOS
      : `xdg-open ${url}`; // Linux

  exec(comando, (error) => {
    if (error) {
      console.error("Erro ao abrir o navegador:", error);
    } else {
      console.log("Navegador aberto com sucesso!");
    }
  });
}

// 🔓 Rota para reiniciar o sistema
app.get("/reiniciar", (req, res) => {
  console.log("Comando remoto recebido!");

  const comando =
    process.platform === "win32"
      ? "shutdown /r /t 5"
      : "sudo shutdown -r now";

  exec(comando, (error) => {
    if (error) {
      console.error("Erro ao tentar reiniciar:", error);
      return res.status(500).send("Erro ao reiniciar o sistema.");
    }
    console.log("Sistema reiniciando...");
    res.send("Reiniciando o sistema...");
  });
});
