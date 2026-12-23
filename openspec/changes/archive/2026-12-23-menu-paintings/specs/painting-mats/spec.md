## MODIFIED Requirements

### Requirement: Los cuadros son la única fuente de color decorativo
El color decorativo del sitio SHALL venir solo de cuadros de dominio público. Un cuadro SHALL aparecer en uno de estos usos: marco alrededor de un panel de papel opaco, imagen superior de una tarjeta, franja ancha sobre un índice, imagen de un bloque a dos columnas, fondo velado de la banda de cierre, o fondo velado de la tarjeta de un desplegable del menú.

#### Scenario: Panel sobre cuadro
- **WHEN** se carga `/`
- **THEN** la figura del bucle se muestra en un panel opaco rodeado por un cuadro visible en sus cuatro lados

#### Scenario: Cierre con cuadro
- **WHEN** se carga `/`
- **THEN** la banda de cierre muestra un cuadro velado detrás del texto

## ADDED Requirements

### Requirement: Un cuadro por desplegable
La tarjeta de cada desplegable del menú de escritorio SHALL mostrar un cuadro de dominio público a
sangre, distinto en cada menú y sin el borde de la fotografía original. El nombre y la descripción del
menú SHALL ir sobre un velo que crezca con el tamaño de letra del lector. La imagen MUST NOT descargarse hasta que se abre el desplegable.

#### Scenario: Contraste sobre el cuadro
- **WHEN** se mide el contraste del nombre y de la descripción en las cinco tarjetas, en claro y en
  oscuro
- **THEN** el más bajo es de al menos 4.5:1

#### Scenario: Peso de la primera carga
- **WHEN** se carga una página sin abrir ningún desplegable
- **THEN** no se descarga ninguna imagen de tarjeta de menú
