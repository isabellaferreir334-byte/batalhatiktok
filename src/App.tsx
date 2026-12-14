import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, OrbitControls } from '@react-three/drei'
import { AudioLines, Bot, MessageCircle, Pause, Play, Send, Settings2, Sparkles, Star, Volume2, WandSparkles } from 'lucide-react'

type Mood = 'Animada' | 'Surpresa' | 'Curiosa' | 'Debochada'
const moods: Mood[] = ['Animada', 'Surpresa', 'Curiosa', 'Debochada']

function HostAvatar({ mood }: { mood: Mood }) {
  const brow = mood === 'Surpresa' ? 0.18 : mood === 'Curiosa' ? 0.1 : 0
  const smile = mood === 'Debochada' ? 0.12 : mood === 'Animada' ? 0.22 : 0.06
  return (
    <group position={[0, -0.35, 0]}>
      <Float speed={1.5} rotationIntensity={0.035} floatIntensity={0.12}>
        {/* cabelo */}
        <mesh position={[0, 1.42, -0.12]} scale={[0.83, 0.96, 0.62]}>
          <sphereGeometry args={[1, 40, 40]} /><meshStandardMaterial color="#302044" roughness={0.82} />
        </mesh>
        <mesh position={[-0.56, 0.72, -0.03]} rotation={[0, 0, -0.08]} scale={[0.22, 0.95, 0.3]}>
          <capsuleGeometry args={[0.23, 1.1, 8, 16]} /><meshStandardMaterial color="#302044" />
        </mesh>
        <mesh position={[0.56, 0.72, -0.03]} rotation={[0, 0, 0.08]} scale={[0.22, 0.95, 0.3]}>
          <capsuleGeometry args={[0.23, 1.1, 8, 16]} /><meshStandardMaterial color="#302044" />
        </mesh>
        {/* pescoço e roupa */}
        <mesh position={[0, -0.02, 0]}><cylinderGeometry args={[0.22, 0.25, 0.48, 24]} /><meshStandardMaterial color="#c98269" /></mesh>
        <mesh position={[0, -0.62, 0]} scale={[0.82, 0.72, 0.48]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#9d4de0" roughness={0.65} /></mesh>
        {/* rosto */}
        <mesh position={[0, 0.85, 0.16]} scale={[0.62, 0.78, 0.54]}><sphereGeometry args={[1, 48, 40]} /><meshStandardMaterial color="#e6a58a" roughness={0.78} /></mesh>
        {/* franja */}
        <mesh position={[0, 1.45, 0.22]} rotation={[0, 0, -0.08]} scale={[0.64, 0.25, 0.48]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#302044" /></mesh>
        {/* olhos */}
        {[-0.23, 0.23].map((x) => <group key={x} position={[x, 0.99 + brow, 0.64]}>
          <mesh scale={[0.105, mood === 'Surpresa' ? 0.14 : 0.095, 0.045]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#fffaf5" /></mesh>
          <mesh position={[0, -0.005, 0.04]} scale={[0.045, 0.065, 0.025]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#382744" /></mesh>
          <mesh position={[-0.015, 0.02, 0.062]} scale={[0.014, 0.018, 0.01]}><sphereGeometry args={[1, 12, 12]} /><meshBasicMaterial color="white" /></mesh>
        </group>)}
        {/* sobrancelhas */}
        {[-0.23, 0.23].map((x) => <mesh key={x} position={[x, 1.19 + brow, 0.61]} rotation={[0, 0, x < 0 ? 0.12 : -0.12]} scale={[0.16, 0.035, 0.035]}>
          <sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color="#51334a" />
        </mesh>)}
        {/* nariz */}
        <mesh position={[0, 0.78, 0.68]} scale={[0.07, 0.1, 0.08]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#cf8977" /></mesh>
        {/* sorriso */}
        <mesh position={[0, 0.53, 0.65]} scale={[0.16, smile, 0.035]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#873e55" /></mesh>
        {/* brincos */}
        {[-0.61, 0.61].map((x) => <mesh key={x} position={[x, 0.62, 0.16]}><sphereGeometry args={[0.075, 20, 16]} /><meshStandardMaterial color="#ffd77c" metalness={0.65} roughness={0.25} /></mesh>)}
      </Float>
    </group>
  )
}

type Chat = { name: string; text: string; color: string }
const initialChat: Chat[] = [
  { name: 'mariazinha', text: 'Lunaaaa, chegou! 💜', color: '#e7a5ff' },
  { name: 'pedro_live', text: 'manda um beijo pra galera!', color: '#8ddcff' },
  { name: 'juuh', text: 'qual é a sua música favorita?', color: '#ffb8ca' },
]

export default function App() {
  const [mood, setMood] = useState<Mood>('Animada')
  const [running, setRunning] = useState(false)
  const [message, setMessage] = useState('')
  const [chats, setChats] = useState(initialChat)
  const [reply, setReply] = useState('Oiii, minha gente! 💜 Que alegria ter vocês aqui comigo!')
  const [voice, setVoice] = useState(true)
  const [name, setName] = useState('Luna')
  const suggestions = useMemo(() => ['Dar boas-vindas', 'Reagir a presente', 'Contar uma piada'], [])
  const speak = (text: string) => {
    if (!voice || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'pt-BR'
    utterance.rate = 1.03
    utterance.pitch = 1.08
    window.speechSynthesis.speak(utterance)
  }
  const answer = (text: string) => {
    const lower = text.toLowerCase()
    if (lower.includes('oi') || lower.includes('olá')) return 'Oiii! Seja muito bem-vindo(a)! Já chega chegando! 💜'
    if (lower.includes('presente') || lower.includes('gift')) return 'Aaaah, eu amei! Muito obrigada pelo carinho! ✨'
    if (lower.includes('música') || lower.includes('musica')) return 'Eu gosto de música que não deixa ninguém parado! Qual você escolhe? 🎶'
    return 'Eita, gostei do comentário! Conta mais que eu estou prestando atenção! 😄'
  }
  const send = () => {
    if (!message.trim()) return
    const text = message.trim()
    setChats((old) => [...old, { name: 'visitante', text, color: '#b9a4ff' }])
    const nextReply = answer(text)
    setReply(nextReply)
    speak(nextReply)
    setMood(text.toLowerCase().includes('presente') ? 'Surpresa' : text.toLowerCase().includes('?') ? 'Curiosa' : 'Animada')
    setMessage('')
  }
  const quick = (kind: string) => {
    const replies: Record<string, string> = {
      'Dar boas-vindas': 'Oiii, família! Chega mais, porque hoje a diversão está garantida! 💜',
      'Reagir a presente': 'NÃÃÃO, que presente maravilhoso! Você arrasou demais! ✨',
      'Contar uma piada': 'Por que o computador foi ao médico? Porque estava com um vírus! 😂',
    }
    const nextReply = replies[kind] || replies['Dar boas-vindas']
    setReply(nextReply)
    speak(nextReply)
    setMood(kind === 'Reagir a presente' ? 'Surpresa' : kind === 'Contar uma piada' ? 'Debochada' : 'Animada')
  }
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-icon"><WandSparkles size={21}/></div><div><b>BATALHA TIKTOK</b><small>VIRTUAL HOST STUDIO</small></div></div>
        <div className="side-label">ESPAÇO DE CRIAÇÃO</div>
        <button className="nav active"><Sparkles size={17}/> Apresentadora 3D</button>
        <button className="nav"><MessageCircle size={17}/> Interações</button>
        <button className="nav"><Settings2 size={17}/> Configurações</button>
        <div className="sidebar-bottom"><div className="online-dot"/> Ambiente de demonstração <span>v0.1</span></div>
      </aside>
      <section className="workspace">
        <header className="topbar"><div><span className="eyebrow">SEU PALCO VIRTUAL</span><h1>Conheça sua apresentadora</h1></div><div className="top-actions"><span className="demo-pill">● DEMO INTERATIVA</span><button className="icon-button" aria-label="Configurações"><Settings2 size={19}/></button></div></header>
        <div className="content-grid">
          <section className="stage-card">
            <div className="stage-top"><div><span className="eyebrow">PERSONAGEM EM CENA</span><h2>{name}</h2><p>Apresentadora virtual • Personalidade divertida</p></div><span className="mood-pill"><span/> {mood}</span></div>
            <div className="avatar-stage">
              <div className="stage-glow"/><div className="stage-stars"><Star/><Sparkles/><Star/></div>
              <Canvas camera={{ position: [0, 0.65, 4.3], fov: 39 }} dpr={[1, 1.7]}>
                <ambientLight intensity={1.7}/><directionalLight position={[3, 5, 5]} intensity={2.2}/><pointLight position={[-3, 1, 2]} color="#d68aff" intensity={3}/>
                <HostAvatar mood={mood}/><Environment preset="city"/><OrbitControls enablePan={false} minDistance={3.5} maxDistance={5.5} minPolarAngle={1.15} maxPolarAngle={1.8}/>
              </Canvas>
              <div className="avatar-caption"><span className="live-dot"/> PRONTA PARA CONVERSAR</div>
            </div>
            <div className="stage-footer"><div className="emotion-label"><span>EMOÇÃO ATUAL</span><b>{mood}</b></div><div className="mood-buttons">{moods.map((item) => <button key={item} className={mood === item ? 'selected' : ''} onClick={() => setMood(item)}>{item}</button>)}</div></div>
          </section>
          <aside className="right-column">
            <section className="response-card"><div className="card-heading"><div className="heading-icon"><Bot size={18}/></div><div><h3>Resposta da {name}</h3><p>Prévia da fala da personagem</p></div></div><div className="speech-bubble">“{reply}”</div><div className="response-controls"><button className="primary-button" onClick={() => { const next = !running; setRunning(next); if (next) speak(reply); else window.speechSynthesis?.cancel() }}>{running ? <Pause size={16}/> : <Play size={16}/>} {running ? 'Pausar interação' : 'Iniciar interação'}</button><button className={voice ? 'sound-button on' : 'sound-button'} onClick={() => { const next = !voice; setVoice(next); if (!next) window.speechSynthesis?.cancel() }} aria-label="Ativar ou desativar voz"><Volume2 size={18}/></button></div><p className="hint">{voice ? 'Voz do navegador ativa em português brasileiro.' : 'Voz desativada.'}</p></section>
            <section className="chat-card"><div className="card-heading"><div className="heading-icon pink"><MessageCircle size={18}/></div><div><h3>Comentários da live</h3><p>Simule mensagens para testar as respostas</p></div></div><div className="chat-list">{chats.slice(-5).map((chat, i) => <div className="chat-line" key={i}><b style={{color:chat.color}}>@{chat.name}</b><span>{chat.text}</span></div>)}</div><form className="chat-form" onSubmit={(e) => { e.preventDefault(); send() }}><input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Escreva um comentário..." aria-label="Comentário de teste"/><button aria-label="Enviar comentário" type="submit"><Send size={17}/></button></form></section>
          </aside>
        </div>
        <section className="bottom-grid"><div className="settings-card"><div className="card-heading"><div className="heading-icon"><Settings2 size={18}/></div><div><h3>Identidade da personagem</h3><p>Personalize sua apresentadora</p></div></div><label className="field-label">NOME DA PERSONAGEM<input value={name} onChange={(e) => setName(e.target.value)} maxLength={20}/></label></div><div className="quick-card"><div className="card-heading"><div className="heading-icon"><AudioLines size={18}/></div><div><h3>Ações rápidas</h3><p>Teste diferentes situações</p></div></div><div className="quick-actions">{suggestions.map((item) => <button key={item} onClick={() => quick(item)}>{item}</button>)}</div></div></section>
        <footer> BATALHA TIKTOK <span>•</span> Protótipo independente de apresentadora virtual</footer>
      </section>
    </main>
  )
}