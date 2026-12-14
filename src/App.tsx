import { useMemo, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, OrbitControls, Sparkles, Text } from '@react-three/drei'
import { AudioLines, Bot, Camera, Crown, Gift, Heart, MessageCircle, Pause, Play, Radio, Send, Settings2, Sparkles as SparkleIcon, Volume2, VolumeX, WandSparkles, Zap } from 'lucide-react'

type Mood = 'Animada' | 'Surpresa' | 'Curiosa' | 'Debochada' | 'Dançando'
type Chat = { id: number; name: string; text: string; color: string; kind?: 'gift' | 'follow' | 'comment' }
const moods: Mood[] = ['Animada', 'Surpresa', 'Curiosa', 'Debochada', 'Dançando']
const palette = ['#ff8ccf', '#8bdcff', '#ffd47e', '#b9a0ff', '#8ce7c0']

function Avatar({ mood, dancing }: { mood: Mood; dancing: boolean }) {
  const brow = mood === 'Surpresa' ? 0.16 : mood === 'Curiosa' ? 0.09 : 0
  const mouth = mood === 'Surpresa' ? 0.12 : mood === 'Animada' ? 0.075 : 0.035
  return (
    <group position={[0, -1.15, 0]}>
      <Float speed={dancing ? 3.5 : 1.2} rotationIntensity={dancing ? 0.12 : 0.025} floatIntensity={dancing ? 0.22 : 0.08}>
        {/* cabelo longo castanho com brilho rosé */}
        <mesh position={[0, 2.35, -0.18]} scale={[0.76, 0.92, 0.62]}><sphereGeometry args={[1, 40, 32]} /><meshStandardMaterial color="#8b4a68" roughness={0.78} /></mesh>
        <mesh position={[-0.57, 1.42, -0.1]} scale={[0.22, 1.05, 0.28]} rotation={[0, 0, -0.08]}><capsuleGeometry args={[0.2, 1, 8, 16]} /><meshStandardMaterial color="#a45b78" /></mesh>
        <mesh position={[0.57, 1.42, -0.1]} scale={[0.22, 1.05, 0.28]} rotation={[0, 0, 0.08]}><capsuleGeometry args={[0.2, 1, 8, 16]} /><meshStandardMaterial color="#8b4a68" /></mesh>
        {/* corpo e look patricinha */}
        <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.19, 0.21, 0.42, 24]} /><meshStandardMaterial color="#f1b99e" /></mesh>
        <mesh position={[0, -0.32, 0]} scale={[0.65, 0.7, 0.4]}><sphereGeometry args={[1, 32, 24]} /><meshStandardMaterial color="#ff9fce" roughness={0.42} /></mesh>
        <mesh position={[-0.22, -0.28, 0.31]} rotation={[0, 0, 0.12]} scale={[0.28, 0.52, 0.13]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#ffb5dc" /></mesh>
        <mesh position={[0.22, -0.28, 0.31]} rotation={[0, 0, -0.12]} scale={[0.28, 0.52, 0.13]}><boxGeometry args={[1, 1, 1]} /><meshStandardMaterial color="#ffb5dc" /></mesh>
        <mesh position={[0, -0.12, 0.39]} scale={[0.2, 0.32, 0.06]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#fff7fb" /></mesh>
        <mesh position={[0, -0.66, 0.02]} scale={[0.62, 0.18, 0.43]}><cylinderGeometry args={[0.42, 0.58, 0.38, 32]} /><meshStandardMaterial color="#fff0f7" /></mesh>
        {[-0.12, 0.12].map(x => <mesh key={x} position={[x, -0.28, 0.445]}><sphereGeometry args={[0.035, 16, 12]} /><meshStandardMaterial color="#e8bd69" metalness={0.7} /></mesh>)}
        {/* braços */}
        {[-1, 1].map(side => <group key={side} position={[side * 0.65, -0.12, 0]} rotation={[0, 0, side * (dancing ? -0.85 : 0.12)]}>
          <mesh position={[side * 0.16, -0.3, 0]} rotation={[0, 0, side * -0.12]}><capsuleGeometry args={[0.105, 0.48, 8, 16]} /><meshStandardMaterial color="#f1b99e" /></mesh>
          <mesh position={[side * 0.2, -0.62, 0.02]}><sphereGeometry args={[0.12, 20, 16]} /><meshStandardMaterial color="#c98269" /></mesh>
          <mesh position={[side * 0.16, -0.05, 0]}><torusGeometry args={[0.11, 0.035, 8, 20]} /><meshStandardMaterial color="#fff0b8" metalness={0.65} /></mesh>
        </group>)}
        {/* rosto */}
        <mesh position={[0, 1.38, 0.12]} scale={[0.58, 0.72, 0.51]}><sphereGeometry args={[1, 48, 40]} /><meshStandardMaterial color="#e6a58a" roughness={0.75} /></mesh>
        <mesh position={[0, 1.96, 0.18]} rotation={[0, 0, -0.08]} scale={[0.62, 0.23, 0.45]}><sphereGeometry args={[1, 32, 20]} /><meshStandardMaterial color="#281b3e" /></mesh>
        {/* olhos, cílios e sobrancelhas */}
        {[-0.22, 0.22].map(x => <group key={x} position={[x, 1.48 + brow, 0.59]}>
          <mesh scale={[0.105, mood === 'Surpresa' ? 0.145 : 0.09, 0.04]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#fffaf5" /></mesh>
          <mesh position={[0, -0.005, 0.04]} scale={[0.047, 0.064, 0.025]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#68415a" /></mesh>
          <mesh position={[-0.015, 0.02, 0.062]} scale={[0.014, 0.018, 0.01]}><sphereGeometry args={[1, 12, 12]} /><meshBasicMaterial color="white" /></mesh>
        </group>)}
        {[-0.22, 0.22].map(x => <mesh key={x} position={[x, 1.68 + brow, 0.55]} rotation={[0, 0, x < 0 ? 0.12 : -0.12]} scale={[0.15, 0.028, 0.025]}><sphereGeometry args={[1, 20, 12]} /><meshStandardMaterial color="#754052" /></mesh>)}
        <mesh position={[0, 1.25, 0.64]} scale={[0.065, 0.09, 0.07]}><sphereGeometry args={[1, 20, 16]} /><meshStandardMaterial color="#cf8977" /></mesh>
        {[-0.36, 0.36].map(x => <mesh key={x} position={[x, 1.2, 0.56]} scale={[0.13, 0.065, 0.018]}><sphereGeometry args={[1, 20, 12]} /><meshBasicMaterial color="#ef8eaa" transparent opacity={0.48} /></mesh>)}
        <mesh position={[0, 1.03, 0.61]} scale={[0.13, mouth, 0.025]}><sphereGeometry args={[1, 24, 16]} /><meshStandardMaterial color="#c94f83" /></mesh>
        {/* acessórios delicados de influencer */}
        {[-0.59, 0.59].map(x => <mesh key={x} position={[x, 1.13, 0.12]}><sphereGeometry args={[0.07, 20, 16]} /><meshStandardMaterial color="#ffd47e" metalness={0.7} /></mesh>)}
        <mesh position={[0, 2.08, 0.08]} rotation={[0, 0, 0.12]}><torusGeometry args={[0.24, 0.035, 10, 32, Math.PI]} /><meshStandardMaterial color="#ffd47e" metalness={0.7} /></mesh>
        {/* laço rosa, presilhas e colar de pérolas */}
        <mesh position={[0.42, 2.02, 0.12]} rotation={[0, 0, -0.25]}><sphereGeometry args={[0.16, 20, 16]} /><meshStandardMaterial color="#ff8fc8" roughness={0.42} /></mesh>
        <mesh position={[0.56, 2.04, 0.12]} rotation={[0, 0, 0.25]}><sphereGeometry args={[0.16, 20, 16]} /><meshStandardMaterial color="#ff8fc8" roughness={0.42} /></mesh>
        <mesh position={[0.49, 2.04, 0.23]}><sphereGeometry args={[0.055, 16, 12]} /><meshStandardMaterial color="#fff0b8" metalness={0.45} /></mesh>
        <group position={[0, 2.18, 0.38]}>
          {[-0.2, 0.2].map(x => <mesh key={x} position={[x, 0, 0]}><torusGeometry args={[0.12, 0.025, 8, 24]} /><meshStandardMaterial color="#d7a94e" metalness={0.8} /></mesh>)}
          <mesh><boxGeometry args={[0.18, 0.025, 0.025]} /><meshStandardMaterial color="#d7a94e" metalness={0.8} /></mesh>
        </group>
        <mesh position={[0, 0.72, 0.47]} rotation={[0.25, 0, 0]}><torusGeometry args={[0.23, 0.025, 8, 32, Math.PI]} /><meshStandardMaterial color="#fff0b8" metalness={0.55} /></mesh>
        {[-0.16, -0.08, 0, 0.08, 0.16].map(x => <mesh key={x} position={[x, 0.68 + Math.abs(x) * 0.12, 0.49]}><sphereGeometry args={[0.035, 12, 10]} /><meshStandardMaterial color="#fff8e8" /></mesh>)}
      </Float>
    </group>
  )
}

function BedroomScene({ mood }: { mood: Mood }) {
  return <Canvas camera={{ position: [0, 0.55, 7.1], fov: 37 }} dpr={[1, 1.7]}>
    <color attach="background" args={['#f8dff0']} />
    <ambientLight intensity={1.6} />
    <spotLight position={[-4, 5, 3]} angle={0.6} penumbra={0.8} intensity={48} color="#ff9bd4" />
    <spotLight position={[4, 4, 2]} angle={0.6} penumbra={0.8} intensity={38} color="#c8a5ff" />
    <pointLight position={[0, 1, 3]} intensity={12} color="#ffd7eb" />
    {/* quarto rosa com paredes, piso e tapete */}
    <mesh position={[0, 1, -2.15]}><boxGeometry args={[9, 5.2, 0.18]} /><meshStandardMaterial color="#f6c8e2" /></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.28,0]}><planeGeometry args={[9,7]} /><meshStandardMaterial color="#e9c5dc" roughness={0.9}/></mesh>
    <mesh position={[0,-1.23,0.2]}><cylinderGeometry args={[2.15,2.15,0.035,64]} /><meshStandardMaterial color="#f8e8f1" /></mesh>
    {/* janela e cortinas */}
    <mesh position={[-2.7,1.25,-2.02]}><boxGeometry args={[1.75,2.25,0.08]}/><meshStandardMaterial color="#fff4fb" emissive="#ffe5f4" emissiveIntensity={0.4}/></mesh>
    <mesh position={[-3.65,1.2,-1.92]}><boxGeometry args={[0.32,2.8,0.2]}/><meshStandardMaterial color="#d77ab5"/></mesh>
    <mesh position={[-1.75,1.2,-1.92]}><boxGeometry args={[0.32,2.8,0.2]}/><meshStandardMaterial color="#d77ab5"/></mesh>
    {/* cama com cabeceira estofada */}
    <mesh position={[2.55,-0.45,-1.45]}><boxGeometry args={[2.7,0.42,1.65]}/><meshStandardMaterial color="#d98bb9"/></mesh>
    <mesh position={[2.55,-0.13,-1.55]}><boxGeometry args={[2.65,0.22,1.55]}/><meshStandardMaterial color="#fff1f8"/></mesh>
    <mesh position={[2.55,0.02,-2.15]}><boxGeometry args={[2.7,1.25,0.18]}/><meshStandardMaterial color="#e8a6ce"/></mesh>
    <mesh position={[1.85,0.05,-1.65]}><boxGeometry args={[0.72,0.22,0.52]}/><meshStandardMaterial color="#fffafd"/></mesh>
    <mesh position={[3.2,0.05,-1.65]}><boxGeometry args={[0.72,0.22,0.52]}/><meshStandardMaterial color="#fffafd"/></mesh>
    {/* penteadeira e espelho */}
    <mesh position={[-2.55,-0.55,-1.4]}><boxGeometry args={[1.65,0.18,0.72]}/><meshStandardMaterial color="#fff0f8"/></mesh>
    <mesh position={[-2.55,-0.9,-1.4]}><boxGeometry args={[0.12,0.72,0.55]}/><meshStandardMaterial color="#d58ab7"/></mesh>
    <mesh position={[-2.55,0.35,-1.78]}><boxGeometry args={[1.05,1.15,0.08]}/><meshStandardMaterial color="#f9e8f2" metalness={0.45} roughness={0.25}/></mesh>
    <mesh position={[-2.55,0.35,-1.7]}><boxGeometry args={[0.84,0.94,0.04]}/><meshStandardMaterial color="#d9c4e8" emissive="#f3d8ed" emissiveIntensity={0.5}/></mesh>
    {/* luminária e decoração */}
    <mesh position={[0,2.75,-1.95]}><sphereGeometry args={[0.25,24,16]}/><meshStandardMaterial color="#fff1a8" emissive="#ffe7a0" emissiveIntensity={1.2}/></mesh>
    <mesh position={[0,2.5,-1.95]}><cylinderGeometry args={[0.035,0.035,0.45,12]}/><meshStandardMaterial color="#d9a6c6"/></mesh>
    <Text position={[0,1.95,-1.95]} fontSize={0.24} color="#b34c91" anchorX="center" anchorY="middle">PINK GIRL ROOM</Text>
    {[-3.5,3.6].map(x=><group key={x} position={[x,-0.65,-1.1]}><mesh><cylinderGeometry args={[0.28,0.34,0.55,20]}/><meshStandardMaterial color="#d6a3c4"/></mesh><mesh position={[0,0.42,0]}><sphereGeometry args={[0.38,20,16]}/><meshStandardMaterial color="#5e9a69"/></mesh></group>)}
    <Avatar mood={mood} dancing={mood === 'Dançando'} />
    <Sparkles count={35} scale={[8,5,4]} size={2} speed={0.2} color="#f4a8d4" />
    <Environment preset="apartment" />
    <OrbitControls enablePan={false} minDistance={6} maxDistance={8.5} minPolarAngle={1.15} maxPolarAngle={1.8} />
  </Canvas>
}

