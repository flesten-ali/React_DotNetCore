using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace api.Migrations
{
    /// <inheritdoc />
    public partial class bed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Beds",
                columns: table => new
                {
                    Id = table.Column<int>(type: "INTEGER", nullable: false)
                        .Annotation("Sqlite:Autoincrement", true),
                    HouseId = table.Column<int>(type: "INTEGER", nullable: false),
                    Description = table.Column<string>(type: "TEXT", nullable: true),
                    Amount = table.Column<int>(type: "INTEGER", nullable: false),
                    Bidder = table.Column<string>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Beds", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Beds_Houses_HouseId",
                        column: x => x.HouseId,
                        principalTable: "Houses",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.InsertData(
                table: "Beds",
                columns: new[] { "Id", "Amount", "Bidder", "Description", "HouseId" },
                values: new object[,]
                {
                    { 1, 200000, "Sonia Reading", null, 1 },
                    { 2, 202400, "Dick Johnson", null, 1 },
                    { 3, 302400, "Mohammed Vahls", null, 2 },
                    { 4, 310500, "Jane Williams", null, 2 },
                    { 5, 315400, "John Kepler", null, 2 },
                    { 6, 201000, "Bill Mentor", null, 3 },
                    { 7, 410000, "Melissa Kirk", null, 4 },
                    { 8, 450000, "Scott Max", null, 4 },
                    { 9, 470000, "Christine James", null, 4 },
                    { 10, 450000, "Omesh Carim", null, 5 },
                    { 11, 150000, "Charlotte Max", null, 5 },
                    { 12, 170000, "Marcus Scott", null, 5 }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Beds_HouseId",
                table: "Beds",
                column: "HouseId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Beds");
        }
    }
}
