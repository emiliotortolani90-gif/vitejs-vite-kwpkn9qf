import React, { useState, useEffect } from 'react';

const TiendaEcommerce = () => {
  const productosIniciales = [
    {
      id: 1,
      nombre: 'Camiseta Premium',
      precio: 29.99,
      imagen: '👕',
      inventario: 15,
      descripcion: 'Camiseta de algodón 100%',
    },
    {
      id: 2,
      nombre: 'Pantalón Vaquero',
      precio: 59.99,
      imagen: '👖',
      inventario: 10,
      descripcion: 'Jeans clásicos',
    },
    {
      id: 3,
      nombre: 'Sudadera',
      precio: 44.99,
      imagen: '🧥',
      inventario: 8,
      descripcion: 'Sudadera cálida',
    },
    {
      id: 4,
      nombre: 'Gorra',
      precio: 19.99,
      imagen: '🧢',
      inventario: 20,
      descripcion: 'Gorra ajustable',
    },
    {
      id: 5,
      nombre: 'Zapatillas',
      precio: 89.99,
      imagen: '👟',
      inventario: 12,
      descripcion: 'Zapatillas cómodas',
    },
    {
      id: 6,
      nombre: 'Calcetines Pack',
      precio: 12.99,
      imagen: '🧦',
      inventario: 30,
      descripcion: 'Pack 5 pares',
    },
    {
      id: 7,
      nombre: 'Cinturón Cuero',
      precio: 34.99,
      imagen: '🎀',
      inventario: 6,
      descripcion: 'Cuero genuino',
    },
    {
      id: 8,
      nombre: 'Bufanda Lana',
      precio: 24.99,
      imagen: '🧣',
      inventario: 11,
      descripcion: 'Lana suave',
    },
    {
      id: 9,
      nombre: 'Guantes Térmicos',
      precio: 22.99,
      imagen: '🧤',
      inventario: 9,
      descripcion: 'Para invierno',
    },
    {
      id: 10,
      nombre: 'Bolsa Lona',
      precio: 39.99,
      imagen: '👜',
      inventario: 7,
      descripcion: 'Tela resistente',
    },
  ];

  const [productos] = useState(productosIniciales);
  const [carrito, setCarrito] = useState<any[]>(() => {
    const guardado = localStorage.getItem('carrito');
    return guardado ? JSON.parse(guardado) : [];
  });
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [pedidoCompleto, setPedidoCompleto] = useState(false);
  const [paginaActual, setPaginaActual] = useState('inicio');

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto: any) => {
    if (producto.inventario <= 0) return;
    const existe = carrito.find((item) => item.id === producto.id);
    if (existe) {
      if (existe.cantidad < producto.inventario) {
        setCarrito(
          carrito.map((item) =>
            item.id === producto.id
              ? { ...item, cantidad: item.cantidad + 1 }
              : item
          )
        );
      }
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const removerDelCarrito = (id: number) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const cambiarCantidad = (id: number, nueva: number) => {
    if (nueva <= 0) {
      removerDelCarrito(id);
      return;
    }
    const producto = productos.find((p) => p.id === id);
    if (nueva > (producto?.inventario || 0)) return;
    setCarrito(
      carrito.map((item) =>
        item.id === id ? { ...item, cantidad: nueva } : item
      )
    );
  };

  const total = carrito.reduce(
    (sum, item) => sum + item.precio * item.cantidad,
    0
  );
  const cantidadItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);

  const procesarPago = () => {
    setPedidoCompleto(true);
    setCarrito([]);
    setTimeout(() => setPedidoCompleto(false), 3000);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#111111',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* HEADER */}
      <header
        style={{
          backgroundColor: '#000000',
          borderBottom: '4px solid #dc2626',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          boxShadow: '0 10px 15px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            maxWidth: '80rem',
            margin: '0 auto',
            padding: '1rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              cursor: 'pointer',
            }}
            onClick={() => {
              setPaginaActual('inicio');
              setMostrarCarrito(false);
            }}
          >
            <span style={{ fontSize: '2rem' }}>🔥</span>
            <h1
              style={{
                fontSize: '2rem',
                fontWeight: 'black',
                color: '#dc2626',
              }}
            >
              POWER STORE
            </h1>
          </div>

          <nav style={{ display: 'flex', gap: '2rem' }}>
            <button
              onClick={() => {
                setPaginaActual('inicio');
                setMostrarCarrito(false);
              }}
              style={{
                fontWeight: 'bold',
                fontSize: '1.1rem',
                color: paginaActual === 'inicio' ? '#dc2626' : '#ffffff',
                border:
                  paginaActual === 'inicio' ? '2px solid #dc2626' : 'none',
                borderBottom:
                  paginaActual === 'inicio' ? '2px solid #dc2626' : 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
              }}
            >
              Inicio
            </button>
            <button
              onClick={() => {
                setPaginaActual('productos');
                setMostrarCarrito(false);
              }}
              style={{
                fontWeight: 'bold',
                fontSize: '1.1rem',
                color: paginaActual === 'productos' ? '#dc2626' : '#ffffff',
                borderBottom:
                  paginaActual === 'productos' ? '2px solid #dc2626' : 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
              }}
            >
              Tienda
            </button>
            <button
              onClick={() => {
                setPaginaActual('nosotros');
                setMostrarCarrito(false);
              }}
              style={{
                fontWeight: 'bold',
                fontSize: '1.1rem',
                color: paginaActual === 'nosotros' ? '#dc2626' : '#ffffff',
                borderBottom:
                  paginaActual === 'nosotros' ? '2px solid #dc2626' : 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
              }}
            >
              Nosotros
            </button>
            <button
              onClick={() => {
                setPaginaActual('contacto');
                setMostrarCarrito(false);
              }}
              style={{
                fontWeight: 'bold',
                fontSize: '1.1rem',
                color: paginaActual === 'contacto' ? '#dc2626' : '#ffffff',
                borderBottom:
                  paginaActual === 'contacto' ? '2px solid #dc2626' : 'none',
                backgroundColor: 'transparent',
                cursor: 'pointer',
              }}
            >
              Contacto
            </button>
          </nav>

          <button
            onClick={() => setMostrarCarrito(!mostrarCarrito)}
            style={{
              position: 'relative',
              backgroundColor: '#dc2626',
              color: '#ffffff',
              padding: '0.5rem 1.5rem',
              borderRadius: '0.5rem',
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '1rem',
            }}
          >
            <span>🛒</span>
            {cantidadItems > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-0.5rem',
                  right: '-0.5rem',
                  backgroundColor: '#fbbf24',
                  color: '#000000',
                  fontSize: '0.75rem',
                  fontWeight: 'black',
                  borderRadius: '50%',
                  width: '1.5rem',
                  height: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {cantidadItems}
              </span>
            )}
          </button>
        </div>
      </header>

      <main style={{ maxWidth: '80rem', margin: '0 auto', padding: '2rem' }}>
        {mostrarCarrito ? (
          <div
            style={{
              backgroundColor: '#000000',
              borderRadius: '0.5rem',
              boxShadow: '0 20px 25px rgba(0,0,0,0.5)',
              padding: '1.5rem',
              border: '2px solid #dc2626',
            }}
          >
            <h2
              style={{
                fontSize: '2rem',
                fontWeight: 'black',
                marginBottom: '1.5rem',
                color: '#dc2626',
              }}
            >
              🛒 Tu Carrito
            </h2>
            {carrito.length === 0 ? (
              <p
                style={{
                  color: '#9ca3af',
                  textAlign: 'center',
                  padding: '2rem',
                  fontSize: '1.1rem',
                }}
              >
                El carrito está vacío
              </p>
            ) : (
              <>
                <div style={{ marginBottom: '1.5rem' }}>
                  {carrito.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        backgroundColor: '#1f2937',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid #dc2626',
                        marginBottom: '1rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1rem',
                        }}
                      >
                        <span style={{ fontSize: '2.5rem' }}>
                          {item.imagen}
                        </span>
                        <div>
                          <h3
                            style={{
                              fontWeight: 'black',
                              color: '#ffffff',
                              fontSize: '1.1rem',
                            }}
                          >
                            {item.nombre}
                          </h3>
                          <p style={{ color: '#dc2626', fontWeight: 'bold' }}>
                            {item.precio.toFixed(2)}€
                          </p>
                        </div>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                        }}
                      >
                        <button
                          onClick={() =>
                            cambiarCantidad(item.id, item.cantidad - 1)
                          }
                          style={{
                            padding: '0.5rem',
                            backgroundColor: '#374151',
                            borderRadius: '0.25rem',
                            fontSize: '1.3rem',
                            fontWeight: 'bold',
                            color: '#ffffff',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          ➖
                        </button>
                        <span
                          style={{
                            width: '2rem',
                            textAlign: 'center',
                            fontWeight: 'black',
                            color: '#ffffff',
                          }}
                        >
                          {item.cantidad}
                        </span>
                        <button
                          onClick={() =>
                            cambiarCantidad(item.id, item.cantidad + 1)
                          }
                          style={{
                            padding: '0.5rem',
                            backgroundColor: '#374151',
                            borderRadius: '0.25rem',
                            fontSize: '1.3rem',
                            fontWeight: 'bold',
                            color: '#ffffff',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          ➕
                        </button>
                        <button
                          onClick={() => removerDelCarrito(item.id)}
                          style={{
                            padding: '0.5rem',
                            backgroundColor: '#374151',
                            borderRadius: '0.25rem',
                            fontSize: '1.3rem',
                            border: 'none',
                            cursor: 'pointer',
                          }}
                        >
                          ❌
                        </button>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p
                          style={{
                            fontWeight: 'black',
                            color: '#dc2626',
                            fontSize: '1.1rem',
                          }}
                        >
                          {(item.precio * item.cantidad).toFixed(2)}€
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    backgroundColor: '#1f2937',
                    padding: '1.5rem',
                    borderRadius: '0.5rem',
                    marginBottom: '1.5rem',
                    border: '2px solid #dc2626',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        color: '#ffffff',
                      }}
                    >
                      Subtotal:
                    </span>
                    <span
                      style={{
                        fontSize: '1.1rem',
                        color: '#ffffff',
                        fontWeight: 'bold',
                      }}
                    >
                      {total.toFixed(2)}€
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '1.1rem',
                        fontWeight: 'bold',
                        color: '#ffffff',
                      }}
                    >
                      IVA (21%):
                    </span>
                    <span
                      style={{
                        fontSize: '1.1rem',
                        color: '#ffffff',
                        fontWeight: 'bold',
                      }}
                    >
                      {(total * 0.21).toFixed(2)}€
                    </span>
                  </div>
                  <div
                    style={{
                      borderTop: '1px solid #dc2626',
                      paddingTop: '1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '1.5rem',
                        fontWeight: 'black',
                        color: '#ffffff',
                      }}
                    >
                      TOTAL:
                    </span>
                    <span
                      style={{
                        fontSize: '2rem',
                        fontWeight: 'black',
                        color: '#dc2626',
                      }}
                    >
                      {(total * 1.21).toFixed(2)}€
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button
                    onClick={() => setMostrarCarrito(false)}
                    style={{
                      flex: 1,
                      backgroundColor: '#4b5563',
                      color: '#ffffff',
                      fontWeight: 'black',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '1rem',
                    }}
                  >
                    Seguir Comprando
                  </button>
                  <button
                    onClick={procesarPago}
                    style={{
                      flex: 1,
                      backgroundColor: '#dc2626',
                      color: '#ffffff',
                      fontWeight: 'black',
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '1rem',
                    }}
                  >
                    💳 Pagar
                  </button>
                </div>
              </>
            )}
          </div>
        ) : paginaActual === 'inicio' ? (
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                backgroundImage: 'linear-gradient(to right, #dc2626, #000000)',
                borderRadius: '0.5rem',
                padding: '3rem',
                marginBottom: '2rem',
                border: '4px solid #dc2626',
              }}
            >
              <span style={{ fontSize: '4rem' }}>🔥</span>
              <h2
                style={{
                  fontSize: '3.5rem',
                  fontWeight: 'black',
                  color: '#dc2626',
                  marginTop: '1rem',
                  marginBottom: '0.5rem',
                }}
              >
                POWER STORE
              </h2>
              <p
                style={{
                  fontSize: '1.5rem',
                  color: '#ffffff',
                  fontWeight: 'bold',
                }}
              >
                La tienda más llamativa
              </p>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem',
              }}
            >
              <div
                style={{
                  backgroundColor: '#1f2937',
                  padding: '1.5rem',
                  borderRadius: '0.5rem',
                  border: '2px solid #dc2626',
                }}
              >
                <span style={{ fontSize: '3rem' }}>📦</span>
                <h3
                  style={{
                    color: '#ffffff',
                    fontWeight: 'black',
                    fontSize: '1.1rem',
                    marginTop: '0.75rem',
                  }}
                >
                  Envío Gratis
                </h3>
                <p style={{ color: '#9ca3af' }}>Pedidos +50€</p>
              </div>
              <div
                style={{
                  backgroundColor: '#1f2937',
                  padding: '1.5rem',
                  borderRadius: '0.5rem',
                  border: '2px solid #dc2626',
                }}
              >
                <span style={{ fontSize: '3rem' }}>⭐</span>
                <h3
                  style={{
                    color: '#ffffff',
                    fontWeight: 'black',
                    fontSize: '1.1rem',
                    marginTop: '0.75rem',
                  }}
                >
                  Calidad Premium
                </h3>
                <p style={{ color: '#9ca3af' }}>Mejores materiales</p>
              </div>
              <div
                style={{
                  backgroundColor: '#1f2937',
                  padding: '1.5rem',
                  borderRadius: '0.5rem',
                  border: '2px solid #dc2626',
                }}
              >
                <span style={{ fontSize: '3rem' }}>🔄</span>
                <h3
                  style={{
                    color: '#ffffff',
                    fontWeight: 'black',
                    fontSize: '1.1rem',
                    marginTop: '0.75rem',
                  }}
                >
                  Devolución Fácil
                </h3>
                <p style={{ color: '#9ca3af' }}>30 días garantía</p>
              </div>
            </div>
            <button
              onClick={() => setPaginaActual('productos')}
              style={{
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 'black',
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                fontSize: '1.1rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              🛍️ Ver Catálogo
            </button>
          </div>
        ) : paginaActual === 'productos' ? (
          <>
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: 'black',
                marginBottom: '2rem',
                color: '#dc2626',
              }}
            >
              🔥 Nuestros Productos
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {productos.map((producto) => (
                <div
                  key={producto.id}
                  style={{
                    backgroundColor: '#1f2937',
                    borderRadius: '0.5rem',
                    overflow: 'hidden',
                    border: '2px solid #dc2626',
                    cursor: 'pointer',
                    transform: 'scale(1)',
                    transition: 'transform 0.3s',
                  }}
                >
                  <div
                    style={{
                      backgroundColor: '#000000',
                      padding: '2rem',
                      textAlign: 'center',
                      borderBottom: '2px solid #dc2626',
                    }}
                  >
                    <span style={{ fontSize: '4rem' }}>{producto.imagen}</span>
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                    <h3
                      style={{
                        fontWeight: 'black',
                        fontSize: '1.1rem',
                        color: '#ffffff',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {producto.nombre}
                    </h3>
                    <p
                      style={{
                        color: '#9ca3af',
                        fontSize: '0.9rem',
                        marginBottom: '0.75rem',
                      }}
                    >
                      {producto.descripcion}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1rem',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '2rem',
                          fontWeight: 'black',
                          color: '#dc2626',
                        }}
                      >
                        {producto.precio.toFixed(2)}€
                      </span>
                      <span
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 'black',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '0.25rem',
                          backgroundColor:
                            producto.inventario > 0 ? '#22c55e' : '#4b5563',
                          color: '#ffffff',
                        }}
                      >
                        {producto.inventario > 0
                          ? `${producto.inventario}`
                          : 'Agotado'}
                      </span>
                    </div>
                    <button
                      onClick={() => agregarAlCarrito(producto)}
                      disabled={producto.inventario <= 0}
                      style={{
                        width: '100%',
                        fontWeight: 'black',
                        padding: '0.5rem',
                        borderRadius: '0.5rem',
                        backgroundColor:
                          producto.inventario > 0 ? '#dc2626' : '#4b5563',
                        color: '#ffffff',
                        border: 'none',
                        cursor:
                          producto.inventario > 0 ? 'pointer' : 'not-allowed',
                        fontSize: '1rem',
                      }}
                    >
                      {producto.inventario > 0 ? '🛒 Añadir' : 'Agotado'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : paginaActual === 'nosotros' ? (
          <div
            style={{
              backgroundColor: '#1f2937',
              borderRadius: '0.5rem',
              padding: '2rem',
              border: '2px solid #dc2626',
            }}
          >
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: 'black',
                color: '#dc2626',
                marginBottom: '1.5rem',
              }}
            >
              Sobre Nosotros
            </h2>
            <p
              style={{
                color: '#ffffff',
                fontSize: '1.1rem',
                marginBottom: '1rem',
              }}
            >
              🔥 <strong>POWER STORE</strong> es tu tienda online de moda y
              estilo.
            </p>
            <p
              style={{
                color: '#d1d5db',
                fontSize: '1.1rem',
                marginBottom: '1rem',
              }}
            >
              Ofrecemos los mejores productos con calidad premium a precios
              competitivos.
            </p>
            <p
              style={{
                color: '#d1d5db',
                fontSize: '1.1rem',
                marginBottom: '1.5rem',
              }}
            >
              ¡Únete a miles de clientes satisfechos!
            </p>
            <button
              onClick={() => setPaginaActual('productos')}
              style={{
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 'black',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem',
              }}
            >
              Ver Productos
            </button>
          </div>
        ) : (
          <div
            style={{
              backgroundColor: '#1f2937',
              borderRadius: '0.5rem',
              padding: '2rem',
              border: '2px solid #dc2626',
              maxWidth: '40rem',
              margin: '0 auto',
            }}
          >
            <h2
              style={{
                fontSize: '2.5rem',
                fontWeight: 'black',
                color: '#dc2626',
                marginBottom: '1.5rem',
              }}
            >
              Contacta con Nosotros
            </h2>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div
                style={{
                  backgroundColor: '#000000',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #dc2626',
                }}
              >
                <p style={{ color: '#dc2626', fontWeight: 'black' }}>
                  📧 Email: info@powerstore.com
                </p>
              </div>
              <div
                style={{
                  backgroundColor: '#000000',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #dc2626',
                }}
              >
                <p style={{ color: '#dc2626', fontWeight: 'black' }}>
                  📞 Teléfono: +34 91 234 5678
                </p>
              </div>
              <div
                style={{
                  backgroundColor: '#000000',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #dc2626',
                }}
              >
                <p style={{ color: '#dc2626', fontWeight: 'black' }}>
                  📍 Madrid, España
                </p>
              </div>
              <div
                style={{
                  backgroundColor: '#000000',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: '1px solid #dc2626',
                }}
              >
                <p style={{ color: '#dc2626', fontWeight: 'black' }}>
                  ⏰ Lunes a Viernes: 9:00 - 18:00
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {pedidoCompleto && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
          }}
        >
          <div
            style={{
              backgroundColor: '#000000',
              borderRadius: '0.5rem',
              padding: '2rem',
              textAlign: 'center',
              maxWidth: '28rem',
              border: '4px solid #dc2626',
              boxShadow: '0 20px 25px rgba(0,0,0,0.5)',
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
            <h3
              style={{
                fontSize: '1.5rem',
                fontWeight: 'black',
                color: '#dc2626',
                marginBottom: '0.5rem',
              }}
            >
              ¡PEDIDO CONFIRMADO!
            </h3>
            <p style={{ color: '#d1d5db', marginBottom: '1.5rem' }}>
              Tu pago se procesó correctamente.
            </p>
            <button
              onClick={() => setPedidoCompleto(false)}
              style={{
                backgroundColor: '#dc2626',
                color: '#ffffff',
                fontWeight: 'black',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TiendaEcommerce;
