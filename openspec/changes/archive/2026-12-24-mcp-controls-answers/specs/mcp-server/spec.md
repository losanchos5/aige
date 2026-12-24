## ADDED Requirements

### Requirement: Respuestas de controles legibles y fieles
La lista de controles SHALL escribir en su texto una línea por control cuando pase de 60 controles, y
SHALL decir cómo pedir el detalle; el contenido estructurado MUST seguir completo. La lista SHALL
fechar la revisión de los mapeos con las fechas de los controles que enseña. Un control cuya fuente
no establece respuesta al fallo MUST NOT presentarse como alerta: el texto dice que está por
especificar y el campo `toBeSpecified` vale `true`.

#### Scenario: Catálogo entero
- **WHEN** un cliente lista los controles sin filtros
- **THEN** el texto nombra todos los controles en menos de 50.000 caracteres y dice cómo filtrar

#### Scenario: Lista filtrada
- **WHEN** un cliente lista los controles de un perfil
- **THEN** el texto incluye el objetivo de cada control

#### Scenario: Respuesta por especificar
- **WHEN** un cliente pide un control cuya respuesta al fallo empieza por "To be specified"
- **THEN** el texto no dice `alert` y `failureResponse.toBeSpecified` es `true`
