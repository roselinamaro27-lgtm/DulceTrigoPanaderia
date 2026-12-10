using System.ComponentModel.DataAnnotations;

namespace Panaderia.Application.Dtos.Cliente
{
	public class ClienteDto
	{
		public int Id { get; set; }

		[Required(ErrorMessage = "El nombre es obligatorio.")]
		[StringLength(100, ErrorMessage = "El nombre no puede superar los 100 caracteres.")]
		public string Nombre { get; set; } = string.Empty;

		[Required(ErrorMessage = "El teléfono es obligatorio.")]
		[Phone(ErrorMessage = "El teléfono no tiene un formato válido.")]
		[StringLength(20, ErrorMessage = "El teléfono no puede superar los 20 caracteres.")]
		public string Telefono { get; set; } = string.Empty;

		[Required(ErrorMessage = "La dirección es obligatoria.")]
		[StringLength(200, ErrorMessage = "La dirección no puede superar los 200 caracteres.")]
		public string Direccion { get; set; } = string.Empty;
	}
}