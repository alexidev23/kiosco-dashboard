using Kiosco.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace Kiosco.Infrastructure;

public static class DependencyInjection
{
  public static IServiceCollection AddInfrastructure(
    this IServiceCollection services, string connectionString)
  {
    services.AddDbContext<KioscoDbContext>(options =>
      options.UseNpgsql(connectionString));

    return services;
  }
}