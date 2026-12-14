# Batalha TikTok — Apresentadora Virtual

Protótipo independente de uma apresentadora virtual 3D, com interface para testar emoções e comentários.

## Rodar localmente
```bash
npm install
npm run dev
```

## Estado atual
- Cena 3D inicial com personagem estilizada construída com geometrias Three.js.
- Controles de emoções.
- Simulador local de comentários e respostas demonstrativas.
- Interface responsiva.

## Próximas etapas
1. Substituir o avatar provisório por um modelo 3D próprio com rig facial.
2. Integrar síntese de voz e sincronização labial.
3. Conectar um backend seguro para IA conversacional.
4. Integrar eventos reais do TikTok LIVE.

**Importante:** as respostas atuais são demonstrações locais. Ainda não existe conexão real com TikTok LIVE, IA ou serviço de voz. Segredos e chaves de API devem ficar em backend, nunca no frontend.