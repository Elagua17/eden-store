-- ============================================================================
-- EDÉN. — Seed Data (Catálogo Inicial Real)
-- ============================================================================

insert into public.products (
  slug, name, category, cuts, price, description, fabric_details,
  sizes, colors, images, stock, status, featured
)
values
  -- Línea Mujer – Top Crop (T, S, M | blanco, negro, crudo, camel)
  (
    'com-jesus',
    'COM JESÚS',
    'top-crop',
    array['Top Crop'],
    28500,
    'Top crop de calce anatómico con estampa minimalista en el frente. Diseñado para uso diario con líneas limpias y caída estructurada.',
    'Algodón peinado 24/1 con 4% elastano (220 gsm). Cuello en ribb de alta recuperación y terminación en doble costura.',
    array['T', 'S', 'M'],
    array['blanco', 'negro', 'crudo', 'camel'],
    '[
      {"url": "/images/prendas/com-jesus-frente.jpg", "label": "frente", "alt": "Top Crop COM JESÚS frente"},
      {"url": "/images/prendas/com-jesus-espalda.jpg", "label": "espalda", "alt": "Top Crop COM JESÚS espalda"},
      {"url": "/images/prendas/com-jesus-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa COM JESÚS"}
    ]'::jsonb,
    '{"blanco__T":6,"blanco__S":10,"blanco__M":8,"negro__T":7,"negro__S":12,"negro__M":9,"crudo__T":5,"crudo__S":10,"crudo__M":7,"camel__T":4,"camel__S":8,"camel__M":6}'::jsonb,
    'active',
    true
  ),
  (
    'passage',
    'PASSAGE',
    'top-crop',
    array['Top Crop'],
    29500,
    'Silueta cropped contemporánea con tipografía editorial sutil. Equilibrio entre minimalismo urbano y confort de segunda piel.',
    'Jersey de algodón orgánico 220 gsm con tacto suave pre-lavado. Estampa serigráfica al agua de alta definición.',
    array['T', 'S', 'M'],
    array['blanco', 'negro', 'crudo', 'camel'],
    '[
      {"url": "/images/prendas/passage-frente.jpg", "label": "frente", "alt": "Top Crop PASSAGE frente"},
      {"url": "/images/prendas/passage-espalda.jpg", "label": "espalda", "alt": "Top Crop PASSAGE espalda"},
      {"url": "/images/prendas/passage-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa PASSAGE"}
    ]'::jsonb,
    '{"blanco__T":5,"blanco__S":9,"blanco__M":8,"negro__T":6,"negro__S":11,"negro__M":10,"crudo__T":8,"crudo__S":10,"crudo__M":6,"camel__T":5,"camel__S":7,"camel__M":6}'::jsonb,
    'active',
    true
  ),

  -- Línea Oversize & Clásico (S a XXL | crudo, gris, camel, negro, verde-bosque, mostaza)
  (
    'arca',
    'ARCA',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    38500,
    'Remera insignia de la cápsula EDÉN. Hombro caído arquitectónico en corte Oversize o silueta recta atemporal en corte Clásico.',
    'Jersey pesado 100% algodón peinado 280 gsm. Cuello grueso de 2.8 cm en ribb compacto y pre-encogido industrial.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/arca-frente.jpg", "label": "frente", "alt": "Remera ARCA frente"},
      {"url": "/images/prendas/arca-espalda.jpg", "label": "espalda", "alt": "Remera ARCA espalda"},
      {"url": "/images/prendas/arca-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa ARCA"}
    ]'::jsonb,
    '{"crudo__S":6,"crudo__M":10,"crudo__L":12,"crudo__XL":8,"crudo__XXL":4,"negro__S":8,"negro__M":14,"negro__L":15,"negro__XL":10,"negro__XXL":6,"verde-bosque__S":5,"verde-bosque__M":9,"verde-bosque__L":10,"verde-bosque__XL":6,"verde-bosque__XXL":4,"camel__M":7,"camel__L":8,"gris__M":6,"gris__L":7,"mostaza__L":5}'::jsonb,
    'active',
    true
  ),
  (
    '1-99',
    '1/99',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    39000,
    'Inspirada en la parábola de la una entre noventa y nueve. Gráfica dorsal editorial y frente limpio de presencia sobria.',
    'Algodón 280 gsm de alto gramaje con acabado mate. Serigrafía en relieve sutil que mantiene su forma lavado tras lavado.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/1-99-frente.jpg", "label": "frente", "alt": "Remera 1/99 frente"},
      {"url": "/images/prendas/1-99-espalda.jpg", "label": "espalda", "alt": "Remera 1/99 espalda"},
      {"url": "/images/prendas/1-99-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa 1/99"}
    ]'::jsonb,
    '{"crudo__S":7,"crudo__M":12,"crudo__L":14,"crudo__XL":9,"crudo__XXL":5,"negro__S":6,"negro__M":10,"negro__L":12,"negro__XL":8,"negro__XXL":4,"camel__S":5,"camel__M":8,"camel__L":8,"verde-bosque__M":7,"verde-bosque__L":9,"gris__L":6,"mostaza__M":5}'::jsonb,
    'active',
    true
  ),
  (
    '17-20',
    '17:20',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    38500,
    'Referencia tipográfica minimalista con balance perfecto entre espacio negativo y estructura pesada.',
    'Algodón 100% peinado 280 gsm. Costuras reforzadas en hombros y tapa-costura interior tono sobre tono.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/17-20-frente.jpg", "label": "frente", "alt": "Remera 17:20 frente"},
      {"url": "/images/prendas/17-20-espalda.jpg", "label": "espalda", "alt": "Remera 17:20 espalda"},
      {"url": "/images/prendas/17-20-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa 17:20"}
    ]'::jsonb,
    '{"camel__S":6,"camel__M":10,"camel__L":11,"camel__XL":7,"camel__XXL":4,"crudo__M":9,"crudo__L":10,"negro__S":7,"negro__M":11,"negro__L":12,"negro__XL":8,"gris__M":6,"verde-bosque__L":8,"mostaza__M":6}'::jsonb,
    'active',
    false
  ),
  (
    '4h',
    '4H',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    37500,
    'Diseño geométrico sobrio de líneas puras. Pensada para combinar en capas o como pieza protagonista.',
    'Jersey heavy cotton 280 gsm con caída rígida elegante y suavizado enzimático.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/4h-frente.jpg", "label": "frente", "alt": "Remera 4H frente"},
      {"url": "/images/prendas/4h-espalda.jpg", "label": "espalda", "alt": "Remera 4H espalda"},
      {"url": "/images/prendas/4h-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa 4H"}
    ]'::jsonb,
    '{"negro__S":5,"negro__M":9,"negro__L":11,"negro__XL":7,"negro__XXL":4,"crudo__S":5,"crudo__M":8,"crudo__L":10,"gris__M":7,"gris__L":8,"camel__L":6,"verde-bosque__M":6,"mostaza__L":5}'::jsonb,
    'active',
    false
  ),
  (
    'maranatha',
    'MARANATHA',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    41000,
    'Pieza editorial de fuerte identidad tipográfica en espalda. Contraste limpio sobre tonos tierra y neutros.',
    'Algodón heavyweight 280 gsm teñido reactivo para máxima solidez de color. Cuello alto acanalado.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/maranatha-frente.jpg", "label": "frente", "alt": "Remera MARANATHA frente"},
      {"url": "/images/prendas/maranatha-espalda.jpg", "label": "espalda", "alt": "Remera MARANATHA espalda"},
      {"url": "/images/prendas/maranatha-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa MARANATHA"}
    ]'::jsonb,
    '{"verde-bosque__S":6,"verde-bosque__M":12,"verde-bosque__L":14,"verde-bosque__XL":9,"verde-bosque__XXL":5,"crudo__M":10,"crudo__L":11,"negro__M":12,"negro__L":13,"camel__M":7,"gris__L":6,"mostaza__L":5}'::jsonb,
    'active',
    true
  ),
  (
    'aguila',
    'ÁGUILA',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    41500,
    'Ilustración minimalista de trazo fino en espalda con estética contemporánea y presencia serena.',
    'Algodón 100% peinado 280 gsm con estampa serigráfica mate de tacto cero.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/aguila-frente.jpg", "label": "frente", "alt": "Remera ÁGUILA frente"},
      {"url": "/images/prendas/aguila-espalda.jpg", "label": "espalda", "alt": "Remera ÁGUILA espalda"},
      {"url": "/images/prendas/aguila-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa ÁGUILA"}
    ]'::jsonb,
    '{"crudo__S":5,"crudo__M":9,"crudo__L":10,"crudo__XL":7,"crudo__XXL":4,"negro__M":10,"negro__L":12,"camel__M":8,"camel__L":9,"verde-bosque__L":7,"gris__M":6,"mostaza__L":4}'::jsonb,
    'active',
    false
  ),
  (
    'jesus-salva',
    'JESÚS SALVA',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    39500,
    'Mensaje directo en tipografía neo-grotesca con espaciado editorial. Un básico con declaración atemporal.',
    'Algodón 280 gsm de trama cerrada, pre-lavado para evitar encogimiento y deformación.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/jesus-salva-frente.jpg", "label": "frente", "alt": "Remera JESÚS SALVA frente"},
      {"url": "/images/prendas/jesus-salva-espalda.jpg", "label": "espalda", "alt": "Remera JESÚS SALVA espalda"},
      {"url": "/images/prendas/jesus-salva-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa JESÚS SALVA"}
    ]'::jsonb,
    '{"negro__S":8,"negro__M":14,"negro__L":15,"negro__XL":10,"negro__XXL":6,"crudo__S":6,"crudo__M":11,"crudo__L":12,"camel__M":7,"verde-bosque__M":8,"gris__L":7,"mostaza__M":5}'::jsonb,
    'active',
    true
  ),
  (
    'control',
    'CONTROL',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    38500,
    'Estética industrial minimalista con proporciones boxy en corte Oversize y calce limpio en corte Clásico.',
    'Jersey heavy 280 gsm 100% algodón. Etiqueta interior estampada sin roce en cuello.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/control-frente.jpg", "label": "frente", "alt": "Remera CONTROL frente"},
      {"url": "/images/prendas/control-espalda.jpg", "label": "espalda", "alt": "Remera CONTROL espalda"},
      {"url": "/images/prendas/control-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa CONTROL"}
    ]'::jsonb,
    '{"mostaza__S":5,"mostaza__M":8,"mostaza__L":9,"mostaza__XL":6,"negro__M":10,"negro__L":11,"crudo__M":9,"gris__S":5,"gris__M":8,"gris__L":9,"camel__L":7,"verde-bosque__M":6}'::jsonb,
    'active',
    false
  ),
  (
    'dif',
    'DIF',
    'oversize-clasico',
    array['Oversize', 'Clásico'],
    38000,
    'Sigla minimalista de estética arquitectónica. Diseñada para destacar desde la sutileza.',
    'Algodón peinado 280 gsm con acabado mate y costura reforzada de hombro a hombro.',
    array['S', 'M', 'L', 'XL', 'XXL'],
    array['crudo', 'gris', 'camel', 'negro', 'verde-bosque', 'mostaza'],
    '[
      {"url": "/images/prendas/dif-frente.jpg", "label": "frente", "alt": "Remera DIF frente"},
      {"url": "/images/prendas/dif-espalda.jpg", "label": "espalda", "alt": "Remera DIF espalda"},
      {"url": "/images/prendas/dif-detalle.jpg", "label": "detalle", "alt": "Detalle de estampa DIF"}
    ]'::jsonb,
    '{"crudo__S":6,"crudo__M":10,"crudo__L":10,"crudo__XL":6,"crudo__XXL":4,"gris__M":8,"gris__L":9,"negro__M":10,"negro__L":11,"camel__M":6,"verde-bosque__L":7,"mostaza__M":5}'::jsonb,
    'active',
    false
  )
on conflict (slug) do nothing;
