package com.example.bookstore.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.bookstore.model.Book;
import com.example.bookstore.service.BookService;

@RestController
@CrossOrigin
public class BookController {

    @Autowired
    private BookService bookService;

    private List<Book> cart = new ArrayList<>();

    @GetMapping("/books")
    public List<Book> getBooks() {
        return bookService.getAllBooks();
    }

    @PostMapping("/cart")
    public String addToCart(@RequestBody Book book) {
        cart.add(book);
        return "Added to cart";
    }

    @GetMapping("/cart")
    public List<Book> getCart() {
        return cart;
    }

    @DeleteMapping("/cart/{id}")
    public String remove(@PathVariable int id) {
        cart.removeIf(b -> b.getId() == id);
        return "Removed";
    }

    @PostMapping("/checkout")
    public String checkout() {
        cart.clear();
        return "Order placed successfully!";
    }
}