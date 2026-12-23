## ADDED Requirements

### Requirement: La portada no promete más de lo que el catálogo da
La portada y `/controls` SHALL describir lo que hacen los controles con recuentos calculados desde el
registro. Ninguna de las dos MUST afirmar de todos los controles algo que solo cumple una parte.

#### Scenario: Recuento en la portada
- **WHEN** se carga `/`
- **THEN** la sección "The verdict" dice cuántos controles hay, cuántos paran o retienen una acción
  cuando fallan y cuántos dicen cómo los comprueba un tercero, y los tres números coinciden con
  `/api/v1/controls.json`
