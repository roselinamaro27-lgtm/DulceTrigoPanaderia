        import { useState } from 'react'
import './App.css'

const imagenesProductos = [
  {
    nombre: 'Pan artesanal',
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700'
  },
  {
    nombre: 'Croissant',
    url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700'
  },
  {
  nombre: 'Donas',
  url: 'https://images.pexels.com/photos/8358569/pexels-photo-8358569.jpeg'
  },
  {
    nombre: 'Bizcocho',
    url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700'
  },
  {
    nombre: 'Galletas',
    url: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=700'
  },
  {
    nombre: 'Rollos de canela',
    url: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=700'
  }, {
  nombre: 'Muffins de chocolate',
  url: 'https://images.pexels.com/photos/8251003/pexels-photo-8251003.jpeg?auto=compress&cs=tinysrgb&w=700'
},
{
  nombre: 'Cupcakes',
  url: 'https://images.pexels.com/photos/8525753/pexels-photo-8525753.jpeg?auto=compress&cs=tinysrgb&w=700'
},
{
  nombre: 'Brownies',
  url: 'https://images.pexels.com/photos/36500587/pexels-photo-36500587.jpeg?auto=compress&cs=tinysrgb&w=700'
},
{
  nombre: 'Muffins variados',
  url: 'https://images.pexels.com/photos/8253098/pexels-photo-8253098.jpeg?auto=compress&cs=tinysrgb&w=700'
},
{
  nombre: 'Pasteles variados',
  url: 'https://images.pexels.com/photos/29380141/pexels-photo-29380141.jpeg?auto=compress&cs=tinysrgb&w=700'
},
{
  nombre: 'Croissants y muffins',
  url: 'https://images.pexels.com/photos/19328373/pexels-photo-19328373.jpeg?auto=compress&cs=tinysrgb&w=700'
}
]  

