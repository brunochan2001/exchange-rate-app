# Challenge Frontend - Currency Exchange App

Aplicación web para realizar cotizaciones de cambio entre dólares y soles peruanos (USD/PEN).

Desplegado en Netlify: https://exchange-rate-app-2026.netlify.app/

![Currency Exchange App](https://i.postimg.cc/hvr8D23M/Screenshot-2026-07-28-182532.png)

## Notas de desarrollo

### Organización de tareas

Decidí organizar el desarrollo del proyecto mediante una lista de tareas pendientes para mantener un flujo ordenado y poder realizar commits pequeños y descriptivos durante la implementación.

Los commits incluyen una referencia de la tarea realizada antes del mensaje descriptivo para facilitar el seguimiento de los cambios realizados en el código (por ejemplo, `[i-1] Configuración del proyecto e instalación de dependencias`).

### Decisión de librerías

- Para el desarrollo principal elegí React con TypeScript, ya que es la tecnología con la que tengo mayor experiencia y permite crear una aplicación organizada mediante componentes reutilizables. Además, TypeScript ayuda a mejorar la calidad del código gracias al tipado estático.

- Utilicé Redux Toolkit para manejar el estado global de la aplicación, ya que era un requisito del challenge y permite controlar de manera ordenada la información compartida entre componentes, como las tasas de cambio, moneda seleccionada y montos ingresados.

- Para los estilos elegí Tailwind CSS porque facilita la creación de interfaces modernas y adaptables, permitiendo desarrollar rápidamente un diseño limpio y responsive.

- Integré Firebase Firestore para obtener las tasas de cambio y escuchar actualizaciones en tiempo real mediante `onSnapshot`, logrando que los valores de compra (`purchase_price`) y venta (`sale_price`) se actualicen automáticamente.

- Finalmente, utilicé React Icons para complementar la interfaz con elementos visuales y mantuve una separación entre componentes, lógica de conversión y servicios externos para mejorar la organización y mantenimiento del proyecto.

### Cómo ejecutar localmente

1. Clona el repositorio

2. Instalar dependencias

```bash
npm install
```

3. Ejecute un entorno de desarrollo

```bash
npm run dev
```
