package database

import (
	"C-trello/models"
	"fmt"

	"gorm.io/driver/mysql"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	dsn := "aihnch07:Bb@212100@tcp(127.0.0.1:3306)/c-trello?charset=utf8mb4&parseTime=True&loc=Local"

	var err error
	DB, err = gorm.Open(mysql.Open(dsn), &gorm.Config{})
	DB.AutoMigrate(&models.User{})
	if err != nil {
		fmt.Print("Failed to connect to database!")
	}

	fmt.Println("Database connection successful.")
}
