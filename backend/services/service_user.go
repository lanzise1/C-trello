package services

import (
	"C-trello/database"
	"C-trello/models"
	"fmt"
)

func AddUser(user *models.User) error {
	result := database.DB.Create(user)
	fmt.Print(result)
	return result.Error
}

func GetUserByEmail(email string) (*models.User, error) {
	var user models.User
	result := database.DB.Where("email = ?", email).First(&user)
	return &user, result.Error
}

func GetAllUsers() []models.User {
	var users []models.User
	database.DB.Find(&users)
	return users

}
