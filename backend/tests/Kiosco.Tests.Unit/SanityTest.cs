namespace Kisoco.Test.Unit;

public class SanityTests {
  [Fact]
  public void Decimal_suma_con_exactitud() {
    decimal a = 0.1m;
    decimal b = 0.2m;

    decimal resultado = a + b;

    Assert.Equal(0.3m, resultado);
  }
}