using Kiosco.Infrastructure.Persistence;
using Microsoft.AspNetCore.Mvc;

namespace Kiosco.Api.Controllers;

[ApiController]
[Route("api/salud")]
public class SaludController(KioscoDbContext db) : ControllerBase
{
  [HttpGet]
  public async Task<IActionResult> Get(CancellationToken ct)
  {
    var baseDeDatosOk = await db.Database.CanConnectAsync(ct);

    if (!baseDeDatosOk)
      return StatusCode(StatusCodes.Status503ServiceUnavailable,
        new { api = "ok", baseDeDatos = "sin conexión" });

    return Ok(new { api = "ok", baseDeDatos = "ok" });
  }
}