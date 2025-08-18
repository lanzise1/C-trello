package main

import (
	"C-trello/database"
	"C-trello/router"

	"github.com/gin-gonic/gin"
)

func main() {
	// 1. 初始化Gin引擎
	r := gin.Default()
	database.ConnectDatabase()
	router.SetupRouter(r)
	r.Run(":16547")
}
