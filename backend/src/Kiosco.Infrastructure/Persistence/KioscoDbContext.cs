using Microsoft.EntityFrameworkCore;

namespace Kiosco.Infrastructure.Persistence;

public class KioscoDbContext(DbContextOptions<KioscoDbContext> options) : DbContext(options) {
  protected override void OnModelCreating(ModelBuilder modelBuilder)
    => modelBuilder.ApplyConfigurationsFromAssembly(typeof(KioscoDbContext).Assembly);
}