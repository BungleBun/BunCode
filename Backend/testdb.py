import sqlite3

connect = sqlite3.connect("test1.db")
c = connect.cursor()

c.execute(""" CREATE TABLE IF NOT EXISTS STATISTICS(
    Total_Time_Spent integer,
    Total_Tokens integer,
    Total_Lines integer,
    Lines_Typed integer,
    Lines_Pasted integer,
    
    VSCode integer,
    IntelliJ integer,
    VIM integer,
    
    Python integer, 
    JavaScript integer, 
    TypeScript integer, 
    C++ integer, 
    C integer, 
    
""")

connect.commit()
connect.close()