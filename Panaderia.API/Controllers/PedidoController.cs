using Microsoft.AspNetCore.Mvc;
using Panaderia.Application.Contract;
using Panaderia.Application.Dtos.Pedido;

namespace Panaderia.API.Controllers
{
	[ApiController]
	[Route("api/[controller]")]
	public class PedidoController : ControllerBase
	{
		private readonly IPedidoService _service;

		public PedidoController(IPedidoService service)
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
		public async Task<IActionResult> Create(PedidoDto dto)
		{
			var result = await _service.AddAsync(dto);

			if (!result.Success)
				return BadRequest(result.Message);

			return Ok(result.Data);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> Update(int id, PedidoDto dto)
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