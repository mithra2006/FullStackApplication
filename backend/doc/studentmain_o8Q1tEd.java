import java.util.scanner;
class student{
string name;
int age;
void getDetails(){
scanner scanner=new scanner(system.in);
system.out.print("enter student name age:");
name=scanner.nextLine();
system.out.print("enter student age:");
age=scanner.nextint();


}

void displayDetails(){
system.out.printin("student name:"+name);
system.out.printin("student age:"+age);
}
}
public class studentMain{
public static void main(string[]args){
student s1=new student();
s1.getDetails();
s1.displayDetails();
}
}