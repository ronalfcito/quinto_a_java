test('buscar la palabra Hola en la cadena', () => {
  const mensaje = "Buscar en esta cadena la palabra Hola";
  expect(mensaje).toContain("Hola");
});
