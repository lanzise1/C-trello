package main

import (
	"fmt"
	"time"
)

func Hello() {

	fmt.Println("kasihi")

	messages := make(chan string)

	go func() {
		fmt.Println("Waiting for 10 seconds...")
		time.Sleep(time.Second * 10)
		messages <- "ping"
	}()

	msg := <-messages
	fmt.Println(msg)
}
