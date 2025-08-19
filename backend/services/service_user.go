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

func ResetUser(email string, password string) (*models.User, error) {
	var user models.User
	if err := database.DB.Where("email = ?", email).First(&user).Error; err != nil {
		return nil, err // 用户不存在或查询出错
	}
	if err := database.DB.Model(&user).Update("password", password).Error; err != nil {
		return nil, err // 更新出错
	}
	return &user, nil
}

func GetAllUsers() []models.User {
	var users []models.User
	database.DB.Find(&users)
	return users

}
