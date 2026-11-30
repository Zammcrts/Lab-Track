import { describe, expect, it } from 'vitest'
import { correoDesdeIdentificador, iniciales, rutaInicio, validarLogin, validarRegistro } from '../logic/auth'
import { firmaValida } from '../logic/politica'

describe('inicio de sesión', () => {
  it('convierte la matrícula en correo institucional', () => {
    expect(correoDesdeIdentificador('A01234567', 'universidad.mx')).toBe('a01234567@universidad.mx')
    expect(correoDesdeIdentificador('ana@gmail.com', 'universidad.mx')).toBe('ana@gmail.com')
  })

  it('pide matrícula y contraseña', () => {
    const errores = validarLogin({ identificador: '', contrasena: '' }, 'universidad.mx')
    expect(errores.identificador).toBeDefined()
    expect(errores.contrasena).toBeDefined()
  })

  it('acepta la matrícula si hay dominio configurado', () => {
    expect(validarLogin({ identificador: 'A01234567', contrasena: 'x' }, 'universidad.mx')).toEqual({})
  })
})

describe('registro', () => {
  const datos = { nombre: 'Ana Pérez', matricula: 'A01234', correo: 'ana@universidad.mx', contrasena: 'segura123', confirmacion: 'segura123', aceptaPolitica: true }

  it('acepta datos válidos', () => {
    expect(validarRegistro(datos, 'universidad.mx')).toEqual({})
  })

  it('exige el correo institucional', () => {
    expect(validarRegistro({ ...datos, correo: 'ana@gmail.com' }, 'universidad.mx').correo).toBeDefined()
  })

  it('exige firmar la política del laboratorio', () => {
    expect(validarRegistro({ ...datos, aceptaPolitica: false }, 'universidad.mx').politica).toBeDefined()
  })

  it('detecta contraseñas distintas', () => {
    expect(validarRegistro({ ...datos, confirmacion: 'otra1234' }, '').confirmacion).toBeDefined()
  })
})

describe('utilidades', () => {
  it('manda a cada rol a su inicio', () => {
    expect(rutaInicio('encargado')).toBe('/encargado/solicitudes')
    expect(rutaInicio('estudiante')).toBe('/inicio')
  })

  it('saca las iniciales', () => {
    expect(iniciales('Andrea López')).toBe('AL')
  })
})

describe('firma de la política', () => {
  it('se activa solo con la matrícula exacta', () => {
    expect(firmaValida('a01234567', 'A01234567')).toBe(true)
    expect(firmaValida('A0123456', 'A01234567')).toBe(false)
    expect(firmaValida('', '')).toBe(false)
  })
})
