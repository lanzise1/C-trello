// handler/user_handler.go
package handler

import (
	"C-trello/models"
	"C-trello/response"
	"C-trello/services"
	myutils "C-trello/utils"
	"net/http"

	"github.com/gin-gonic/gin"
)

// RegisterUser 处理创建用户的请求
func RegisterUser(c *gin.Context) {
	var user models.User

	// 从请求的 body 中解析 JSON 数据到 user 结构体
	// 如果解析失败，会返回错误
	if err := c.ShouldBindJSON(&user); err != nil {
		response.Fail(c, http.StatusBadRequest, "无效的请求数据")
		return
	}
	user.Password, _ = myutils.HashPassword(user.Password)
	if err := services.AddUser(&user); err != nil {
		response.Fail(c, http.StatusBadRequest, "创建用户失败")
		return
	}
	response.Success(c, user, "创建用户成功")
}

// LoginUser 处理获取单个用户的请求
func LoginUser(c *gin.Context) {
	var loginUser models.User

	if err := c.ShouldBindJSON(&loginUser); err != nil {
		response.Fail(c, http.StatusBadRequest, "无效的请求数据")
		return
	}
	// 在数据库中查找用户
	user, err := services.GetUserByEmail(loginUser.Email)

	if err != nil {
		response.Fail(c, http.StatusNotFound, "用户不存在")
		return
	}
	if myutils.CheckPassword(loginUser.Password, user.Password) {
		response.Success(c, user, "登录成功")
		return
	} else {
		response.Fail(c, 400, "密码错误")
	}

}

func ResetUserPassword(c *gin.Context) {
	var resetUser models.User

	if err := c.ShouldBindJSON(&resetUser); err != nil {
		response.Fail(c, http.StatusBadRequest, "无效的请求数据")
		return
	}
	resetPassword, _ := myutils.HashPassword(resetUser.Password)
	user, err := services.ResetUser(resetUser.Email, resetPassword)
	if err != nil {
		response.Fail(c, http.StatusInternalServerError, "重置密码失败")
		return
	}
	response.Success(c, user, "重置密码成功")
}

// ListUsers 处理获取用户列表的请求
func ListUsers(c *gin.Context) {
	// 将 map 中的所有用户转换成一个 slice
	users := services.GetAllUsers()

	c.JSON(http.StatusOK, users)
}
