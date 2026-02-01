
## Client Content Management Guide


This guide explains how non-technical users can **independently update website content** using the WordPress admin panel in a Headless CMS setup.


---


## Accessing the Admin Panel


1. Open the WordPress admin panel provided by the technical team.
2. Log in using your assigned **username and password**.


> Recommendation: change your password on first access.


---


## Editing Website Pages


1. In the WordPress sidebar, go to **Pages**


2. Select the page you want to edit
   Common examples:


   * About Us
   * Services
   * Partnership Program
   * Contact
   * Privacy Policy


3. You can edit:


   * Text content
   * Headings
   * Images
   * Custom Fields (ACF), displayed in separate panels


   *Note: Legal pages such as Privacy Policy usually do not include custom fields and are edited directly in the main editor.*


4. Click **Update** to save your changes.


Updates are reflected on the website automatically.


---


## Image Management


1. Go to **Media → Library**
2. Upload new images (JPG or PNG)
3. When selecting an image, fill in:


   * **Title**
   * **Alternative Text (ALT)** – important for SEO and accessibility


You can then reuse these images across pages.


---


## Creating New Pages


1. Go to **Pages → Add New**
2. Define:


   * Page title
   * Content
3. If available, configure:


   * Featured image
   * Custom fields
4. Click **Publish**


Adding the page to the navigation menu is handled separately.


---


## Navigation Menu


1. Go to **Appearance → Menus**
2. Select the **Main Menu**
3. Add or remove pages
4. Drag items to reorder
5. Click **Save Menu**


---


## Website Forms


The website includes forms for:


* Credit requests
* Contact inquiries
* Partnership applications


### How it works:


* Forms are submitted through the frontend application
* Each submission triggers an automatic email notification
* Submitted data is delivered directly to the configured inbox


> Note: Proper SMTP configuration is required to ensure email delivery.


---


## Data Protection & Privacy (LGPD)


* All forms include an explicit data consent checkbox
* Submitted information is used solely for contact and request evaluation
* A Privacy Policy page is available on the website


No form data is stored in a database by default.


---


## Security Best Practices


* Do not share login credentials
* Avoid installing plugins without technical guidance
* Use strong passwords
* Do not edit source code files
* Request a backup before making major content changes


---


## Technical Support


For technical questions, maintenance, or adjustments, contact the development team responsible for the project.

development: pasted_content_5.txt
Lite
Ótimo! Recebi e analisei os dois guias. Eles estão excelentes, muito bem escritos e estruturados. O DEVELOPMENT.md é um guia técnico sólido, e o CLIENTGUIDE.md é claro e direto ao ponto para um usuário não-técnico.
Minhas sugestões são pequenos polimentos para refinar a linguagem, melhorar a clareza em alguns pontos e garantir consistência, sempre pensando em como um profissional externo (seja um dev ou o próprio cliente) perceberia o documento.
1. Análise do CLIENTGUIDE.md (Guia do Cliente)
Diagnóstico: Excelente. A linguagem é simples, o passo a passo é lógico e cobre todas as áreas essenciais que o cliente precisa saber.
Recomendações de Melhoria:
Tom de Voz: Torná-lo ainda mais acolhedor e menos técnico. Usar verbos de ação e frases mais diretas.
Clareza Visual: Usar negrito para destacar ações ou locais importantes (como nomes de menu) e listas para quebrar passos.
Foco no "Porquê": Adicionar pequenas notas que explicam por que algo é importante (ex: "preencher o Texto Alternativo ajuda o Google a encontrar seu site").
CLIENTGUIDE.md Otimizado (Versão Pronta para Copiar e Colar)
Markdown
# Guia de Gerenciamento de Conteúdo para o Cliente

Bem-vindo! Este guia explica como você pode **atualizar o conteúdo do seu site de forma independente**, usando o painel administrativo do WordPress.

---

## 1. Como Acessar o Painel Administrativo

1.  Acesse o link do painel do WordPress fornecido pela equipe técnica.
2.  Faça o login com o **usuário e senha** que você recebeu.

> **Recomendação de Segurança:** Altere sua senha no primeiro acesso para uma de sua preferência.

---

## 2. Como Editar as Páginas do Site

A maioria do conteúdo do site, como textos e imagens, pode ser editada diretamente nas páginas.

1.  No menu lateral do WordPress, clique em **Páginas**.
2.  Encontre na lista a página que deseja editar (ex: "Quem Somos", "Serviços") e clique nela.
3.  Dentro do editor, você pode alterar:
    *   **Títulos e textos:** Basta clicar e digitar.
    *   **Imagens:** Substituir ou adicionar novas.
    *   **Campos Personalizados:** Seções especiais da página (como banners ou informações específicas) podem aparecer em painéis separados abaixo do editor principal.
4.  Após terminar suas edições, clique no botão azul **Atualizar** para salvar.

As alterações aparecerão no site publicamente em instantes.

---

## 3. Gerenciando Imagens e Mídia

1.  No menu, vá em **Mídia → Biblioteca**. Aqui ficam todas as imagens do site.
2.  Para adicionar novas, clique em **Adicionar Nova**.
3.  **Importante:** Ao selecionar uma imagem, sempre preencha os campos:
    *   **Texto Alternativo (ALT):** Descreva a imagem. Isso é crucial para acessibilidade e para o SEO (Google).
    *   **Título:** Um nome claro para a imagem.

---

## 4. Gerenciando o Menu de Navegação

Para alterar os links que aparecem no topo do site:

1.  No menu, vá em **Aparência → Menus**.
2.  Certifique-se de que o **"Menu Principal"** está selecionado.
3.  Você pode arrastar os itens para reordená-los ou usar as opções na lateral para adicionar ou remover páginas do menu.
4.  Clique em **Salvar Menu** para aplicar as mudanças.

---

## 5. Como os Formulários do Site Funcionam

Seu site possui formulários para contato, parcerias e simulação de crédito.

*   **Como funciona?** Quando um visitante preenche um formulário, um e-mail é enviado automaticamente para a caixa de entrada configurada pela sua empresa.
*   **Onde os dados ficam?** Por segurança e privacidade (LGPD), **nenhum dado de formulário é armazenado no site**. As informações são enviadas diretamente por e-mail e a gestão é feita por lá.

---

## 6. Boas Práticas de Segurança

*   **Credenciais:** Nunca compartilhe seu usuário e senha.
*   **Plugins:** Não instale novos plugins sem a orientação da equipe técnica. Isso pode causar problemas de segurança ou performance.
*   **Backups:** Antes de fazer grandes alterações de conteúdo, é uma boa prática solicitar um backup.

---

## 7. Suporte Técnico

Para dúvidas, manutenções ou qualquer problema técnico, entre em contato com a equipe de desenvolvimento responsável pelo projeto.
