package com.example.bookstore.service;

import java.util.*;
import org.springframework.stereotype.Service;
import com.example.bookstore.model.Book;

@Service
public class BookService {

    private List<Book> books = new ArrayList<>();

  public BookService() {
    books.add(new Book(1, "Java Basics", "John", 500));
    books.add(new Book(2, "Spring Boot Guide", "Doe", 700));
    books.add(new Book(3, "Data Structures", "Alex", 600));
    books.add(new Book(4, "Operating Systems", "Smith", 650));
    books.add(new Book(5, "Computer Networks", "David", 550));
    books.add(new Book(6, "DBMS Concepts", "Chris", 720));
}

    public List<Book> getAllBooks() {
        return books;
    }

    public Book getBook(int id) {
        return books.stream()
                .filter(b -> b.getId() == id)
                .findFirst()
                .orElse(null);
    }
}