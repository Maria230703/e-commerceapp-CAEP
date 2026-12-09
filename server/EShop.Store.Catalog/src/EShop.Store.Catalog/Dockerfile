#See https://aka.ms/containerfastmode to understand how Visual Studio uses this Dockerfile to build your images for faster debugging.

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 8080
EXPOSE 8443

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY ["server/NuGet.Config", "."]
COPY ["server/EShop.Store.Catalog/src/EShop.Store.Catalog/EShop.Store.Catalog.csproj", "EShop.Store.Catalog/src/EShop.Store.Catalog/"]
RUN dotnet restore "EShop.Store.Catalog/src/EShop.Store.Catalog/EShop.Store.Catalog.csproj"
COPY ./server .
WORKDIR "/src/EShop.Store.Catalog/src/EShop.Store.Catalog"
RUN dotnet build "EShop.Store.Catalog.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "EShop.Store.Catalog.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "EShop.Store.Catalog.dll"]