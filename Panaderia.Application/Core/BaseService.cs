using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using Panaderia.Domain.Core;
using Panaderia.Domain.Repository.Interfaces;

namespace Panaderia.Application.Core
{
	public abstract class BaseService<TEntity, TDto> : IBaseService<TDto>
		where TEntity : BaseEntity
	{
		protected readonly IBaseRepository<TEntity> Repository;

		protected BaseService(IBaseRepository<TEntity> repository)
		{
			Repository = repository;
		}

		protected abstract TDto MapToDto(TEntity entity);
		protected abstract TEntity MapToEntity(TDto dto);

		protected bool ValidateDto(TDto dto, out string errors)
		{
			var results = new List<ValidationResult>();
			var context = new ValidationContext(dto!);

			bool isValid = Validator.TryValidateObject(
				dto!, context, results, true);

			errors = string.Join(" ", results.Select(r => r.ErrorMessage));

			return isValid;
		}

		public virtual async Task<ServiceResult<IEnumerable<TDto>>> GetAllAsync()
		{
			var entities = await Repository.GetAllAsync();

			return new ServiceResult<IEnumerable<TDto>>
			{
				Success = true,
				Data = entities.Select(MapToDto).ToList()
			};
		}

		public virtual async Task<ServiceResult<TDto>> GetByIdAsync(int id)
		{
			var entity = await Repository.GetByIdAsync(id);

			if (entity == null)
			{
				return new ServiceResult<TDto>
				{
					Success = false,
					Message = "Registro no encontrado."
				};
			}

			return new ServiceResult<TDto>
			{
				Success = true,
				Data = MapToDto(entity)
			};
		}

		public virtual async Task<ServiceResult<TDto>> AddAsync(TDto dto)
		{
			if (!ValidateDto(dto, out string errors))
			{
				return new ServiceResult<TDto>
				{
					Success = false,
					Message = errors
				};
			}

			var entity = MapToEntity(dto);

			await Repository.AddAsync(entity);

			return new ServiceResult<TDto>
			{
				Success = true,
				Message = "Registro agregado correctamente.",
				Data = MapToDto(entity)
			};
		}

		public virtual async Task<ServiceResult<TDto>> UpdateAsync(int id, TDto dto)
		{
			if (!ValidateDto(dto, out string errors))
			{
				return new ServiceResult<TDto>
				{
					Success = false,
					Message = errors
				};
			}

			var entity = await Repository.GetByIdAsync(id);

			if (entity == null)
			{
				return new ServiceResult<TDto>
				{
					Success = false,
					Message = "Registro no encontrado."
				};
			}

			var updatedEntity = MapToEntity(dto);
			updatedEntity.Id = id;

			await Repository.UpdateAsync(updatedEntity);

			return new ServiceResult<TDto>
			{
				Success = true,
				Message = "Registro actualizado correctamente.",
				Data = MapToDto(updatedEntity)
			};
		}

		public virtual async Task<ServiceResult<bool>> DeleteAsync(int id)
		{
			var entity = await Repository.GetByIdAsync(id);

			if (entity == null)
			{
				return new ServiceResult<bool>
				{
					Success = false,
					Message = "Registro no encontrado.",
					Data = false
				};
			}

			await Repository.DeleteAsync(id);

			return new ServiceResult<bool>
			{
				Success = true,
				Message = "Registro eliminado correctamente.",
				Data = true
			};
		}
	}
}