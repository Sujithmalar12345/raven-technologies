import { Code2, FileText, Gamepad2, Layers3, ShieldCheck, Sparkles } from 'lucide-react';

const scenes = {
  about: (
    <>
      <span className="scene-orbit scene-orbit-a" />
      <span className="scene-orbit scene-orbit-b" />
      <div className="scene-about-core"><b>R</b><i /></div>
      <span className="scene-node scene-node-a" />
      <span className="scene-node scene-node-b" />
      <div className="scene-label"><Layers3 size={14} /> BUILT WITH PURPOSE</div>
    </>
  ),
  services: (
    <>
      <div className="scene-service-tile scene-service-tile-back"><Sparkles size={18} /></div>
      <div className="scene-service-tile scene-service-tile-middle"><Code2 size={20} /></div>
      <div className="scene-service-tile scene-service-tile-front"><Layers3 size={21} /></div>
      <span className="scene-node scene-node-a" />
      <span className="scene-node scene-node-b" />
      <div className="scene-label">IDEA <i /> DESIGN <i /> BUILD</div>
    </>
  ),
  archive: (
    <>
      <span className="scene-orbit scene-orbit-a" />
      <div className="scene-archive-card scene-archive-card-back"><i /><i /><i /></div>
      <div className="scene-archive-card scene-archive-card-front"><span /><b /><i /><i /></div>
      <span className="scene-node scene-node-a" />
      <span className="scene-node scene-node-b" />
      <div className="scene-label">SELECTED DIGITAL WORK</div>
    </>
  ),
  document: (
    <>
      <span className="scene-orbit scene-orbit-a" />
      <div className="scene-document-sheet scene-document-sheet-back"><i /><i /><i /></div>
      <div className="scene-document-sheet scene-document-sheet-front"><FileText size={32} /><i /><i /><i /></div>
      <div className="scene-label">DOCUMENT FLOW <span>01</span></div>
    </>
  ),
  game: (
    <>
      <span className="scene-orbit scene-orbit-a" />
      <div className="scene-game-cube"><i /><i /><i /><i /></div>
      <span className="scene-game-orb scene-game-orb-a" />
      <span className="scene-game-orb scene-game-orb-b" />
      <div className="scene-label"><Gamepad2 size={14} /> PLAY TOGETHER</div>
    </>
  ),
  contact: (
    <>
      <span className="scene-orbit scene-orbit-a" />
      <div className="scene-contact-paper"><i /><i /><i /></div>
      <div className="scene-contact-envelope"><span /></div>
      <span className="scene-contact-seal"><Sparkles size={14} /></span>
      <div className="scene-label">LET’S MAKE IT REAL</div>
    </>
  ),
  admin: (
    <>
      <span className="scene-orbit scene-orbit-a" />
      <div className="scene-admin-shield"><ShieldCheck size={42} /></div>
      <span className="scene-node scene-node-a" />
      <span className="scene-node scene-node-b" />
    </>
  ),
};

export default function Page3DScene({ variant }) {
  return (
    <div className={`page-3d-stage page-3d-${variant}`} aria-hidden="true">
      {scenes[variant]}
    </div>
  );
}
