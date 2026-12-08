# Recuperatorio teórico · ASO II

Hub de estudio para el recuperatorio teórico de Administración de Sistemas Operativos II (FACET-UNT), jueves 10/12 a las 14:00.

## Qué tiene

- **Parcial 1 corregido**: las preguntas del primer parcial reconstruidas desde las clases de consulta, con las reglas de corrección del profe.
- **Módulos 1 a 8**: resúmenes, glosario y 70 preguntas por módulo. 30 de ellas siguen el formato del parcial: la consigna no dice cuántas opciones son correctas, puede haber una, dos o tres, y en la mayoría hay una sola.
- **Modo "Formato del parcial"** (viene seleccionado): toma sólo las preguntas de ese formato. Al corregir, el hub muestra cuántas opciones correctas había y cuántas marcaste.
- **Progreso** guardado en el navegador. Para pasarlo a otro dispositivo: Progreso → Copiar código / Importar.

## Publicar en GitHub Pages

1. Crear el repo `recuperacion-teoria-aso-ii` y subir todo el contenido de esta carpeta, incluido `.nojekyll`.
2. Settings → Pages → Branch `main` / `(root)` → Save.
3. Esperar uno o dos minutos y abrir `https://<usuario>.github.io/recuperacion-teoria-aso-ii/`.

## Mantener

```
python3 tools/validar.py data/m*.js
python3 tools/build.py
```

Los generadores están en `tools/gen/`. Para mejorar una unidad se edita su generador y se amplía; no se regenera desde cero.
