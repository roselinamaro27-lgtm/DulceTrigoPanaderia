using System.ComponentModel.DataAnnotations;

namespace Panaderia.Application.Dtos.DetallePedido
{
	public class DetallePedidoDto
	{
		public int Id { get; set; }

		[Range(1, int.MaxValue, ErrorMessage = "Debe seleccionar un pedido válido.")]
		public int PedidoId { get; set; }

		[Range(1, int.MaxValue, ErrorMessage = "Debe seleccionar un producto válido.")]
		public int ProductoId { get; set; }

		[Range(1, int.MaxValue, ErrorMessage = "La cantidad debe ser mayor que cero.")]
		public int Cantidad { get; set; }

		[Range(typeof(decimal), "0.01", "999999999", ErrorMessage = "El precio debe ser mayor que cero.")]
		public decimal Precio { get; set; }
	}
}