using System.Collections.Generic;
using System.Threading.Tasks;

namespace Panaderia.Application.Core
{
	public interface IBaseService<T>
	{
		Task<ServiceResult<IEnumerable<T>>> GetAllAsync();
		Task<ServiceResult<T>> GetByIdAsync(int id);
		Task<ServiceResult<T>> AddAsync(T dto);
		Task<ServiceResult<T>> UpdateAsync(int id, T dto);
		Task<ServiceResult<bool>> DeleteAsync(int id);
	}
}