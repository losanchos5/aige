## ADDED Requirements

### Requirement: Un cuadro por desplegable
La tarjeta de cada desplegable del menú de escritorio SHALL mostrar un cuadro de dominio público a
sangre, distinto en cada menú y sin el borde de la fotografía original. El nombre y la descripción del
menú SHALL ir sobre un velo que garantice un contraste de al menos 4.5:1 en claro y en oscuro. La
imagen MUST NOT descargarse hasta que se abre el desplegable.

#### Scenario: Contraste sobre el cuadro
- **WHEN** se mide el contraste del nombre y de la descripción en las cinco tarjetas, en claro y en
  oscuro
- **THEN** el más bajo es de al menos 4.5:1

#### Scenario: Peso de la primera carga
- **WHEN** se carga una página sin abrir ningún desplegable
- **THEN** no se descarga ninguna imagen de tarjeta de menú
