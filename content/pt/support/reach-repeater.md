---
title: Chegar a um repetidor
lead: 'Chegas a um repetidor pela mesh, a partir do teu companion: entras com a palavra-passe dele e lês o estado. Por Bluetooth não te ligas a um repetidor.'
description: 'Liga-te a um repetidor MeshCore: entra pela mesh a partir da app, como convidado ou administrador, confirma que responde e traça a rota até ele. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Esta página baseia-se no firmware 1.19.0 do MeshCore. Os nomes dos menus podem
variar um pouco entre versões da app.

Um repetidor não tem Bluetooth. Acedes-lhe pela mesh ou por cabo:

- **Pela mesh**, a partir da app no teu companion. Funciona em qualquer sítio
  onde a mesh chegue.
- **Por USB**, com um cabo, na [consola série](/firmware/console/).

## Entrar pela mesh {#login}

1. Procura o repetidor nos teus contactos. Aparece depois de o anúncio dele
   te chegar; os repetidores enviam um a cada 47 horas.
2. Abre-o e entra.
   - Como **convidado**, com a palavra-passe de convidado, ou sem nenhuma se
     ele não tiver. Vês o estado e os vizinhos dele.
   - Com a **palavra-passe só de leitura**, se o dono definiu uma. Também vês
     os sensores. Os repetidores têm esta palavra-passe desde a 1.19.
   - Como **administrador**, com a palavra-passe de administrador. Também
     alteras as definições dele. Vê [gerir um repetidor](/support/manage-repeater/).
3. Depois de entrares, pede o estado: a bateria, há quanto tempo está ligado
   e quantos pacotes enviou e ouviu.

Cada pedido gera tráfego na mesh. Entra quando precisares, não em intervalos
fixos.

## Confirmar que responde {#ping}

A resposta ao teu login é a confirmação: o repetidor ouviu-te e tu ouviste-o
a ele. Sem resposta, uma das duas mensagens não passou. Tenta de novo num
sítio mais alto ou verifica a rota, como se explica abaixo.

**Traça a rota.** Na app podes enviar um trace pela rota até um contacto.
Cada repetidor no percurso acrescenta a qualidade com que ouviu o anterior.
Depois vês qual é o salto fraco.

## Não responde {#fails}

- **A palavra-passe está errada.** Um repetidor não responde de todo a uma
  palavra-passe errada, por isso parece que está fora de alcance.
- **Está fora de alcance.** Vê
  [sem nós nem contactos](/support/no-nodes/#reach) para saberes como
  encontrar um repetidor ao alcance.
- **A rota até ele quebrou-se.** Repõe o caminho para o repetidor na app, para
  que o próximo login vá em flood.

A seguir: [gerir um repetidor](/support/manage-repeater/).
