using Microsoft.AspNetCore.Mvc;
using Panaderia.Application.Contract;
using Panaderia.Application.Dtos.DetallePedido;

namespace Panaderia.API.Controllers
{
	[ApiController]
	[Route("api/[controller]")]
	public class DetallePedidoController : ControllerBase
	{
		private readonly IDetallePedidoService _service;

		public DetallePedidoController(IDetallePedidoService service)
		{
			_service = service;
		}

		[HttpGet]
		public async Task<IActionResult> GetAll()
		{
			var result = await _service.GetAllAsync();
			return Ok(result.Data);
		}

		[HttpGet("{id}")]
		public async Task<IActionResult> GetById(int id)
		{
			var result = await _service.GetByIdAsync(id);

			if (!result.Success)
				return NotFound(result.Message);

			return Ok(result.Data);
		}

		[HttpPost]
		public async Task<IActionResult> Create(DetallePedidoDto dto)
		{
			var result = await _service.AddAsync(dto);

			if (!result.Success)
				return BadRequest(result.Message);

			return Ok(result.Data);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> Update(int id, DetallePedidoDto dto)
		{
			var result = await _service.UpdateAsync(id, dto);

			if (!result.Success)
				return BadRequest(result.Message);

			return Ok(result.Data);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> Delete(int id)
		{
			var result = await _service.DeleteAsync(id);

			if (!result.Success)
				return NotFound(result.Message);

			return NoContent();
		}
	}
}