const starterChats: Chat[] = [
  { id: 1, name: 'mariazinha', text: 'Lunaaaa, chegou! 💜', color: palette[0] },
  { id: 2, name: 'pedro_live', text: 'manda um beijo pra galera!', color: palette[1] },
  { id: 3, name: 'juuh', text: 'qual é a sua música favorita?', color: palette[2] },
]

export default function App() {
  const [mood, setMood] = useState<Mood>('Animada')
  const [running, setRunning] = useState(false)
  const [message, setMessage] = useState('')
  const [chats, setChats] = useState(starterChats)
  const [reply, setReply] = useState('Oiii, gente! 💗 Entrem, fiquem à vontade no meu quartinho!')
  const [voice, setVoice] = useState(true)
  const [name, setName] = useState('Luna')
  const [personality, setPersonality] = useState('Engraçada, espontânea, carinhosa e um pouquinho debochada.')
  const [tab, setTab] = useState<'palco' | 'interacoes' | 'ajustes'>('palco')
  const [counter, setCounter] = useState(4)
  const [lastEvent, setLastEvent] = useState('Aguardando a próxima interação')
  const suggestions = useMemo(() => ['Dar boas-vindas', 'Reagir a presente', 'Contar uma piada', 'Começar a dançar'], [])
  const speak = (text: string) => {
    if (!voice || !('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'pt-BR'; utterance.rate = 1.02; utterance.pitch = 1.12
    window.speechSynthesis.speak(utterance)
  }
  const makeAnswer = (text: string) => {
    const t = text.toLowerCase()
    if (t.includes('oi') || t.includes('olá') || t.includes('cheguei')) return 'Oiiii! Seja muito bem-vindo ao meu cantinho! Fica à vontade! 💗'
    if (t.includes('presente') || t.includes('gift')) return 'Aaaaaah, eu vi esse presentão! Muito obrigada pelo carinho, você é incrível! ✨'
    if (t.includes('dança') || t.includes('danca') || t.includes('música') || t.includes('musica')) return 'Falou em música? Já vou colocar esse assunto na nossa conversa! 🎶'
    if (t.includes('linda') || t.includes('bonita')) return 'Assim eu fico toda sem graça! Obrigada pelo carinho, viu? 💖'
    if (t.includes('?')) return 'Olha só, pergunta interessante! Vou pensar com meu jeitinho e já te respondo! 😄'
    return 'Eita, eu li seu comentário! Continua conversando comigo, quero ler tudo! ✨'
  }
  const addChat = (chat: Omit<Chat, 'id'>, response?: string, nextMood: Mood = 'Animada') => {
    setChats(old => [...old, { ...chat, id: Date.now() }].slice(-30))
    if (response) { setReply(response); setMood(nextMood); speak(response) }
    setCounter(n => n + 1)
  }
  const send = () => {
    if (!message.trim()) return
    const text = message.trim()
    const response = makeAnswer(text)
    addChat({ name: 'visitante', text, color: '#bba4ff' }, response, text.includes('?') ? 'Curiosa' : 'Animada')
    setLastEvent('Novo comentário recebido')
    setMessage('')
  }
  const quick = (kind: string) => {
    const replies: Record<string, string> = {
      'Dar boas-vindas': 'Oiiii! Chega mais, fica confortável e vamos conversar! 💗',
      'Reagir a presente': 'NÃÃÃO, que presente maravilhoso! Você acabou de deixar minha noite mais brilhante! ✨',
      'Contar uma piada': 'Por que o DJ terminou o namoro? Porque a relação não tinha sintonia! 😂',
      'Começar a dançar': 'DJ, solta o grave! Agora é hora do passinho! 💃',
    }
    const nextMood: Mood = kind === 'Reagir a presente' ? 'Surpresa' : kind === 'Contar uma piada' ? 'Debochada' : kind === 'Começar a dançar' ? 'Dançando' : 'Animada'
    setLastEvent(kind)
    setReply(replies[kind]); setMood(nextMood); speak(replies[kind])
  }
  const simulate = (kind: 'follow' | 'gift' | 'like') => {
    const data = kind === 'follow'
      ? { name: 'novo_seguidor', text: 'começou a seguir a live', color: '#8ce7c0', kind: 'follow' as const, response: 'Aêêê! Temos visita nova no meu quartinho! Seja bem-vinda! 💚', mood: 'Animada' as Mood }
      : kind === 'gift'
      ? { name: 'fã_da_luna', text: 'enviou um presente 🎁', color: '#ffd47e', kind: 'gift' as const, response: 'UM PRESENTE?! Eu amei! Muito obrigada, meu amor! 🎁✨', mood: 'Surpresa' as Mood }
      : { name: 'curtidas', text: 'mandou uma chuva de likes 💗', color: '#ff8ccf', kind: 'comment' as const, response: 'Essa chuva de coração está deixando o quartinho brilhando! 💗', mood: 'Animada' as Mood }
    addChat({ name: data.name, text: data.text, color: data.color, kind: data.kind }, data.response, data.mood)
    setLastEvent(kind === 'gift' ? 'Presente simulado' : kind === 'follow' ? 'Novo seguidor simulado' : 'Curtidas simuladas')
  }
  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon"><WandSparkles size={21}/></div><div><b>BATALHA TIKTOK</b><small>VIRTUAL HOST STUDIO</small></div></div>
      <div className="side-label">ESTÚDIO CRIATIVO</div>
      <button className={tab === 'palco' ? 'nav active' : 'nav'} onClick={() => setTab('palco')}><SparkleIcon size={17}/> Quarto 3D</button>
      <button className={tab === 'interacoes' ? 'nav active' : 'nav'} onClick={() => setTab('interacoes')}><MessageCircle size={17}/> Interações</button>
      <button className={tab === 'ajustes' ? 'nav active' : 'nav'} onClick={() => setTab('ajustes')}><Settings2 size={17}/> Personalidade</button>
      <div className="sidebar-note"><div className="note-icon"><Crown size={16}/></div><b>Sua live, suas regras</b><p>Uma apresentadora virtual feita para transformar comentários em momentos divertidos.</p></div>
      <div className="sidebar-bottom"><span className="online-dot"/> MODO DE DEMONSTRAÇÃO <small>v0.2 creative build</small></div>
    </aside>
    <section className="workspace">
      <header className="topbar"><div><span className="eyebrow">MEU QUARTINHO VIRTUAL</span><h1>Um cantinho cheio de personalidade, que conversa com você.</h1><p>Apresentadora 3D • Reações • Voz em português</p></div><div className="top-actions"><span className="demo-pill"><span className="live-dot"/> DEMO INTERATIVA</span><button className="icon-button" onClick={() => setTab('ajustes')} aria-label="Configurações"><Settings2 size={19}/></button></div></header>
      {tab === 'palco' && <div className="content-grid">
        <section className="stage-card"><div className="stage-top"><div><span className="eyebrow">APRESENTADORA EM CENA</span><h2>{name}</h2><p>Influencer virtual • patricinha do quartinho</p></div><span className="mood-pill"><span/> {mood}</span></div>
          <div className="avatar-stage"><BedroomScene mood={mood}/><div className="avatar-caption"><span className="live-dot"/> {running ? 'INTERAÇÃO ATIVA' : 'PALCO PRONTO'}</div><div className="camera-tag"><Camera size={13}/> CÂMERA LIVRE</div></div>
          <div className="stage-footer"><div className="emotion-label"><span>EXPRESSÃO DA PERSONAGEM</span><b>{mood}</b></div><div className="mood-buttons">{moods.map(item => <button key={item} className={mood === item ? 'selected' : ''} onClick={() => setMood(item)}>{item}</button>)}</div></div>
        </section>
        <aside className="right-column">
          <section className="response-card"><div className="card-heading"><div className="heading-icon"><Bot size={18}/></div><div><h3>O que {name} está dizendo</h3><p>Resposta e voz da apresentadora</p></div></div><div className="speech-bubble">“{reply}”</div><div className="response-controls"><button className="primary-button" onClick={() => { const next = !running; setRunning(next); if (next) speak(reply); else window.speechSynthesis?.cancel() }}>{running ? <Pause size={16}/> : <Play size={16}/>} {running ? 'Pausar interação' : 'Iniciar interação'}</button><button className={voice ? 'sound-button on' : 'sound-button'} onClick={() => { setVoice(!voice); if (voice) window.speechSynthesis?.cancel() }} aria-label="Alternar voz">{voice ? <Volume2 size={18}/> : <VolumeX size={18}/>}</button></div><p className="hint">{voice ? 'Voz do navegador • Português brasileiro' : 'Voz desligada'}</p></section>
          <section className="chat-card"><div className="card-heading"><div className="heading-icon pink"><MessageCircle size={18}/></div><div><h3>Chat do quartinho <span className="count">{chats.length}</span></h3><p>Envie comentários para testar as reações</p></div></div><div className="chat-list">{chats.slice(-6).map(chat => <div className="chat-line" key={chat.id}><b style={{color:chat.color}}>@{chat.name}</b><span>{chat.text}</span>{chat.kind === 'gift' && <Gift size={13}/>}</div>)}</div><form className="chat-form" onSubmit={e => { e.preventDefault(); send() }}><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Escreva um comentário..." aria-label="Comentário de teste"/><button aria-label="Enviar comentário" type="submit"><Send size={17}/></button></form></section>
        </aside>
      </div>}
      {tab === 'interacoes' && <section className="wide-card"><div className="section-heading"><div><span className="eyebrow">CENTRAL DE EVENTOS</span><h2>Faça o quartinho reagir.</h2><p>Teste como a apresentadora reage a cada tipo de interação.</p></div><span className="demo-pill">SIMULAÇÃO LOCAL</span></div><div className="event-grid"><button onClick={() => simulate('follow')}><Heart/><b>Seguidor novo</b><span>A apresentadora dá boas-vindas.</span></button><button onClick={() => simulate('gift')}><Gift/><b>Presente recebido</b><span>Ela agradece com surpresa.</span></button><button onClick={() => simulate('like')}><Zap/><b>Chuva de curtidas</b><span>Ela comemora a energia do chat.</span></button><button onClick={() => quick('Começar a dançar')}><AudioLines/><b>Modo dança</b><span>Ela entra no clima da música.</span></button></div><div className="event-status"><span className="live-dot"/><div><b>Último evento</b><p>{lastEvent}</p></div><span className="event-total">{counter} interações</span></div><div className="recent-reply"><span className="eyebrow">RESPOSTA ATUAL</span><p>“{reply}”</p></div></section>}
      {tab === 'ajustes' && <section className="wide-card"><div className="section-heading"><div><span className="eyebrow">IDENTIDADE DIGITAL</span><h2>Crie a personalidade dela.</h2><p>Defina como sua apresentadora se apresenta para o público.</p></div><div className="heading-icon"><WandSparkles/></div></div><div className="form-grid"><label className="field-label">NOME DA PERSONAGEM<input value={name} onChange={e => setName(e.target.value)} maxLength={24}/></label><label className="field-label">PERSONALIDADE<textarea value={personality} onChange={e => setPersonality(e.target.value)} rows={4}/></label></div><div className="settings-tip"><SparkleIcon size={18}/><p><b>Próxima evolução:</b> conectar esta personalidade a um serviço de IA no backend para gerar respostas originais em tempo real. Por enquanto, as respostas são exemplos locais.</p></div><div className="quick-actions">{suggestions.map(item => <button key={item} onClick={() => quick(item)}>{item}</button>)}</div></section>}
      <section className="bottom-grid"><div className="quick-card"><div className="card-heading"><div className="heading-icon"><AudioLines size={18}/></div><div><h3>Ações rápidas</h3><p>Dispare uma reação de teste</p></div></div><div className="quick-actions">{suggestions.map(item => <button key={item} onClick={() => quick(item)}>{item}</button>)}</div></div><div className="quick-card"><div className="card-heading"><div className="heading-icon pink"><Radio size={18}/></div><div><h3>Eventos de live</h3><p>Simule ações do público</p></div></div><div className="quick-actions"><button onClick={() => simulate('follow')}>+ Seguidor</button><button onClick={() => simulate('gift')}>+ Presente</button><button onClick={() => simulate('like')}>+ Curtidas</button></div></div></section>
      <footer>BATALHA TIKTOK <span>•</span> PROTÓTIPO CRIATIVO INDEPENDENTE <span>•</span> {personality.length} caracteres de personalidade</footer>
    </section>
  </main>
}
