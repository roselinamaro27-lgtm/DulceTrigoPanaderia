using Panaderia.Application.Contract;
using Panaderia.Application.Core;
using Panaderia.Application.Dtos.DetallePedido;
using Panaderia.Domain.Entities;
using Panaderia.Domain.Repository.Interfaces;

namespace Panaderia.Application.Service
{
	public class DetallePedidoService : BaseService<DetallePedido, DetallePedidoDto>, IDetallePedidoService
	{
		public DetallePedidoService(IBaseRepository<DetallePedido> repository)
			: base(repository)
		{
		}

		protected override DetallePedidoDto MapToDto(DetallePedido entity)
		{
			return new DetallePedidoDto
			{
				Id = entity.Id,
				PedidoId = entity.PedidoId,
				ProductoId = entity.ProductoId,
				Cantidad = entity.Cantidad,
				Precio = entity.Precio
			};
		}

		protected override DetallePedido MapToEntity(DetallePedidoDto dto)
		{
			return new DetallePedido
			{
				Id = dto.Id,
				PedidoId = dto.PedidoId,
				ProductoId = dto.ProductoId,
				Cantidad = dto.Cantidad,
				Precio = dto.Precio
			};
		}
	}
}