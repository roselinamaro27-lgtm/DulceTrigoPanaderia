using Panaderia.Application.Contract;
using Panaderia.Application.Core;
using Panaderia.Application.Dtos.Pedido;
using Panaderia.Domain.Entities;
using Panaderia.Domain.Repository.Interfaces;

namespace Panaderia.Application.Service
{
	public class PedidoService : BaseService<Pedido, PedidoDto>, IPedidoService
	{
		public PedidoService(IBaseRepository<Pedido> repository)
			: base(repository)
		{
		}

		protected override PedidoDto MapToDto(Pedido entity)
		{
			return new PedidoDto
			{
				Id = entity.Id,
				ClienteId = entity.ClienteId,
				Fecha = entity.Fecha,
				Total = entity.Total,
				Estado = entity.Estado
			};
		}

		protected override Pedido MapToEntity(PedidoDto dto)
		{
			return new Pedido
			{
				Id = dto.Id,
				ClienteId = dto.ClienteId,
				Fecha = dto.Fecha,
				Total = dto.Total,
				Estado = dto.Estado
			};
		}
	}
}