using Microsoft.EntityFrameworkCore;
using Panaderia.Application.Contract;
using Panaderia.Application.Dtos.Producto;
using Panaderia.Application.Dtos.Cliente;
using Panaderia.Application.Dtos.Pedido;
using Panaderia.Application.Dtos.DetallePedido;
using Panaderia.Application.Service;
using Panaderia.Domain.Entities;
using Panaderia.Domain.Repository.Interfaces;
using Panaderia.Infrastructure.Context;
using Panaderia.Infrastructure.Repositories;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<PanaderiaContext>(options =>
	options.UseSqlServer(
		builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddScoped<IBaseRepository<Producto>, ProductoRepository>();
builder.Services.AddScoped<IBaseRepository<Cliente>, ClienteRepository>();
builder.Services.AddScoped<IBaseRepository<Pedido>, PedidoRepository>();
builder.Services.AddScoped<IBaseRepository<DetallePedido>, DetallePedidoRepository>();

builder.Services.AddScoped<IProductoService, ProductoService>();
builder.Services.AddScoped<IClienteService, ClienteService>();
builder.Services.AddScoped<IPedidoService, PedidoService>();
builder.Services.AddScoped<IDetallePedidoService, DetallePedidoService>();

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
	app.UseSwagger();
	app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();