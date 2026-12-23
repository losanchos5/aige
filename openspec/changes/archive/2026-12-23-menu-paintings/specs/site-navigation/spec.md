## ADDED Requirements

### Requirement: Reference en grupos con nombre
El desplegable Reference SHALL repartir sus enlaces en cuatro grupos con encabezado visible: "Law and
deadlines", "Frontier labs", "Risk and incidents" y "Data and reading". Cada enlace del grupo de
navegación MUST aparecer en exactamente un grupo, y el panel MUST caber sin desplazamiento interno en
una ventana de 1280 por 720.

#### Scenario: Panel completo a la vista
- **WHEN** se abre Reference en una ventana de 1280 por 720
- **THEN** se ven los cuatro encabezados y todos sus enlaces sin desplazarse dentro del panel

#### Scenario: Enlace nuevo
- **WHEN** se añade un enlace al grupo Reference sin asignarlo a un grupo con nombre
- **THEN** un test falla y nombra el enlace
