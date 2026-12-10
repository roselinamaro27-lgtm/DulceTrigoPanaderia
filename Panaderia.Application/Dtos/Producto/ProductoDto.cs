using System.ComponentModel.DataAnnotations;

namespace Panaderia.Application.Dtos.Producto
{
	public class ProductoDto
	{
		public int Id { get; set; }

		[Required(ErrorMessage = "El nombre es obligatorio.")]
		[StringLength(100, ErrorMessage = "El nombre no puede superar los 100 caracteres.")]
		public string Nombre { get; set; } = string.Empty;

		[Range(typeof(decimal), "0.01", "999999999", ErrorMessage = "El precio debe ser mayor que cero.")]
		public decimal Precio { get; set; }

		[Range(0, int.MaxValue, ErrorMessage = "El stock no puede ser negativo.")]
		public int Stock { get; set; }
	}
}