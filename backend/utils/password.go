package myutils

import (
	"golang.org/x/crypto/bcrypt"
)

// HashPassword 生成哈希密码
func HashPassword(password string) (string, error) {
	// 第二个参数是成本，越大越安全，但计算更慢，推荐 10-14
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return "", err
	}
	return string(hash), nil
}

// CheckPassword 校验密码是否正确第一个是用户输入的,第二个是存储的
func CheckPassword(password, hashedPassword string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hashedPassword), []byte(password))
	return err == nil
}
