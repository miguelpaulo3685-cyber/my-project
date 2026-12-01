# Bibliotecas de terceiros usadas nas aulas 3D

Ficam aqui (e não num CDN) porque a política de segurança do site só deixa carregar scripts do próprio domínio.
São baixadas só quando o aluno abre a aula de sólidos em 3D.

- `three-r128.min.js`: three.js r128 (licença MIT, https://github.com/mrdoob/three.js). Desenha os sólidos na tela.
- `model-viewer-4.1.0.min.js`: Google `<model-viewer>` 4.1.0 (licença Apache-2.0, https://github.com/google/model-viewer).
  Abre o modelo na realidade aumentada do celular ("Ver na minha mesa": WebXR, Scene Viewer no Android, Quick Look no iPhone).

Os modelos `.glb` de `aulas/3d/` foram gerados com o GLTFExporter do three.js (medidas em metros, tamanho de maquete).
