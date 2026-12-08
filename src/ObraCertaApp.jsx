import React, { useState } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export default function ObraCertaApp() {
  const [fotoObra, setFotoObra] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('Nenhuma foto registrada ainda.');
  const [erro, setErro] = useState(false);

  const registrarProgresso = async () => {
    if (carregando) return;
    setCarregando(true);
    setErro(false);
    setMensagem('Verificando permissões...');

    try {
      // Verifica a permissão da câmera antes de abrir o seletor nativo.
      let permissoes = await Camera.checkPermissions();
      if (permissoes.camera !== 'granted') {
        permissoes = await Camera.requestPermissions({ permissions: ['camera'] });
      }

      if (permissoes.camera !== 'granted') {
        setErro(true);
        setMensagem('Permissão da câmera não concedida. Verifique as permissões do aplicativo nas configurações do Android.');
        return;
      }

      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Prompt,
        promptLabelHeader: 'Registrar avanço da obra',
        promptLabelPhoto: 'Escolher da Galeria',
        promptLabelPicture: 'Tirar Foto com Câmera'
      });

      if (image?.webPath) {
        setFotoObra(image.webPath);
        setMensagem('Foto do avanço registrada com sucesso!');
        setErro(false);
      } else {
        setMensagem('Nenhuma imagem foi retornada. Tente novamente.');
        setErro(true);
      }
    } catch (error) {
      // Cancelar a câmera/galeria também rejeita a Promise. A tela continua funcionando.
      console.warn('Captura cancelada ou não concluída:', error);
      setMensagem('Ação cancelada. Você pode tentar novamente quando quiser.');
      setErro(false);
    } finally {
      setCarregando(false);
    }
  };

  const removerFoto = () => {
    setFotoObra(null);
    setMensagem('Foto removida. Nenhuma foto registrada ainda.');
    setErro(false);
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand-mark">OC</div>
        <div>
          <span className="eyebrow">OBRACERTA</span>
          <strong>Diário de Obras</strong>
        </div>
        <span className="status-pill"><span /> Em andamento</span>
      </header>

      <section className="intro">
        <span className="section-tag">REGISTRO DE ATIVIDADE</span>
        <h1>Acompanhe o progresso da sua obra.</h1>
        <p>Registre o avanço diário da estrutura com fotos tiradas no canteiro ou selecionadas da galeria.</p>
      </section>

      <section className="work-card">
        <div className="card-heading">
          <div>
            <span className="eyebrow red">ALUNO 06</span>
            <h2>Diário de Obras</h2>
            <p className="file-name">ObraCertaApp.jsx</p>
          </div>
          <span className="pending"><span /> Pendente</span>
        </div>

        <div className="task-copy">
          <strong>Desafio:</strong> Engenheiro registra o progresso diário da estrutura com foto tirada no canteiro.
        </div>

        <div className="requirement"><span className="requirement-icon">✓</span><span><strong>Requisito técnico:</strong> CameraSource.Prompt, qualidade 80%.</span></div>

        <div className="preview-area">
          {fotoObra ? (
            <img className="photo-preview" src={fotoObra} alt="Foto do progresso da obra" />
          ) : (
            <div className="empty-preview">
              <div className="camera-symbol">⌑</div>
              <strong>Nenhuma foto registrada</strong>
              <span>A imagem aparecerá aqui após a captura ou seleção.</span>
            </div>
          )}
        </div>

        <div className={`feedback ${erro ? 'feedback-error' : ''}`} role="status" aria-live="polite">{mensagem}</div>

        <button className="capture-button" onClick={registrarProgresso} disabled={carregando}>
          <span className="button-camera">◎</span>
          {carregando ? 'Abrindo câmera / galeria...' : 'Tirar Foto / Galeria'}
        </button>
        {fotoObra && <button className="remove-button" onClick={removerFoto}>Remover foto</button>}
      </section>

      <p className="footer-note">ObraCertaApp · Registro visual do andamento da construção</p>
    </main>
  );
}
