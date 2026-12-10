using Panaderia.Application.Contract;
using Panaderia.Application.Core;
using Panaderia.Application.Dtos.Producto;
using Panaderia.Domain.Entities;
using Panaderia.Domain.Repository.Interfaces;

namespace Panaderia.Application.Service
{
	public class ProductoService : BaseService<Producto, ProductoDto>, IProductoService
	{
		public ProductoService(IBaseRepository<Producto> repository)
			: base(repository)
		{
		}

		protected override ProductoDto MapToDto(Producto entity)
		{
			return new ProductoDto
			{
				Id = entity.Id,
				Nombre = entity.Nombre,
				Precio = entity.Precio,
				Stock = entity.Stock
			};
		}

		protected override Producto MapToEntity(ProductoDto dto)
		{
			return new Producto
			{
				Id = dto.Id,
				Nombre = dto.Nombre,
				Precio = dto.Precio,
				Stock = dto.Stock
			};
		}
	}
}