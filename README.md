# Batalha TikTok — Virtual Host Studio

Experiência criativa independente para uma apresentadora virtual 3D de lives.

## O que está implementado
- Quarto 3D com iluminação de quarto, letreiro neon, quarto feminino rosa com cama, cabeceira, janela, cortinas, penteadeira, espelho e decoração delicada.
- Personagem com cabelo, rosto, roupa, acessórios e pose expressiva construídos proceduralmente em Three.js.
- Estados de emoção: animada, surpresa, curiosa, debochada e dançando.
- Painel de chat para simular comentários e visualizar respostas.
- Central de eventos para simular seguidor novo, presente e curtidas.
- Ações rápidas, configuração de nome e campo de personalidade.
- Síntese de voz do navegador em português brasileiro.
- Layout responsivo para desktop e telas menores.

## Executar
```bash
npm install
npm run dev
```

## Limites importantes desta versão
Esta é uma demonstração interativa local. Os comentários, seguidores, presentes e curtidas são simulados; não há conexão real com TikTok LIVE. As respostas usam regras demonstrativas, não um modelo de IA conectado. A voz usa a síntese de fala disponível no navegador e não é uma voz neural personalizada. A personagem 3D é um protótipo procedural, ainda sem rig facial completo nem sincronização labial.

## Próximas integrações
1. Criar backend para receber eventos autorizados do TikTok LIVE.
2. Integrar IA conversacional no servidor, com personalidade configurável e limites de segurança.
3. Integrar serviço de voz neural e sincronização labial.
4. Trocar o avatar procedural por modelo 3D original com esqueleto, blendshapes e animações.
5. Adicionar painel de mapeamento de presentes para ações visuais e animações.
