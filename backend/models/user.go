package models

import "gorm.io/gorm"

type User struct {
	gorm.Model        // 包含了 ID, CreatedAt, UpdatedAt, DeletedAt 四个字段
	Name       string `gorm:"type:varchar(100)"`
	Email      string `gorm:"type:varchar(100);unique;not null"`
	Password   string `gorm:"type:varchar(100);not null"`
}
