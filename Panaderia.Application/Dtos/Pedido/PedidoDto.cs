using System;
using System.ComponentModel.DataAnnotations;

namespace Panaderia.Application.Dtos.Pedido
{
	public class PedidoDto
	{
		public int Id { get; set; }

		[Range(1, int.MaxValue, ErrorMessage = "Debe seleccionar un cliente válido.")]
		public int ClienteId { get; set; }

		[CustomValidation(typeof(PedidoDto), nameof(ValidarFecha))]
		public DateTime Fecha { get; set; }

		[Range(typeof(decimal), "0.01", "999999999", ErrorMessage = "El total debe ser mayor que cero.")]
		public decimal Total { get; set; }

		[Required(ErrorMessage = "El estado es obligatorio.")]
		[StringLength(30, ErrorMessage = "El estado no puede superar los 30 caracteres.")]
		public string Estado { get; set; } = string.Empty;

		public static ValidationResult? ValidarFecha(DateTime fecha)
		{
			if (fecha < new DateTime(1753, 1, 1))
			{
				return new ValidationResult("La fecha del pedido no es válida.");
			}

			return ValidationResult.Success;
		}
	}
}