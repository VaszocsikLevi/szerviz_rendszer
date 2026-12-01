var builder = WebApplication.CreateBuilder(args);
var cs = builder.Configuration.GetConnectionString("szerviz");
if(string.IsNullOrEmpty(cs))
    throw new InvalidOperationExeption("Hiányzik a Connection String: szerviz beállitása");

var app = builder.Build();

app.Logger.LogInformation("Környezet: {Env}", app.Environment.EnviranmentName);

app.Run();
