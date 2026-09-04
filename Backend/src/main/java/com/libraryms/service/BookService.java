package com.libraryms.service;

import com.libraryms.entity.Book;
import com.libraryms.repository.BookRepository;
import org.springframework.stereotype.Service;
import java.util.*;
import java.lang.RuntimeException;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public Book addBook(Book book) {
        return bookRepository.save(book);
    }

    public Book updateBook(Integer id,Book updatedBook){
        Book existingBook=bookRepository.findById(id).orElseThrow(()-> new RuntimeException("Book Not Found"));
        existingBook.setTitle(updatedBook.getTitle());
        existingBook.setAuthor(updatedBook.getAuthor());
        existingBook.setIsbn(updatedBook.getIsbn());
        existingBook.setCategory(updatedBook.getCategory());
        existingBook.setPublisher(updatedBook.getPublisher());
        existingBook.setPublicationYear(updatedBook.getPublicationYear());
        existingBook.setQuantity(updatedBook.getQuantity());
        existingBook.setDescription(updatedBook.getDescription());

        return bookRepository.save(existingBook);
        

    }

    public List <Book> getAllBooks(){
        return bookRepository.findAll();
    }

    public Book getBookById(Integer id){
        return bookRepository.findById(id).orElseThrow(( )->new  RuntimeException("Book Not Found"));
    }

    public void deleteById(Integer id){
        if(!bookRepository.existsById(id)){
            throw new RuntimeException("Book Not Found");
        }
        bookRepository.deleteById(id);
    }
}