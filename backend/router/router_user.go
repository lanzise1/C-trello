package router

import (
	"C-trello/handler"

	"github.com/gin-gonic/gin"
)

// InitUserRouter 初始化用户相关的路由
func InitUserRouter(rg *gin.RouterGroup) {
	userGroup := rg.Group("/user")

	{
		// 路由分组，可以更好地组织路由
		// 注册
		userGroup.POST("/register", handler.RegisterUser)
		// 登录
		userGroup.POST("/login", handler.LoginUser)

		// 查询用户列表: GET /users/list/user/1
		userGroup.GET("/list", handler.ListUsers)
	}
}
