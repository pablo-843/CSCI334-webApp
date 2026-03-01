var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options => {
    options.AddPolicy("AllowReactApp",
        policy => policy.WithOrigins("http://localhost:5173")
                        .AllowAnyMethod()
                        .AllowAnyHeader());
});

var app = builder.Build();
app.UseCors("AllowReactApp");

// In-memory user list (acts like a database for now)
var users = new List<User>();

app.MapGet("/api/users", () => users);

app.MapPost("/api/users", (User newUser) => {
    newUser = newUser with { Id = users.Count + 1 };
    users.Add(newUser);
    return Results.Created($"/api/users/{newUser.Id}", newUser);
});

app.Run();

record User(int Id, string Name, string Email, string Password, string PasswordConfirmation);
