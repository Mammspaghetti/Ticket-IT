package user;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String pseudo;
    private String firstname;
    private String lastname;
    private String fullname;

    public User() {
    }
    
    public User(String pseudo, String firstname, String lastname, String fullname) {
        this.pseudo = pseudo;
        this.firstname = firstname;
        this.lastname = lastname;
        this.fullname = this.firstname + this.lastname;
    }
    
    public Long getId() {
        return id;
    }
    
    public String getpseudo() {
        return pseudo;
    }
    
    public void setPseudo(String pseudo) {
        this.pseudo = pseudo;
    }
    
    public String getLastname() {
        return lastname;
    }
    
    public String getFirstname() {
        return firstname;
    }
    
    public String getFullname() {
        return fullname;
    }
}
