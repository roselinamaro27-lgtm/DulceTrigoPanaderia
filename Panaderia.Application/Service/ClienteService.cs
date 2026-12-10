using Panaderia.Application.Contract;
using Panaderia.Application.Core;
using Panaderia.Application.Dtos.Cliente;
using Panaderia.Domain.Entities;
using Panaderia.Domain.Repository.Interfaces;

namespace Panaderia.Application.Service
{
	public class ClienteService : BaseService<Cliente, ClienteDto>, IClienteService
	{
		public ClienteService(IBaseRepository<Cliente> repository)
			: base(repository)
		{
		}

		protected override ClienteDto MapToDto(Cliente entity)
		{
			return new ClienteDto
			{
				Id = entity.Id,
				Nombre = entity.Nombre,
				Telefono = entity.Telefono,
				Direccion = entity.Direccion
			};
		}

		protected override Cliente MapToEntity(ClienteDto dto)
		{
			return new Cliente
			{
				Id = dto.Id,
				Nombre = dto.Nombre,
				Telefono = dto.Telefono,
				Direccion = dto.Direccion
			};
		}
	}
}