# 🧬 Mutant Detector - Angular App

Aplicación desarrollada en Angular que permite detectar si una secuencia de ADN pertenece a un **mutante o un humano**, analizando patrones de 4 letras iguales en dirección horizontal, vertical y diagonal.

---

## 🚀 Tecnologías utilizadas

- Angular (Standalone)
- TypeScript
- HTML / CSS
- RxJS (básico)
- Angular Router

---

## 🧠 Descripción del problema

Se recibe una matriz de ADN (NxN) con las letras:

- A
- T
- C
- G

Una persona es considerada **mutante** si se encuentran **más de una secuencia de cuatro letras iguales consecutivas** en cualquier dirección:

- ➡️ Horizontal  
- ⬇️ Vertical  
- ↘️ Diagonal derecha  
- ↙️ Diagonal izquierda  

---

## 📌 Ejemplo de entrada

```text
ATGCGA
CAGTGC
TTATGT
AGAAGG
CCCCTA
TCACTG
```
<img width="615" height="566" alt="image" src="https://github.com/user-attachments/assets/9d8de877-308f-4ed4-ad26-896623528a94" />