function App() {
  const [seccion, setSeccion] = useState('Inicio')
  const [productos, setProductos] = useState([])
  const [clientes, setClientes] = useState([])
  const [pedidos, setPedidos] = useState([])
  const [detalles, setDetalles] = useState([])
  const [formulario, setFormulario] = useState({})
  const [editando, setEditando] = useState(null)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)

  const menus = [
    'Inicio',
    'Productos',
    'Clientes',
    'Pedidos',
    'Detalles de pedidos'
  ]

  const configuraciones = {
    Productos: {
      campos: [
        { nombre: 'imagen', etiqueta: 'Imagen del producto', tipo: 'imagen' },
        { nombre: 'nombre', etiqueta: 'Nombre del producto', tipo: 'text' },
        { nombre: 'precio', etiqueta: 'Precio (RD$)', tipo: 'number' },
        { nombre: 'descripcion', etiqueta: 'Descripción', tipo: 'text' }
      ],
      datos: productos,
      setDatos: setProductos,
      vacio: {
        imagen: imagenesProductos[0].url,
        nombre: '',
        precio: '',
        descripcion: ''
      }
    },
    Clientes: {
      campos: [
        { nombre: 'nombre', etiqueta: 'Nombre completo', tipo: 'text' },
        { nombre: 'telefono', etiqueta: 'Teléfono', tipo: 'tel' },
        { nombre: 'direccion', etiqueta: 'Dirección', tipo: 'text' }
      ],
      datos: clientes,
      setDatos: setClientes,
      vacio: { nombre: '', telefono: '', direccion: '' }
    },
    Pedidos: {
      campos: [
        { nombre: 'clienteId', etiqueta: 'Cliente', tipo: 'cliente' },
        { nombre: 'fecha', etiqueta: 'Fecha del pedido', tipo: 'date' },
        { nombre: 'estado', etiqueta: 'Estado', tipo: 'estado' }
      ],
      datos: pedidos,
      setDatos: setPedidos,
      vacio: {
        clienteId: '',
        fecha: new Date().toISOString().slice(0, 10),
        estado: 'Pendiente'
      }
    },
    'Detalles de pedidos': {
      campos: [
        { nombre: 'pedidoId', etiqueta: 'Pedido', tipo: 'pedido' },
        { nombre: 'productoId', etiqueta: 'Producto', tipo: 'producto' },
        { nombre: 'cantidad', etiqueta: 'Cantidad', tipo: 'number' }
      ],
      datos: detalles,
      setDatos: setDetalles,
      vacio: { pedidoId: '', productoId: '', cantidad: 1 }
    }
  }

  const config = configuraciones[seccion]

  function iniciarFormulario() {
    setFormulario({ ...config.vacio })
    setEditando(null)
    setMostrarFormulario(true)
  }

  function cancelarFormulario() {
    setMostrarFormulario(false)
    setEditando(null)
    setFormulario({})
  }

  function cambiarValor(e) {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    })
  }

  function guardar(e) {
    e.preventDefault()
    const datos = { ...formulario }

    if (seccion === 'Productos') {
      datos.precio = Number(datos.precio)
    }

    if (seccion === 'Pedidos') {
      datos.clienteId = Number(datos.clienteId)
    }

    if (seccion === 'Detalles de pedidos') {
      datos.pedidoId = Number(datos.pedidoId)
      datos.productoId = Number(datos.productoId)
      datos.cantidad = Number(datos.cantidad)

      const producto = productos.find(p => p.id === datos.productoId)
      if (!producto) return
      datos.precio = producto.precio
    }

    if (editando !== null) {
      config.setDatos(config.datos.map(item =>
        item.id === editando ? { ...datos, id: editando } : item
      ))
    } else {
      config.setDatos([
        ...config.datos,
        { ...datos, id: Date.now() }
      ])
    }

    cancelarFormulario()
  }

  function editar(item) {
    setFormulario({ ...item })
    setEditando(item.id)
    setMostrarFormulario(true)
  }

  function eliminar(item) {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este registro?')) {
      return
    }

    if (seccion === 'Productos') {
      setProductos(productos.filter(p => p.id !== item.id))
      setDetalles(detalles.filter(d => d.productoId !== item.id))
    }

    if (seccion === 'Clientes') {
      const pedidosEliminados = pedidos
        .filter(p => p.clienteId === item.id)
        .map(p => p.id)

      setClientes(clientes.filter(c => c.id !== item.id))
      setPedidos(pedidos.filter(p => p.clienteId !== item.id))
      setDetalles(detalles.filter(d => !pedidosEliminados.includes(d.pedidoId)))
    }

    if (seccion === 'Pedidos') {
      setPedidos(pedidos.filter(p => p.id !== item.id))
      setDetalles(detalles.filter(d => d.pedidoId !== item.id))
    }

    if (seccion === 'Detalles de pedidos') {
      setDetalles(detalles.filter(d => d.id !== item.id))
    }
  }

  function obtenerNombreCliente(id) {
    return clientes.find(c => c.id === id)?.nombre || 'Cliente no disponible'
  }

  function obtenerNombreProducto(id) {
    return productos.find(p => p.id === id)?.nombre || 'Producto no disponible'
  }

  function obtenerTotalPedido(id) {
    return detalles
      .filter(d => d.pedidoId === id)
      .reduce((total, d) => total + d.precio * d.cantidad, 0)
  }

  function mostrarCampo(campo) {
    if (campo.tipo === 'imagen') {
      return (
        <div>
          <select
            name={campo.nombre}
            value={formulario.imagen || ''}
            onChange={cambiarValor}
            required
          >
            {imagenesProductos.map(imagen => (
              <option key={imagen.url} value={imagen.url}>
                {imagen.nombre}
              </option>
            ))}
          </select>

          {formulario.imagen && (
            <img
              src={formulario.imagen}
              alt="Vista previa del producto"
              style={{
                width: '150px',
                height: '105px',
                objectFit: 'cover',
                borderRadius: '10px',
                marginTop: '10px'
              }}
            />
          )}
        </div>
      )
    }

    if (campo.tipo === 'cliente') {
      return (
        <select
          name={campo.nombre}
          value={formulario.clienteId || ''}
          onChange={cambiarValor}
          required
        >
          <option value="">Selecciona un cliente</option>
          {clientes.map(c => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
      )
    }

    if (campo.tipo === 'producto') {
      return (
        <select
          name={campo.nombre}
          value={formulario.productoId || ''}
          onChange={cambiarValor}
          required
        >
          <option value="">Selecciona un producto</option>
          {productos.map(p => (
            <option key={p.id} value={p.id}>
              {p.nombre} - RD$ {Number(p.precio).toFixed(2)}
            </option>
          ))}
        </select>
      )
    }

    if (campo.tipo === 'pedido') {
      return (
        <select
          name={campo.nombre}
          value={formulario.pedidoId || ''}
          onChange={cambiarValor}
          required
        >
          <option value="">Selecciona un pedido</option>
          {pedidos.map(p => (
            <option key={p.id} value={p.id}>
              Pedido #{p.id} - {obtenerNombreCliente(p.clienteId)}
            </option>
          ))}
        </select>
      )
    }

    if (campo.tipo === 'estado') {
      return (
        <select
          name={campo.nombre}
          value={formulario.estado || 'Pendiente'}
          onChange={cambiarValor}
          required
        >
          <option value="Pendiente">Pendiente</option>
          <option value="En preparación">En preparación</option>
          <option value="Completado">Completado</option>
          <option value="Cancelado">Cancelado</option>
        </select>
      )
    }

    return (
      <input
        type={campo.tipo}
        name={campo.nombre}
        value={formulario[campo.nombre] ?? ''}
        onChange={cambiarValor}
        min={
          campo.tipo === 'number'
            ? (campo.nombre === 'cantidad' ? '1' : '0.01')
            : undefined
        }
        step={campo.nombre === 'precio' ? '0.01' : '1'}
        required
      />
    )
  }

  function contenidoTabla() {
    if (seccion === 'Productos') {
      return (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '20px'
        }}>
          {productos.map(p => (
            <article
              key={p.id}
              style={{
                background: '#fffaf3',
                border: '1px solid #eadccc',
                borderRadius: '14px',
                overflow: 'hidden'
              }}
            >
              <img
                src={p.imagen}
                alt={p.nombre}
                style={{
                  width: '100%',
                  height: '165px',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />

              <div style={{ padding: '15px' }}>
                <h3 style={{ margin: '0 0 8px', color: '#513727' }}>
                  {p.nombre}
                </h3>

                <p style={{
                  margin: '0 0 8px',
                  fontWeight: 'bold',
                  color: '#9a633b'
                }}>
                  RD$ {Number(p.precio).toFixed(2)}
                </p>

                <p style={{
                  margin: '0 0 14px',
                  color: '#76685e',
                  minHeight: '38px'
                }}>
                  {p.descripcion}
                </p>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button onClick={() => editar(p)}>Editar</button>
                  <button onClick={() => eliminar(p)}>Eliminar</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )
    }

    if (seccion === 'Clientes') {
      return (
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map(c => (
              <tr key={c.id}>
                <td>{c.nombre}</td>
                <td>{c.telefono}</td>
                <td>{c.direccion}</td>
                <td>
                  <button onClick={() => editar(c)}>Editar</button>
                  <button onClick={() => eliminar(c)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )
    }

    if (seccion === 'Pedidos') {
      return (
        <table>
          <thead>
            <tr>
              <th>Número</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {pedidos.map(p => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>{obtenerNombreCliente(p.clienteId)}</td>
                <td>{p.fecha}</td>
                <td>{p.estado}</td>
                <td>RD$ {obtenerTotalPedido(p.id).toFixed(2)}</td>
                <td>
                  <button onClick={() => editar(p)}>Editar</button>
                  <button onClick={() => eliminar(p)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )
    }

    return (
      <table>
        <thead>
          <tr>
            <th>Pedido</th>
            <th>Cliente</th>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio</th>
            <th>Subtotal</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {detalles.map(d => {
            const pedido = pedidos.find(p => p.id === d.pedidoId)

            return (
              <tr key={d.id}>
                <td>#{d.pedidoId}</td>
                <td>
                  {pedido
                    ? obtenerNombreCliente(pedido.clienteId)
                    : 'No disponible'}
                </td>
                <td>{obtenerNombreProducto(d.productoId)}</td>
                <td>{d.cantidad}</td>
                <td>RD$ {d.precio.toFixed(2)}</td>
                <td>RD$ {(d.precio * d.cantidad).toFixed(2)}</td>
                <td>
                  <button onClick={() => editar(d)}>Editar</button>
                  <button onClick={() => eliminar(d)}>Eliminar</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    )
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">🥐</div>
          <div>
            <h2>DULCE TRIGO</h2>
            <p className="subtitle">Panadería artesanal</p>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-title">MENÚ PRINCIPAL</p>

          <nav>
            {menus.map(item => (
              <a
                key={item}
                href="#"
                className={seccion === item ? 'active' : ''}
                onClick={e => {
                  e.preventDefault()
                  setSeccion(item)
                  cancelarFormulario()
                }}
              >
                <span className="menu-icon">
                  {item === 'Inicio' && '⌂'}
                  {item === 'Productos' && '🥖'}
                  {item === 'Clientes' && '👥'}
                  {item === 'Pedidos' && '📦'}
                  {item === 'Detalles de pedidos' && '🧾'}
                </span>
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="sidebar-hours">
          <p className="sidebar-title">HORARIO DE ATENCIÓN</p>
          <p>◷ Lunes a sábado</p>
          <p>8:00 a. m. – 7:00 p. m.</p>
        </div>

        <div className="sidebar-footer">
          <span>♡</span>
          <p>Hecho con amor y tradición</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>{seccion === 'Inicio' ? 'Panel principal' : seccion}</h1>
          <p>Bienvenido al sistema de gestión de panadería.</p>
        </header>

        {seccion === 'Inicio' && (
          <div className="home-page">
            <section className="hero-banner">
              <div className="hero-text">
                <span className="hero-tag">PANADERÍA ARTESANAL</span>
                <h2>El sabor de lo recién horneado</h2>
                <p>
                  Bienvenido a tu espacio de gestión. Organiza tus productos,
                  administra tus clientes y mantén tus pedidos bajo control.
                </p>
                <button onClick={() => setSeccion('Pedidos')}>
                  Ver pedidos
                </button>
              </div>

              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000"
                  alt="Pan artesanal recién horneado"
                />
              </div>
            </section>

            <div className="section-heading">
              <div>
                <h2>Resumen general</h2>
                <p>Así marcha tu panadería actualmente.</p>
              </div>
            </div>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">🥐</div>
                <div>
                  <p>Productos registrados</p>
                  <h3>{productos.length}</h3>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div>
                  <p>Clientes registrados</p>
                  <h3>{clientes.length}</h3>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">📋</div>
                <div>
                  <p>Pedidos registrados</p>
                  <h3>{pedidos.length}</h3>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🧾</div>
                <div>
                  <p>Detalles registrados</p>
                  <h3>{detalles.length}</h3>
                </div>
              </div>
            </section>

            <div className="section-heading">
              <div>
                <h2>Accesos rápidos</h2>
                <p>Selecciona el área que deseas administrar.</p>
              </div>
            </div>

            <section className="quick-access">
              <div
                className="quick-card"
                onClick={() => setSeccion('Productos')}
              >
                <span>🥖</span>
                <h3>Productos</h3>
                <p>Administra el catálogo y los precios.</p>
                <button>Administrar</button>
              </div>

              <div
                className="quick-card"
                onClick={() => setSeccion('Clientes')}
              >
                <span>👥</span>
                <h3>Clientes</h3>
                <p>Consulta y registra tus clientes.</p>
                <button>Administrar</button>
              </div>

              <div
                className="quick-card"
                onClick={() => setSeccion('Pedidos')}
              >
                <span>📦</span>
                <h3>Pedidos</h3>
                <p>Controla los pedidos de la panadería.</p>
                <button>Administrar</button>
              </div>

              <div
                className="quick-card"
                onClick={() => setSeccion('Detalles de pedidos')}
              >
                <span>🧾</span>
                <h3>Detalles de pedidos</h3>
                <p>Consulta productos y cantidades por pedido.</p>
                <button>Administrar</button>
              </div>
            </section>
          </div>
        )}

        {config && (
          <>
            <section className="welcome">
              <h2>Gestión de {seccion.toLowerCase()}</h2>
              <p>Administra la información de tu panadería.</p>
            </section>

            {!mostrarFormulario && (
              <button
                onClick={iniciarFormulario}
                disabled={
                  (seccion === 'Pedidos' && clientes.length === 0) ||
                  (
                    seccion === 'Detalles de pedidos' &&
                    (pedidos.length === 0 || productos.length === 0)
                  )
                }
              >
                + Agregar {
                  seccion === 'Detalles de pedidos'
                    ? 'detalle'
                    : seccion.slice(0, -1).toLowerCase()
                }
              </button>
            )}

            {seccion === 'Pedidos' && clientes.length === 0 && (
              <p>Primero debes registrar al menos un cliente.</p>
            )}

            {seccion === 'Detalles de pedidos' &&
              (pedidos.length === 0 || productos.length === 0) && (
                <p>
                  Primero registra productos y crea un pedido para agregar
                  detalles.
                </p>
              )}

            {mostrarFormulario && (
              <form className="dashboard-card" onSubmit={guardar}>
                <h3>
                  {editando !== null ? 'Editar registro' : 'Nuevo registro'}
                </h3>

                {config.campos.map(campo => (
                  <div key={campo.nombre}>
                    <label>{campo.etiqueta}</label>
                    {mostrarCampo(campo)}
                  </div>
                ))}

                <div>
                  <button type="submit">Guardar</button>
                  <button type="button" onClick={cancelarFormulario}>
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            <div className="dashboard-card" style={{ marginTop: '25px' }}>
              <h3>
                {seccion === 'Productos'
                  ? 'Catálogo de productos'
                  : `Lista de ${seccion.toLowerCase()}`}
              </h3>

              {seccion === 'Productos' && productos.length === 0 ? (
                <div>
                  <p style={{
                    color: '#76685e',
                    marginBottom: '18px'
                  }}>
                    Galería de imágenes. Agrega un producto para colocarle su
                    nombre, precio y descripción.
                  </p>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                    gap: '18px'
                  }}>
                    {imagenesProductos.map(imagen => (
                      <div
                        key={imagen.nombre}
                        style={{
                          borderRadius: '14px',
                          overflow: 'hidden',
                          background: '#fffaf3',
                          border: '1px solid #eadccc'
                        }}
                      >
                        <img
                          src={imagen.url}
                          alt={imagen.nombre}
                          loading="lazy"
                          style={{
                            width: '100%',
                            height: '165px',
                            objectFit: 'cover',
                            display: 'block'
                          }}
                          onError={e => {
                            e.currentTarget.style.display = 'none'
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : config.datos.length === 0 ? (
                <p>No hay registros todavía.</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  {contenidoTabla()}
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default App
