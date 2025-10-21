# Portfólio de Fotógrafo

Um website moderno e responsivo para portfólio de fotógrafo, desenvolvido com HTML5, CSS3 e JavaScript puro.

## 🎨 Características

- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Galeria Interativa**: Sistema de filtros para categorizar fotografias
- **Animações Suaves**: Transições e efeitos visuais elegantes
- **Modal de Detalhes**: Visualização expandida das fotografias
- **Formulário de Contato**: Interface para clientes entrarem em contato
- **Navegação Suave**: Scroll suave entre seções
- **Loading Animation**: Tela de carregamento elegante

## 📁 Estrutura do Projeto

```
projeto/
├── index.html              # Página principal
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos principais
│   ├── js/
│   │   └── script.js       # Funcionalidades JavaScript
│   └── images/
│       └── gallery/        # Pasta para imagens do portfólio
├── .github/
│   └── copilot-instructions.md
└── README.md
```

## 🚀 Como Usar

### 1. Visualizar o Projeto

O projeto está configurado para rodar com um servidor HTTP local. Para visualizar:

1. Abra o terminal no VS Code
2. Execute a tarefa "Servir Portfólio" ou rode manualmente:
   ```bash
   python -m http.server 8000
   ```
3. Abra o navegador em `http://localhost:8000`

### 2. Personalizar o Conteúdo

#### Substituir Placeholders:
- **Nome do fotógrafo**: Substitua `[Seu Nome]` e `[X]` no HTML
- **Informações de contato**: Atualize email, telefone e localização
- **Redes sociais**: Adicione links reais nas redes sociais

#### Adicionar Suas Fotografias:
1. Coloque suas imagens na pasta `assets/images/gallery/`
2. Substitua os elementos `.placeholder-image` no HTML por suas imagens:
   ```html
   <img src="assets/images/gallery/sua-foto.jpg" alt="Descrição">
   ```

#### Personalizar Cores e Estilos:
- **Cor principal**: Altere `#007bff` no CSS para sua cor preferida
- **Fontes**: Modifique a fonte no Google Fonts link
- **Layout**: Ajuste o CSS conforme necessário

## 🎯 Seções do Site

### 1. **Home (Hero)**
- Título impactante com efeito de digitação
- Chamada para ação para o portfólio
- Design moderno com gradiente

### 2. **Sobre**
- Apresentação pessoal do fotógrafo
- Lista de especialidades
- Foto de perfil

### 3. **Portfólio**
- Galeria de fotografias filtráveis
- Categorias: Retratos, Eventos, Paisagens
- Modal com detalhes técnicos

### 4. **Contato**
- Informações de contato
- Formulário funcional
- Links para redes sociais

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos, Flexbox, Grid, Animações
- **JavaScript (ES6+)**: Interatividade e funcionalidades
- **Font Awesome**: Ícones
- **Google Fonts**: Tipografia (Poppins)

## ✨ Funcionalidades JavaScript

- **Navegação Mobile**: Menu hambúrguer responsivo
- **Filtro de Portfólio**: Sistema de categorização
- **Modal de Imagens**: Visualização detalhada
- **Scroll Animations**: Animações ao rolar a página
- **Form Validation**: Validação do formulário de contato
- **Smooth Scrolling**: Navegação suave entre seções

## 📱 Responsividade

O site é totalmente responsivo com breakpoints para:
- **Desktop**: > 768px
- **Tablet**: 768px - 480px  
- **Mobile**: < 480px

## 🔧 Personalização Avançada

### Adicionar Nova Categoria de Fotos:
1. Adicione um novo botão de filtro no HTML
2. Adicione a classe CSS correspondente nos itens
3. O JavaScript já suporta filtros dinâmicos

### Integrar com Backend:
- Substitua a simulação no formulário de contato
- Adicione endpoints para envio de emails
- Considere usar serviços como Formspree ou EmailJS

### SEO e Performance:
- Adicione meta tags apropriadas
- Otimize imagens (WebP, lazy loading)
- Implemente Service Worker para cache

## 📈 Próximos Passos

1. **Adicionar suas fotografias reais**
2. **Personalizar informações pessoais**
3. **Configurar domínio próprio**
4. **Integrar Google Analytics**
5. **Otimizar para SEO**
6. **Adicionar certificado SSL**

## 🎨 Dicas de Design

- Use fotografias de alta qualidade
- Mantenha consistência nas cores
- Teste em diferentes dispositivos
- Solicite feedback de clientes
- Atualize o portfólio regularmente

## 📞 Suporte

Para dúvidas sobre customização ou problemas técnicos:
- Consulte a documentação do código
- Use as ferramentas de desenvolvedor do navegador
- Teste alterações em ambiente local primeiro

---

**Desenvolvido com ❤️ para fotógrafos profissionais**