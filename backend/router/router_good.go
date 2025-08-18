package router

import (
	"fmt"

	"github.com/gin-gonic/gin"
)

// InitGoodsRouter 初始化用户相关的路由
func InitGoodsRouter(rg *gin.RouterGroup) {
	userGroup := rg.Group("/goodfds")
	fmt.Println("Initializing goods router...", userGroup)
}
